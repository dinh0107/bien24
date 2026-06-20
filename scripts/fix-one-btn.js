const fs = require('fs');
const p = require('path').join(__dirname, '..', 'index.html');
let s = fs.readFileSync(p, 'utf8');
const good = '<a class="btn btn-gold" href="bien-so-dep.html">Kh\u00e1m ph\u00e1 th\u00eam bi\u1ec3n s\u1ed1 \u0111\u1eb9p \u2192</a>';
const re = /<div class="text-center">\s*<a class="btn btn-gold" href="bien-so-dep\.html">[\s\S]*?<\/a>\s*<\/div>\s*<\/div>\s*<\/div>\s*<div class="process">/;
s = s.replace(re, (m) => m.replace(/<a class="btn btn-gold" href="bien-so-dep\.html">[\s\S]*?<\/a>/, good));
fs.writeFileSync(p, s, 'utf8');
console.log('done', s.includes('Kh\u00e1m ph\u00e1 th\u00eam'));
