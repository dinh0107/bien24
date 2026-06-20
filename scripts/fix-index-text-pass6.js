/** Final UTF-8 fixes for remaining index.html fragments. */
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(file, 'utf8');

const reps = [
  [
    /(<h3 class="tool-card__title">Dịch biển số xe<\/h3>\s*<p class="tool-card__desc">)[\s\S]*?(\n                                số\. Khám phá xem biển số hiện tại có mang lại may mắn cho bạn\.<\/p>)/,
    '$1Gi\u1ea3i m\u00e3 \u00fd ngh\u0129a phong th\u1ee7y, t\u00e0i l\u1ed9c v\u00e0 th\u00f4ng \u0111i\u1ec7p \u1ea9n sau t\u1eebng d\u00e3y$2',
  ],
  [
    /(<h3 class="tool-card__title">Định giá biển số<\/h3>\s*<p class="tool-card__desc">)[\s\S]*?(<\/p>\s*<a class="tool-card__link" href="dinh-gia-bien-so.html">)/,
    '$1X\u00e1c \u0111\u1ecbnh gi\u00e1 tr\u1ecb th\u1ef1c t\u1ebf c\u1ee7a bi\u1ec3n s\u1ed1 tr\u00ean th\u1ecb tr\u01b0\u1eddng hi\u1ec7n nay d\u1ef1a\n                                tr\u00ean thu\u1eadt to\u00e1n ph\u00e2n t\u00edch \u0111\u1ed9 hi\u1ebfm, \u00fd ngh\u0129a v\u00e0 xu h\u01b0\u1edbng.$2',
  ],
  [
    /(<h2 class="section-title">Feedback từ khách hàng<\/h2>\s*<p class="section-desc">)[\s\S]*?(<\/p>\s*<\/div>\s*<div class="owl-carousel owl-reviews)/,
    '$110.000+ bi\u1ec3n s\u1ed1 \u0111\u00e3 v\u1ec1 tay ch\u1ee7 m\u1edbi c\u00f9ng s\u1ef1 \u0111\u1ed3ng h\u00e0nh ph\u00e1p l\u00fd chuy\u00ean nghi\u1ec7p c\u1ee7a\n                    Bien24h.$2',
  ],
  [
    /<p class="review-card__quote">"T[\s\S]*?h\?n\."<\/p>/,
    '<p class="review-card__quote">"T\u01b0 v\u1ea5n nhi\u1ec7t t\u00ecnh, minh b\u1ea1ch ph\u00e1p l\u00fd, giao bi\u1ec3n \u0111\u00fang h\u1ea1n."</p>',
  ],
  [
    /(<p class="news-card__excerpt">)Bi[\s\S]*?(\n                            ngh[\s\S]*?m\?\.\.\.<\/p>\s*<div class="news-card__footer">\s*<div class="news-card__author">\s*<span class="news-card__avatar">TS<\/span>\s*<span class="news-card__author-name">Tuấn SIM<\/span>\s*<\/div>\s*<div class="news-card__date">\s*<img src="images\/news\/icon-calendar-gold.svg" alt="">\s*<time datetime="2026-05-22">22\/05\/2026<\/time>)/,
    '$1Bi\u1ec3n tam hoa kh\u00f4ng ch\u1ec9 \u0111\u1eb9p v\u1ec1 m\u1eb7t h\u00ecnh th\u1ee9c m\u00e0 c\u00f2n \u1ea9n ch\u1ee9a nhi\u1ec1u \u00fd\n                            ngh\u0129a phong th\u1ee7y s\u00e2u s\u1eafc. T\u00ecm hi\u1ec3u c\u00e1ch ch\u1ecdn tam hoa h\u1ee3p m\u1ec7nh...$2',
  ],
  [
    /<h3 class="news-card__title"><a href="#">Kinh nghi[\s\S]*?v\?i<\/a><\/h3>/,
    '<h3 class="news-card__title"><a href="#">Kinh nghi\u1ec7m \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc th\u00e0nh c\u00f4ng v\u1edbi\n                                ng\u00e2n s\u00e1ch t\u1ed1i</a></h3>',
  ],
  [
    /(<p class="news-card__excerpt">)H[\s\S]*?y[\s\S]*?th[\s\S]*?\.\.\.<\/p>\s*<div class="news-card__footer">\s*<div class="news-card__author">\s*<span class="news-card__avatar">TS<\/span>\s*<span class="news-card__author-name">Tuấn SIM<\/span>\s*<\/div>\s*<div class="news-card__date">\s*<img src="images\/news\/icon-calendar-gold.svg" alt="">\s*<time datetime="2026-05-22">22\/05\/2026<\/time>/,
    '$1H\u01b0\u1edbnh d\u1eabn chi ti\u1ebft c\u00e1c b\u01b0\u1edbc tham gia \u0111\u1ea5u gi\u00e1, m\u1eb9o \u0111\u1eb7t gi\u00e1 v\u00e0 nh\u1eefng\n                            l\u01b0u \u00fd \u0111\u1ec3 kh\u00f4ng b\u1ecf l\u1ee1 bi\u1ec3n s\u1ed1 y\u00eau th\u00edch...</p>\n                        <div class="news-card__footer">\n                            <div class="news-card__author">\n                                <span class="news-card__avatar">TS</span>\n                                <span class="news-card__author-name">Tu\u1ea5n SIM</span>\n                            </div>\n                            <div class="news-card__date">\n                                <img src="images/news/icon-calendar-gold.svg" alt="">\n                                <time datetime="2026-05-22">22/05/2026</time>',
  ],
  [
    /<h3 class="news-card__title"><a href="#">Thủ tục chuyển nhượng biển số đẹp c[\s\S]*?nh[\s\S]*?ng<\/a><\/h3>/,
    '<h3 class="news-card__title"><a href="#">Th\u1ee7 t\u1ee5c chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p c\u1ea7n chu\u1ea9n b\u1ecb nh\u1eefng\n                                g\u00ec?</a></h3>',
  ],
  [
    /(<p class="news-card__excerpt">)Checklist[\s\S]*?an(\n                            toàn, đúng quy định\.\.\.<\/p>\s*<div class="news-card__footer">\s*<div class="news-card__author">\s*<span class="news-card__avatar">TS<\/span>\s*<span class="news-card__author-name">Tuấn SIM<\/span>\s*<\/div>\s*<div class="news-card__date">\s*<img src="images\/news\/icon-calendar-gold.svg" alt="">\s*<time datetime="2026-05-15">15\/05\/2026<\/time>)/,
    '$1Checklist \u0111\u1ea7y \u0111\u1ee7 gi\u1ea5y t\u1edd v\u00e0 quy tr\u00ecnh chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p an$2',
  ],
];

let n = 0;
for (const [re, rep] of reps) {
  if (re.test(s)) {
    s = s.replace(re, rep);
    n++;
  }
}

fs.writeFileSync(file, s, 'utf8');
const bad = s.split('\n').filter((l) => {
  if (!/[?\uFFFD]/.test(l)) return false;
  if (/Bien24h\?/.test(l) || /l\u1ED9c\?/.test(l) || /g\u00ec\?/i.test(l)) return false;
  return true;
});
console.log('pass6:', n, 'fixes, remaining lines:', bad.length);
bad.forEach((l) => console.log(l.trim().slice(0, 100)));
