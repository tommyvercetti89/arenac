// Soru yazma yardımcıları.
//
// KURAL: Şıklar yazılırken doğru cevap HER ZAMAN ilk sıraya konur.
// build_all.js şıkları karıştırıp "answer" alanını kendisi hesaplar.
//
// Şık türleri:
//   "42"              iki dilde de aynı görünen şık (sayı, kod, program çıktısı)
//   ["tr", "en"]      dile göre değişen şık

const HEADERS = [
  ["stdio.h", /\b(printf|scanf|putchar|puts|getchar|snprintf)\s*\(/],
  ["stdlib.h", /\b(malloc|calloc|realloc|free|abs|atoi|exit)\s*\(/],
  ["string.h", /\b(str(len|cpy|cmp|cat|chr|ncpy)|memset|memcpy)\s*\(/],
  ["ctype.h", /\b(isdigit|isalpha|isupper|islower|isspace|toupper|tolower)\s*\(/],
  ["stdbool.h", /\b(bool|true|false)\b/]
];

const clean = (text) => text.replace(/^\n+|\s+$/g, "");
const indent = (text) => clean(text).split("\n").map((l) => (l ? "    " + l : l)).join("\n");

// Gerekli #include satırlarını ekler.
function withHeaders(code) {
  const lines = HEADERS.filter(([, re]) => re.test(code)).map(([h]) => `#include <${h}>`);
  return (lines.length ? lines.join("\n") + "\n\n" : "") + code;
}

// Gövdeyi main() içine alır. "pre": main'den önce gelecek fonksiyon ve tanımlar.
function M(body, pre) {
  const head = pre ? clean(pre) + "\n\n" : "";
  return withHeaders(`${head}int main() {\n${indent(body)}\n    return 0;\n}`);
}

// Yalnızca fonksiyon gösteren sorular için (main yok).
const F = (code) => clean(code);

const text = (o) => (Array.isArray(o) ? { tr: o[0], en: o[1] } : o);

function base(id, topic, kind, code, options, tr, en, extra = {}) {
  const q = { id, topic, kind, code, options: options.map(text), explanation: { tr, en } };
  if (extra.q) q.question = text(extra.q);
  if (extra.old) q.old = extra.old;
  if (extra.check) q.check = extra.check;
  return q;
}

// Çıktı sorusu: kod derlenir, çıktısı doğru şıkla karşılaştırılır.
const out = (id, topic, code, options, tr, en, extra) =>
  base(id, topic, "output", code, options, tr, en, extra);

// Boşluk sorusu: koddaki ___ yerine her şık konur. "expect" çıktısını SADECE doğru şık vermelidir.
function fill(id, topic, q, code, options, expect, tr, en, extra) {
  return { ...base(id, topic, "fill", code, options, tr, en, { ...extra, q }), expect };
}

// Yorum sorusu: "bu kod ne işe yarar?" gibi. extra.check = [main gövdesi, beklenen çıktı]
const why = (id, topic, q, code, options, tr, en, extra) =>
  base(id, topic, "reason", code, options, tr, en, { ...extra, q });

// Hata avı sorusu. extra.fix = [[eski, yeni], ...]; extra.expect düzeltilmiş kodun çıktısı.
function bug(id, topic, code, options, tr, en, extra = {}) {
  const q = base(id, topic, "bug", code, options, tr, en, extra);
  ["fix", "expect", "stdin"].forEach((k) => { if (extra[k] !== undefined) q[k] = extra[k]; });
  return q;
}

module.exports = { M, F, out, fill, why, bug, withHeaders, indent };
