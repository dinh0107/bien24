/**
 * Full UTF-8 repair for index.html body text.
 * Keeps HTML structure, classes, paths, images unchanged.
 * Run: node scripts/fix-index-full-utf8.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const indexPath = path.join(root, 'index.html');
const recoveredPath = path.join(root, 'index.recovered.html');
const refNavPath = path.join(root, 'gioi-thieu.html');

delete require.cache[require.resolve(path.join(__dirname, 'fix-index-utf8-safe.js'))];
require(path.join(__dirname, 'fix-index-utf8-safe.js'));

let html = fs.readFileSync(indexPath, 'utf8');
const sources = [
  fs.readFileSync(recoveredPath, 'utf8'),
  fs.readFileSync(refNavPath, 'utf8'),
  fs.readFileSync(path.join(root, 'chi-tiet-san-pham.html'), 'utf8'),
  fs.readFileSync(path.join(root, 'bien-so-dep.html'), 'utf8'),
];

function skeleton(t) {
  return t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w]/g, '')
    .replace(/\?/g, '');
}

function isCorrupt(t) {
  if (/[\?\uFFFD]/.test(t)) return true;
  if (/[\u0080-\u00ff]/.test(t) && !/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ–—→]/i.test(t)) {
    return true;
  }
  return false;
}

function isSkippable(t) {
  if (/^[\d\s\-+.,KLM>*]+$/.test(t)) return true;
  if (/^\d/.test(t) && !/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(t)) return true;
  if (/^29[A-Z]|888|99999|\*68/.test(t)) return true;
  return false;
}

/** @type {Map<string, string>} */
const dict = new Map();

function addToDict(text) {
  const s = skeleton(text);
  if (s.length < 2) return;
  if (!dict.has(s) || text.length > dict.get(s).length) {
    dict.set(s, text);
  }
}

sources.forEach((src) => {
  src.replace(/>([^<]+)</g, (_, raw) => {
    const t = raw.trim();
    if (t && !isSkippable(t) && !isCorrupt(t)) addToDict(t);
    return '><';
  });
});

