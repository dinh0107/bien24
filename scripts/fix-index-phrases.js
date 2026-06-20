/**
 * Phrase-level UTF-8 repair — matches ? and U+FFFD as corrupted char placeholders.
 */
const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const recoveredPath = path.join(__dirname, '..', 'index.recovered.html');

let html = fs.readFileSync(indexPath, 'utf8');
const recovered = fs.readFileSync(recoveredPath, 'utf8');

const W = '[\\?\\uFFFD\\u0080-\\u00bf]*';

/** @type {[RegExp, string][]} */
const phrases = [
  [new RegExp(`N${W}m ${W}am m${W}`, 'g'), 'N\u0103m \u0111am m\u00ea'],
  [new RegExp(`T${W}nh th${W}nh`, 'g'), 'T\u1ec9nh th\u00e0nh'],
  [new RegExp(`Follow ch${W} ${W}`, 'g'), 'Follow ch\u1ee7 \u0111\u1ec1'],
  [new RegExp(`Kho bi${W}n s${W} ${W}p m${W}i nh${W}t h${W}m nay`, 'g'), 'Kho bi\u1ec3n s\u1ed1 \u0111\u1eb9p m\u1edbi nh\u1ea5t h\u00f4m nay'],
  [new RegExp(`Nh${W}p bi${W}n s${W} c${W}n t${W}m`, 'g'), 'Nh\u1eadp bi\u1ec3n s\u1ed1 c\u1ea7n t\u00ecm'],
  [new RegExp(`T${W}m ki${W}m`, 'g'), 'T\u00ecm ki\u1ebfm'],
  [new RegExp(`T${W}nh/Th${W}nh:`, 'g'), 'T\u1ec9nh/Th\u00e0nh:'],
  [new RegExp(`H${W} N${W}i`, 'g'), 'H\u00e0 N\u1ed9i'],
  [new RegExp(`H${W}i Ph${W}ng`, 'g'), 'H\u1ea3i Ph\u00f2ng'],
  [new RegExp(`H${W}ng Y${W}n`, 'g'), 'H\u01b0ng Y\u00ean'],
  [new RegExp(`L${W}o Cai`, 'g'), 'L\u00e0o Cai'],
  [new RegExp(`T${W} qu${W}`, 'g'), 'T\u1ee9 qu\u00fd'],
  [new RegExp(`Ng${W} qu${W}`, 'g'), 'Ng\u0169 qu\u00fd'],
  [new RegExp(`L${W}c qu${W}`, 'g'), 'L\u1ed9c qu\u00fd'],
  [new RegExp(`Gi${W}:`, 'g'), 'Gi\u00e1:'],
  [new RegExp(`Tr${W}n 500tr`, 'g'), 'Tr\u00ean 500tr'],
  [new RegExp(`Xe ${W} t${W}`, 'g'), 'Xe \u00f4 t\u00f4'],
  [new RegExp(`Xe m${W}y`, 'g'), 'Xe m\u00e1y'],
  [new RegExp(`Kh${W}m ph${W} th${W}m bi${W}n s${W} ${W}p ${W}`, 'g'), 'Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192'],
  [new RegExp(`D${W}ch v${W}`, 'g'), 'D\u1ecbch v\u1ee5'],
  [new RegExp(`H${W} tr${W} chuy${W}n nghi${W}p`, 'g'), 'H\u1ed7 tr\u1ee3 chuy\u00ean nghi\u1ec7p'],
  [new RegExp(`H${W} tr${W} ${W}u gi${W} bi${W}n s${W}`, 'g'), 'H\u1ed7 tr\u1ee3 \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1'],
  [new RegExp(`${W}i di${W}n tham gia ${W}u gi${W} bi${W}n s${W} nh${W} n${W}c\\. T${W} v${W}n chi${W}n l${W}c tr${W}`, 'g'), '\u0110\u1ea1i di\u1ec7n tham gia \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc. T\u01b0 v\u1ea5n chi\u1ebfn l\u01b0\u1ee3c tr\u1ea3'],
  [new RegExp(`gi${W} ${W} s${W} h${W}u bi${W}n ${W}p v${W}i ng${W}n s${W}ch t${W}i ${W}u nh${W}t`, 'g'), 'gi\u00e1 \u0111\u1ec3 s\u1edf h\u1eefu bi\u1ec3n \u0111\u1eb9p v\u1edbi ng\u00e2n s\u00e1ch t\u1ed1i \u01b0u nh\u1ea5t'],
  [new RegExp(`C${W}ng c${W} th${W}ng minh`, 'g'), 'C\u00f4ng c\u1ee5 th\u00f4ng minh'],
  [new RegExp(`D${W}ch bi${W}n s${W} xe`, 'g'), 'D\u1ecbch bi\u1ec3n s\u1ed1 xe'],
  [new RegExp(`${W}nh gi${W} bi${W}n s${W}`, 'g'), '\u0110\u1ecbnh gi\u00e1 bi\u1ec3n s\u1ed1'],
  [new RegExp(`Gi${W}i m${W} ${W} ngh${W}a phong th${W}y`, 'g'), 'Gi\u1ea3i m\u00e3 \u00fd ngh\u0129a phong th\u1ee7y'],
  [new RegExp(`t${W}i l${W}c v${W} th${W}ng ${W}i${W}p ${W}n sau t${W}ng d${W}y s${W}`, 'g'), 't\u00e0i l\u1ed9c v\u00e0 th\u00f4ng \u0111i\u1ec7p \u1ea9n sau t\u1eebng d\u00e3y s\u1ed1'],
  [new RegExp(`Kh${W}m ph${W} xem bi${W}n s${W} hi${W}n t${W}i c${W} mang l${W}i may m${W}n cho b${W}n`, 'g'), 'Kh\u00e1m ph\u00e1 xem bi\u1ec3n s\u1ed1 hi\u1ec7n t\u1ea1i c\u00f3 mang l\u1ea1i may m\u1eafn cho b\u1ea1n'],
  [new RegExp(`Tr${W}i nghi${W}m ngay ${W}`, 'g'), 'Tr\u1ea3i nghi\u1ec7m ngay \u2192'],
  [new RegExp(`X${W}c ${W}nh gi${W} tr${W} th${W}c t${W} c${W}a bi${W}n s${W} tr${W}n th${W} tr${W}ng hi${W}n nay d${W}a`, 'g'), 'X\u00e1c \u0111\u1ecbnh gi\u00e1 tr\u1ecb th\u1ef1c t\u1ebf c\u1ee7a bi\u1ec3n s\u1ed1 tr\u00ean th\u1ecb tr\u01b0\u1eddng hi\u1ec7n nay d\u1ef1a'],
  [new RegExp(`tr${W}n thu${W}t to${W}n ph${W}n t${W}ch ${W} hi${W}m`, 'g'), 'tr\u00ean thu\u1eadt to\u00e1n ph\u00e2n t\u00edch \u0111\u1ed9 hi\u1ebfm'],
  [new RegExp(`${W} ngh${W}a v${W} xu h${W}ng`, 'g'), '\u00fd ngh\u0129a v\u00e0 xu h\u01b0\u1edbng'],
  [new RegExp(`${W}nh gi${W} ngay ${W}`, 'g'), '\u0110\u1ecbnh gi\u00e1 ngay \u2192'],
  [new RegExp(`${W}i ng${W} Bien24h`, 'g'), '\u0110\u1ed9i ng\u0169 Bien24h'],
  [new RegExp(`Feedback t${W} kh${W}ch h${W}ng`, 'g'), 'Feedback t\u1eeb kh\u00e1ch h\u00e0ng'],
  [new RegExp(`${W}i t${W}c b${W}o ch${W}`, 'g'), '\u0110\u1ed1i t\u00e1c b\u00e1o ch\u00ed'],
  [new RegExp(`B${W}o ch${W} n${W}i g${W} v${W} Bien24h\\?`, 'g'), 'B\u00e1o ch\u00ed n\u00f3i g\u00ec v\u1ec1 Bien24h?'],
  [new RegExp(`D${W}n Tr${W}`, 'g'), 'D\u00e2n Tr\u00ed'],
  [new RegExp(`Thanh Ni${W}n`, 'g'), 'Thanh Ni\u00ean'],
  [new RegExp(`C${W}m nang bi${W}n s${W} ${W}p`, 'g'), 'C\u1ea9m nang bi\u1ec3n s\u1ed1 \u0111\u1eb9p'],
  [new RegExp(`Quy ${W}nh m${W}i nh${W}t 2026 v${W} ${W}nh danh bi${W}n s${W} xe b${W}n c${W}n`, 'g'), 'Quy \u0111\u1ecbnh m\u1edbi nh\u1ea5t 2026 v\u1ec1 \u0111\u1ecbnh danh bi\u1ec3n s\u1ed1 xe b\u1ea1n c\u1ea7n'],
  [new RegExp(`bi${W}t\\.`, 'g'), 'bi\u1ebft.'],
  [new RegExp(`T${W}t c${W} b${W}i vi${W}t ${W}`, 'g'), 'T\u1ea5t c\u1ea3 b\u00e0i vi\u1ebft \u2192'],
  [new RegExp(`V${W} Bien24h`, 'g'), 'V\u1ec1 Bien24h'],
  [new RegExp(`Ch${W}nh s${W}ch`, 'g'), 'Ch\u00ednh s\u00e1ch'],
  [new RegExp(`S${W}n ph${W}m ch${W}nh`, 'g'), 'S\u1ea3n ph\u1ea9m ch\u00ednh'],
  [new RegExp(`${W} ${W}ng k${W} B${W} C${W}ng Th${W}ng`, 'g'), '\u0110\u00e3 \u0111\u0103ng k\u00fd B\u1ed9 C\u00f4ng Th\u01b0\u01a1ng'],
  [new RegExp(`Gi${W}y ${W}KKD s${W} 0110532180`, 'g'), 'Gi\u1ea5y \u0110KKD s\u1ed1 0110532180'],
  [new RegExp(`B${W}n quy${W}n thu${W}c v${W} Bien24h`, 'g'), 'B\u1ea3n quy\u1ec1n thu\u1ed9c v\u1ec1 Bien24h'],
];

