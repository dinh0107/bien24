const fs = require('fs');

const neu = `    <div class="call-to-action">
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

const blockRe = /    <div class="call-to-action">[\s\S]*?    <\/div>/;

fs.readdirSync('.').filter((f) => f.endsWith('.html')).forEach((f) => {
  let s = fs.readFileSync(f, 'utf8');
  if (s.includes('call-to-action__item--backtop')) return;
  if (!blockRe.test(s)) return;
  s = s.replace(blockRe, neu);
  fs.writeFileSync(f, s);
  console.log('updated', f);
});