/** Short / ambiguous strings — exact corrupted → clean */
/** @type {[string, string][]} */
const exactPairs = [
  ['Minh b?ch, Nhanh g?n, Chu?n ph\u00e1p l\u00fd', 'Minh b\u1ea1ch, Nhanh g\u1ecdn, Chu\u1ea9n ph\u00e1p l\u00fd'],
  ['Minh b?ch ph\u00e1p\n                                    l\u00fd', 'Minh b\u1ea1ch ph\u00e1p\n                                    l\u00fd'],
  ['Sang t\u00ean trong\n                                    ng\u00e0y', 'Sang t\u00ean trong\n                                    ng\u00e0y'],
  ['Gi\u00e1 g?c t?n\n                                    kho', 'Gi\u00e1 g\u1ed1c t\u1eadn\n                                    kho'],
  ['N?m ?am m\u00ea', 'N\u0103m \u0111am m\u00ea'],
  ['s? ??p', 's\u1ed1 \u0111\u1eb9p'],
  ['T?nh th\u00e0nh', 'T\u1ec9nh th\u00e0nh'],
  ['Follow ch? ??', 'Follow ch\u1ee7 \u0111\u1ec1'],
  ['Kho bi?n s? ??p m?i nh?t h\u00f4m nay', 'Kho bi\u1ec3n s\u1ed1 \u0111\u1eb9p m\u1edbi nh\u1ea5t h\u00f4m nay'],
  ['Nh?p bi\u1ec3n s? c?n t\u00ecm...', 'Nh\u1eadp bi\u1ec3n s\u1ed1 c\u1ea7n t\u00ecm...'],
  ['T\u00ecm ki?m', 'T\u00ecm ki\u1ebfm'],
  ['B? l?c', 'B\u1ed9 l\u1ecdc'],
  ['Lo?i xe:', 'Lo\u1ea1i xe:'],
  ['T?t c?', 'T\u1ea5t c\u1ea3'],
  ['Xe \u00f4 t\u00f4', 'Xe \u00f4 t\u00f4'],
  ['Xe m\u00e1y', 'Xe m\u00e1y'],
  ['T?nh/Th\u00e0nh:', 'T\u1ec9nh/Th\u00e0nh:'],
  ['H\u00e0 N?i', 'H\u00e0 N\u1ed9i'],
  ['H?i Ph\u00f2ng', 'H\u1ea3i Ph\u00f2ng'],
  ['H?ng Y\u00ean', 'H\u01b0ng Y\u00ean'],
  ['L\u00e0o Cai', 'L\u00e0o Cai'],
  ['??nh d?ng:', '\u0110\u1ecbnh d\u1ea1ng:'],
  ['T? qu\u00fd', 'T\u1ee9 qu\u00fd'],
  ['Ng? qu\u00fd', 'Ng\u0169 qu\u00fd'],
  ['L?c qu\u00fd', 'L\u1ed9c qu\u00fd'],
  ['H?p m?nh:', 'H\u1ee3p m\u1ec7nh:'],
  ['Gi\u00e1:', 'Gi\u00e1:'],
  ['Tr\u00ean 500tr', 'Tr\u00ean 500tr'],
  ['4 n\u00fat', '4 n\u00fat'],
  ['C\u00e1 nh\u00e2n', 'C\u00e1 nh\u00e2n'],
  ['Doanh nghi?p', 'Doanh nghi\u1ec7p'],
  ['B\u00e0n giao bi?n s?', 'B\u00e0n giao bi\u1ec3n s\u1ed1'],
  ['Tu?n Sim', 'Tu\u1ea5n Sim'],
  ['N?m h\u00e0nh tr\u00ecnh', 'N\u0103m h\u00e0nh tr\u00ecnh'],
  ['Kh\u00e1ch h\u00e0ng h\u00e0i l\u00f2ng', 'Kh\u00e1ch h\u00e0ng h\u00e0i l\u00f2ng'],
  ['D?ch v?', 'D\u1ecbch v\u1ee5'],
  ['H? tr? chuy\u00ean nghi?p', 'H\u1ed7 tr\u1ee3 chuy\u00ean nghi\u1ec7p'],
  ['H? tr? ??u gi\u00e1 bi\u1ec3n s?', 'H\u1ed7 tr\u1ee3 \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1'],
  ['D\u00e2n Tr\u00ed', 'D\u00e2n Tr\u00ed'],
  ['Thanh Ni\u00ean', 'Thanh Ni\u00ean'],
  ['10.450.000 ?', '10.450.000 \u20ab'],
  ['alt="D\u00e2n Tr\u00ed"', 'alt="D\u00e2n Tr\u00ed"'],
  ['alt="Thanh Ni\u00ean"', 'alt="Thanh Ni\u00ean"'],
  ['alt="Th\u00eam v\u00e0o gi\u1ecf"', 'alt="Th\u00eam v\u00e0o gi\u1ecf"'],
  ['<button class="chip" type="button">Th?</button>', '<button class="chip" type="button">Th\u1ed5</button>'],
  ['<button class="chip" type="button">M?c</button>', '<button class="chip" type="button">M\u1ed9c</button>'],
  ['<button class="chip" type="button">H?a</button>', '<button class="chip" type="button">H\u1ecfa</button>'],
  ['<button class="chip" type="button">Th?y</button>', '<button class="chip" type="button">Th\u1ee7y</button>'],
  ['D??i 50 tri?u', 'D\u01b0\u1edbi 50 tri\u1ec7u'],
  ['50 tri?u &gt; 100 tri?u', '50 tri\u1ec7u &gt; 100 tri\u1ec7u'],
];

exactPairs.sort((a, b) => b[0].length - a[0].length);
for (const [from, to] of exactPairs) {
  if (html.includes(from)) html = html.split(from).join(to);
}

const bodyStart = html.indexOf('<body>');
const bodyEnd = html.indexOf('</body>');
if (bodyStart === -1 || bodyEnd === -1) {
  console.error('No body tag');
  process.exit(1);
}

const before = html.slice(0, bodyStart);
const body = html.slice(bodyStart, bodyEnd + 7);
const after = html.slice(bodyEnd + 7);