for (const [re, rep] of phrases) {
  html = html.replace(re, rep);
}

// Service card icons
html = html.replace(/<div class="service-card__icon">\?\?<\/div>\s*<h3 class="service-card__title">Tư vấn chọn biển số/g,
  '<div class="service-card__icon">\uD83D\uDD2E</div>\n                        <h3 class="service-card__title">T\u01b0 v\u1ea5n ch\u1ecdn bi\u1ec3n s\u1ed1');
html = html.replace(/<div class="service-card__icon">\?\?<\/div>\s*<h3 class="service-card__title">Hỗ trợ đấu giá biển số/g,
  '<div class="service-card__icon">\u2696\uFE0F</div>\n                        <h3 class="service-card__title">H\u1ed7 tr\u1ee3 \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1');

// Hero CTA link
html = html.replace(
  /<a class="btn btn-gold" href="#">Khám phá Kho biển số đẹp nhất →<\/a>/,
  '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 Kho bi\u1ec3n s\u1ed1 \u0111\u1eb9p nh\u1ea5t \u2192</a>'
);

// Splice inventory filter rows from recovered
const recRows = recovered.match(
  /<div class="row g-2 align-items-center mb-2">\s*<div class="col-auto inventory__filter-label">Loại xe:[\s\S]*?<div class="row g-2 align-items-center">\s*<div class="col-auto inventory__filter-label">Giá:[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/
);
if (recRows) {
  html = html.replace(
    /(<p class="inventory__filters-heading">Bộ lọc<\/p>\s*)[\s\S]*?(<\/div>\s*\n\s*<div class="row row-cols-1 row-cols-md-2)/,
    '$1' + recRows[0] + '\n            $2'
  );
}

// News excerpt + meta from recovered if still broken
const newsFixes = [
  [
    /<p class="news-card__excerpt">C${W}p nh${W}t[\s\S]*?bi${W}n s${W} ${W}nh danh\.\.\.<\/p>/,
    '<p class="news-card__excerpt">C\u1eadp nh\u1eadt nh\u1eefng thay \u0111\u1ed5i quan tr\u1ecdcng trong th\u00f4ng t\u01b0 m\u1edbi nh\u1ea5t v\u1ec1 vi\u1ec7c\n                            c\u1ea5p, thu h\u1ed3i v\u00e0 qu\u1ea3n l\u00fd bi\u1ec3n s\u1ed1 \u0111\u1ecbnh danh...</p>',
  ],
];
for (const [re, rep] of newsFixes) {
  html = html.replace(re, rep);
}

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });

delete require.cache[require.resolve(path.join(__dirname, 'fix-index-sections.js'))];
require(path.join(__dirname, 'fix-index-sections.js'));

html = fs.readFileSync(indexPath, 'utf8');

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
const bad = out.split('\n').filter((l) => /[\?\uFFFD]/.test(l) && !/(99999|888|29L|\*68|Bien24h\?)/.test(l));
console.log('fix-index-phrases.js done');
console.log('bad lines:', bad.length);
if (bad.length) bad.slice(0, 15).forEach((l) => console.log(' ', l.trim().slice(0, 95)));
