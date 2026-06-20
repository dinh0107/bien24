/**
 * Restore broken news + footer tail in index.html (UTF-8 safe).
 */
const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const marker = '<div class="owl-carousel owl-news mb-4">';
const idx = html.indexOf(marker);
if (idx === -1) {
  console.error('Marker not found');
  process.exit(1);
}

html = html.slice(0, idx);

const tail = `${marker}
                <article class="news-card item">
                    <a class="news-card__thumb d-block" href="#"><img src="images/cam-nang.jpg" alt=""
                            class="img-fluid w-100"></a>
                    <div class="news-card__body">
                        <h3 class="news-card__title"><a href="#">Quy \u0111\u1ecbnh m\u1edbi nh\u1ea5t 2026 v\u1ec1 \u0111\u1ecbnh danh bi\u1ec3n s\u1ed1 xe b\u1ea1n c\u1ea7n
                                bi\u1ebft.</a></h3>
                        <p class="news-card__excerpt">C\u1eadp nh\u1eadt nh\u1eefng thay \u0111\u1ed5i quan tr\u1ecdng trong th\u00f4ng t\u01b0 m\u1edbi nh\u1ea5t v\u1ec1 vi\u1ec7c
                            c\u1ea5p, thu h\u1ed3i v\u00e0 qu\u1ea3n l\u00fd bi\u1ec3n s\u1ed1 \u0111\u1ecbnh danh...</p>
                        <div class="news-card__footer">
                            <div class="news-card__author">
                                <span class="news-card__avatar">TS</span>
                                <span class="news-card__author-name">Tu\u1ea5n SIM</span>
                            </div>
                            <div class="news-card__date">
                                <img src="images/news/icon-calendar-gold.svg" alt="">
                                <time datetime="2026-05-22">22/05/2026</time>
                            </div>
                        </div>
                    </div>
                </article>
                <article class="news-card item">
                    <a class="news-card__thumb d-block" href="#"><img src="images/cam-nang-2.jpg" alt=""
                            class="img-fluid w-100"></a>
                    <div class="news-card__body">
                        <h3 class="news-card__title"><a href="#">Gi\u1ea3i m\u00e3 \u00fd ngh\u0129a bi\u1ec3n s\u1ed1 Tam Hoa - \u0110\u00e2u l\u00e0 con s\u1ed1 mang
                                l\u1ea1i t\u00e0i l\u1ed9c?</a></h3>
                        <p class="news-card__excerpt">Bi\u1ec3n tam hoa kh\u00f4ng ch\u1ec9 \u0111\u1eb9p v\u1ec1 m\u1eb7t h\u00ecnh th\u1ee9c m\u00e0 c\u00f2n \u1ea9n ch\u1ee9a nhi\u1ec1u \u00fd
                            ngh\u0129a phong th\u1ee7y s\u00e2u s\u1eAF\u0063. T\u00ecm hi\u1ec3u c\u00e1ch ch\u1ecdn tam hoa h\u1ee3p m\u1ec7nh...</p>
                        <div class="news-card__footer">
                            <div class="news-card__author">
                                <span class="news-card__avatar">TS</span>
                                <span class="news-card__author-name">Tu\u1ea5n SIM</span>
                            </div>
                            <div class="news-card__date">
                                <img src="images/news/icon-calendar-gold.svg" alt="">
                                <time datetime="2026-05-22">22/05/2026</time>
                            </div>
                        </div>
                    </div>
                </article>
                <article class="news-card item">
                    <a class="news-card__thumb d-block" href="#"><img src="images/cam-nang-3.jpg" alt=""
                            class="img-fluid w-100"></a>
                    <div class="news-card__body">
                        <h3 class="news-card__title"><a href="#">Kinh nghi\u1ec7m \u0111\u1ea5u gi\u00e1 bi\u1ec3n s\u1ed1 nh\u00e0 n\u01b0\u1edbc th\u00e0nh c\u00f4ng v\u1edbi
                                ng\u00e2n s\u00e1ch t\u1ed1i</a></h3>
                        <p class="news-card__excerpt">H\u01b0\u1edbng d\u1eabn chi ti\u1ebft c\u00e1c b\u01b0\u1edbc tham gia \u0111\u1ea5u gi\u00e1, m\u1eb9o \u0111\u1eb7t gi\u00e1 v\u00e0 nh\u1eefng
                            l\u01b0u \u00fd \u0111\u1ec3 kh\u00f4ng b\u1ecf l\u1ee1 bi\u1ec3n s\u1ed1 y\u00eau th\u00edch...</p>
                        <div class="news-card__footer">
                            <div class="news-card__author">
                                <span class="news-card__avatar">TS</span>
                                <span class="news-card__author-name">Tu\u1ea5n SIM</span>
                            </div>
                            <div class="news-card__date">
                                <img src="images/news/icon-calendar-gold.svg" alt="">
                                <time datetime="2026-05-22">22/05/2026</time>
                            </div>
                        </div>
                    </div>
                </article>
                <article class="news-card item">
                    <a class="news-card__thumb d-block" href="#"><img src="images/cam-nang.jpg" alt=""
                            class="img-fluid w-100"></a>
                    <div class="news-card__body">
                        <h3 class="news-card__title"><a href="#">Th\u1ee7 t\u1ee5c chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p c\u1ea7n chu\u1ea9n b\u1ecb nh\u1eefng
                                g\u00ec?</a></h3>
                        <p class="news-card__excerpt">Checklist \u0111\u1ea7y \u0111\u1ee7 gi\u1ea5y t\u1edd v\u00e0 quy tr\u00ecnh chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p an
                            to\u00e0n, \u0111\u00fang quy \u0111\u1ecbnh...</p>
                        <div class="news-card__footer">
                            <div class="news-card__author">
                                <span class="news-card__avatar">TS</span>
                                <span class="news-card__author-name">Tu\u1ea5n SIM</span>
                            </div>
                            <div class="news-card__date">
                                <img src="images/news/icon-calendar-gold.svg" alt="">
                                <time datetime="2026-05-15">15/05/2026</time>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    </div>

    <footer class="site-footer">
        <div class="container">
            <div class="row g-4 site-footer__top">
                <div class="col-lg-4">
                    <a class="site-footer__logo d-inline-block" href="index.html">
                        <img src="images/footer/logo.png" alt="Bien24h">
                    </a>
                    <div class="site-footer__contact">
                        <p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">CS1: S\u1ed1 20, LK4,
                            Nguy\u1ec5n Tu\u00e2n, Thanh Xu\u00e2n, H\u00e0 N\u1ed9i</p>
                        <p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">813 H\u01b0ng Ph\u00fa, P9,
                            Q8, TP H\u1ed3 Ch\u00ed Minh</p>
                        <p class="site-footer__contact-item"><img src="images/icons/dot.svg" alt="">88 B\u1eafc S\u01a1n, Ch\u00fac
                            S\u01a1n, Ch\u01b0\u01a1ng M\u1ef9, H\u00e0 N\u1ed9i</p>
                        <p class="site-footer__contact-item"><img src="images/icons/phone-gold.svg"
                                alt="">+08.24.24.24.24
                        </p>
                        <p class="site-footer__contact-item"><img src="images/icons/mail.svg" alt="">lienhe@bien24h.vn
                        </p>
                    </div>
                    <div class="site-footer__social">
                        <a href="#"><img src="images/footer/social-fb.svg" alt="Facebook"></a>
                        <a href="#"><img src="images/footer/social-tiktok.svg" alt="TikTok"></a>
                        <a href="#"><img src="images/footer/social-insta.svg" alt="Instagram"></a>
                        <a href="#"><img src="images/footer/Zalo-icon.svg" alt="Zalo"></a>
                    </div>
                </div>
                <div class="col-6 col-lg-2">
                    <h4 class="site-footer__col-title">V\u1ec1 Bien24h</h4>
                    <div class="site-footer__col-line"></div>
                    <nav class="site-footer__links">
                        <a href="#">V\u1ec1 ch\u00fang t\u00f4i</a>
                        <a href="chuyen-gia.html">Chuy\u00ean gia</a>
                        <a href="#">C\u1ea9m nang</a>
                        <a href="lien-he.html">Li\u00ean h\u1ec7</a>
                    </nav>
                </div>
                <div class="col-6 col-lg-3">
                    <h4 class="site-footer__col-title">Ch\u00ednh s\u00e1ch</h4>
                    <div class="site-footer__col-line"></div>
                    <nav class="site-footer__links">
                        <a href="#">Ch\u00ednh s\u00e1ch Bien24h</a>
                        <a href="#">\u0110\u1ed5i tr\u1ea3 &amp; Ho\u00e0n ti\u1ec1n</a>
                        <a href="#">Quy tr\u00ecnh giao d\u1ecbch</a>
                        <a href="#">Th\u1ee7 t\u1ee5c chuy\u1ec3n nh\u01b0\u1ee3ng</a>
                        <a href="dieu-khoan-dieu-kien.html">\u0110i\u1ec1u kho\u1ea3n d\u1ecbch v\u1ee5</a>
                    </nav>
                </div>
                <div class="col-lg-3">
                    <h4 class="site-footer__col-title">S\u1ea3n ph\u1ea9m ch\u00ednh</h4>
                    <div class="site-footer__col-line"></div>
                    <nav class="site-footer__links">
                        <a href="#">Bi\u1ec3n s\u1ed1 xe m\u00e1y</a>
                        <a href="#">Bi\u1ec3n s\u1ed1 \u00f4 t\u00f4</a>
                        <a href="#">Bi\u1ec3n s\u1ed1 H\u00e0 N\u1ed9i</a>
                        <a href="#">Bi\u1ec3n s\u1ed1 Tp.HCM</a>
                        <a href="#">Bi\u1ec3n s\u1ed1 H\u1ea3i Ph\u00f2ng</a>
                    </nav>
                    <div class="site-footer__badges">
                        <img src="images/footer/badge-bct.png" alt="\u0110\u00e3 \u0111\u0103ng k\u00fd B\u1ed9 C\u00f4ng Th\u01b0\u01a1ng">
                        <img src="images/footer/badge-dmca.png" alt="DMCA Protected">
                    </div>
                </div>
            </div>
            <div class="site-footer__divider"></div>
            <div class="row site-footer__bottom">
                <div class="col-md-auto">
                    <p class="mb-md-0">\u00a9 2026 B\u1ea3n quy\u1ec1n thu\u1ed9c v\u1ec1 Bien24h.vn</p>
                </div>
                <div class="col-md-auto ms-md-auto">
                    <p class="mb-0">Gi\u1ea5y \u0110KKD s\u1ed1 0110532180 do S\u1edf KH&amp;\u0110T c\u1ea5p ng\u00e0y 15/08/2023</p>
                </div>
            </div>
        </div>
    </footer>
    <div class="call-to-action">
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
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"></script>
    <script src="js/main.js"></script>
</body>

</html>
`;

html += tail;

html = html.replace(
  /<a class="btn btn-gold" href="bien-so-dep\.html">[\s\S]*?<\/a>(?=\s*<\/div>\s*<\/div>\s*<div class="process">)/,
  '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192</a>'
);

html = html.replace(
  /<a class="btn btn-gold" href="bien-so-dep\.html">[^<]*<\/a>/g,
  (m, offset) => {
    const after = html.slice(offset, offset + 200);
    if (after.includes('process')) {
      return '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192</a>';
    }
    return m;
  }
);

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });
console.log('restore-index-tail.js done');
