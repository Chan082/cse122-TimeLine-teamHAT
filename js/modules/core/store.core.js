/* [PHAN-CONG SV3] Sử Việt — Tầng dữ liệu · lõi: bộ nhớ, dữ liệu mẫu, truy vấn chung, nhật ký.
   Tách từ store.js; các phần nạp theo thứ tự store.core -> student -> teacher -> content -> api và chia sẻ qua SV._store. */
window.SV = window.SV || {};
(function () {
  const ctx = SV._store = SV._store || {};
  let state = null;
  Object.defineProperty(ctx, 'state', { get: () => state, configurable: true });
  const causalLinks = (...a) => ctx.causalLinks(...a);
  const seedArticles = (...a) => ctx.seedArticles(...a);
  const seedFigures = (...a) => ctx.seedFigures(...a);
  const seedTimeline = (...a) => ctx.seedTimeline(...a);

  const localStorage = SV.api.storage;      /* dữ liệu đi qua js/api.js; localStorage ở đây chỉ còn dùng cho phiên đăng nhập */
  const KEY = SV.api.KEY;
  const SESSION = 'suviet-session-v6';

  /* ------------------------------ Tiện ích ------------------------------ */
  const uid = (p) => p + '-' + Math.random().toString(36).slice(2, 9);
  const now = () => new Date().toISOString();
  const norm = (s) => String(s == null ? '' : s).trim().toLowerCase();

  function parseYear(date) {
    if (!date) return null;
    const neg = date.startsWith('-');
    const y = parseInt(neg ? date.slice(1) : date, 10);
    return neg ? -y : y;
  }

  /* ------------------------------- Seed --------------------------------- */
  function seedBase() {
    const classes = [
      { id: 'c-10a2', name: '10A2', grade: 10, code: '10A2-SV26', teacherId: 'u-gv1', room: 'P.204', term: 'current', createdAt: '2025-08-15T02:00:00.000Z' },
      { id: 'c-11a7', name: '11A7', grade: 11, code: '11A7-SV26', teacherId: 'u-gv1', room: 'P.301', term: 'current', createdAt: '2025-08-15T02:10:00.000Z' },
      { id: 'c-12a1', name: '12A1', grade: 12, code: '12A1-SV26', teacherId: 'u-gv2', room: 'P.105', term: 'current', createdAt: '2025-08-15T02:20:00.000Z' },
      { id: 'c-12a1-past', name: '12A1 (2025-2026)', grade: 12, code: '12A1-K1', teacherId: 'u-gv2', room: 'P.105', term: 'past', createdAt: '2024-08-15T02:20:00.000Z' }
    ];
    const users = [
      { id: 'u-ad1', code: '900001', name: 'Trần Hoài An', email: 'admin@suviet.edu.vn', password: '123456', role: 'admin', classId: null, grades: [], status: 'active', createdAt: '2024-07-01T01:00:00.000Z' },
      { id: 'u-gv1', code: '710001', name: 'Nguyễn Thu Hương', email: 'huong.nguyen@suviet.edu.vn', password: '123456', role: 'teacher', classId: null, grades: [10, 11], status: 'active', createdAt: '2024-08-01T01:00:00.000Z' },
      { id: 'u-gv2', code: '710002', name: 'Lê Quang Dũng', email: 'dung.le@suviet.edu.vn', password: '123456', role: 'teacher', classId: null, grades: [12], status: 'active', createdAt: '2024-08-01T01:10:00.000Z' },
      { id: 'u-hs1', code: '610001', name: 'Nguyễn Minh Anh', email: 'minhanh@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-12a1', grades: [12], status: 'active', createdAt: '2025-08-20T01:00:00.000Z' },
      { id: 'u-hs2', code: '610002', name: 'Phạm Gia Bảo', email: 'giabao@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-12a1', grades: [12], status: 'active', createdAt: '2025-08-20T01:05:00.000Z' },
      { id: 'u-hs3', code: '610003', name: 'Đỗ Khánh Linh', email: 'khanhlinh@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-12a1', grades: [12], status: 'active', createdAt: '2025-08-20T01:10:00.000Z' },
      { id: 'u-hs4', code: '610004', name: 'Vũ Hoàng Nam', email: 'hoangnam@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-11a7', grades: [11], status: 'active', createdAt: '2025-08-21T01:00:00.000Z' },
      { id: 'u-hs5', code: '610005', name: 'Bùi Thanh Trúc', email: 'thanhtruc@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-10a2', grades: [10], status: 'active', createdAt: '2025-08-21T01:10:00.000Z' },
      { id: 'u-hs6', code: '610006', name: 'Lý Bảo Châu', email: 'baochau@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-12a1-past', grades: [12], status: 'active', createdAt: '2024-08-21T01:10:00.000Z' }
    ];
    const assignments = [
      { id: 'a-1', classId: 'c-12a1', grade: 12, title: 'Phân tích ý nghĩa chiến thắng Điện Biên Phủ 1954', desc: 'Trình bày bối cảnh, diễn biến và ý nghĩa lịch sử của chiến dịch. Tối thiểu 400 từ.', due: '2026-12-12', status: 'open', teacherId: 'u-gv2', createdAt: '2026-12-01T02:00:00.000Z' },
      { id: 'a-2', classId: 'c-12a1', grade: 12, title: 'So sánh chiến lược "Chiến tranh cục bộ" và "Việt Nam hóa chiến tranh"', desc: 'Lập bảng so sánh về lực lượng, quy mô, tính chất và kết quả.', due: '2026-12-18', status: 'open', teacherId: 'u-gv2', createdAt: '2026-12-03T02:00:00.000Z' },
      { id: 'a-3', classId: 'c-11a7', grade: 11, title: 'Vì sao Đảng Cộng sản Việt Nam ra đời năm 1930 là bước ngoặt?', desc: 'Nêu bối cảnh, nội dung Hội nghị hợp nhất và ý nghĩa lịch sử.', due: '2026-12-15', status: 'open', teacherId: 'u-gv1', createdAt: '2026-12-02T02:00:00.000Z' },
      { id: 'a-4', classId: 'c-10a2', grade: 10, title: 'Thành tựu tiêu biểu của văn minh Đông Nam Á', desc: 'Chọn 3 thành tựu và phân tích giá trị văn hóa.', due: '2026-12-20', status: 'open', teacherId: 'u-gv1', createdAt: '2026-12-04T02:00:00.000Z' }
    ];
    const submissions = [
      { id: 's-1', assignmentId: 'a-1', studentId: 'u-hs1', content: 'Chiến thắng Điện Biên Phủ là đỉnh cao của cuộc kháng chiến chống Pháp...', score: 8.5, feedback: 'Lập luận tốt, cần bổ sung dẫn chứng về hậu cần.', status: 'graded', submittedAt: '2026-12-03T03:00:00.000Z' },
      { id: 's-2', assignmentId: 'a-1', studentId: 'u-hs2', content: 'Bài làm trình bày bối cảnh và diễn biến chiến dịch theo ba đợt tiến công...', score: null, feedback: '', status: 'pending', submittedAt: '2026-12-05T03:00:00.000Z' },
      { id: 's-3', assignmentId: 'a-2', studentId: 'u-hs3', content: 'Bảng so sánh hai chiến lược chiến tranh của Mỹ ở miền Nam...', score: 7.5, feedback: 'Cần làm rõ khái niệm "Việt Nam hóa chiến tranh".', status: 'returned', submittedAt: '2026-12-04T03:00:00.000Z' }
    ];
    const quizResults = [
      { id: 'q-1', studentId: 'u-hs1', grade: 12, score: 8, total: 8, at: '2026-12-02T04:00:00.000Z' },
      { id: 'q-2', studentId: 'u-hs2', grade: 12, score: 6, total: 8, at: '2026-12-02T04:10:00.000Z' },
      { id: 'q-3', studentId: 'u-hs3', grade: 12, score: 7, total: 8, at: '2026-12-03T04:00:00.000Z' },
      { id: 'q-4', studentId: 'u-hs4', grade: 11, score: 5, total: 8, at: '2026-12-03T04:20:00.000Z' }
    ];
    /* Tiến độ học thử để màn tổng quan có dữ liệu */
    const progress = {
      'u-hs1': { '12.1.1': '2026-11-28T02:00:00.000Z', '12.1.2': '2026-11-29T02:00:00.000Z', '12.1.3': '2026-11-30T02:00:00.000Z', '12.2.1': '2026-12-01T02:00:00.000Z', '12.2.2': '2026-12-02T02:00:00.000Z', '12.3.1': '2026-12-04T02:00:00.000Z', '12.3.2': '2026-12-05T02:00:00.000Z' },
      'u-hs5': { '10.1.1': '2026-11-30T02:00:00.000Z', '10.1.2': '2026-12-01T02:00:00.000Z' }
    };
    const lessonScores = {
      'u-hs1': {
        '12.1.1': { best: 8, at: '2026-11-28T02:00:00.000Z' }, '12.1.2': { best: 10, at: '2026-11-29T02:00:00.000Z' },
        '12.1.3': { best: 7.5, at: '2026-11-30T02:00:00.000Z' }, '12.2.1': { best: 9, at: '2026-12-01T02:00:00.000Z' },
        '12.2.2': { best: 6, at: '2026-12-02T02:00:00.000Z' }, '12.3.1': { best: 8, at: '2026-12-04T02:00:00.000Z' },
        '12.3.2': { best: 5, at: '2026-12-05T02:00:00.000Z' }
      },
      'u-hs5': { '10.1.1': { best: 7, at: '2026-11-30T02:00:00.000Z' }, '10.1.2': { best: 8, at: '2026-12-01T02:00:00.000Z' } }
    };
    const games = [
      { id: 'g-1', type: 'flashcard', title: 'Flashcard: Mốc son 1945 - 1975', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T02:00:00.000Z',
        items: [
          { front: '19/8/1945', back: 'Cách mạng Tháng Tám thành công ở Hà Nội' },
          { front: '2/9/1945', back: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập' },
          { front: '7/5/1954', back: 'Chiến thắng Điện Biên Phủ' },
          { front: '30/4/1975', back: 'Giải phóng miền Nam, thống nhất đất nước' }
        ] },
      { id: 'g-2', type: 'wheel', title: 'Vòng quay: Nhân vật lịch sử Việt Nam', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-03T02:00:00.000Z',
        items: [{ label: 'Hồ Chí Minh' }, { label: 'Võ Nguyên Giáp' }, { label: 'Nguyễn Thị Minh Khai' }, { label: 'Lê Duẩn' }, { label: 'Trường Chinh' }, { label: 'Phan Bội Châu' }] }
        ];
    const materials = [
      /* ===== Nhân vật lịch sử ===== */
      { id: 'm-p1', type: 'person', title: 'Hồ Chí Minh', eventId: '12.3.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:00:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Ho_Chi_Minh_1946.jpg',
        summary: 'Lãnh tụ cách mạng Việt Nam, lãnh đạo Cách mạng Tháng Tám và khai sinh nước Việt Nam Dân chủ Cộng hòa (2/9/1945). Gắn với bài xây dựng chính quyền và kháng chiến toàn quốc.' },
      { id: 'm-p2', type: 'person', title: 'Võ Nguyên Giáp', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:05:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Vo_Nguyen_Giap_1954.jpg',
        summary: 'Đại tướng Tổng tư lệnh, người chỉ huy chiến dịch Điện Biên Phủ (1954) và Đại thắng mùa Xuân 1975.' },
      { id: 'm-p3', type: 'person', title: 'Phan Bội Châu', eventId: '11.5.4', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:06:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Phan_Boi_Chau.jpg',
        summary: 'Nhà yêu nước tiêu biểu đầu thế kỷ XX, khởi xướng phong trào Đông Du, chủ trương dựa vào lực lượng bên ngoài để giành độc lập.' },
      { id: 'm-p4', type: 'person', title: 'Phan Châu Trinh', eventId: '11.5.4', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:07:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0a/Phan_Chau_Trinh.jpg',
        summary: 'Nhà yêu nước chủ trương duy tân, cải cách, "khai dân trí, chấn dân khí, hậu dân sinh".' },
      { id: 'm-p5', type: 'person', title: 'Ngô Quyền', eventId: '10.5.1', grade: 10, teacherId: 'u-gv1', createdAt: '2026-12-02T03:08:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Ngo_Quyen_statue.jpg',
        summary: 'Nhân vật gắn với bước ngoặt tự chủ của dân tộc sau thời Bắc thuộc (liên hệ chiến thắng Bạch Đằng 938, mở đầu thời kỳ độc lập).' },
      { id: 'm-p6', type: 'person', title: 'Trần Hưng Đạo', eventId: '11.4.2', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:09:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Tran_Hung_Dao_Statue_in_Nam_Dinh_City.JPG',
        summary: 'Quốc công Tiết chế thời Trần, chỉ huy kháng chiến chống quân Mông - Nguyên (thế kỷ XIII).' },
      { id: 'm-p7', type: 'person', title: 'Nguyễn Ái Quốc', eventId: '11.5.4', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:10:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Nguyen_Ai_Quoc_1920.jpg',
        summary: 'Người tìm ra con đường cứu nước mới cho dân tộc Việt Nam đầu thế kỷ XX, chuẩn bị điều kiện cho sự ra đời của Đảng Cộng sản Việt Nam.' },

      /* ===== Ảnh tư liệu theo bài (khối 12 ưu tiên) ===== */
      { id: 'm-i1', type: 'image', title: 'Quảng trường Ba Đình, 2/9/1945', eventId: '12.3.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:10:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Ba_Dinh_Square_September_2nd%2C_1945.jpg',
        summary: 'Tư liệu ảnh Lễ Tuyên ngôn Độc lập tại Quảng trường Ba Đình. Gắn với bài xây dựng chính quyền cách mạng và kháng chiến toàn quốc (1945-1946).' },
      { id: 'm-i2', type: 'image', title: 'Cờ chiến thắng Điện Biên Phủ', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:11:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Victory_in_Battle_of_Dien_Bien_Phu.jpg',
        summary: 'Bộ đội Việt Minh phất cờ trên nóc hầm De Castries (7/5/1954), minh họa chiến thắng Điện Biên Phủ và Hiệp định Genève.' },
      { id: 'm-i3', type: 'image', title: 'Xe tăng 390 vào Dinh Độc Lập 30/4/1975', eventId: '12.4.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:12:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/NVA_tank_enters_the_Independence_Palace.jpg',
        summary: 'Khoảnh khắc lịch sử 30/4/1975 trong Đại thắng mùa Xuân, kết thúc kháng chiến chống Mỹ cứu nước.' },
      { id: 'm-i4', type: 'image', title: 'Hội nghị Genève 1954', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:13:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Geneva_Conference_1954.jpg',
        summary: 'Bối cảnh Hội nghị Genève 1954, liên quan trực tiếp đến kết quả của chiến dịch Điện Biên Phủ.' },
      { id: 'm-i5', type: 'image', title: 'Miền Bắc xây dựng CNXH (1954-1960)', eventId: '12.4.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:14:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Hanoi_1950s.jpg',
        summary: 'Tư liệu minh họa không khí xây dựng miền Bắc sau Hiệp định Genève (ảnh tư liệu tham khảo).'},
      { id: 'm-i6', type: 'image', title: 'Sự thành lập ASEAN 1967', eventId: '12.2.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:15:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/ASEAN_Founding_Members_1967.jpg',
        summary: 'Tư liệu về sự ra đời của ASEAN ngày 8/8/1967 (các nước sáng lập ký Tuyên bố Bangkok).' },

      /* ===== Tư liệu khối 11 ===== */
      { id: 'm-i7', type: 'image', title: 'Phong trào Đông Du', eventId: '11.5.4', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:16:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Phan_Boi_Chau_va_cac_dong_chi.jpg',
        summary: 'Ảnh tư liệu về Phan Bội Châu và phong trào yêu nước đầu thế kỷ XX.' },
      { id: 'm-i8', type: 'image', title: 'Kháng chiến chống Mông - Nguyên', eventId: '11.4.2', grade: 11, teacherId: 'u-gv1', createdAt: '2026-12-02T03:17:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Battle_of_Bach_Dang_1288_map_vi.png',
        summary: 'Lược đồ/ảnh tư liệu liên quan kháng chiến chống quân Mông - Nguyên (thế kỷ XIII).' },

      /* ===== Tư liệu khối 10 ===== */
      { id: 'm-i9', type: 'image', title: 'Trống đồng Đông Sơn', eventId: '10.5.1', grade: 10, teacherId: 'u-gv1', createdAt: '2026-12-02T03:18:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Dong_Son_drum.jpg',
        summary: 'Trống đồng Đông Sơn — biểu tượng văn minh Việt cổ (Văn Lang - Âu Lạc).' },
      { id: 'm-i10', type: 'image', title: 'Kim tự tháp Ai Cập cổ đại', eventId: '10.2.1', grade: 10, teacherId: 'u-gv1', createdAt: '2026-12-02T03:19:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/af/All_Gizah_Pyramids.jpg',
        url: 'https://www.hinhanhlichsu.org/p/blog-page_19.html',
        summary: 'Quần thể kim tự tháp Giza — tư liệu minh họa văn minh Ai Cập cổ đại.' },
      { id: 'm-i11', type: 'image', title: 'Thánh địa Mỹ Sơn (Chăm-pa)', eventId: '10.5.2', grade: 10, teacherId: 'u-gv1', createdAt: '2026-12-02T03:20:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/My_Son_temple_ruins%2C_Vietnam.jpg',
        summary: 'Thánh địa Mỹ Sơn — di sản minh họa văn minh Chăm-pa.' },

      /* ===== Video tư liệu ===== */
      { id: 'm-v1', type: 'video', title: 'Toàn cảnh Đại thắng mùa Xuân 1975', eventId: '12.4.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:20:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/NVA_tank_enters_the_Independence_Palace.jpg',
        summary: 'Tư liệu 21 ngày đêm chiến dịch Hồ Chí Minh, kết thúc bằng khoảnh khắc 30/4/1975.',
        url: 'https://www.youtube.com/watch?v=J8f4m2S1m4g' },
      { id: 'm-v2', type: 'video', title: 'Điện Biên Phủ - 56 ngày đêm', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:21:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Victory_in_Battle_of_Dien_Bien_Phu.jpg',
        summary: 'Phim tư liệu về chiến dịch Điện Biên Phủ và ý nghĩa lịch sử.',
        url: 'https://www.youtube.com/watch?v=7eJ2tT3YkXo' },
      { id: 'm-v3', type: 'video', title: 'Cách mạng Tháng Tám 1945', eventId: '12.3.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:22:00.000Z',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Ba_Dinh_Square_September_2nd%2C_1945.jpg',
        summary: 'Tư liệu về Tổng khởi nghĩa Tháng Tám và Lễ Tuyên ngôn Độc lập 2/9/1945.',
        url: 'https://www.youtube.com/watch?v=Hh0qY2f5f2Y' }
    ];
    const logs = [
      { id: 'l-1', at: '2026-12-01T02:00:00.000Z', actor: '710002', action: 'Tạo bài tập', detail: 'Phân tích ý nghĩa chiến thắng Điện Biên Phủ 1954' },
      { id: 'l-2', at: '2026-12-03T03:00:00.000Z', actor: '610001', action: 'Nộp bài', detail: 'Bài tập Điện Biên Phủ 1954' }
    ];
    return {
      version: 5,
      users, classes, assignments, submissions, quizResults, logs, progress, lessonScores, games, materials,
      lessonEdits: {}, customLessons: [], lessonQuiz: {},
      timelines: [], causalLinks: [], customEvents: [],
      hiddenLessons: [], quizDeleted: { 10: [], 11: [], 12: [] },
      settings: { school: 'THPT Sử Việt', year: '2026 - 2027', teacherInvite: 'GIAOVIEN-2026', passScore: 5 }
    };
  }

  /* ------------------------- Dữ liệu mẫu đa dạng ------------------------ */
  /* Sinh ngẫu nhiên có cố định hạt giống: mỗi lần "Đặt lại dữ liệu mẫu" cho cùng một kết quả.
     Mọi ngày tháng tính theo HÔM NAY nên "còn mấy ngày / quá hạn" luôn đúng với lúc mở web. */
  const GUEST_LESSONS = ['10.1.1', '10.5.1', '11.1.3', '11.6.4', '12.3.3', '12.4.3'];
  function seed() {
    const base = seedBase();
    let sd = 20261220;
    const rnd = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
    const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
    const pad = (n) => String(n).padStart(2, '0');
    const T = new Date(); T.setHours(0, 0, 0, 0);
    const dayDate = (off) => { const d = new Date(T.getFullYear(), T.getMonth(), T.getDate() + off); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    const dayIso = (off, h, m) => new Date(T.getFullYear(), T.getMonth(), T.getDate() + off, h == null ? 9 : h, m == null ? 0 : m).toISOString();

    /* ---------- Học sinh: mỗi lớp đang học đủ 45 em ---------- */
    const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Đinh', 'Trịnh'];
    const DEM_NAM = ['Văn', 'Minh', 'Quốc', 'Gia', 'Đức', 'Hải', 'Tuấn', 'Khánh', 'Bảo', 'Anh', 'Hoàng', 'Thành'];
    const DEM_NU = ['Thị', 'Ngọc', 'Thanh', 'Phương', 'Hoài', 'Khánh', 'Bảo', 'Mai', 'Diệu', 'Kim'];
    const TEN_NAM = ['An', 'Bình', 'Dũng', 'Hiếu', 'Khoa', 'Nam', 'Phúc', 'Quân', 'Sơn', 'Trung', 'Huy', 'Lâm', 'Long', 'Thịnh', 'Vinh', 'Đạt', 'Kiên', 'Tùng', 'Việt', 'Tài'];
    const TEN_NU = ['Châu', 'Giang', 'Hà', 'Lan', 'Linh', 'Mai', 'Thảo', 'Trang', 'Uyên', 'Vy', 'Yến', 'Hương', 'Nhi', 'Oanh', 'Tâm', 'Ngân', 'Hạnh', 'Trâm', 'Quỳnh', 'My'];
    const usedNames = new Set(base.users.map((u) => u.name));
    const newName = () => {
      for (let i = 0; i < 80; i++) {
        const nu = rnd() < 0.55;
        const n = pick(HO) + ' ' + pick(nu ? DEM_NU : DEM_NAM) + ' ' + pick(nu ? TEN_NU : TEN_NAM);
        if (!usedNames.has(n)) { usedNames.add(n); return n; }
      }
      return 'Học sinh ' + usedNames.size;
    };
    const users = base.users.slice();
    let codeN = 610100;
    const target = { 'c-10a2': 45, 'c-11a7': 45, 'c-12a1': 45 };
    Object.keys(target).forEach((cid) => {
      const cls = base.classes.find((c) => c.id === cid);
      let have = users.filter((u) => u.classId === cid && u.role === 'student').length;
      while (have < target[cid]) {
        codeN += 1; have += 1;
        const code = String(codeN);
        users.push({ id: 'u-s' + code, code, name: newName(), email: 'hs' + code + '@suviet.edu.vn', password: '123456', role: 'student', classId: cid, grades: [cls.grade], status: 'active', createdAt: dayIso(-120 - Math.floor(rnd() * 20), 8, 0), q: Math.round(rnd() * 100) / 100 });
      }
    });
    const students = users.filter((u) => u.role === 'student' && u.classId !== 'c-12a1-past');
    /* mỗi học sinh có "độ chăm" q (0..1) quyết định tiến độ và điểm số */
    students.forEach((u) => { if (u.q == null) u.q = ({ 'u-hs1': 0.82, 'u-hs2': 0.55, 'u-hs3': 0.7, 'u-hs4': 0.45, 'u-hs5': 0.75 })[u.id] || 0.6; });

    /* ---------- Bài tập: 6 bài/lớp, hạn nộp rải quanh hôm nay ---------- */
    const TITLES = {
      10: [['Thành tựu tiêu biểu của văn minh Đông Nam Á', 'Chọn 3 thành tựu và phân tích giá trị văn hóa.'], ['So sánh nhà nước Văn Lang - Âu Lạc và Chăm-pa', 'Lập bảng so sánh về tổ chức nhà nước, kinh tế và văn hóa.'], ['Vai trò của trống đồng Đông Sơn trong đời sống người Việt cổ', 'Nêu ít nhất 3 vai trò, kèm ví dụ minh họa.'], ['Trình bày diễn biến và ý nghĩa chiến thắng Bạch Đằng năm 938', 'Tối thiểu 300 từ, nêu rõ nguyên nhân thắng lợi.'], ['Những thành tựu nổi bật của văn minh Ai Cập cổ đại', 'Chọn 3 thành tựu, giải thích vì sao còn ảnh hưởng đến ngày nay.'], ['Cách mạng công nghiệp lần thứ nhất đã thay đổi thế giới như thế nào?', 'Phân tích tác động về kinh tế - xã hội.']],
      11: [['Vì sao Đảng Cộng sản Việt Nam ra đời năm 1930 là bước ngoặt?', 'Nêu bối cảnh, nội dung Hội nghị hợp nhất và ý nghĩa lịch sử.'], ['Phân tích nguyên nhân thắng lợi của ba lần kháng chiến chống Mông - Nguyên', 'Tối thiểu 300 từ, có dẫn chứng.'], ['So sánh khuynh hướng cứu nước của Phan Bội Châu và Phan Châu Trinh', 'Lập bảng so sánh chủ trương, phương pháp, kết quả.'], ['Nêu những nét chính về phong trào Cần Vương', 'Trình bày hoàn cảnh bùng nổ và nguyên nhân thất bại.'], ['Tóm tắt Cách mạng tư sản Pháp 1789 và ý nghĩa', 'Nêu 3 sự kiện tiêu biểu và 2 ý nghĩa lịch sử.'], ['Ý nghĩa lịch sử của Cách mạng tháng Tám 1945', 'Phân tích ý nghĩa trong nước và quốc tế.']],
      12: [['Phân tích ý nghĩa chiến thắng Điện Biên Phủ 1954', 'Trình bày bối cảnh, diễn biến và ý nghĩa lịch sử của chiến dịch. Tối thiểu 400 từ.'], ['So sánh chiến lược "Chiến tranh cục bộ" và "Việt Nam hóa chiến tranh"', 'Lập bảng so sánh về lực lượng, quy mô, tính chất và kết quả.'], ['Trình bày quá trình thành lập và phát triển của ASEAN', 'Nêu các mốc quan trọng từ 1967 đến Cộng đồng ASEAN 2015.'], ['Đánh giá ý nghĩa của Đại thắng mùa Xuân 1975', 'Nêu nguyên nhân thắng lợi và bài học kinh nghiệm.'], ['Những thành tựu của công cuộc Đổi mới từ 1986', 'Chọn 3 lĩnh vực, nêu thành tựu và hạn chế.'], ['Việt Nam hội nhập quốc tế: cơ hội và thách thức', 'Nêu ví dụ cụ thể và đề xuất của em.']]
    };
    const DUE = [-25, -14, -7, -2, 3, 11];
    const assignments = [];
    base.classes.filter((c) => target[c.id]).forEach((c) => {
      TITLES[c.grade].forEach((t, j) => {
        assignments.push({ id: 'a-' + c.id.slice(2) + '-' + (j + 1), classId: c.id, grade: c.grade, title: t[0], desc: t[1], due: dayDate(DUE[j]), status: 'open', teacherId: c.teacherId, createdAt: dayIso(DUE[j] - 14, 8, 30) });
      });
    });

    /* ---------- Bài nộp: đủ trạng thái đã nộp / chờ chấm / đã chấm / trả lại / quá hạn ---------- */
    const CONTENT = [
      'Bài làm trình bày bối cảnh lịch sử, các sự kiện chính theo trình tự thời gian và rút ra ý nghĩa của sự kiện đối với tiến trình lịch sử dân tộc, có liên hệ với nội dung sách giáo khoa.',
      'Em xin trình bày theo ba phần: nguyên nhân, diễn biến và kết quả. Qua đó có thể thấy đây là sự kiện có ý nghĩa quan trọng, tác động lâu dài đến đời sống xã hội đương thời.',
      'Trước hết cần xác định đúng mốc thời gian và địa điểm. Sau đó em phân tích vai trò của các nhân vật tiêu biểu, đối chiếu với tư liệu trong sách để rút ra bài học lịch sử.'
    ];
    const FB_GOOD = ['Bài làm đầy đủ ý, lập luận rõ ràng. Cần thêm dẫn chứng cụ thể.', 'Trình bày mạch lạc, xác định đúng mốc thời gian. Chú ý diễn đạt chặt chẽ hơn ở phần ý nghĩa.', 'Nội dung chính xác nhưng còn sơ sài, em nên mở rộng phần nguyên nhân.', 'Rất tốt! Em biết liên hệ giữa các sự kiện và rút ra bài học lịch sử.', 'Cần bổ sung địa danh và nhân vật liên quan để bài thuyết phục hơn.'];
    const FB_RET = ['Bài chưa trả lời đúng yêu cầu của đề. Em đọc lại SGK và làm lại phần diễn biến.', 'Thiếu phần ý nghĩa lịch sử. Hãy bổ sung rồi nộp lại trước hạn.'];
    const submissions = [];
    const sc = (q) => Math.max(4, Math.min(10, Math.round((5 + q * 4.5 + (rnd() - 0.5) * 2) * 2) / 2));
    assignments.forEach((a, idx) => {
      const j = Number(a.id.split('-').pop()) - 1;
      students.filter((s) => s.classId === a.classId).forEach((s) => {
        let st = null; /* null = chưa nộp */
        if (s.id === 'u-hs1') st = ['graded', 'graded', 'returned', null, 'pending', null][j];
        else {
          const pSub = [0.93, 0.9, 0.84, 0.62, 0.3, 0.08][j] + (s.q - 0.5) * 0.35;
          if (rnd() < pSub) {
            const r = rnd();
            st = j <= 1 ? (r < 0.92 ? 'graded' : 'returned')
              : j === 2 ? (r < 0.55 ? 'graded' : r < 0.85 ? 'pending' : 'returned')
              : j === 3 ? (r < 0.15 ? 'graded' : r < 0.85 ? 'pending' : 'returned') : 'pending';
          }
        }
        if (!st) return;
        const late = j < 4 && s.id !== 'u-hs1' && rnd() < 0.14;
        const when = j >= 4 ? DUE[j] - 1 - Math.floor(rnd() * 3) : DUE[j] - Math.floor(rnd() * 5) + (late ? 1 + Math.floor(rnd() * 2) : 0);
        const score = st === 'pending' ? null : (s.id === 'u-hs1' ? [9, 8.5, 6.5][j] : sc(s.q));
        submissions.push({ id: 's-' + a.id + '-' + s.code, assignmentId: a.id, studentId: s.id, content: pick(CONTENT), score,
          feedback: st === 'graded' ? pick(FB_GOOD) : st === 'returned' ? pick(FB_RET) : '', status: st, late: late || undefined, submittedAt: dayIso(when, 8 + Math.floor(rnd() * 12), Math.floor(rnd() * 60)) });
      });
    });

    /* ---------- Tiến độ học, điểm tranh tương tác, quiz toàn quyển ---------- */
    const lessonsByGrade = { 10: [], 11: [], 12: [] };
    SV.BOOKS.forEach((b) => b.chapters.forEach((c) => c.lessons.forEach((l) => lessonsByGrade[b.grade].push(l.id))));
    const progress = {}; const paintingScores = {}; const quizResults = []; const lessonScores = {};
    students.forEach((s) => {
      const g = s.grades[0]; const all = lessonsByGrade[g];
      const n = s.id === 'u-hs1' ? 7 : Math.min(all.length, Math.round(Math.max(0, s.q * all.length * (0.55 + rnd() * 0.7))));
      progress[s.id] = {}; paintingScores[s.id] = {};
      for (let i = 0; i < n; i++) {
        const when = -2 - Math.floor((n - i) * (50 / Math.max(n, 1))) + Math.floor(rnd() * 3);
        progress[s.id][all[i]] = dayIso(when, 19, Math.floor(rnd() * 59));
        if (rnd() < 0.55 + s.q * 0.3) paintingScores[s.id]['auto-' + all[i]] = { best: Math.min(10, Math.round((4 + s.q * 5 + rnd() * 1.5) * 2) / 2), at: dayIso(when, 19, 30) };
      }
      const attempts = s.q < 0.25 ? 0 : 1 + Math.floor(rnd() * 3);
      for (let k = 0; k < attempts; k++) {
        const total = 10; const score = Math.max(2, Math.min(10, Math.round(3 + s.q * 6 + (rnd() - 0.4) * 3)));
        quizResults.push({ id: 'q-' + s.code + '-' + k, studentId: s.id, grade: g, score, total, at: dayIso(-3 - k * 5 - Math.floor(rnd() * 4), 20, 10) });
      }
    });

    /* ---------- Topic thảo luận (chỉ lớp được giao mới thấy) ---------- */
    const topics = [
      { id: 't-1', title: 'Chuẩn bị bài: Chiến thắng Điện Biên Phủ và Hiệp định Genève', desc: 'Đọc trước bài, ghi lại câu trả lời cho 2 câu hỏi: (1) Vì sao Pháp chọn Điện Biên Phủ làm "pháo đài bất khả xâm phạm"? (2) Ba đợt tiến công của quân ta khác nhau thế nào?', lessonId: '12.3.3', classIds: ['c-12a1'], teacherId: 'u-gv2', status: 'open', createdAt: dayIso(-6, 8, 0) },
      { id: 't-2', title: 'Thảo luận: ASEAN mang lại cơ hội và thách thức gì cho Việt Nam?', desc: 'Mỗi bạn nêu ít nhất 1 cơ hội và 1 thách thức, kèm ví dụ thực tế.', lessonId: '12.2.2', classIds: ['c-12a1'], teacherId: 'u-gv2', status: 'open', createdAt: dayIso(-3, 20, 0) },
      { id: 't-3', title: 'Chuẩn bị bài: Sự ra đời của Đảng Cộng sản Việt Nam (3/2/1930)', desc: 'Tìm hiểu vì sao cần hợp nhất ba tổ chức cộng sản. Em đánh giá yếu tố nào quan trọng nhất?', lessonId: '11.6.2', classIds: ['c-11a7'], teacherId: 'u-gv1', status: 'open', createdAt: dayIso(-5, 9, 0) },
      { id: 't-4', title: 'Chuẩn bị bài: Văn minh Văn Lang - Âu Lạc', desc: 'Quan sát hình trống đồng trong SGK và mô tả ít nhất 3 hoạt động của cư dân Đông Sơn.', lessonId: '10.5.1', classIds: ['c-10a2'], teacherId: 'u-gv1', status: 'open', createdAt: dayIso(-4, 9, 30) },
      { id: 't-5', title: 'Thảo luận chung: Học lịch sử để làm gì?', desc: 'Chia sẻ góc nhìn của em về ý nghĩa của việc học lịch sử trong cuộc sống hôm nay.', lessonId: null, classIds: ['c-10a2', 'c-11a7'], teacherId: 'u-gv1', status: 'open', createdAt: dayIso(-9, 10, 0) }
    ];
    const POSTS = ['Em thấy đây là bước ngoặt vì đã thay đổi hoàn toàn tương quan lực lượng.', 'Em bổ sung thêm: yếu tố hậu cần và sự ủng hộ của nhân dân đóng vai trò rất quan trọng ạ.', 'Mình đồng ý với bạn, nhưng mình nghĩ cần xét thêm bối cảnh quốc tế lúc đó.', 'Theo em, bài học rút ra là phải chủ động và sáng tạo trong mọi hoàn cảnh.', 'Em đã đọc SGK và ghi chú lại các mốc thời gian chính, bạn nào cần mình chia sẻ nhé.', 'Em chưa hiểu rõ phần nguyên nhân, cô có thể giải thích thêm trên lớp không ạ?', 'Mình nghĩ ví dụ thực tế rõ nhất là sự hợp tác kinh tế khu vực ngày nay.', 'Em xin phép trả lời câu hỏi 2: ba đợt tiến công có mục tiêu và phương thức khác nhau.', 'Em thấy tư liệu hình ảnh trong SGK giúp hiểu bài nhanh hơn rất nhiều.'];
    const topicPosts = [];
    topics.forEach((t, ti) => {
      topicPosts.push({ id: 'tp-' + t.id + '-0', topicId: t.id, userId: t.teacherId, text: 'Các em đọc trước bài và để lại ý kiến của mình ở đây nhé. Cô/thầy sẽ tổng hợp trước khi vào tiết học.', at: dayIso(-5 - ti % 3, 8, 15) });
      const pool = students.filter((s) => t.classIds.indexOf(s.classId) >= 0);
      const n = 7 + Math.floor(rnd() * 6);
      for (let i = 0; i < n; i++) {
        const s = pool[Math.floor(rnd() * pool.length)];
        topicPosts.push({ id: 'tp-' + t.id + '-' + (i + 1), topicId: t.id, userId: s.id, text: pick(POSTS), at: dayIso(-4 + Math.floor(rnd() * 4), 7 + Math.floor(rnd() * 15), Math.floor(rnd() * 59)) });
      }
    });
    /* giữ số bài thảo luận của học sinh demo (minhanh) để huy hiệu có dữ liệu */
    for (let i = 0; i < 4; i++) topicPosts.push({ id: 'tp-demo-' + i, topicId: i % 2 ? 't-2' : 't-1', userId: 'u-hs1', text: pick(POSTS), at: dayIso(-3 + (i >> 1), 21, 10 + i) });

    base.users = users;
    base.assignments = assignments; base.submissions = submissions;
    base.progress = progress; base.paintingScores = paintingScores; base.quizResults = quizResults; base.lessonScores = lessonScores;
    base.topics = topics; base.topicPosts = topicPosts;
    base.paintings = []; base.games = seedGames();
    base.lessonQuizResults = [];
    base.users.forEach((u) => { delete u.q; });
    base.version = 6;
    base.settings.guestLessons = GUEST_LESSONS.slice();
    base.logs = [
      { id: 'l-1', at: dayIso(-14, 8, 30), actor: '710002', action: 'Tạo bài tập', detail: TITLES[12][1][0] },
      { id: 'l-2', at: dayIso(-5, 9, 0), actor: '710001', action: 'Tạo topic thảo luận', detail: topics[2].title },
      { id: 'l-3', at: dayIso(-2, 20, 12), actor: '610001', action: 'Nộp bài', detail: TITLES[12][4][0] }
    ];
    /* ---------- Ví dụ bất thường để thông báo của quản trị viên có nội dung minh họa ---------- */
    const ago = (h) => new Date(Date.now() - h * 3600000).toISOString();
    base.users.push(
      { id: 'u-demo-lock', code: '610091', name: 'Trịnh Đức Minh', email: 'ducminh@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-11a7', grades: [11], status: 'locked', createdAt: dayIso(-40, 8, 0) },
      { id: 'u-demo-noclass', code: '610092', name: 'Ngô Phương Thảo', email: 'phuongthao@suviet.edu.vn', password: '123456', role: 'student', classId: null, grades: [10], status: 'active', createdAt: dayIso(-1, 10, 15) },
      { id: 'u-demo-dup', code: '610093', name: 'Phạm Gia Bảo (trùng email)', email: 'giabao@suviet.edu.vn', password: '123456', role: 'student', classId: 'c-10a2', grades: [10], status: 'active', createdAt: dayIso(-3, 14, 5) }
    );
    base.classes.push({ id: 'c-10a9', name: '10A9', grade: 10, code: '10A9-SV26', teacherId: null, room: 'P.301', term: 'current', createdAt: dayIso(-6, 9, 0) });
    [5, 4, 3, 1].forEach((h) => base.logs.unshift({ id: 'l-fail-' + h, at: ago(h), actor: '610005', action: 'Đăng nhập sai mật khẩu', detail: 'Bùi Thanh Trúc' }));
    base.logs.unshift({ id: 'l-err-1', at: ago(2), actor: 'Hệ thống', action: 'Lỗi lưu trữ cục bộ', detail: 'Không ghi được dữ liệu ảnh (vượt dung lượng)' });
    return base;
  }

  /* Bộ flashcard mẫu (giáo viên có thể thêm/sửa/xóa) */
  function seedGames() {
    const T = new Date().toISOString();
    return [
      { id: 'g-1', type: 'flashcard', title: 'Flashcard: Mốc son 1945 - 1975', grade: 12, teacherId: 'u-gv2', createdAt: T, items: [
        { front: '19/8/1945', back: 'Cách mạng Tháng Tám thành công ở Hà Nội' }, { front: '2/9/1945', back: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập' },
        { front: '7/5/1954', back: 'Chiến thắng Điện Biên Phủ' }, { front: '21/7/1954', back: 'Ký Hiệp định Genève về Đông Dương' },
        { front: '27/1/1973', back: 'Ký Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam' }, { front: '30/4/1975', back: 'Giải phóng miền Nam, thống nhất đất nước' }] },
      { id: 'g-2', type: 'flashcard', title: 'Flashcard: Nước Đại Việt thời Trần', grade: 11, teacherId: 'u-gv1', createdAt: T, items: [
        { front: '1258', back: 'Kháng chiến chống Mông - Nguyên lần thứ nhất' }, { front: '1285', back: 'Kháng chiến lần thứ hai, chiến thắng Hàm Tử, Chương Dương' },
        { front: '1288', back: 'Chiến thắng Bạch Đằng, kết thúc kháng chiến lần thứ ba' }, { front: 'Trần Hưng Đạo', back: 'Quốc công Tiết chế, tác giả Binh thư yếu lược' }] },
      { id: 'g-3', type: 'flashcard', title: 'Flashcard: Văn minh cổ đại', grade: 10, teacherId: 'u-gv1', createdAt: T, items: [
        { front: 'Kim tự tháp', back: 'Thành tựu kiến trúc tiêu biểu của Ai Cập cổ đại' }, { front: 'Bộ luật Hammurabi', back: 'Bộ luật thành văn nổi tiếng của Lưỡng Hà' },
        { front: 'Trống đồng Đông Sơn', back: 'Biểu tượng văn minh Văn Lang - Âu Lạc' }, { front: 'Thánh địa Mỹ Sơn', back: 'Di sản văn minh Chăm-pa' }] }
    ];
  }

  /* ------------------------------ Lưu trữ ------------------------------- */
  /* Lưu trữ: xem js/api.js (localStorage / server.js / MockAPI) */
  function load() {
    try {
      const raw = SV.api.read();
      state = raw ? JSON.parse(raw) : seed();
    } catch (e) { state = seed(); }
    if (!state || !state.settings || !state.users) state = seed();
    ['progress', 'hiddenLessons', 'customEvents', 'causalLinks', 'timelines', 'customLessons'].forEach((k) => {
      if (!state[k]) state[k] = [];
    });
    ['lessonEdits', 'lessonQuiz', 'lessonScores', 'quizDeleted'].forEach((k) => { if (!state[k]) state[k] = {}; });
    ['notes', 'mindmaps'].forEach((k) => { if (!state[k]) state[k] = {}; });
    if (!state.paintings) state.paintings = [];
    if (!state.articles) state.articles = seedArticles();
    if (!state.figures) state.figures = seedFigures();
    if (!state.tlEvents) state.tlEvents = seedTimeline();
    if (!state.figureRead) state.figureRead = {};
    if (!state.paintingScores) state.paintingScores = {};
    if (!state.topics) state.topics = [];
    if (!state.topicPosts) state.topicPosts = [];
    if (!state.settings.guestLessons) state.settings.guestLessons = GUEST_LESSONS.slice();
    if (!state.quizDeleted[10]) state.quizDeleted = { 10: [], 11: [], 12: [] };
    ['games', 'materials'].forEach((k) => { if (!state[k]) state[k] = []; });
    state.classes.forEach((c) => { if (!c.term) c.term = 'current'; });
    SV.api.afterLoad(() => JSON.stringify(state));
    return state;
  }
  function save() { SV.api.write(() => JSON.stringify(state)); }
  function reset() {
    SV.api.clear(); localStorage.removeItem(SESSION);
    state = null; load();
  }

  /* ------------------------------ Truy vấn ------------------------------ */
  const applyEdit = (l) => (state.lessonEdits[l.id] ? Object.assign({}, l, state.lessonEdits[l.id]) : l);
  const allLessonsRaw = () => {
    const base = SV.BOOKS.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => Object.assign({}, l, { grade: b.grade, bookId: b.id, chapterId: c.id, chapterTitle: c.title }))));
    const customs = (state.customLessons || []).map((l) => {
      const book = SV.BOOKS.find((b) => b.grade === Number(l.grade));
      const ch = book ? book.chapters.find((c) => c.id === l.chapterId) : null;
      return Object.assign({}, l, { grade: Number(l.grade), bookId: book ? book.id : '', chapterTitle: ch ? ch.title : 'Chương tự thêm', custom: true });
    });
    return base.concat(customs).map(applyEdit);
  };
  const allLessons = () => allLessonsRaw().filter((l) => !state.hiddenLessons.includes(l.id));
  const bookOf = (grade) => SV.BOOKS.find((b) => b.grade === Number(grade)) || null;
  const lessonById = (id) => allLessons().find((l) => l.id === id) || null;
  const lessonsOf = (grade) => allLessons().filter((l) => l.grade === Number(grade));

  function userById(id) { return state.users.find((u) => u.id === id) || null; }
  function classById(id) { return state.classes.find((c) => c.id === id) || null; }
  function classesOfTeacher(tid) { return state.classes.filter((c) => c.teacherId === tid); }
  function studentsOfClass(cid) { return state.users.filter((u) => u.role === 'student' && u.classId === cid); }


  function log(actor, action, detail) {
    state.logs.unshift({ id: uid('l'), at: now(), actor, action, detail });
    state.logs = state.logs.slice(0, 300);
  }

  Object.assign(ctx, { localStorage, KEY, SESSION, uid, now, norm, parseYear, seedBase, GUEST_LESSONS, seed, seedGames, load, save, reset, applyEdit, allLessonsRaw, allLessons, bookOf, lessonById, lessonsOf, userById, classById, classesOfTeacher, studentsOfClass, log });
})();
