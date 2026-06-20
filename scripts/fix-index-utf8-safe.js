/**
 * Safe UTF-8 repair for index.html:
 * - Splice header from gioi-thieu.html (UTF-8 clean)
 * - Fix <head> title/meta
 * - Transplant id-docs text from chi-tiet-san-pham.html
 * - Fix footer contact + copyright blocks
 * Always writes UTF-8. Does NOT touch classes/paths/images.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const indexPath = path.join(root, 'index.html');
const refNavPath = path.join(root, 'gioi-thieu.html');
const refDocsPath = path.join(root, 'chi-tiet-san-pham.html');

let html = fs.readFileSync(indexPath, 'utf8');
const refNav = fs.readFileSync(refNavPath, 'utf8');
const refDocs = fs.readFileSync(refDocsPath, 'utf8');

// --- Head ---
html = html.replace(
  /<title>[\s\S]*?<\/title>/,
  '<title>Bien24h \u2013 \u0110\u1ecbnh danh t\u1eeb A \u0111\u1ebfn Z | Bi\u1ec3n s\u1ed1 \u0111\u1eb9p</title>'
);
html = html.replace(
  /<meta name="description"\s+content="[^"]*">/,
  '<meta name="description"\n        content="Bien24h h\u1ed7 tr\u1ee3 t\u00ecm bi\u1ec3n theo y\u00eau c\u1ea7u v\u00e0 t\u01b0 v\u1ea5n th\u1ee7 t\u1ee5c ph\u00e1p l\u00fd tr\u1ecdn g\u00f3i \u2013 minh b\u1ea1ch, nhanh ch\u00f3ng, \u0111\u00fang quy \u0111\u1ecbnh.">'
);

// --- Header (topbar + nav) from reference ---
const navBlock = refNav.match(/\s*<div class="topbar[\s\S]*?<\/header>/);
if (navBlock) {
  let header = navBlock[0].trimStart();
  header = header.replace(
    '<header class="site-header navbar navbar-expand-lg">',
    '<header class="site-header site-header--home navbar navbar-expand-lg">'
  );
  header = header.replace(/^\s*/, '    ');
  html = html.replace(/\s*<div class="topbar[\s\S]*?<\/header>/, '\n' + header);
}

// --- id-docs: copy text nodes from chi-tiet-san-pham ---
function collectTexts(section) {
  const out = [];
  section.replace(/>([^<]+)</g, (_, raw) => {
    const t = raw.trim();
    if (t && !/^\d+$/.test(t)) out.push(t);
    return '><';
  });
  return out;
}

function applyTexts(section, texts) {
  let i = 0;
  return section.replace(/>([^<]+)</g, (full, raw) => {
    const t = raw.trim();
    if (!t || /^\d+$/.test(t)) return full;
    const bad = /[?\uFFFD]/.test(t);
    if (bad && texts[i] !== undefined) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      i++;
      return '>' + lead + texts[i - 1] + trail + '<';
    }
    if (texts[i] === t) i++;
    return full;
  });
}

const docsRefMatch = refDocs.match(/<div class="id-docs"[\s\S]*?(?=\n\s*<div class="services-banner">|\n\s*<\/div>\s*\n\s*<footer)/);
const docsIdxStart = html.indexOf('<div class="id-docs"');
const docsIdxEnd = html.indexOf('<div class="services-banner">', docsIdxStart);
if (docsRefMatch && docsIdxStart !== -1 && docsIdxEnd !== -1) {
  const refTexts = collectTexts(docsRefMatch[0]);
  let block = html.slice(docsIdxStart, docsIdxEnd);
  block = applyTexts(block, refTexts);
  html = html.slice(0, docsIdxStart) + block + html.slice(docsIdxEnd);
}

// --- Footer: contact + bottom (index-specific columns fixed by text passes) ---
const footerFixes = [
  [
    /<p class="site-footer__contact-item"><img src="images\/icons\/dot.svg" alt="">CS1:[\s\S]*?H[\s\S]*?N[\s\S]*?i<\/p>/,
    '<p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">CS1: S\u1ed1 20, LK4,\n                            Nguy\u1ec5n Tu\u00e2n, Thanh Xu\u00e2n, H\u00e0 N\u1ed9i</p>',
  ],
  [
    /<p class="site-footer__contact-item"><img src="images\/icons\/dot.svg" alt="">813[\s\S]*?Minh<\/p>/,
    '<p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">813 H\u01b0ng Ph\u00fa, P9,\n                            Q8, TP H\u1ed3 Ch\u00ed Minh</p>',
  ],
  [
    /<p class="site-footer__contact-item"><img src="images\/icons\/dot.svg" alt="">88[\s\S]*?N[\s\S]*?i<\/p>/,
    '<p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">88 B\u1eafc S\u01a1n, Ch\u00fac\n                            S\u01a1n, Ch\u01b0\u01a1ng M\u1ef9, H\u00e0 N\u1ed9i</p>',
  ],
  [
    /<img src="images\/footer\/badge-bct.png" alt="[^"]*">/,
    '<img src="images/footer/badge-bct.png" alt="\u0110\u00e3 \u0111\u0103ng k\u00fd B\u1ed9 C\u00f4ng Th\u01b0\u01a1ng">',
  ],
  [
    /<p class="mb-md-0">[^<]*Bien24h\.vn<\/p>/,
    '<p class="mb-md-0">\u00a9 2026 B\u1ea3n quy\u1ec1n thu\u1ed9c v\u1ec1 Bien24h.vn</p>',
  ],
  [
    /<p class="mb-0">Gi[\s\S]*?15\/08\/2023<\/p>/,
    '<p class="mb-0">Gi\u1ea5y \u0110KKD s\u1ed1 0110532180 do S\u1edf KH&amp;\u0110T c\u1ea5p ng\u00e0y 15/08/2023</p>',
  ],
];

for (const [re, rep] of footerFixes) {
  html = html.replace(re, rep);
}

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });
console.log('fix-index-utf8-safe.js done');
