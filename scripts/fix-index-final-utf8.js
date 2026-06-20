/**
 * Final UTF-8 pass: regex + structural splice from index.recovered.html
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const indexPath = path.join(root, 'index.html');
const recoveredPath = path.join(root, 'index.recovered.html');

let html = fs.readFileSync(indexPath, 'utf8');
const recovered = fs.readFileSync(recoveredPath, 'utf8');

const BAD = '[\?\uFFFD]';
const MOJI = '[\uFFFD\u00c0-\u00ff]';

// --- Hero: splice tags + subtitle from recovered ---
const recHero = recovered.match(/<p class="hero__subtitle">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div class="col-lg-6">\s*<div class="hero__visual">/);
const idxHeroStart = html.indexOf('<p class="hero__subtitle">');
const idxHeroEnd = html.indexOf('<div class="col-lg-6">\n                    <div class="hero__visual">', idxHeroStart);
if (recHero && idxHeroStart !== -1 && idxHeroEnd !== -1) {
  let heroBlock = recHero[0]
    .replace('<div class="col-lg-6">\n                    <div class="hero__visual">', '')
    .replace(/commit-fast\.svg/g, 'flash.svg');
  html = html.slice(0, idxHeroStart) + heroBlock + html.slice(idxHeroEnd);
}

// --- Hero stats labels ---
html = html.replace(
  new RegExp(`<p class="hero__stats-label">N${BAD}m ${BAD}am m${MOJI}<br>s${BAD} ${BAD}p<\\/p>`),
  '<p class="hero__stats-label">N\u0103m \u0111am m\u00ea<br>s\u1ed1 \u0111\u1eb9p</p>'
);
html = html.replace(
  new RegExp(`<p class="hero__stats-label">T${BAD}nh th${MOJI}nh<\\/p>`),
  '<p class="hero__stats-label">T\u1ec9nh th\u00e0nh</p>'
);
html = html.replace(
  new RegExp(`<p class="hero__stats-label">Follow ch${BAD} ${BAD}${BAD}<br>s${BAD} ${BAD}p<\\/p>`),
  '<p class="hero__stats-label">Follow ch\u1ee7 \u0111\u1ec1<br>s\u1ed1 \u0111\u1eb9p</p>'
);

// --- Inventory title + search ---
html = html.replace(
  new RegExp(`Kho bi${BAD}n s${BAD} ${BAD}${BAD}p m${BAD}i nh${BAD}t h${MOJI}m nay`),
  'Kho bi\u1ec3n s\u1ed1 \u0111\u1eb9p m\u1edbi nh\u1ea5t h\u00f4m nay'
);
html = html.replace(
  new RegExp(`placeholder="Nh${BAD}p bi${BAD}n s${BAD} c${BAD}n t${MOJI}m\\.\\.\\."`, 'g'),
  'placeholder="Nh\u1eadp bi\u1ec3n s\u1ed1 c\u1ea7n t\u00ecm..."'
);
html = html.replace(
  new RegExp(`aria-label="Nh${BAD}p bi${BAD}n s${BAD} c${BAD}n t${MOJI}m\\.\\.\\."`, 'g'),
  'aria-label="Nh\u1eadp bi\u1ec3n s\u1ed1 c\u1ea7n t\u00ecm..."'
);
html = html.replace(
  new RegExp(`<span>T${MOJI}m ki${BAD}m<\\/span>`),
  '<span>T\u00ecm ki\u1ebfm</span>'
);

// --- Inventory filters: splice chip rows from recovered ---
const recFilterRows = recovered.match(
  /<div class="row g-2 align-items-center mb-2">\s*<div class="col-auto inventory__filter-label">Loại xe:[\s\S]*?<div class="row g-2 align-items-center">\s*<div class="col-auto inventory__filter-label">Giá:[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/
);
if (recFilterRows) {
  html = html.replace(
    /<div class="row g-2 align-items-center mb-2">\s*<div class="col-auto inventory__filter-label">Lo[\s\S]*?<div class="row g-2 align-items-center">\s*<div class="col-auto inventory__filter-label">Gi[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>(\s*<\/div>\s*\n\s*<div class="row row-cols-1)/,
    recFilterRows[0] + '$1'
  );
}

// --- Plate cards (global) ---
html = html.replace(new RegExp(`4 n${MOJI}t`, 'g'), '4 n\u00fat');
html = html.replace(new RegExp(`Bi${BAD}n Ng${BAD} Qu${MOJI} 8`, 'g'), 'Bi\u1ec3n Ng\u0169 Qu\u00fd 8');
html = html.replace(new RegExp(`${MOJI} t${MOJI} con \\(H${MOJI} N${BAD}i\\)`, 'g'), '\u00d4 t\u00f4 con (H\u00e0 N\u1ed9i)');
html = html.replace(new RegExp(`<span>Gi${MOJI}:<\\/span>`, 'g'), '<span>Gi\u00e1:</span>');
html = html.replace(new RegExp(`alt="Th${MOJI}m v${MOJI}o gi${MOJI}"`, 'g'), 'alt="Th\u00eam v\u00e0o gi\u1ecf"');

// --- Process ---
html = html.replace(new RegExp(`C${MOJI} nh${MOJI}n`), 'C\u00e1 nh\u00e2n');
html = html.replace(new RegExp(`Doanh nghi${BAD}p`), 'Doanh nghi\u1ec7p');
html = html.replace(
  new RegExp(`<h3 class="process__step-title">B${MOJI}n giao bi${BAD}n s${BAD}<\\/h3>`),
  '<h3 class="process__step-title">B\u00e0n giao bi\u1ec3n s\u1ed1</h3>'
);
html = html.replace(
  /<p class="process__step-desc">Kh[\s\S]*?bi[\?\uFFFD]n m[\?\uFFFD]i\.<\/p>/,
  '<p class="process__step-desc">Kh\u00e1ch thanh to\u00e1n ph\u1ea7n c\u00f2n l\u1ea1i v\u00e0 t\u1ef1 ra c\u01a1 quan c\u00f4ng an c\u1eadp\n                                nh\u1eadt bi\u1ec3n m\u1edbi.</p>'
);

// --- Services banner ---
html = html.replace(new RegExp(`D${BAD}ch v${BAD}`), 'D\u1ecbch v\u1ee5');
html = html.replace(new RegExp(`H${BAD} tr${BAD} chuy${MOJI}n nghi${BAD}p`), 'H\u1ed7 tr\u1ee3 chuy\u00ean nghi\u1ec7p');

// --- Expert ---
html = html.replace(new RegExp(`alt="Tu${BAD}n Sim"`, 'g'), 'alt="Tu\u1ea5n Sim"');
html = html.replace(new RegExp(`<h3 class="expert__name">Tu${BAD}n Sim<\\/h3>`), '<h3 class="expert__name">Tu\u1ea5n Sim</h3>');
html = html.replace(new RegExp(`N${BAD}m h${MOJI}nh tr${MOJI}nh`), 'N\u0103m h\u00e0nh tr\u00ecnh');
html = html.replace(new RegExp(`Kh${MOJI}ch h${MOJI}ng h${MOJI}i l${MOJI}ng`), 'Kh\u00e1ch h\u00e0ng h\u00e0i l\u00f2ng');

// --- Press alt ---
html = html.replace(new RegExp(`alt="D${MOJI}n Tr${MOJI}"`), 'alt="D\u00e2n Tr\u00ed"');
html = html.replace(new RegExp(`alt="Thanh Ni${MOJI}n"`), 'alt="Thanh Ni\u00ean"');

// --- News / reviews / footer: run section script ---
fs.writeFileSync(indexPath, html, { encoding: 'utf8' });
delete require.cache[require.resolve(path.join(__dirname, 'fix-index-sections.js'))];
require(path.join(__dirname, 'fix-index-sections.js'));

html = fs.readFileSync(indexPath, 'utf8');

// Expert bio block
html = html.replace(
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
                            </div>`
);

// Review quotes if still broken
const reviewQuotes = [
  `<p class="review-card__quote">"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."</p>`,
  `<p class="review-card__quote">"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."</p>`,
  `<p class="review-card__quote">"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."</p>`,
  `<p class="review-card__quote">"T\u01b0 v\u1ea5n nhi\u1ec7t t\u00ecnh, minh b\u1ea1ch ph\u00e1p l\u00fd, giao bi\u1ec3n \u0111\u00fang h\u1ea1n."</p>`,
];
let rq = 0;
html = html.replace(/<p class="review-card__quote">[\s\S]*?<\/p>/g, (m) => {
  if (!/[\?\uFFFD]/.test(m) && !/[\u0080-\u00ff]/.test(m.replace(/[^\x00-\x7f]/g, (c) => /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ–—→]/i.test(c) ? '' : c))) return m;
  return reviewQuotes[rq++] || m;
});

const reviewAuthors = [
  'Anh Nguy\u1ec5n M\u1ea1nh H\u00f9ng, H\u00e0 N\u1ed9i',
  'Ch\u1ecb Tr\u1ea7n Thu H\u00e0, TP.HCM',
  'Anh L\u00ea V\u0103n Nam, \u0110\u00e0 N\u1eb5ng',
  'Anh Ph\u1ea1m Qu\u1ed1c B\u1ea3o, H\u1ea3i Ph\u00f2ng',
];
let ra = 0;
html = html.replace(/<p class="review-card__author">[^<]*<\/p>/g, (m) => {
  if (!/[\?\uFFFD]/.test(m)) return m;
  return `<p class="review-card__author">${reviewAuthors[ra++] || reviewAuthors[0]}</p>`;
});

// CTA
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
const badLines = out.split('\n').filter((l) => /[\?\uFFFD]/.test(l) && !/(99999|888|29L|\*68)/.test(l));
console.log('fix-index-final-utf8.js done');
console.log('U+FFFD:', (out.match(/\uFFFD/g) || []).length);
console.log('bad lines:', badLines.length);
if (badLines.length && badLines.length <= 20) badLines.forEach((l) => console.log(' ', l.trim().slice(0, 90)));