const fixedBody = body.replace(/>([^<]+)</g, (full, raw) => {
  const t = raw.trim();
  if (!t || isSkippable(t) || !isCorrupt(t)) return full;

  const s = skeleton(t);
  if (dict.has(s)) {
    const good = dict.get(s);
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return '>' + lead + good + trail + '<';
  }

  // Partial skeleton: longest dict key contained in skeleton
  let best = null;
  let bestLen = 0;
  for (const [key, val] of dict) {
    if (key.length >= 4 && s.includes(key) && key.length > bestLen) {
      best = val;
      bestLen = key.length;
    }
  }
  if (best && bestLen >= s.length * 0.6) {
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return '>' + lead + best + trail + '<';
  }

  return full;
});

html = before + fixedBody + after;

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });

// Block-level fixes from sections script
delete require.cache[require.resolve(path.join(__dirname, 'fix-index-sections.js'))];
require(path.join(__dirname, 'fix-index-sections.js'));

html = fs.readFileSync(indexPath, 'utf8');

// Remaining multi-line blocks
/** @type {[RegExp, string][]} */
const blockFixes = [
  [
    /<p class="process__step-desc">Kh[\s\S]*?bi?n m?i\.<\/p>/,
    '<p class="process__step-desc">Kh\u00e1ch thanh to\u00e1n ph\u1ea7n c\u00f2n l\u1ea1i v\u00e0 t\u1ef1 ra c\u01a1 quan c\u00f4ng an c\u1eadp\n                                nh\u1eadt bi\u1ec3n m\u1edbi.</p>',
  ],
  [
    /<p class="service-card__desc">[\s\S]*?nh?t\.<\/p>(?=\s*<\/article>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div class="tools">)/,
    `<p class="service-card__desc">\u0110\u1ea1i di\u1ec7n tham gia \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc. T\u01b0 v\u1ea5n chi\u1ebfn l\u01b0\u1ee3c tr\u1ea3
                            gi\u00e1 \u0111\u1ec3 s\u1edf h\u1eefu bi\u1ec3n \u0111\u1eb9p v\u1edbi ng\u00e2n s\u00e1ch t\u1ed1i \u01b0u nh\u1ea5t.</p>`,
  ],
  [
    /<a class="btn btn-gold" href="bien-so-dep\.html">Kh[\s\S]*?<\/a>(?=\s*<\/div>\s*<\/div>\s*<div class="process">)/,
    '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192</a>',
  ],
  [
    /<p class="plate-card__meta">[\s\S]*?<\/p>/g,
    (m) => (isCorrupt(m) ? '<p class="plate-card__meta">\u00d4 t\u00f4 con (H\u00e0 N\u1ed9i)</p>' : m),
  ],
  [
    /<h3 class="plate-card__number">Bi?n Ng[\s\S]*?<\/h3>/,
    '<h3 class="plate-card__number">Bi\u1ec3n Ng\u0169 Qu\u00fd 8</h3>',
  ],
  [
    /<div class="expert__bio">[\s\S]*?<\/div>(?=\s*<a class="btn btn-gold")/,
    `<div class="expert__bio">
                                <p>Mr. Tu\u1ea5n SIM c\u00f3 17 n\u0103m kinh nghi\u1ec7m v\u00e0 \u0111am m\u00ea ch\u00e1y b\u1ecfng trong l\u0129nh v\u1ef1c SIM s\u1ed1 \u0111\u1eb9p, l\u00e0
                                    ng\u01b0\u1eddi
                                    s\u00e1ng l\u1eadp c\u1ee7a th\u01b0\u01a1ng hi\u1ec7u Sim24h uy t\u00edn.</p>
                                <p>Thu\u1eadn d\u00f2ng theo ni\u1ec1m \u0111am m\u00ea \u1ea5y, th\u1ea5u hi\u1ec3u gi\u00e1 tr\u1ecb c\u1ee7a nh\u1eefng con s\u1ed1 mang l\u1ea1i s\u1ef1 th\u00e0nh
                                    v\u01b0\u1ee3ng,
                                    anh Tu\u1ea5n SIM \u0111\u00e3 m\u1edf r\u1ed9ng th\u00eam l\u0129nh v\u1ef1c bi\u1ec3n s\u1ed1 \u0111\u1eb9p v\u1edbi th\u01b0\u01a1ng hi\u1ec7u Bi\u1ec3n 24h. M\u1ee5c ti\u00eau
                                    c\u1ee7a
                                    ch\u00fang t\u00f4i l\u00e0 ph\u1ee5c v\u1ee5 v\u00e0 mang \u0111\u1ebfn gi\u00e1 tr\u1ecb \u0111\u00edch th\u1ee5c cho t\u1ea5t c\u1ea3 kh\u00e1ch h\u00e0ng c\u00f3 chung
                                    ni\u1ec1m \u0111am
                                    m\u00ea v\u1edbi nh\u1eefng con s\u1ed1 \u0111\u1ec9nh c\u1ea5p.</p>
                            </div>`,
  ],
  [
    /<p class="review-card__quote">"[\s\S]*?"<\/p>/g,
    (m, offset, str) => {
      if (!isCorrupt(m)) return m;
      const idx = (str.slice(0, offset).match(/review-card__quote/g) || []).length;
      const quotes = [
        '"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."',
        '"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."',
        '"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."',
        '"T\u01b0 v\u1ea5n nhi\u1ec7t t\u00ecnh, minh b\u1ea1ch ph\u00e1p l\u00fd, giao bi\u1ec3n \u0111\u00fang h\u1ea1n."',
      ];
      return `<p class="review-card__quote">${quotes[idx] || quotes[0]}</p>`;
    },
  ],
  [
    /<p class="review-card__author">Anh [^<]*<\/p>/g,
    (m, offset, str) => {
      if (!isCorrupt(m)) return m;
      const authors = [
        'Anh Nguy\u1ec5n M\u1ea1nh H\u00f9ng, H\u00e0 N\u1ed9i',
        'Ch\u1ecb Tr\u1ea7n Thu H\u00e0, TP.HCM',
        'Anh L\u00ea V\u0103n Nam, \u0110\u00e0 N\u1eb5ng',
        'Anh Ph\u1ea1m Qu\u1ed1c B\u1ea3o, H\u1ea3i Ph\u00f2ng',
      ];
      const idx = (str.slice(0, offset).match(/review-card__author/g) || []).length;
      return `<p class="review-card__author">${authors[idx] || authors[0]}</p>`;
    },
  ],
];

