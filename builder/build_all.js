// Soru bankasını (builder/bank/*.js) uygulamanın okuduğu dosyalara çevirir.
// Kullanım: node builder/build_all.js
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIFFICULTIES = ["beginner", "intermediate", "advanced", "expert"];

const TOPICS = {
  logic: { tr: "Mantık ve Problem Çözme", en: "Logic and Problem Solving" },
  algorithms: { tr: "Algoritmalar", en: "Algorithms" },
  variables: { tr: "Değişkenler ve Tipler", en: "Variables and Types" },
  operators: { tr: "Operatörler", en: "Operators" },
  conditions: { tr: "Koşullar", en: "Conditions" },
  loops: { tr: "Döngüler", en: "Loops" },
  arrays: { tr: "Diziler", en: "Arrays" },
  strings: { tr: "String'ler", en: "Strings" },
  functions: { tr: "Fonksiyonlar", en: "Functions" },
  recursion: { tr: "Özyineleme", en: "Recursion" },
  scope: { tr: "Kapsam ve Ömür", en: "Scope and Lifetime" },
  pointers: { tr: "İşaretçiler (Pointers)", en: "Pointers" },
  structs: { tr: "Yapılar (Struct)", en: "Structs" },
  memory: { tr: "Dinamik Bellek", en: "Dynamic Memory" },
  bitwise: { tr: "Bit Düzeyi İşlemler", en: "Bitwise Operations" }
};

// Yalnızca doğrulama aracının ihtiyaç duyduğu alanlar tarayıcıya gönderilmez.
const CHECK_ONLY = ["expect", "check", "fix", "stdin"];

// Kimliğe bağlı sıralama: her derlemede aynı sonuç çıkar, gereksiz git farkı oluşmaz.
function shuffleById(q) {
  const order = q.options
    .map((_, i) => ({ i, key: crypto.createHash("sha256").update(`${q.id}:${i}`).digest("hex") }))
    .sort((a, b) => (a.key < b.key ? -1 : 1))
    .map((x) => x.i);
  const { options, explanation, ...rest } = q;
  return { ...rest, options: order.map((i) => options[i]), answer: order.indexOf(0), explanation };
}

function validate(q, seen) {
  const fail = (msg) => { throw new Error(`${q.id || "?"}: ${msg}`); };
  if (!q.id || seen.has(q.id)) fail("kimlik eksik veya tekrar ediyor");
  seen.add(q.id);
  if (!TOPICS[q.topic]) fail(`bilinmeyen konu: ${q.topic}`);
  if (!q.code) fail("kod yok");
  if (q.options.length !== 4) fail("4 şık olmalı");
  if (new Set(q.options.map((o) => JSON.stringify(o))).size !== 4) fail("aynı şık iki kez yazılmış");
  if (!q.explanation.tr || !q.explanation.en) fail("açıklama eksik");
  if (q.kind === "fill" && !q.code.includes("___")) fail("boşluk (___) yok");
  if (q.question && (!q.question.tr || !q.question.en)) fail("soru metni iki dilde olmalı");
}

function loadBank(prefix) {
  const seen = new Set();
  const bank = {};
  DIFFICULTIES.forEach((level) => {
    const list = require(`./bank/${prefix}${level}`);
    list.forEach((q) => validate(q, seen));
    bank[level] = list.map(shuffleById);
    console.log(`${prefix || "quiz_"}${level}: ${list.length} soru`);
  });
  return bank;
}

const slim = (bank) => JSON.stringify(bank, (k, v) => (CHECK_ONLY.includes(k) ? undefined : v), 1);
const write = (name, content) => fs.writeFileSync(path.join(ROOT, name), content, "utf8");

const quiz = loadBank("");
const debug = loadBank("debug_");

write("questions.json", JSON.stringify({ topics: TOPICS, difficulties: DIFFICULTIES, questions: quiz }, null, 2) + "\n");
write("debug_questions.json", JSON.stringify({ difficulties: DIFFICULTIES, questions: debug }, null, 2) + "\n");
write("questions.js", `// builder/build_all.js üretir, elle düzenleme.
const TOPICS = ${JSON.stringify(TOPICS, null, 1)};

const QUESTIONS = ${slim(quiz)};

if (typeof window !== "undefined") {
  window.TOPICS = TOPICS;
  window.QUESTIONS = QUESTIONS;
}
`);
write("debug_questions.js", `// builder/build_all.js üretir, elle düzenleme.
const DEBUG_QUESTIONS = ${slim(debug)};

if (typeof window !== "undefined") {
  window.DEBUG_QUESTIONS = DEBUG_QUESTIONS;
}
`);

// Service worker önbellek adı, dosyaların içeriğinden türetilir. Herhangi bir dosya
// değişince kullanıcılar yeni sürümün tamamını birlikte alır.
const swPath = path.join(ROOT, "sw.js");
const sw = fs.readFileSync(swPath, "utf8");
const assets = [...sw.matchAll(/"\.\/([^"]+)"/g)].map((m) => m[1]);
const hash = crypto.createHash("sha256");
assets.forEach((name) => hash.update(name).update(fs.readFileSync(path.join(ROOT, name))));
const version = `arenac-${hash.digest("hex").slice(0, 12)}`;
fs.writeFileSync(swPath, sw.replace(/const CACHE = "[^"]*";/, `const CACHE = "${version}";`), "utf8");
console.log(`Hazır. Önbellek sürümü: ${version}`);
