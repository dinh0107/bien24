/**
 * Pass 2: fix remaining corrupted Vietnamese text in index.html.
 * Text only — no class/image/path/CSS changes.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const file = path.join(root, 'index.html');
let s = fs.readFileSync(file, 'utf8');
const R = '\uFFFD';

/** Undo accidental short replacements from pass 1 */
const undo = [
  ['Thổ t?c', 'Thủ tục'],
  ['Thổi gian', 'Thời gian'],
  ['Mộc ti\uFFFDu', 'Mục tiêu'],
  ['Mộc tiêu', 'Mục tiêu'], // if already partially fixed
  ['B? C\uFFFDng Thổ?ng', 'Bộ Công Thương'],
];

/** Exact replacements (longest first) — R = U+FFFD in corrupted file */
const pairs = [
  ['Bien24h ? ??nh danh t? A ??n Z | Bi?n số đẹp', 'Bien24h – Định danh từ A đến Z | Biển số đẹp'],
  ['Bien24h h? tr? t\uFFFDm bi?n theo y\uFFFDu c?u v\uFFFD t? v?n th? t?c ph\uFFFDp l\uFFFD tr?n g\uFFFDi ? minh b?ch, nhanh ch\uFFFDng, ?\uFFFDng quy ??nh.', 'Bien24h hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh bạch, nhanh chóng, đúng quy định.'],
  ['"Bi?n số đẹp, th? t?c sang t\uFFFDn nhanh g?n, ??i ng? h? tr? t?n\n                            t\uFFFDnh t? A ??n Z."', '"Biển số đẹp, thủ tục sang tên nhanh gọn, đội ngũ hỗ trợ tận\n                            tình từ A đến Z."'],
  ['"T? v?n nhi\uFFFDt t\uFFFDnh, minh b?ch ph\uFFFDp l\uFFFD, giao bi?n ?\uFFFDng h?n."', '"Tư vấn nhiệt tình, minh bạch pháp lý, giao biển đúng hạn."'],
  ['10.000+ bi?n s? ?\uFFFD v? tay ch? m\uFFFDi c\uFFFDng s? ??ng h\uFFFDnh ph\uFFFDp l\uFFFD chuy\uFFFDn nghi?p c?a\n                    Bien24h.', '10.000+ biển số đã về tay chủ mới cùng sự đồng hành pháp lý chuyên nghiệp của\n                    Bien24h.'],
  ['??i di?n tham gia ??u gi\uFFFD bi?n s? nh\uFFFD n\uFFFD\uFFFDc. T? v?n chi\uFFFDn l\uFFFD\uFFFDc tr?\n                            gi\uFFFD ?? s? h?u bi?n ??p v?i ng\uFFFDn s\uFFFDch t?i ?u nh\uFFFDt.', 'Đại diện tham gia đấu giá biển số nhà nước. Tư vấn chiến lược trị\n                            giá để sở hữu biển đẹp với ngân sách tối ưu nhất.'],
  ['C?p nh?t nh?ng thay ??i quan tr?ng trong th\uFFFDng t? m?i nh?t v? vi?c\n                            c?p, thu h?i v\uFFFD qu?n l\uFFFD bi?n s? ??nh danh...', 'Cập nhật những thay đổi quan trọng trong thông tư mới nhất về việc\n                            cấp, thu hồi và quản lý biển số định danh...'],
  ['C?t m?c m?i ?\uFFFDnh d?u h\uFFFDnh tr\uFFFDnh 15 n?m ph\uFFFDt tri?n trong th?\n                            tr\uFFFD\uFFFDng Bi?n số đẹp', 'Cột mốc mới đánh dấu hành trình 15 năm phát triển trong thị\n                            trường Biển số đẹp'],
  ['Checklist ??y ?? gi?y t? v\uFFFD quy tr\uFFFDnh chuy?n nh\uFFFD\uFFFDng bi?n số đẹp an\n                            to\uFFFDn, ?\uFFFDng quy ??nh...', 'Checklist đầy đủ giấy tờ và quy trình chuyển nhượng biển số đẹp an\n                            toàn, đúng quy định...'],
  ['H\uFFFD\uFFFDng d?n chi ti?t c\uFFFDc b\uFFFD\uFFFDc tham gia ??u gi\uFFFD, m?o ??t gi\uFFFD v\uFFFD nh?ng\n                            l?u \uFFFD ?? kh\uFFFDng b? l\uFFFD bi?n s? y\uFFFDu th\uFFFDch...', 'Hướng dẫn chi tiết các bước tham gia đấu giá, mẹo đặt giá và những\n                            lưu ý để không bỏ lỡ biển số yêu thích...'],
  ['Gi?i m\uFFFD \uFFFD ngh?a bi?n s? Tam Hoa - ?\uFFFDu l\uFFFD con s? mang\n                                l?i t\uFFFDi l?c?', 'Giải mã ý nghĩa biển số Tam Hoa - Đâu là con số mang\n                                lại tài lộc?'],
  ['Gi?i m\uFFFD \uFFFD ngh?a phong th?y, t\uFFFDi l?c v\uFFFD th\uFFFDng \uFFFDi?p ?n sau t?ng d\uFFFDy\n                                s?. Kh\uFFFDm ph\uFFFD xem bi?n s? hi?n t?i c\uFFFD mang l?i may m?n cho b?n.', 'Giải mã ý nghĩa phong thủy, tài lộc và thông điệp ẩn sau từng dãy\n                                số. Khám phá xem biển số hiện tại có mang lại may mắn cho bạn.'],
  ['Bi?n tam hoa kh\uFFFDng ch? ??p v? m?t h\uFFFDnh th?c m\uFFFD c\uFFFDn ?n ch?a nhi\uFFFDu \uFFFD\n                            ngh?a phong th?y s\uFFFDu s?c. T\uFFFDm hi?u c\uFFFDch ch?n tam hoa h?p m?nh...', 'Biển tam hoa không chỉ đẹp về mặt hình thức mà còn ẩn chứa nhiều ý\n                            nghĩa phong thủy sâu sắc. Tìm hiểu cách chọn tam hoa hợp mệnh...'],
  ['V?i 17 n?m kinh nghi?m ch?i số đẹp, Bi?n 24h t? v?n gi?i ph\uFFFDp ch?n\n                            bi?n c\uFFFD nh\uFFFDn h\uFFFDa ?\uFFFDng theo nhu c?u c?a ch? xe', 'Với 17 năm kinh nghiệm chơi số đẹp, Biển 24h tư vấn giải pháp chọn\n                            biển cá nhân hóa đúng theo nhu cầu của chủ xe'],
  ['Thu?n d\uFFFDng theo ni?m ?am m\uFFFD \uFFFDy, th?u hi?u gi\uFFFD tr? c?a nh?ng con s? mang l?i s? th\uFFFDnh\n                                    v\uFFFD\uFFFDng,\n                                    anh Tuấn SIM ?\uFFFD m? r\uFFFDng th\uFFFDm l?nh v?c bi?n số đẹp v?i th\uFFFD\uFFFDng hi?u Bi?n 24h.', 'Thuận dòng theo niềm đam mê ấy, thấu hiểu giá trị của những con số mang lại sự thành\n                                    vượng,\n                                    anh Tuấn SIM đã mở rộng thêm lĩnh vực biển số đẹp với thương hiệu Biển 24h.'],
  ['ch\uFFFDng t\uFFFDi l\uFFFD ph?c v? v\uFFFD mang ??n gi\uFFFD tr? ?\uFFFDch th?c cho t?t c? kh\uFFFDch h\uFFFDng c\uFFFD chung\n                                    ni?m ?am\n                                    m\uFFFD v?i nh?ng con s? ??ng c?p.', 'chúng tôi là phục vụ và mang đến giá trị đích thực cho tất cả khách hàng có chung\n                                    niềm đam\n                                    mê với những con số đỉnh cấp.'],
  ['Mr. Tuấn SIM c\uFFFD 17 n?m kinh nghi?m v\uFFFD ?am m\uFFFD ch\uFFFDy b?ng trong l?nh v?c SIM số đẹp, l\uFFFD\n                                    ng\uFFFD\uFFFDi\n                                    s\uFFFDng l?p c?a th\uFFFD\uFFFDng hi?u Sim24h uy t\uFFFDn.', 'Mr. Tuấn SIM có 17 năm kinh nghiệm và đam mê cháy bỏng trong lĩnh vực SIM số đẹp, là\n                                    người\n                                    sáng lập của thương hiệu Sim24h uy tín.'],
  ['Quy ??nh m?i nh?t 2026 v? ??nh danh bi?n s? xe b?n c?n\n                                bi?t.', 'Quy định mới nhất 2026 về định danh biển số xe bạn cần\n                                biết.'],
  ['Th? t?c chuy?n nh\uFFFD\uFFFDng bi?n số đẹp c?n chu?n b? nh?ng\n                                g\uFFFD?', 'Thủ tục chuyển nhượng biển số đẹp cần chuẩn bị những\n                                gì?'],
  ['Th?i gian nh?n bi?n s? ???c cam k?t r\uFFFD r\uFFFDng theo t?ng ??i t??ng kh\uFFFDch h\uFFFDng,\n                        ??m b?o ?\uFFFDng ti?n ?? v\uFFFD ?\uFFFDng quy ??nh ph\uFFFDp lu?t.', 'Thời gian nhận biển số được cam kết rõ ràng theo từng đối tượng khách hàng,\n                        đảm bảo đúng tiến độ và đúng quy định pháp luật.'],
  ['Kinh nghi?m ??u gi\uFFFD bi?n s? nh\uFFFD n\uFFFD\uFFFDc th\uFFFDnh c\uFFFDng v?i\n                                ng\uFFFDn s\uFFFDch t?i', 'Kinh nghiệm đấu giá biển số nhà nước thành công với\n                                ngân sách tối'],
  ['X\uFFFDc ??nh gi\uFFFD tr? th?c t? c?a bi?n s? tr\uFFFDn th? tr\uFFFD\uFFFDng hi?n nay d?a\n                                tr\uFFFDn thu?t to\uFFFDn ph\uFFFDn t\uFFFDch ?? hi?m, \uFFFD ngh?a v\uFFFD xu h\uFFFD\uFFFDng.', 'Xác định giá trị thực tế của biển số trên thị trường hiện nay dựa\n                                trên thuật toán phân tích độ hiếm, ý nghĩa và xu hướng.'],
  ['G?n xe c?: L\uFFFDm th? t?c h?p\n                                th?c h\uFFFDa, sau ?\uFFFD ??nh danh.', 'Gắn xe cũ: Làm thủ tục hợp\n                                thức hóa, sau đó định danh.'],
  ['Ti?n h\uFFFDnh chu?n b? v\uFFFD n?p h? s? theo ph\uFFFD\uFFFDng \uFFFDn ?\uFFFD th?ng nh?t.', 'Tiến hành chuẩn bị và nộp hồ sơ theo phương án đã thống nhất.'],
  ['K\uFFFD h?p ??ng c\uFFFDng ch?ng, ra d?u ho\uFFFDn t?t th? t?c ph\uFFFDp l\uFFFD.', 'Ký hợp đồng công chứng, ra dấu hoàn tất thủ tục pháp lý.'],
  ['88 B?c S?n, Ch\uFFFDc\n                            S?n, Ch\uFFFD\uFFFDng M?, Hà Nội', '88 Bắc Sơn, Chúc\n                            Sơn, Chương Mỹ, Hà Nội'],
  ['?nh 2 m?t c?n c??c c\uFFFDng d\uFFFDn 2 v? ch?ng', 'Ảnh 2 mặt căn cước công dân 2 vợ chồng'],
  ['?nh 2 m?t c?n c??c c\uFFFDng d\uFFFDn', 'Ảnh 2 mặt căn cước công dân'],
  ['I. ??i v?i kh\uFFFDch h\uFFFDng c\uFFFD v? / ch?ng', 'I. Đối với khách hàng có vợ / chồng'],
  ['II. ??i v?i kh\uFFFDch h\uFFFDng ??c th\uFFFDn', 'II. Đối với khách hàng độc thân'],
  ['Gi?y ??ng k\uFFFD k?t h\uFFFDn', 'Giấy đăng ký kết hôn'],
  ['Gi?y x\uFFFDc nh?n ??c th\uFFFDn', 'Giấy xác nhận độc thân'],
  ['N?i dung h? s? doanh nghi?p ?ang ???c c?p nh?t.', 'Nội dung hồ sơ doanh nghiệp đang được cập nhật.'],
  ['T\uFFFDm bi?n c\uFFFD th? 29L 99999, b?n h\uFFFDy nh?p 29L99999', 'Tìm biển cụ thể 29L 99999, bạn hãy nhập 29L99999'],
  ['T\uFFFDm bi?n c\uFFFD ??u 29L, ?u\uFFFDi b?t k?, b?n h\uFFFDy nh?p 29L', 'Tìm biển có đầu 29L, đuôi bất kỳ, bạn hãy nhập 29L'],
  ['T\uFFFDm bi?n c\uFFFD ??u 29L, trong d\uFFFDy c\uFFFD ch?a 68, b?n h\uFFFDy nh?p 29L*68', 'Tìm biển có đầu 29L, trong dãy có chứa 68, bạn hãy nhập 29L*68'],
  ['Kh\uFFFDm ph\uFFFD Kho bi?n số đẹp nh?t ?', 'Khám phá Kho biển số đẹp nhất →'],
  ['Kh\uFFFDm ph\uFFFD th\uFFFDm bi?n số đẹp ?', 'Khám phá thêm biển số đẹp →'],
  ['T\uFFFDm hi?u th\uFFFDm v? Founder ?', 'Tìm hiểu thêm về Founder →'],
  ['T?t c? b\uFFFDi vi?t ?', 'Tất cả bài viết →'],
  ['Tr?i nghi?m ngay ?', 'Trải nghiệm ngay →'],
  ['??nh gi\uFFFD ngay ?', 'Định giá ngay →'],
  ['Anh L\uFFFD V?n Nam, ?\uFFFD N?ng', 'Anh Lê Văn Nam, Đà Nẵng'],
  ['Founder th\uFFFD\uFFFDng hi?u Sim24h &amp; Bien24h', 'Founder thương hiệu Sim24h &amp; Bien24h'],
  ['H? tr? ??u gi\uFFFD bi?n s?', 'Hỗ trợ đấu giá biển số'],
  ['??i di?n tham gia ??u gi\uFFFD bi?n s? nh\uFFFD n\uFFFD\uFFFDc. T? v?n chi\uFFFDn l\uFFFD\uFFFDc tr?', 'Đại diện tham gia đấu giá biển số nhà nước. Tư vấn chiến lược trị'],
  ['gi\uFFFD ?? s? h?u bi?n ??p v?i ng\uFFFDn s\uFFFDch t?i ?u nh\uFFFDt.', 'giá để sở hữu biển đẹp với ngân sách tối ưu nhất.'],
  ['alt="?� ??ng k� B? C�ng Thổ?ng"', 'alt="Đã đăng ký Bộ Công Thương"'],
  ['alt="D�n Tr�"', 'alt="Dân Trí"'],
  ['alt="Thanh Ni�n"', 'alt="Thanh Niên"'],
  ['alt="Th\uFFFDm v\uFFFDo gi?"', 'alt="Thêm vào giỏ"'],
  ['aria-label="?�ng b? l?c"', 'aria-label="Đóng bộ lọc"'],
  ['<span class="id-docs__tab-emoji" aria-hidden="true">??</span>', '<span class="id-docs__tab-emoji" aria-hidden="true">🏢</span>'],
  ['<div class="service-card__icon">??</div>', '<div class="service-card__icon">🔮</div>'],
  ['H? tr? t\uFFFDm bi?n theo y\uFFFDu c?u v\uFFFD t? v?n th? t?c ph\uFFFDp l\uFFFD tr?n g\uFFFDi ? minh', 'Hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh'],
  ['nhanh ch\uFFFDng, ?\uFFFDng quy ??nh.', 'nhanh chóng, đúng quy định.'],
  ['??nh danh t? A ??n Z', 'Định danh từ A đến Z'],
  ['Bi?n số đẹp Bien24h', 'Biển số đẹp Bien24h'],
  ['Bi?n số đẹp', 'Biển số đẹp'],
  ['Bi?n s? Hải Phòng', 'Biển số Hải Phòng'],
  ['H? tr? t\uFFFDm bi?n theo y\uFFFDu c?u v\uFFFD t? v?n th? t?c ph\uFFFDp l\uFFFD tr?n g\uFFFDi ? minh b?ch, nhanh ch\uFFFDng, ?\uFFFDng quy ??nh.', 'Hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh bạch, nhanh chóng, đúng quy định.'],
  ['H? tr? t\uFFFDm bi?n theo y\uFFFDu c?u v\uFFFD t? v?n th? t?c ph\uFFFDp l\uFFFD tr?n g\uFFFDi ? minh\n                            b?ch,', 'Hỗ trợ tìm biển theo yêu cầu và tư vấn thủ tục pháp lý trọn gói – minh\n                            bạch,'],
  ['minh b?ch ? ??n gi?n', 'minh bạch – đơn giản'],
  ['B?o m?t tuy?t\n                                    ??i', 'Bảo mật tuyệt\n                                    đối'],
  ['N?m ?am m\uFFFD<br>số đẹp', 'Năm đam mê<br>số đẹp'],
  ['Follow ch? ??<br>số đẹp', 'Follow chủ đề<br>số đẹp'],
  ['H?ng Y\uFFFDn', 'Hưng Yên'],
  ['?\uFFFD N?ng', 'Đà Nẵng'],
  ['10.450.000 ?', '10.450.000 ₫'],
  ['Thanh to\uFFFDn tr??c 30% - 50% gi\uFFFD tr? h?p ??ng.', 'Thanh toán trước 30% - 50% giá trị hợp đồng.'],
  ['Ch?n ph\uFFFD\uFFFDng \uFFFDn ??nh danh', 'Chọn phương án định danh'],
  ['T?i ?a 7 ng\uFFFDy', 'Tối đa 7 ngày'],
  ['T?i ?a 10 ng\uFFFDy', 'Tối đa 10 ngày'],
  ['Th? t?c chuy?n nh\uFFFD\uFFFDng', 'Thủ tục chuyển nhượng'],
  ['Th? t?c ??nh danh', 'Thủ tục định danh'],
];