for (const [re, rep] of blockFixes) {
  html = html.replace(re, rep);
}

const cta = `    <div class="call-to-action">
        <a href="#" class="call-to-action-icon call-to-action__item--backtop" aria-label="L\u00ean \u0111\u1ea7u trang">
            <img src="images/icons/back-to-top.svg" alt="">
        </a>
        <a href="gio-hang.html" class="call-to-action-icon call-to-action__item--cart" aria-label="Gi\u1ecf h\u00e0ng">
            <img src="images/menu/cart.svg" alt="">
            <span class="call-to-action__cart-count">2</span>
        </a>
        <a href="#" aria-label="Zalo">
            <img src="images/icons/zalo.svg" alt="">
        </a>
        <a href="tel:0586888888" aria-label="G\u1ecdi \u0111i\u1ec7n">
            <img src="images/icons/phone-copy.svg" alt="">
        </a>
        <a href="#" aria-label="Messenger">
            <img src="images/icons/mess.svg" alt="">
        </a>
    </div>`;
html = html.replace(/    <div class="call-to-action">[\s\S]*?    <\/div>(?=\n    <script)/, cta);

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });

const out = fs.readFileSync(indexPath, 'utf8');
const badLines = out
  .split('\n')
  .filter((l) => /[\?\uFFFD]/.test(l) && !/(99999|888|29L|\*68|Bien24h\?)/.test(l));

console.log('fix-index-full-utf8.js done');
console.log('Title OK:', out.includes('\u0110\u1ecbnh danh t\u1eeb A \u0111\u1ebfn Z'));
console.log('Gi\u1ecf h\u00e0ng OK:', out.includes('Gi\u1ecf h\u00e0ng (2)'));
console.log('U+FFFD:', (out.match(/\uFFFD/g) || []).length);
console.log('bad lines:', badLines.length);
if (badLines.length > 0 && badLines.length <= 25) {
  badLines.forEach((l) => console.log(' ', l.trim().slice(0, 100)));
}
