/**
 * One-shot UTF-8 repair for index.html
 * Run: node scripts/repair-index-utf8.js
 */
const fs = require('fs');
const path = require('path');

const scripts = [
  'fix-index-utf8-safe.js',
  'fix-index-final-utf8.js',
  'fix-index-phrases.js',
  'fix-index-footer.js',
];

for (const name of scripts) {
  const full = path.join(__dirname, name);
  delete require.cache[require.resolve(full)];
  require(full);
}

const indexPath = path.join(__dirname, '..', 'index.html');
const out = fs.readFileSync(indexPath, 'utf8');
const badLines = out
  .split('\n')
  .filter((l) => /[\?\uFFFD]/.test(l) && !/(99999|888|29L|\*68|Bien24h\?|lộc\?|gì\?|tài lộc\?)/.test(l));

console.log('repair-index-utf8.js complete');
console.log('Title OK:', out.includes('Định danh từ A đến Z'));
console.log('Giỏ hàng OK:', out.includes('Giỏ hàng (2)'));
console.log('U+FFFD:', (out.match(/\uFFFD/g) || []).length);
console.log('encoding bad lines:', badLines.length);