// Second service card icon (only second occurrence)
let iconCount = 0;
s = s.replace(/<div class="service-card__icon">\?\?<\/div>/g, (m) => {
  iconCount++;
  return iconCount === 2 ? '<div class="service-card__icon">⚖️</div>' : m;
});

const all = [...undo, ...pairs].sort((a, b) => b[0].length - a[0].length);
let applied = 0;
for (const [from, to] of all) {
  if (s.includes(from)) {
    s = s.split(from).join(to);
    applied++;
  }
}

// Copy id-docs texts from chi-tiet-san-pham.html (reference)
const ref = fs.readFileSync(path.join(root, 'chi-tiet-san-pham.html'), 'utf8');
const idDocsTexts = [];
ref.replace(/class="id-docs[^"]*"[^>]*>([^<]+)</g, () => {});
const refSection = ref.match(/<div class="id-docs"[\s\S]*?<\/div>\s*\n\s*<div class="services-banner">/);
if (refSection) {
  const refTexts = [...refSection[0].matchAll(/>([^<]+)</g)]
    .map((m) => m[1].trim())
    .filter((t) => t && !t.startsWith('images/') && !/^\d+$/.test(t) && t.length > 1);

  const idxStart = s.indexOf('<div class="id-docs"');
  const idxEnd = s.indexOf('<div class="services-banner">', idxStart);
  if (idxStart !== -1 && idxEnd !== -1) {
    let block = s.slice(idxStart, idxEnd);
    let ti = 0;
    block = block.replace(/>([^<]+)</g, (full, text) => {
      const trimmed = text.trim();
      if (!trimmed || trimmed.startsWith('images/') || /^\d+$/.test(trimmed)) return full;
      if (/[?\uFFFD]/.test(trimmed) && refTexts[ti]) {
        const fixed = refTexts[ti];
        ti++;
        return '>' + text.replace(trimmed, fixed) + '<';
      }
      if (refTexts[ti] && trimmed === refTexts[ti]) ti++;
      return full;
    });
    s = s.slice(0, idxStart) + block + s.slice(idxEnd);
  }
}

fs.writeFileSync(file, s, 'utf8');

const badLines = s.split(/\n/).filter((l) => /[?]/.test(l) || l.includes(R)).length;
console.log(`Pass 2: applied ${applied} rules. Lines still suspicious: ${badLines}`);
