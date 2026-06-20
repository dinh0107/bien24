/**
 * Replace corrupted TEXT in index.html body sections (block-level, UTF-8 safe).
 */
const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

/** @type {[RegExp, string][]} */
const fixes = [
  [
    /alt="Th[^"]*gi[^"]*"/g,
    'alt="Th\u00eam v\u00e0o gi\u1ecf"',
  ],
  [
    /<button class="chip" type="button">\?[^<]*N\?ng<\/button>/,
    '<button class="chip" type="button">\u0110\u00e0 N\u1eb5ng</button>',
  ],
  [
    /<a class="btn btn-gold" href="bien-so-dep\.html">Kh[^<]*bi\u1ec3n s\u1ed1 \u0111\u1eb9p[^<]*<\/a>(?=\s*<\/div>\s*<\/div>\s*<div class="process">)/,
    '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192</a>',
  ],
  [
    /<article class="service-card h-100">\s*<div class="service-card__bg"><img src="images\/pl\.png" alt=""><\/div>\s*<div class="service-card__icon">\?\?<\/div>[\s\S]*?<\/article>(?=\s*<\/div>\s*<\/div>\s*<\/div>\s*<div class="tools">)/,
    `<article class="service-card h-100">
                        <div class="service-card__bg"><img src="images/pl.png" alt=""></div>
                        <div class="service-card__icon">\u2696\uFE0F</div>
                        <h3 class="service-card__title">H\u1ed7 tr\u1ee3 \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1</h3>
                        <p class="service-card__desc">\u0110\u1ea1i di\u1ec7n tham gia \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc. T\u01b0 v\u1ea5n chi\u1ebfn l\u01b0\u1ee3c tr\u1ea3
                            gi\u00e1 \u0111\u1ec3 s\u1edf h\u1eefu bi\u1ec3n \u0111\u1eb9p v\u1edbi ng\u00e2n s\u00e1ch t\u1ed1i \u01b0u nh\u1ea5t.</p>
                    </article>`,
  ],
  [
    /<img src="images\/icons\/bao-chi-2\.svg" alt="[^"]*">/,
    '<img src="images/icons/bao-chi-2.svg" alt="D\u00e2n Tr\u00ed">',
  ],
  [
    /<div class="col-lg-7 process__head-text">[\s\S]*?<\/div>(?=\s*<div class="col-lg-5">)/,
    `<div class="col-lg-7 process__head-text">
                    <h2 class="section-title">Quy tr\u00ecnh b\u00e1n giao bi\u1ec3n s\u1ed1<br>minh b\u1ea1ch \u2013 \u0111\u01a1n gi\u1ea3n</h2>
                    <p class="section-desc">Th\u1eddi gian nh\u1eadn bi\u1ec3n s\u1ed1 \u0111\u01b0\u1ee3c cam k\u1ebft r\u00f5 r\u00e0ng theo t\u1eebng \u0111\u1ed1i t\u01b0\u1ee3ng kh\u00e1ch h\u00e0ng,
                        \u0111\u1ea3m b\u1ea3o \u0111\u00fang ti\u1ebfn \u0111\u1ed9 v\u00e0 \u0111\u00fang quy \u0111\u1ecbnh ph\u00e1p lu\u1eadt.</p>
                </div>`,
  ],
  [
    /<p class="process__time-card-value">T[^<]*7[^<]*<\/p>/,
    '<p class="process__time-card-value">T\u1ed1i \u0111a 7 ng\u00e0y</p>',
  ],
  [
    /<p class="process__time-card-value">T[^<]*10[^<]*<\/p>/,
    '<p class="process__time-card-value">T\u1ed1i \u0111a 10 ng\u00e0y</p>',
  ],
  [
    /(<img class="process__step-icon" src="images\/process\/step-deposit\.svg" alt="">\s*<div class="process__step-text">\s*<h3 class="process__step-title">)[^<]*(<\/h3>\s*<p class="process__step-desc">)[^<]*(<\/p>)/,
    '$1\u0110\u1eb7t c\u1ecdc$2Thanh to\u00e1n tr\u01b0\u1edbc 30% - 50% gi\u00e1 tr\u1ecb h\u1ee3p \u0111\u1ed3ng.$3',
  ],
  [
    /(<img class="process__step-icon" src="images\/process\/step-car\.svg" alt="">\s*<div class="process__step-text">\s*<h3 class="process__step-title">)[^<]*(<\/h3>\s*<p class="process__step-desc">)[\s\S]*?(<\/p>)/,
    '$1Ch\u1ecdn ph\u01b0\u01a1ng \u00e1n \u0111\u1ecbnh danh$2G\u1eafn xe m\u1edbi: Mi\u1ec5n ph\u00ed sau c\u1ecdc.<br>G\u1eafn xe c\u0169: L\u00e0m th\u1ee7 t\u1ee5c h\u1ee3p\n                                th\u1ee9c h\u00f3a, sau \u0111\u00f3 \u0111\u1ecbnh danh.$3',
  ],
  [
    /(<img class="process__step-icon" src="images\/process\/step-id\.svg" alt="">\s*<div class="process__step-text">\s*<h3 class="process__step-title">)[^<]*(<\/h3>\s*<p class="process__step-desc">)[\s\S]*?(<\/p>)/,
    '$1Th\u1ee7 t\u1ee5c \u0111\u1ecbnh danh$2Ti\u1ebfn h\u00e0nh chu\u1ea9n b\u1ecb v\u00e0 n\u1ed9p h\u1ed3 s\u01a1 theo ph\u01b0\u01a1ng \u00e1n \u0111\u00e3 th\u1ed1ng nh\u1ea5t.\n                            $3',
  ],
  [
    /(<img class="process__step-icon" src="images\/process\/step-notary\.svg" alt="">\s*<div class="process__step-text">\s*<h3 class="process__step-title">)[^<]*(<\/h3>\s*<p class="process__step-desc">)[^<]*(<\/p>)/,
    '$1C\u00f4ng ch\u1ee9ng$2K\u00fd h\u1ee3p \u0111\u1ed3ng c\u00f4ng ch\u1ee9ng, ra d\u1ea5u ho\u00e0n t\u1ea5t th\u1ee7 t\u1ee5c ph\u00e1p l\u00fd.$3',
  ],
  [
    /(<div class="service-card__icon">)[^<]*(<\/div>\s*<h3 class="service-card__title">T\u01b0 v\u1ea5n ch\u1ecdn bi\u1ec3n s\u1ed1<\/h3>\s*<p class="service-card__desc">)[\s\S]*?(<\/p>)/,
    '$1\uD83D\uDD2E$2V\u1edbi 17 n\u0103m kinh nghi\u1ec7m ch\u01a1i s\u1ed1 \u0111\u1eb9p, Bi\u1ec3n 24h t\u01b0 v\u1ea5n gi\u1ea3i ph\u00e1p ch\u1ecdn\n                            bi\u1ec3n c\u00e1 nh\u00e2n h\u00f3a \u0111\u00fang theo nhu c\u1ea7u c\u1ee7a ch\u1ee7 xe$3',
  ],
  [
    /(<div class="service-card__icon">\?\?<\/div>\s*<h3 class="service-card__title">)[^<]*(<\/h3>\s*<p class="service-card__desc">)[\s\S]*?(<\/p>)/,
    '$1H\u1ed7 tr\u1ee3 \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1$2\u0110\u1ea1i di\u1ec7n tham gia \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc. T\u01b0 v\u1ea5n chi\u1ebfn l\u01b0\u1ee3c tr\u1ea3\n                            gi\u00e1 \u0111\u1ec3 s\u1edf h\u1eefu bi\u1ec3n \u0111\u1eb9p v\u1edbi ng\u00e2n s\u00e1ch t\u1ed1i \u01b0u nh\u1ea5t.$3',
  ],
  [
    /(<h3 class="tool-card__title">D\u1ecbch bi\u1ec3n s\u1ed1 xe<\/h3>\s*<p class="tool-card__desc">)[\s\S]*?(<\/p>\s*<a class="tool-card__link" href="dich-bien-so\.html">)[^<]*(<\/a>)/,
    '$1Gi\u1ea3i m\u00e3 \u00fd ngh\u0129a phong th\u1ee7y, t\u00e0i l\u1ed9c v\u00e0 th\u00f4ng \u0111i\u1ec7p \u1ea9n sau t\u1eebng d\u00e3y\n                                s\u1ed1. Kh\u00e1m ph\u00e1 xem bi\u1ec3n s\u1ed1 hi\u1ec7n t\u1ea1i c\u00f3 mang l\u1ea1i may m\u1eafn cho b\u1ea1n.$2Tr\u1ea3i nghi\u1ec7m ngay \u2192$3',
  ],
  [
    /(<h3 class="tool-card__title">\u0110\u1ecbnh gi\u00e1 bi\u1ec3n s\u1ed1<\/h3>\s*<p class="tool-card__desc">)[\s\S]*?(<\/p>\s*<a class="tool-card__link" href="dinh-gia-bien-so\.html">)[^<]*(<\/a>)/,
    '$1X\u00e1c \u0111\u1ecbnh gi\u00e1 tr\u1ecb th\u1ef1c t\u1ebf c\u1ee7a bi\u1ec3n s\u1ed1 tr\u00ean th\u1ecb tr\u01b0\u1eddng hi\u1ec7n nay d\u1ef1a\n                                tr\u00ean thu\u1eadt to\u00e1n ph\u00e2n t\u00edch \u0111\u1ed9 hi\u1ebfm, \u00fd ngh\u0129a v\u00e0 xu h\u01b0\u1edbng.$2\u0110\u1ecbnh gi\u00e1 ngay \u2192$3',
  ],
  [
    /<p class="expert__role">[\s\S]*?<\/p>/,
    '<p class="expert__role">Founder th\u01b0\u01a1ng hi\u1ec7u Sim24h &amp; Bien24h</p>',
  ],
  [
    /<div class="expert__bio">[\s\S]*?<\/div>(?=\s*<a class="btn btn-gold" href="#">)/,
    `<div class="expert__bio">
                                <p>Mr. Tu\u1ea5n SIM c\u00f3 17 n\u0103m kinh nghi\u1ec7m v\u00e0 \u0111am m\u00ea ch\u00e1y b\u1ecfng trong l\u0129nh v\u1ef1c SIM s\u1ed1 \u0111\u1eb9p, l\u00e0
                                    ng\u01b0\u1eddi
                                    s\u00e1ng l\u1eadp c\u1ee7a th\u01b0\u01a1ng hi\u1ec7u Sim24h uy t\u00edn.</p>
                                <p>Thu\u1eadn d\u00f2ng theo ni\u1ec1m \u0111am m\u00ea \u1ea5y, th\u1ea5u hi\u1ec3u gi\u00e1 tr\u1ecb c\u1ee7a nh\u1eefng con s\u1ed1 mang l\u1ea1i s\u1ef1 th\u00e0nh
                                    v\u01b0\u1ee3ng,
                                    anh Tu\u1ea5n SIM \u0111\u00e3 m\u1edf r\u1ed9ng th\u00eam l\u0129nh v\u1ef1c bi\u1ec3n s\u1ed1 \u0111\u1eb9p v\u1edbi th\u01b0\u01a1ng hi\u1ec7u Bi\u1ec3n 24h. M\u1ee5c ti\u00eau
                                    c\u1ee7a
                                    ch\u00fang t\u00f4i l\u00e0 ph\u1ee5c v\u1ee5 v\u00e0 mang \u0111\u1ebfn gi\u00e1 tr\u1ecb \u0111\u00edch th\u1ef1c cho t\u1ea5t c\u1ea3 kh\u00e1ch h\u00e0ng c\u00f3 chung
                                    ni\u1ec1m \u0111am
                                    m\u00ea v\u1edbi nh\u1eefng con s\u1ed1 \u0111\u1ec9nh c\u1ea5p.</p>
                            </div>`,
  ],
  [
    /<a class="btn btn-gold" href="#">T[^<]*Founder[^<]*<\/a>/,
    '<a class="btn btn-gold" href="#">T\u00ecm hi\u1ec3u th\u00eam v\u1ec1 Founder \u2192</a>',
  ],
  [
    /<p class="section-desc">10\.000\+[\s\S]*?Bien24h\.<\/p>/,
    '<p class="section-desc">10.000+ bi\u1ec3n s\u1ed1 \u0111\u00e3 v\u1ec1 tay ch\u1ee7 m\u1edbi c\u00f9ng s\u1ef1 \u0111\u1ed3ng h\u00e0nh ph\u00e1p l\u00fd chuy\u00ean nghi\u1ec7p c\u1ee7a\n                    Bien24h.</p>',
  ],
  [
    /<p class="review-card__quote">"Bi[\s\S]*?"<\/p>/g,
    '<p class="review-card__quote">"Bi\u1ec3n s\u1ed1 \u0111\u1eb9p, th\u1ee7 t\u1ee5c sang t\u00ean nhanh g\u1ecdn, \u0111\u1ed9i ng\u0169 h\u1ed7 tr\u1ee3 t\u1eadn\n                            t\u00ecnh t\u1eeb A \u0111\u1ebfn Z."</p>',
  ],
  [
    /<p class="review-card__quote">"T[\s\S]*?"<\/p>(?=\s*<p class="review-card__author">Anh Ph\u1ea1m)/,
    '<p class="review-card__quote">"T\u01b0 v\u1ea5n nhi\u1ec7t t\u00ecnh, minh b\u1ea1ch ph\u00e1p l\u00fd, giao bi\u1ec3n \u0111\u00fang h\u1ea1n."</p>',
  ],
  [
    /<p class="review-card__author">Anh L[\s\S]*?<\/p>/,
    '<p class="review-card__author">Anh L\u00ea V\u0103n Nam, \u0110\u00e0 N\u1eb5ng</p>',
  ],
  [
    /<p class="press-card__title">[\s\S]*?<\/p>/g,
    '<p class="press-card__title">C\u1ed9t m\u1ed1c m\u1edbi \u0111\u00e1nh d\u1ea5u h\u00e0nh tr\u00ecnh 15 n\u0103m ph\u00e1t tri\u1ec3n trong th\u1ecb\n                            tr\u01b0\u1eddng Bi\u1ec3n s\u1ed1 \u0111\u1eb9p</p>',
  ],
  [
    /<a class="btn btn-gold" href="#">T\u1ea5t c\u1ea3 b[^<]*<\/a>/,
    '<a class="btn btn-gold" href="#">T\u1ea5t c\u1ea3 b\u00e0i vi\u1ebft \u2192</a>',
  ],
];

for (const [re, rep] of fixes) {
  html = html.replace(re, rep);
}

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });
console.log('fix-index-sections.js done');
