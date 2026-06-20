const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(file, 'utf8');

const expertPara = `<p>Thu\u1EADn d\u00F2ng theo ni\u1EC1m \u0111am m\u00EA \u1EA5y, th\u1EA5u hi\u1EC3u gi\u00E1 tr\u1ECB c\u1EE7a nh\u1EEFng con s\u1ED1 mang l\u1EA1i s\u1EF1 th\u00E0nh
                                    v\u01B0\u1EE3ng,
                                    anh Tu\u1EA5n SIM \u0111\u00E3 m\u1EDF r\u1ED9ng th\u00EAm l\u0129nh v\u1EF1c bi\u1EC3n s\u1ED1 \u0111\u1EB9p v\u1EDBi th\u01B0\u01A1ng hi\u1EC7u Bi\u1EC3n 24h. M\u1EE5c ti\u00EAu
                                    c\u1EE7a
                                    ch\u00FAng t\u00F4i l\u00E0 ph\u1EE5c v\u1EE5 v\u00E0 mang \u0111\u1EBFn gi\u00E1 tr\u1ECB \u0111\u00EDch th\u1EF1c cho t\u1EA5t c\u1EA3 kh\u00E1ch h\u00E0ng c\u00F3 chung
                                    ni\u1EC1m \u0111am
                                    m\u00EA v\u1EDBi nh\u1EEFng con s\u1ED1 \u0111\u1EC9nh c\u1EA5p.</p>`;

s = s.replace(
  /<p>Thu[\s\S]*?<\/p>(?=\n                            <\/div>\n                            <a class="btn btn-gold" href="#">T\u00ecm hi\u1ec3u th\u00eam v\u1ec1 Founder)/,
  expertPara
);

s = s.replace(
  /Th\? t\?c chuy\?n nh\?\?ng bi\?n s\u1ed1 \u0111\u1eb9p c\?n chu\?n b\? nh\?ng\n                                g\u00ec\?<\/a><\/h3>\n                        <p class="news-card__excerpt">Checklist \?\?y \?\? gi\?y t\? v\? quy tr\?nh chuy\?n nh\?\?ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p an/,
  `Th\u1ee7 t\u1ee5c chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p c\u1ea7n chu\u1ea9n b\u1ecb nh\u1eefng
                                g\u00ec?</a></h3>
                        <p class="news-card__excerpt">Checklist \u0111\u1ea7y \u0111\u1ee7 gi\u1ea5y t\u1edd v\u00e0 quy tr\u00ecnh chuy\u1ec3n nh\u01b0\u1ee3ng bi\u1ec3n s\u1ed1 \u0111\u1eb9p an`
);

fs.writeFileSync(file, s, 'utf8');

const R = '\uFFFD';
const bad = s.split(/\n/).filter((l) => {
  if (!/[?]/.test(l) && !l.includes(R)) return false;
  // ignore legitimate question marks in titles
  if (l.includes('Bien24h?') || l.includes('tài lộc?') || l.includes('gì?')) return false;
  return true;
});
console.log('Remaining corrupted lines:', bad.length);
bad.forEach((l) => console.log(l.trim().slice(0, 100)));
