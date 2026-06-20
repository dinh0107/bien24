/** Pass 4: fix last corrupted paragraphs. */
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(file, 'utf8');
const R = '\uFFFD';
let n = 0;

const direct = [
  [
    `??i di?n tham gia ??u gi${R} bi?n s? nh${R} n??c. T? v?n chi?n l??c tr?\n                            gi${R} ?? s? h?u bi?n ??p v?i ng\u00E2n s\u00E1ch t\u1ED1i ?u nh?t.`,
    `\u0110\u1EA1i di\u1EC7n tham gia \u0111\u1EA5u gi\u00E1 bi\u1EC3n s\u1ED1 nh\u00E0 n\u01B0\u1EDBc. T\u01B0 v\u1EA5n chi\u1EBFn l\u01B0\u1EE3c tr\u1ECB\n                            gi\u00E1 \u0111\u1EC3 s\u1EDF h\u1EEFu bi\u1EC3n \u0111\u1EB9p v\u1EDBi ng\u00E2n s\u00E1ch t\u1ED1i \u01B0u nh\u1EA5t.`,
  ],
  [
    'Gi?i m? ? ngh?a phong th?y, t?i l?c v? th?ng ?i?p ?n sau t?ng d?y',
    'Gi\u1EA3i m\u00E3 \u00FD ngh\u0129a phong th\u1EE7y, t\u00E0i l\u1ED9c v\u00E0 th\u00F4ng \u0111i\u1EC7p \u1EA9n sau t\u1EEBng d\u00E3y',
  ],
  [
    'X?c ??nh gi? tr? th?c t? c\u1EE7a bi?n s? tr?n th? tr??ng hi?n nay d?a',
    'X\u00E1c \u0111\u1ECBnh gi\u00E1 tr\u1ECB th\u1EF1c t\u1EBF c\u1EE7a bi\u1EC3n s\u1ED1 tr\u00EAn th\u1ECB tr\u01B0\u1EDDng hi\u1EC7n nay d\u1EF1a',
  ],
  [
    'tr?n thu?t to?n ph?n t?ch ?? hi?m, ? ngh?a v? xu h??ng.',
    'tr\u00EAn thu\u1EADt to\u00E1n ph\u00E2n t\u00EDch \u0111\u1ED9 hi\u1EBFm, \u00FD ngh\u0129a v\u00E0 xu h\u01B0\u1EDBng.',
  ],
  [
    'Thu?n d?ng theo ni?m ?am m? ?y, th?u hi?u gi? tr? c\u1EE7a nh?ng con s? mang l?i s? th?nh',
    'Thu\u1EADn d\u00F2ng theo ni\u1EC1m \u0111am m\u00EA \u1EA5y, th\u1EA5u hi\u1EC3u gi\u00E1 tr\u1ECB c\u1EE7a nh\u1EEFng con s\u1ED1 mang l\u1EA1i s\u1EF1 th\u00E0nh',
  ],
  [
    '?? m? r?ng th?m l?nh v?c bi\u1EC3n s\u1ED1 \u0111\u1EB9p v?i th??ng hi?u Bi\u1EC3n 24h. M?c ti' + R + 'u',
    '\u0111\u00E3 m\u1EDF r\u1ED9ng th\u00EAm l\u0129nh v\u1EF1c bi\u1EC3n s\u1ED1 \u0111\u1EB9p v\u1EDBi th\u01B0\u01A1ng hi\u1EC7u Bi\u1EC3n 24h. M\u1EE5c ti\u00EAu',
  ],
  [
    'ch' + R + 'ng t' + R + 'i l' + R + ' ph?c v? v' + R + ' mang ??n gi' + R + ' tr? ?' + R + 'ch th?c cho t?t c? kh' + R + 'ch h' + R + 'ng c' + R + ' chung',
    'ch\u00FAng t\u00F4i l\u00E0 ph\u1EE5c v\u1EE5 v\u00E0 mang \u0111\u1EBFn gi\u00E1 tr\u1ECB \u0111\u00EDch th\u1EF1c cho t\u1EA5t c\u1EA3 kh\u00E1ch h\u00E0ng c\u00F3 chung',
  ],
  [
    'ni?m ?am\n                                    m' + R + ' v?i nh?ng con s? ??nh c?p.',
    'ni\u1EC1m \u0111am\n                                    m\u00EA v\u1EDBi nh\u1EEFng con s\u1ED1 \u0111\u1EC9nh c\u1EA5p.',
  ],
  [
    '10.000+ bi?n s? ?? v? tay ch? m?i c?ng s? ??ng h?nh ph?p l? chuy?n nghi?p c\u1EE7a',
    '10.000+ bi\u1EC3n s\u1ED1 \u0111\u00E3 v\u1EC1 tay ch\u1EE7 m\u1EDBi c\u00F9ng s\u1EF1 \u0111\u1ED3ng h\u00E0nh ph\u00E1p l\u00FD chuy\u00EAn nghi\u1EC7p c\u1EE7a',
  ],
  [
    '"T? v?n nhi?t t?nh, minh b?ch ph?p l?, giao bi?n ??ng h?n."',
    '"T\u01B0 v\u1EA5n nhi\u1EC7t t\u00ECnh, minh b\u1EA1ch ph\u00E1p l\u00FD, giao bi\u1EC3n \u0111\u00FAng h\u1EA1n."',
  ],
  [
    'Bi?n tam hoa kh?ng ch? ??p v? m?t h?nh th?c m? c?n ?n ch?a nhi?u ?',
    'Bi\u1EC3n tam hoa kh\u00F4ng ch\u1EC9 \u0111\u1EB9p v\u1EC1 m\u1EB7t h\u00ECnh th\u1EE9c m\u00E0 c\u00F2n \u1EA9n ch\u1EE9a nhi\u1EC1u \u00FD',
  ],
  [
    'ngh?a phong th?y s\u00E2u s?c. T\u00ECm hi\u1EC3u c\u00E1ch ch\u1ECDn tam hoa h\u1EE3p m\u1EC7nh...',
    'ngh\u0129a phong th\u1EE7y s\u00E2u s\u1EAFc. T\u00ECm hi\u1EC3u c\u00E1ch ch\u1ECDn tam hoa h\u1EE3p m\u1EC7nh...',
  ],
  [
    'Kinh nghi?m ??u gi? bi?n s? nh? n??c th?nh c?ng v?i',
    'Kinh nghi\u1EC7m \u0111\u1EA5u gi\u00E1 bi\u1EC3n s\u1ED1 nh\u00E0 n\u01B0\u1EDBc th\u00E0nh c\u00F4ng v\u1EDBi',
  ],
  [
    'H??ng d?n chi ti?t c?c b??c tham gia ??u gi?, m?o ??t gi? v? nh?ng',
    'H\u01B0\u1EDBng d\u1EABn chi ti\u1EBFt c\u00E1c b\u01B0\u1EDBc tham gia \u0111\u1EA5u gi\u00E1, m\u1EB9o \u0111\u1EB7t gi\u00E1 v\u00E0 nh\u1EEFng',
  ],
  [
    'l?u ? ?? kh?ng b? l? bi?n s? y?u th?ch...',
    'l\u01B0u \u00FD \u0111\u1EC3 kh\u00F4ng b\u1ECF l\u1EE1 bi\u1EC3n s\u1ED1 y\u00EAu th\u00EDch...',
  ],
  [
    'Th? t?c chuy?n nh??ng bi\u1EC3n s\u1ED1 \u0111\u1EB9p c?n chu?n b? nh?ng',
    'Th\u1EE7 t\u1EE5c chuy\u1EC3n nh\u01B0\u1EE3ng bi\u1EC3n s\u1ED1 \u0111\u1EB9p c\u1EA7n chu\u1EA9n b\u1ECB nh\u1EEFng',
  ],
  ['Th? t?c chuy?n nh??ng', 'Th\u1EE7 t\u1EE5c chuy\u1EC3n nh\u01B0\u1EE3ng'],
  [
    'Checklist ??y ?? gi?y t? v? quy tr?nh chuy?n nh??ng bi\u1EC3n s\u1ED1 \u0111\u1EB9p an',
    'Checklist \u0111\u1EA7y \u0111\u1EE7 gi\u1EA5y t\u1EDD v\u00E0 quy tr\u00ECnh chuy\u1EC3n nh\u01B0\u1EE3ng bi\u1EC3n s\u1ED1 \u0111\u1EB9p an',
  ],
  [
    'to\u00E0n, ?\u00F3ng quy ??nh...',
    'to\u00E0n, \u0111\u00FAng quy \u0111\u1ECBnh...',
  ],
  [
    '88 B?c S?n, Ch?c\n                            S?n, Ch??ng M?, H\u00E0 N\u1ED9i',
    '88 B\u1EAFc S\u01A1n, Ch\u00FAc\n                            S\u01A1n, Ch\u01B0\u01A1ng M\u1EF9, H\u00E0 N\u1ED9i',
  ],
  [
    'alt="?' + R + ' ??ng k' + R + ' B? C' + R + 'ng Th??ng"',
    'alt="\u0110\u00E3 \u0111\u0103ng k\u00FD B\u1ED9 C\u00F4ng Th\u01B0\u01A1ng"',
  ],
  [
    'C?t m?c m?i ?\u00E1nh d?u h\u00E0nh tr\u00ECnh 15 n?m ph\u00E1t tri\u1EC3n trong th?',
    'C\u1ED9t m\u1ED1c m\u1EDBi \u0111\u00E1nh d\u1EA5u h\u00E0nh tr\u00ECnh 15 n\u0103m ph\u00E1t tri\u1EC3n trong th\u1ECB',
  ],
  ['tr??ng Bi\u1EC3n s\u1ED1 \u0111\u1EB9p', 'tr\u01B0\u1EDDng Bi\u1EC3n s\u1ED1 \u0111\u1EB9p'],
];

direct.sort((a, b) => b[0].length - a[0].length);
for (const [from, to] of direct) {
  if (s.includes(from)) {
    s = s.split(from).join(to);
    n++;
  }
}

fs.writeFileSync(file, s, 'utf8');
const bad = s.split(/\n/).filter((l) => /[?]/.test(l) || l.includes(R)).length;
console.log(`Pass 4: ${n} fixes. Suspicious lines: ${bad}`);
