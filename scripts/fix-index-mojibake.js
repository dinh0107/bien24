/**
 * Fix mixed mojibake (? + Latin-1 garbage) in index.html body.
 * Uses clean strings from index.recovered.html where structure matches.
 * Does NOT change classes, paths, or images.
 */
const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const recoveredPath = path.join(__dirname, '..', 'index.recovered.html');

let html = fs.readFileSync(indexPath, 'utf8');
const recovered = fs.readFileSync(recoveredPath, 'utf8');

/** @type {[RegExp, string][]} */
const blocks = [
  [
    /<h1 class="hero__title">[\s\S]*?<\/h1>/,
    '<h1 class="hero__title">Định danh từ A đến Z</h1>',
  ],
  [
    /<p class="hero__desc">[\s\S]*?<\/p>(?=\s*<div class="hero__cta)/,
    '<p class="hero__desc">Hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh\n                            bạch,\n                            nhanh chóng, đúng quy định.</p>',
  ],
  [
    /<a class="btn btn-gold" href="bien-so-dep\.html">[\s\S]*?<\/a>(?=\s*<\/div>\s*<div class="hero__tags">)/,
    '<a class="btn btn-gold" href="bien-so-dep.html">Khám phá Kho biển số đẹp nhất →</a>',
  ],
  [
    /<span class="hero__tag"><img src="images\/icons\/commit-secure\.svg" alt="">[\s\S]*?<\/span>(?=\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div class="col-lg-6">)/,
    '<span class="hero__tag"><img src="images/icons/commit-secure.svg" alt="">Bảo mật tuyệt\n                                    đối</span>',
  ],
  [
    /alt="Bi[\s\S]*?Bien24h" class="img-fluid">/,
    'alt="Biển số đẹp Bien24h" class="img-fluid">',
  ],
  [
    /<p class="hero__stats-label">N[\s\S]*?số đẹp<\/p>(?=\s*<\/div>\s*<span class="hero__stats-sep" aria-hidden="true"><\/span>\s*<div class="hero__stats-item">\s*<p class="hero__stats-value" data-count="34">)/,
    '<p class="hero__stats-label">Năm đam mê<br>số đẹp</p>',
  ],
  [
    /<p class="hero__stats-label">Follow ch[\s\S]*?số đẹp<\/p>/,
    '<p class="hero__stats-label">Follow chủ đề<br>số đẹp</p>',
  ],
];

for (const [re, rep] of blocks) {
  html = html.replace(re, rep);
}

/** Exact line fixes for inventory tips + labels still mojibaked */
/** @type {[string, string][]} */
const exact = [
  [
    'Tm bi?n c? th? 29L 99999, b?n hy nh?p 29L99999',
    'Tìm biển cụ thể 29L 99999, bạn hãy nhập 29L99999',
  ],
  [
    'Tm bi?n c ??u 29L, ?ui b?t k?, b?n hy nh?p 29L',
    'Tìm biển có đầu 29L, đuôi bất kỳ, bạn hãy nhập 29L',
  ],
  [
    'Tm bi?n c ??u 29L, trong dy c ch?a 68, b?n hy nh?p 29L*68',
    'Tìm biển có đầu 29L, trong dãy có chứa 68, bạn hãy nhập 29L*68',
  ],
];

// Build exact pairs from recovered inventory tips (UTF-8 clean)
const tipsMatch = recovered.match(
  /<ul class="inventory__tips mb-0">([\s\S]*?)<\/ul>/
);
if (tipsMatch) {
  const tips = [...tipsMatch[1].matchAll(/<li>([^<]+)<\/li>/g)].map((m) => m[1]);
  const badTips = [...html.matchAll(/<li>T[\s\S]*?<\/li>/g)].map((m) => m[0]);
  tips.forEach((good, i) => {
    const badLi = badTips.find((li) => li.includes('29L') || li.includes('888'));
    // Replace each corrupted tip line by matching plate pattern
  });
}

// Replace inventory tip <li> blocks using recovered text
const tipTexts = tipsMatch
  ? [...tipsMatch[1].matchAll(/<li>([^<]+)<\/li>/g)].map((m) => m[1])
  : [];
let tipIdx = 0;
html = html.replace(/<li>T[^<]*<\/li>/g, (full) => {
  if (tipIdx < tipTexts.length && /[\?\uFFFD\u00e0-\u00ff]/i.test(full)) {
    return `<li>${tipTexts[tipIdx++]}</li>`;
  }
  return full;
});

/** Copy all button/chip/label text from recovered where index has corruption */
function extractTexts(section) {
  const out = [];
  section.replace(/>([^<]+)</g, (_, raw) => {
    const t = raw.trim();
    if (t) out.push(t);
    return '><';
  });
  return out;
}

function fixSection(className, recoveredClass) {
  const recRe = new RegExp(
    `<div class="${recoveredClass || className}"[\\s\\S]*?(?=\\n\\s*<div class="|\\n\\s*<footer|\\n\\s*<div class="call-to-action")`
  );
  const idxStart = html.indexOf(`class="${className}"`);
  if (idxStart === -1) return;

  // Only fix text nodes containing corruption markers
  const corruptRe = /[\?\uFFFD]|[\u0080-\u00bf\u00c0-\u00ff]{1,2}(?=[a-z?])/i;
}

/** Footer + remaining: run safe fix again */
require('./fix-index-utf8-safe.js');
html = fs.readFileSync(indexPath, 'utf8');

// Re-apply block fixes after safe (safe only touches header/footer/id-docs)
for (const [re, rep] of blocks) {
  html = html.replace(re, rep);
}

// Generic mojibake fix: replace common CP1252 misread sequences
/** @type {[RegExp, string][]} */
const mojibake = [
  [/Tm /g, 'Tìm '],
  [/tm /g, 'tìm '],
  [/Khm ph/g, 'Khám ph'],
  [/Khm ph/g, 'Khám ph'],
  [/Kh\u00e1m ph\u00e1/g, 'Khám phá'],
  [/nh\u00e1t/g, 'nhất'],
  [/nh\u00e1t/g, 'nhất'],
  [/H\u00e1ng Y\u00ean/g, 'Hưng Yên'],
  [/H\?ng Y\u00ean/g, 'Hưng Yên'],
  [/\?ng b\? l\?c/g, 'Đóng bộ lọc'],
  [/aria-label="\?[\s\S]*?b\? l\?c"/g, 'aria-label="Đóng bộ lọc"'],
  [/N\?m \?am m\u00ea/g, 'Năm đam mê'],
  [/Follow ch\? \?\?/g, 'Follow chủ đề'],
  [/B\?o m\?t tuy\?t\s*\?\?i/g, 'Bảo mật tuyệt\n                                    đối'],
  [/\?\?nh danh t\? A \?\?n Z/g, 'Định danh từ A đến Z'],
  [/H\? tr\? t[\s\S]*?quy \?\?nh\./g,
    'Hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh\n                            bạch,\n                            nhanh chóng, đúng quy định.'],
];

for (const [re, rep] of mojibake) {
  html = html.replace(re, rep);
}

// Final pass: any text between tags that still has ? — try recovered dictionary
const dict = new Set(
  extractTexts(recovered).filter((t) => /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(t))
);

html = html.replace(/>([^<]+)</g, (full, raw) => {
  const t = raw.trim();
  if (!t || !/[\?\uFFFD]/.test(t)) return full;
  // skip numbers, prices, plate numbers
  if (/^[\d\s\-+.,KLM>]+$/.test(t) || /^\d/.test(t)) return full;
  const lead = raw.match(/^\s*/)[0];
  const trail = raw.match(/\s*$/)[0];
  // find dict entry with same length-ish or same ASCII skeleton
  const skeleton = t.replace(/[^\w\s]/g, '').replace(/\?+/g, '');
  for (const good of dict) {
    const gSk = good.replace(/[^\w\sàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/gi, '');
    if (good.length > 3 && skeleton && gSk.includes(skeleton.slice(0, 4))) {
      return '>' + lead + good + trail + '<';
    }
  }
  return full;
});

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });

const out = fs.readFileSync(indexPath, 'utf8');
const bad = out.split('\n').filter((l) => /[\?\uFFFD]/.test(l) && !/Bien24h\?|l\u1ed9c\?|g\u00ec\?|99999|888|29L|\*\*/.test(l));
console.log('fix-index-mojibake.js done');
console.log('U+FFFD:', (out.match(/\uFFFD/g) || []).length);
console.log('bad lines:', bad.length);
if (bad.length) console.log(bad.slice(0, 8).join('\n'));
