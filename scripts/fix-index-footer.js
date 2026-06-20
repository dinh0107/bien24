const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const recoveredPath = path.join(__dirname, '..', 'index.recovered.html');

let html = fs.readFileSync(indexPath, 'utf8');
const recovered = fs.readFileSync(recoveredPath, 'utf8');

const recFooterCols = recovered.match(
  /<div class="col-6 col-lg-2">\s*<h4 class="site-footer__col-title">Về Bien24h[\s\S]*?<div class="site-footer__badges">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div class="site-footer__divider">/
);
if (recFooterCols) {
  let block = recFooterCols[0].replace('<div class="site-footer__divider">', '');
  block = block.replace(
    '<a href="#">Chuyên gia</a>',
    '<a href="chuyen-gia.html">Chuyên gia</a>'
  );
  block = block.replace(
    '<a href="#">Liên hệ</a>',
    '<a href="lien-he.html">Liên hệ</a>'
  );
  block = block.replace(
    '<a href="#">Điều khoản dịch vụ</a>',
    '<a href="dieu-khoan-dieu-kien.html">Điều khoản dịch vụ</a>'
  );
  html = html.replace(
    /<div class="col-6 col-lg-2">\s*<h4 class="site-footer__col-title">V[\s\S]*?<div class="site-footer__badges">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<div class="site-footer__divider">/,
    block + '\n            <div class="site-footer__divider">'
  );
}

fs.writeFileSync(indexPath, html, { encoding: 'utf8' });

const out = fs.readFileSync(indexPath, 'utf8');
const bad = out.split('\n').filter((l) => /[\?\uFFFD]/.test(l) && !/(99999|888|29L|\*68|Bien24h\?|lộc\?|gì\?)/.test(l));
console.log('footer splice done, bad lines:', bad.length);
bad.forEach((l) => console.log(' ', l.trim().slice(0, 90)));
