#!/usr/bin/env python3
"""Soru bankasındaki cevapları gerçek C derleyicisiyle doğrular.

Kullanım:
    python3 tools/verify_answers.py                 # bütün sorular
    python3 tools/verify_answers.py b-coffee e-gcd  # yalnızca bu kimlikler

Ne yapar:
    output  kodu çalıştırır, çıktı doğru şıkla aynı mı bakar
    fill    dört şıkkı da boşluğa koyar, beklenen çıktıyı yalnızca doğru şık vermeli
    reason  soruya eklenmiş deneme kodunu çalıştırır
    bug     hatalı kodun gerçekten bozuk, düzeltilmiş kodun sağlam olduğunu gösterir
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SANITIZE = ["-g", "-fsanitize=address,undefined", "-fno-sanitize-recover=undefined"]
HEADERS = "".join(
    f"#include <{name}.h>\n" for name in ("stdio", "stdlib", "string", "ctype", "stdbool")
)
FUNCTION = re.compile(r"^(?:static )?(?:struct \w+|int|void|char|double|bool)[ *]+\w+\([^;]*\) \{", re.M)
MAX_OUTPUT = 10_000


def compilers():
    """Kurulu derleyicileri farklı ayarlarla döndürür."""
    found = []
    if shutil.which("gcc"):
        found += [["gcc", "-O0"], ["gcc", "-O2"]]
    if shutil.which("clang"):
        found += [["clang", "-O2"]]
    if not found:
        sys.exit("gcc veya clang bulunamadı")
    return found


COMPILERS = compilers()


def run_c(code, command, stdin=""):
    """Kodu derleyip çalıştırır. (durum, çıktı) döndürür; durum "ok" ya da hatanın türüdür."""
    with tempfile.TemporaryDirectory() as folder:
        source = Path(folder, "main.c")
        binary = Path(folder, "main")
        source.write_text(code, encoding="utf-8")
        build = subprocess.run(
            [*command, "-std=c17", "-w", str(source), "-o", str(binary), "-lm"],
            capture_output=True, text=True,
        )
        if build.returncode != 0:
            return "compile", build.stderr.strip()[:300]
        # Çıktı dosyaya gider ve boyutu sınırlıdır, sonsuz döngüler diski doldurmasın.
        result_file = Path(folder, "out.txt")
        with open(result_file, "wb") as handle:
            try:
                done = subprocess.run(
                    ["bash", "-c", 'ulimit -f 64; exec "$0"', str(binary)],
                    input=stdin.encode(), stdout=handle, stderr=subprocess.DEVNULL, timeout=2,
                )
                status = "ok" if done.returncode == 0 else "crash"
            except subprocess.TimeoutExpired:
                status = "timeout"
        with open(result_file, "rb") as handle:
            output = handle.read(MAX_OUTPUT).decode("utf-8", "replace")
        return status, output.strip()


def expect_everywhere(code, expected, stdin=""):
    """Kod her derleyicide ve sanitizer altında beklenen çıktıyı vermeli."""
    for command in [*COMPILERS, [COMPILERS[0][0], *SANITIZE]]:
        status, output = run_c(code, command, stdin)
        if status != "ok" or output != expected:
            return f"{' '.join(command[:2])}: beklenen {expected!r}, gelen {output!r} ({status})"
    return None


def check_output(q):
    options = [o if isinstance(o, str) else o["tr"] for o in q["options"]]
    return expect_everywhere(q["code"], options[q["answer"]].strip())


def check_fill(q):
    expected = q["expect"].strip()
    for index, option in enumerate(q["options"]):
        code = q["code"].replace("___", option)
        if index == q["answer"]:
            problem = expect_everywhere(code, expected)
            if problem:
                return problem
        else:
            status, output = run_c(code, COMPILERS[0])
            if status == "ok" and output == expected:
                return f"yanlış şık da doğru sonucu veriyor: {option}"
    return None


def check_reason(q):
    if "check" not in q:
        return None
    body, expected = q["check"]
    if "int main()" in q["code"]:
        code = q["code"]
    elif "@CODE@" in body:
        code = f"{HEADERS}int main() {{\n{body.replace('@CODE@', q['code'])}\nreturn 0;\n}}"
    else:
        prefix = q["code"] if FUNCTION.search(q["code"]) else ""
        code = f"{HEADERS}{prefix}\nint main() {{\n{body}\nreturn 0;\n}}"
    return expect_everywhere(code, expected.strip())


def check_bug(q):
    stdin = q.get("stdin", "")
    expected = q["expect"].strip()
    fixed = q["code"]
    for old, new in q["fix"]:
        if fixed.count(old) != 1:
            return f"düzeltilecek parça kodda bir kez geçmeli: {old!r}"
        fixed = fixed.replace(old, new)
    problem = expect_everywhere(fixed, expected, stdin)
    if problem:
        return f"düzeltilmiş kod çalışmadı, {problem}"
    status, output = run_c(q["code"], [COMPILERS[0][0], *SANITIZE], stdin)
    if status == "ok" and output == expected:
        return "hatalı denen kod sorunsuz çalışıyor"
    return None


CHECKS = {"output": check_output, "fill": check_fill, "reason": check_reason, "bug": check_bug}


def check_style(questions):
    """Cevabın C bilmeden tahmin edilebilmesini engelleyen kurallar."""
    problems = []
    places = [0, 0, 0, 0]
    longest = 0
    for q in questions:
        places[q["answer"]] += 1
        texts = [o if isinstance(o, str) else o["tr"] for o in q["options"]]
        right = len(texts[q["answer"]])
        if all(right > len(t) for i, t in enumerate(texts) if i != q["answer"]):
            longest += 1
        for option in q["options"]:
            if isinstance(option, str) and not option.isascii():
                problems.append(f"{q['id']}: Türkçe şıkkın İngilizcesi yok: {option}")
        if "\u2014" in json.dumps(q, ensure_ascii=False):
            problems.append(f"{q['id']}: uzun çizgi kullanılmış")
    total = len(questions)
    print(f"Doğru cevabın yeri (A B C D): {places}")
    print(f"Doğru cevabın tek başına en uzun şık olduğu soru: {longest}/{total}")
    if min(places) < total * 0.15:
        problems.append("doğru cevaplar bir şıkta yığılmış")
    if longest > total * 0.35:
        problems.append("en uzun şıkkı seçmek fazla işe yarıyor")
    return problems


def main():
    questions = []
    for name in ("questions.json", "debug_questions.json"):
        data = json.loads((ROOT / name).read_text(encoding="utf-8"))
        for level in data["questions"].values():
            questions += level

    for name in dict.fromkeys(command[0] for command in COMPILERS):
        version = subprocess.run([name, "--version"], capture_output=True, text=True).stdout
        print(version.splitlines()[0])

    problems = [] if sys.argv[1:] else check_style(questions)
    if sys.argv[1:]:
        questions = [q for q in questions if q["id"] in sys.argv[1:]]

    with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
        results = pool.map(lambda q: CHECKS[q["kind"]](q), questions)
        for q, problem in zip(questions, results):
            if problem:
                problems.append(f"{q['id']}: {problem}")

    unchecked = [q["id"] for q in questions if q["kind"] == "reason" and "check" not in q]
    print(f"{len(questions) - len(unchecked)} soru derlenip denendi.")
    if unchecked:
        print(f"{len(unchecked)} yorum sorusu kodla denenemiyor, elle okunmalı: {', '.join(unchecked)}")
    for problem in problems:
        print("HATA", problem)
    print("SONUÇ:", f"{len(problems)} sorun var" if problems else "derlenen soruların hepsi tutuyor")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
