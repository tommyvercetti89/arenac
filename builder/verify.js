const fs = require('fs');
const path = require('path');
const vm = require('vm');

const baseDir = path.resolve(__dirname, '..') + path.sep;

console.log('--- 1. Testing questions.js ---');
const qJs = fs.readFileSync(baseDir + 'questions.js', 'utf8');
const qContext = {};
qContext.window = qContext;
vm.createContext(qContext);
vm.runInContext(qJs, qContext);
console.log('QUESTIONS difficulties:', Object.keys(qContext.QUESTIONS));
console.log('TOPICS count:', Object.keys(qContext.TOPICS).length);

console.log('--- 2. Testing debug_questions.js ---');
const dqJs = fs.readFileSync(baseDir + 'debug_questions.js', 'utf8');
const dqContext = {};
dqContext.window = dqContext;
vm.createContext(dqContext);
vm.runInContext(dqJs, dqContext);
console.log('DEBUG_QUESTIONS difficulties:', Object.keys(dqContext.DEBUG_QUESTIONS));

console.log('--- 3. Testing questions.json ---');
const qJson = JSON.parse(fs.readFileSync(baseDir + 'questions.json', 'utf8'));
console.log('JSON questions count:', Object.values(qJson.questions).reduce((a, b) => a + b.length, 0));

console.log('--- 4. Testing debug_questions.json ---');
const dqJson = JSON.parse(fs.readFileSync(baseDir + 'debug_questions.json', 'utf8'));
console.log('JSON debug questions count:', Object.values(dqJson.questions).reduce((a, b) => a + b.length, 0));

console.log('--- 5. Testing manifest.webmanifest ---');
const manifest = JSON.parse(fs.readFileSync(baseDir + 'manifest.webmanifest', 'utf8'));
console.log('Manifest name:', manifest.name);

console.log('--- 6. Testing sw.js syntax ---');
const swJs = fs.readFileSync(baseDir + 'sw.js', 'utf8');
new vm.Script(swJs);
console.log('sw.js valid syntax!');

console.log('--- 7. Testing app.js syntax ---');
const appJs = fs.readFileSync(baseDir + 'app.js', 'utf8');
new vm.Script(appJs);
console.log('app.js valid syntax!');

console.log('--- 8. Testing image files ---');
const pngFiles = ['favicon.png', 'icon-192.png', 'icon-512.png', 'arena.png'];
pngFiles.forEach(f => {
  const buf = fs.readFileSync(baseDir + f);
  const isPng = buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]));
  console.log(f, 'Size:', buf.length, 'Valid PNG header:', isPng);
  if (!isPng) throw new Error('Invalid PNG: ' + f);
});

console.log('--- 9. Checking all IDs in index.html against app.js ---');
const html = fs.readFileSync(baseDir + 'index.html', 'utf8');
const idMatches = [...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
console.log('Found IDs in index.html:', idMatches.length);

const appJsMatches = [...appJs.matchAll(/document\.getElementById\("([^"]+)"\)/g)].map(m => m[1]);
console.log('IDs accessed in app.js:', appJsMatches.length);
appJsMatches.forEach(id => {
  if (!idMatches.includes(id)) {
    console.error('MISSING ID IN HTML:', id);
    process.exit(1);
  }
});

console.log('--- 10. Validating style.css brace pairing and syntax ---');
const css = fs.readFileSync(baseDir + 'style.css', 'utf8');
let depth = 0;
let blockStack = [];
const lines = css.split('\n');
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  for (let j = 0; j < line.length; j++) {
    const c = line[j];
    if (c === '{') {
      depth++;
      blockStack.push({ line: i + 1, text: line.trim() });
    }
    if (c === '}') {
      depth--;
      blockStack.pop();
    }
  }
}
if (depth !== 0) {
  console.error('CSS BRACE IMBALANCE ERROR! Depth:', depth, 'Stack:', blockStack);
  process.exit(1);
}
console.log('style.css brace pairing valid! Total lines:', lines.length);

console.log('--- 11. Checking offline assets and external hosts ---');
const assets = [...swJs.matchAll(/"\.\/([^"]+)"/g)].map(m => m[1]);
assets.forEach(name => {
  if (!fs.existsSync(baseDir + name)) throw new Error('sw.js lists a missing file: ' + name);
});
[...css.matchAll(/url\("([^"]+)"\)/g)].forEach(([, name]) => {
  if (!assets.includes(name)) throw new Error('style.css uses a file that sw.js does not cache: ' + name);
});
[['index.html', html], ['style.css', css], ['app.js', appJs]].forEach(([name, text]) => {
  const hosts = [...text.matchAll(/(?:src|href)="https?:\/\/[^"]+"|url\(["']?https?:[^)]+\)|@import/g)].map(m => m[0]);
  const loaded = hosts.filter(h => !h.startsWith('href="https://github.com'));
  if (loaded.length) throw new Error(name + ' loads from another host: ' + loaded.join(', '));
});
console.log('Offline assets:', assets.length);

console.log('\nStructure checks passed. Run tools/verify_answers.py to check the answers.');
