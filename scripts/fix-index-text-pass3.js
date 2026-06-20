/** Pass 3: fix remaining corrupted text using exact strings from file. */
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(file, 'utf8');
const R = '\uFFFD';

const pairs = [
  ['T\uFFFDm bi?n c? th? 29L 99999, b?n h\uFFFDy nh?p 29L99999', 'Tìm biển cụ thể 29L 99999, bạn hãy nhập 29L99999'],
  [
    'Thời gian nh?n bi?n s? ???c cam k?t r\uFFFD r\uFFFDng theo t?ng ??i t??ng kh\uFFFDch h\uFFFDng,',
    'Thời gian nhận biển số được cam kết rõ ràng theo từng đối tượng khách hàng,',
  ],
  [
    '??m b?o ?\uFFFDng ti?n ?? v\uFFFD ?\uFFFDng quy ??nh ph\uFFFDp lu?t.',
    'đảm bảo đúng tiến độ và đúng quy định pháp luật.',
  ],
  ['Ch?n ph??ng \uFFFDn ??nh danh', 'Chọn phương án định danh'],
  ['Thủ tục ??nh danh', 'Thủ tục định danh'],
  [
    'Ti?n h\uFFFDnh chu?n b? v\uFFFD n?p h? s? theo ph??ng \uFFFDn ?\uFFFD th?ng nh?t.',
    'Tiến hành chuẩn bị và nộp hồ sơ theo phương án đã thống nhất.',
  ],
  [
    '??i di?n tham gia ??u gi\uFFFD bi?n s? nh\uFFFD n\uFFFD\uFFFDc. T? v?n chi\uFFFDn l\uFFFD\uFFFDc tr?',
    'Đại diện tham gia đấu giá biển số nhà nước. Tư vấn chiến lược trị',
  ],
  [
    'gi\uFFFD ?? s? h?u bi?n ??p v?i ng\uFFFDn s\uFFFDch t?i ?u nh\uFFFDt.',
    'giá để sở hữu biển đẹp với ngân sách tối ưu nhất.',
  ],
  [
    'Gi?i m\uFFFD \uFFFD ngh?a phong th?y, t\uFFFDi l?c v\uFFFD th\uFFFDng \uFFFDi?p ?n sau t?ng d\uFFFDy',
    'Giải mã ý nghĩa phong thủy, tài lộc và thông điệp ẩn sau từng dãy',
  ],
  [
    's?. Kh\uFFFDm ph\uFFFD xem bi?n s? hi?n t?i c\uFFFD mang l?i may m?n cho b?n.',
    'số. Khám phá xem biển số hiện tại có mang lại may mắn cho bạn.',
  ],
  [
    'X\uFFFDc ??nh gi\uFFFD tr? th?c t? c?a bi?n s? tr\uFFFDn th? tr\uFFFD\uFFFDng hi?n nay d?a',
    'Xác định giá trị thực tế của biển số trên thị trường hiện nay dựa',
  ],
  [
    'tr\uFFFDn thu?t to\uFFFDn ph\uFFFDn t\uFFFDch ?? hi?m, \uFFFD ngh?a v\uFFFD xu h\uFFFD\uFFFDng.',
    'trên thuật toán phân tích độ hiếm, ý nghĩa và xu hướng.',
  ],
  ['Founder th??ng hi?u Sim24h &amp; Bien24h', 'Founder thương hiệu Sim24h &amp; Bien24h'],
  [
    'Mr. Tu\uFFFDn SIM c\uFFFD 17 n?m kinh nghi?m v\uFFFD ?am m\uFFFD ch\uFFFDy b?ng trong l?nh v?c SIM s\uFFFD\uFFFD \uFFFD\uFFFDp, l\uFFFD',
    'Mr. Tuấn SIM có 17 năm kinh nghiệm và đam mê cháy bỏng trong lĩnh vực SIM số đẹp, là',
  ],
  // fix if already partially has Tuấn
  [
    'Mr. Tuấn SIM c\uFFFD 17 n?m kinh nghi?m v\uFFFD ?am m\uFFFD ch\uFFFDy b?ng trong l?nh v?c SIM số đẹp, l\uFFFD',
    'Mr. Tuấn SIM có 17 năm kinh nghiệm và đam mê cháy bỏng trong lĩnh vực SIM số đẹp, là',
  ],
  ['ng\uFFFD\uFFFDi', 'người'],
  ['ng??i', 'người'],
  ['s\uFFFDng l?p c?a th\uFFFD\uFFFDng hi?u Sim24h uy t\uFFFDn.', 'sáng lập của thương hiệu Sim24h uy tín.'],
  ['s\uFFFDng l?p c?a th??ng hi?u Sim24h uy t\uFFFDn.', 'sáng lập của thương hiệu Sim24h uy tín.'],
  [
    'Thu?n d\uFFFDng theo ni?m ?am m\uFFFD \uFFFDy, th?u hi?u gi\uFFFD tr? c?a nh?ng con s? mang l?i s? th\uFFFDnh',
    'Thuận dòng theo niềm đam mê ấy, thấu hiểu giá trị của những con số mang lại sự thành',
  ],
  ['v\uFFFD\uFFFDng,', 'vượng,'],
  ['v??ng,', 'vượng,'],
  [
    'anh Tu\uFFFDn SIM ?\uFFFD m? r\uFFFDng th\uFFFDm l?nh v?c bi?n s\uFFFD\uFFFD \uFFFD\uFFFDp v?i th\uFFFD\uFFFDng hi?u Bi?n 24h. M\uFFFD\uFFFDc ti\uFFFDu',
    'anh Tuấn SIM đã mở rộng thêm lĩnh vực biển số đẹp với thương hiệu Biển 24h. Mục tiêu',
  ],
  [
    'anh Tuấn SIM ?\uFFFD m? r\uFFFDng th\uFFFDm l?nh v?c bi?n số đẹp v?i th??ng hi?u Bi?n 24h. Mục tiêu',
    'anh Tuấn SIM đã mở rộng thêm lĩnh vực biển số đẹp với thương hiệu Biển 24h. Mục tiêu',
  ],
  ['c?a', 'của'],
  [
    '10.000+ bi?n s? ?\uFFFD v? tay ch? m\uFFFDi c\uFFFDng s? ??ng h\uFFFDnh ph\uFFFDp l\uFFFD chuy\uFFFDn nghi?p c?a',
    '10.000+ biển số đã về tay chủ mới cùng sự đồng hành pháp lý chuyên nghiệp của',
  ],
  [
    '"T? v?n nhi\uFFFDt t\uFFFDnh, minh b?ch ph\uFFFDp l\uFFFD, giao bi?n ?\uFFFDng h?n."',
    '"Tư vấn nhiệt tình, minh bạch pháp lý, giao biển đúng hạn."',
  ],
  [
    'C?t m?c m?i ?\uFFFDnh d?u h\uFFFDnh tr\uFFFDnh 15 n?m ph\uFFFDt tri?n trong th?',
    'Cột mốc mới đánh dấu hành trình 15 năm phát triển trong thị',
  ],
  ['tr\uFFFD\uFFFDng Bi\uFFFD\uFFFDn s\uFFFD\uFFFD \uFFFD\uFFFDp', 'trường Biển số đẹp'],
  ['tr??ng Biển số đẹp', 'trường Biển số đẹp'],
  ['Tất cả b\uFFFDi vi?t ?', 'Tất cả bài viết →'],
  ['Tất cả bi vi?t ?', 'Tất cả bài viết →'],
  [
    'Bi?n tam hoa kh\uFFFDng ch? ??p v? m?t h\uFFFDnh th?c m\uFFFD c\uFFFDn ?n ch?a nhi\uFFFDu \uFFFD',
    'Biển tam hoa không chỉ đẹp về mặt hình thức mà còn ẩn chứa nhiều ý',
  ],
  [
    'ngh?a phong th?y s\uFFFDu s?c. T\uFFFDm hi?u c\uFFFDch ch?n tam hoa h?p m?nh...',
    'nghĩa phong thủy sâu sắc. Tìm hiểu cách chọn tam hoa hợp mệnh...',
  ],
  [
    'Kinh nghi?m ??u gi\uFFFD bi?n s? nh\uFFFD n\uFFFD\uFFFDc th\uFFFDnh c\uFFFDng v?i',
    'Kinh nghiệm đấu giá biển số nhà nước thành công với',
  ],
  ['ng\uFFFDn s\uFFFDch t?i', 'ngân sách tối'],
  [
    'H\uFFFD\uFFFDng d?n chi ti?t c\uFFFDc b\uFFFD\uFFFDc tham gia ??u gi\uFFFD, m?o ??t gi\uFFFD v\uFFFD nh?ng',
    'Hướng dẫn chi tiết các bước tham gia đấu giá, mẹo đặt giá và những',
  ],
  [
    'l?u \uFFFD ?? kh\uFFFDng b? l\uFFFD bi?n s? y\uFFFDu th\uFFFDch...',
    'lưu ý để không bỏ lỡ biển số yêu thích...',
  ],
  [
    'Thủ tục chuy?n nh\uFFFD\uFFFDng bi?n số đẹp c?n chu?n b? nh?ng',
    'Thủ tục chuyển nhượng biển số đẹp cần chuẩn bị những',
  ],
  ['g\uFFFD?', 'gì?'],
  [
    'Checklist ??y ?? gi?y t? v\uFFFD quy tr\uFFFDnh chuy?n nh\uFFFD\uFFFDng bi?n số đẹp an',
    'Checklist đầy đủ giấy tờ và quy trình chuyển nhượng biển số đẹp an',
  ],
  ['to\uFFFDn, ?\uFFFDng quy ??nh...', 'toàn, đúng quy định...'],
  [
    '88 B?c S?n, Ch\uFFFDc\n                            S?n, Ch\uFFFD\uFFFDng M?, Hà Nội',
    '88 Bắc Sơn, Chúc\n                            Sơn, Chương Mỹ, Hà Nội',
  ],
  ['Thủ tục chuy?n nh\uFFFD\uFFFDng', 'Thủ tục chuyển nhượng'],
  ['Bi?n 24h', 'Biển 24h'],
];

pairs.sort((a, b) => b[0].length - a[0].length);
let n = 0;
for (const [from, to] of pairs) {
  if (s.includes(from)) {
    s = s.split(from).join(to);
    n++;
  }
}

fs.writeFileSync(file, s, 'utf8');
const bad = s.split(/\n/).filter((l) => /[?]/.test(l) || l.includes(R)).length;
console.log(`Pass 3: ${n} rules applied. Suspicious lines: ${bad}`);
