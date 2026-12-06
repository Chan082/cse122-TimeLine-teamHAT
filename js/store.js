/* Sử Việt — Tầng dữ liệu & xác thực (localStorage) */
(function () {
  const KEY = 'suviet-db-v5';
  const SESSION = 'suviet-session-v5';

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
  function seed() {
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
    const logs = [
      { id: 'l-1', at: '2026-12-01T02:00:00.000Z', actor: '710002', action: 'Tạo bài tập', detail: 'Phân tích ý nghĩa chiến thắng Điện Biên Phủ 1954' },
      { id: 'l-2', at: '2026-12-03T03:00:00.000Z', actor: '610001', action: 'Nộp bài', detail: 'Bài tập Điện Biên Phủ 1954' },
      { id: 'l-3', at: '2026-12-04T02:00:00.000Z', actor: '710001', action: 'Tạo bài tập', detail: 'Thành tựu tiêu biểu của văn minh Đông Nam Á' }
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
          { front: '19/8/1945', back: 'Cách mạng tháng Tám thành công ở Hà Nội' },
          { front: '2/9/1945', back: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập' },
          { front: '7/5/1954', back: 'Chiến thắng Điện Biên Phủ' },
          { front: '30/4/1975', back: 'Giải phóng miền Nam, thống nhất đất nước' }
        ] },
      { id: 'g-2', type: 'wheel', title: 'Vòng quay: Nhân vật lịch sử Việt Nam', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-03T02:00:00.000Z',
        items: [{ label: 'Hồ Chí Minh' }, { label: 'Võ Nguyên Giáp' }, { label: 'Nguyễn Thị Minh Khai' }, { label: 'Lê Duẩn' }, { label: 'Trường Chinh' }, { label: 'Nguyễn Văn Linh' }] }
    ];
    const materials = [
      { id: 'm-1', type: 'person', title: 'Hồ Chí Minh', eventId: '12.3.1', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:00:00.000Z',
        summary: 'Lãnh tụ của cách mạng Việt Nam, đọc Tuyên ngôn Độc lập ngày 2/9/1945 tại Quảng trường Ba Đình.' },
      { id: 'm-2', type: 'person', title: 'Võ Nguyên Giáp', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:05:00.000Z',
        summary: 'Tổng tư lệnh chiến dịch Điện Biên Phủ, người chỉ huy 3 đợt tiến công năm 1954.' },
      { id: 'm-3', type: 'video', title: 'Toàn cảnh Đại thắng mùa Xuân 1975', eventId: '12.4.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:10:00.000Z',
        summary: 'Tư liệu 21 ngày đêm chiến dịch Hồ Chí Minh, kết thúc bằng khoảnh khắc 30/4/1975.',
        url: 'https://www.youtube.com/results?search_query=toan+canh+dai+thang+mua+xuan+1975' },
      { id: 'm-4', type: 'video', title: 'Điện Biên Phủ - 55 ngày đêm', eventId: '12.3.3', grade: 12, teacherId: 'u-gv2', createdAt: '2026-12-02T03:15:00.000Z',
        summary: 'Phim tài liệu về ba đợt tiến công trên cánh đồng Mường Thanh.',
        url: 'https://www.youtube.com/results?search_query=dien+bien+phu+1954+phim+tai+lieu' }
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

  /* ------------------------------ Lưu trữ ------------------------------- */
  let state = null;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      state = raw ? JSON.parse(raw) : seed();
    } catch (e) { state = seed(); }
    if (!state || !state.settings || !state.users) state = seed();
    ['progress', 'hiddenLessons', 'customEvents', 'causalLinks', 'timelines', 'customLessons'].forEach((k) => {
      if (!state[k]) state[k] = [];
    });
    ['lessonEdits', 'lessonQuiz', 'lessonScores', 'quizDeleted'].forEach((k) => { if (!state[k]) state[k] = {}; });
    if (!state.quizDeleted[10]) state.quizDeleted = { 10: [], 11: [], 12: [] };
    ['games', 'materials'].forEach((k) => { if (!state[k]) state[k] = []; });
    state.classes.forEach((c) => { if (!c.term) c.term = 'current'; });
    return state;
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function reset() { localStorage.removeItem(KEY); localStorage.removeItem(SESSION); state = null; load(); }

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

  /* ------------------------------ Xác thực ------------------------------ */
  function currentUser() {
    const id = localStorage.getItem(SESSION);
    if (!id) return null;
    const u = userById(id);
    if (!u || u.status !== 'active') return null;
    return u;
  }
  function log(actor, action, detail) {
    state.logs.unshift({ id: uid('l'), at: now(), actor, action, detail });
    state.logs = state.logs.slice(0, 300);
  }
  function login(identifier, password) {
    const key = norm(identifier);
    const u = state.users.find((x) => norm(x.email) === key || x.code === key);
    if (!u) return { error: 'Không tìm thấy tài khoản với email hoặc ID này.' };
    if (u.password !== password) return { error: 'Mật khẩu chưa đúng.' };
    if (u.status !== 'active') return { error: 'Tài khoản đang bị khóa. Liên hệ quản trị viên.' };
    localStorage.setItem(SESSION, u.id);
    log(u.code, 'Đăng nhập', u.name);
    save();
    return { user: u };
  }
  function logout() { localStorage.removeItem(SESSION); }

  /* ID định danh: 6 chữ số, duy nhất */
  function nextId6() {
    let n = 0;
    do { n = 100000 + Math.floor(Math.random() * 900000); } while (state.users.some((u) => u.code === String(n)));
    return String(n);
  }
  function register(data) {
    const name = String(data.name || '').trim();
    const email = norm(data.email);
    const password = String(data.password || '');
    const code = String(data.code || '').trim();
    if (!name || !email || !password) return { error: 'Vui lòng điền đủ họ tên, email và mật khẩu.' };
    if (password.length < 6) return { error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: 'Email chưa đúng định dạng.' };
    if (state.users.some((u) => norm(u.email) === email)) return { error: 'Email này đã được dùng cho tài khoản khác.' };
    if (!code) return { error: 'Nhập mã lớp (học sinh) hoặc mã kích hoạt (giáo viên).' };

    const cls = state.classes.find((c) => norm(c.code) === norm(code));
    if (cls) {
      const u = { id: uid('u'), code: nextId6(), name, email, password, role: 'student', classId: cls.id, grades: [cls.grade], status: 'active', createdAt: now() };
      state.users.push(u);
      log(u.code, 'Đăng ký học sinh', 'Vào lớp ' + cls.name);
      save();
      return { user: u, role: 'student', cls };
    }
    if (norm(code) === norm(state.settings.teacherInvite)) {
      const u = { id: uid('u'), code: nextId6(), name, email, password, role: 'teacher', classId: null, grades: [], status: 'active', createdAt: now() };
      state.users.push(u);
      log(u.code, 'Đăng ký giáo viên', 'Bằng mã kích hoạt');
      save();
      return { user: u, role: 'teacher' };
    }
    return { error: 'Mã không hợp lệ: không phải mã lớp đang mở, cũng không phải mã kích hoạt giáo viên.' };
  }

  function joinClass(userId, code) {
    const cls = state.classes.find((c) => norm(c.code) === norm(code));
    if (!cls) return { error: 'Mã lớp không đúng. Hãy xin lại mã từ giáo viên phụ trách.' };
    const u = userById(userId);
    if (!u || u.role !== 'student') return { error: 'Chỉ học sinh mới vào lớp bằng mã lớp.' };
    if (u.classId === cls.id) return { error: 'Bạn đã ở trong lớp này.' };
    u.classId = cls.id; u.grades = [cls.grade];
    log(u.code, 'Vào lớp', cls.name);
    save();
    return { cls };
  }

  /* ------------------------------ Tiến độ ------------------------------- */
  function progressOf(userId) { return state.progress[userId] || {}; }
  function markLesson(userId, lessonId) {
    state.progress[userId] = state.progress[userId] || {};
    state.progress[userId][lessonId] = now();
    save();
  }
  function unmarkLesson(userId, lessonId) {
    if (state.progress[userId]) delete state.progress[userId][lessonId];
    save();
  }
  function progressStats(userId, grade) {
    const lessons = lessonsOf(grade);
    const done = progressOf(userId);
    const completed = lessons.filter((l) => done[l.id]);
    const byChapter = (bookOf(grade) ? bookOf(grade).chapters : []).map((c) => {
      const ids = c.lessons.map((l) => l.id).filter((id) => lessonById(id));
      return { id: c.id, title: c.title, total: ids.length, done: ids.filter((id) => done[id]).length };
    });
    return {
      total: lessons.length,
      done: completed.length,
      percent: lessons.length ? Math.round((completed.length / lessons.length) * 100) : 0,
      last: completed.sort((a, b) => String(done[b.id]).localeCompare(String(done[a.id])))[0] || null,
      next: lessons.find((l) => !done[l.id]) || null,
      byChapter
    };
  }

  /* ------------------------------ Lớp học ------------------------------- */
  function createClass(teacherId, data) {
    const name = String(data.name || '').trim().toUpperCase();
    if (!name) return { error: 'Nhập tên lớp.' };
    if (state.classes.some((c) => c.name === name)) return { error: 'Tên lớp ' + name + ' đã tồn tại.' };
    const grade = Number(data.grade) || 10;
    let code = String(data.code || '').trim().toUpperCase();
    if (!code) code = name + '-SV26';
    if (state.classes.some((c) => c.code === code)) return { error: 'Mã lớp ' + code + ' đã được dùng.' };
    const cls = { id: uid('c'), name, grade, code, teacherId, room: data.room || '', createdAt: now() };
    state.classes.push(cls);
    const t = userById(teacherId);
    if (t && t.grades.indexOf(grade) < 0) t.grades.push(grade);
    log(t ? t.code : 'GV', 'Tạo lớp', name + ' · mã ' + code);
    save();
    return { cls };
  }

  /* ---------------------------- Bài tập --------------------------------- */
  function createAssignment(teacherId, data) {
    if (!data.title || !data.classId) return { error: 'Nhập tiêu đề và chọn lớp.' };
    const cls = classById(data.classId);
    const a = { id: uid('a'), classId: data.classId, grade: cls ? cls.grade : Number(data.grade), title: data.title.trim(), desc: data.desc || '', due: data.due || '', status: 'open', teacherId, createdAt: now() };
    state.assignments.unshift(a);
    log((userById(teacherId) || {}).code || 'GV', 'Tạo bài tập', a.title);
    save();
    return { assignment: a };
  }
  function deleteAssignment(id) {
    const a = state.assignments.find((x) => x.id === id);
    if (!a) return { error: 'Không tìm thấy bài tập.' };
    state.assignments = state.assignments.filter((x) => x.id !== id);
    state.submissions = state.submissions.filter((s) => s.assignmentId !== id);
    log('GV', 'Xoá bài tập', a.title);
    save();
    return { ok: true };
  }
  function submitAssignment(studentId, assignmentId, content) {
    if (!content || content.trim().length < 30) return { error: 'Bài làm cần tối thiểu 30 ký tự.' };
    const existing = state.submissions.find((s) => s.assignmentId === assignmentId && s.studentId === studentId);
    if (existing) {
      if (existing.status === 'graded') return { error: 'Bài đã được chấm, không thể nộp lại.' };
      existing.content = content; existing.status = 'pending'; existing.submittedAt = now(); existing.feedback = ''; existing.score = null;
      log((userById(studentId) || {}).code || 'HS', 'Nộp lại bài', assignmentId);
      save(); return { submission: existing };
    }
    const s = { id: uid('s'), assignmentId, studentId, content, score: null, feedback: '', status: 'pending', submittedAt: now() };
    state.submissions.unshift(s);
    log((userById(studentId) || {}).code || 'HS', 'Nộp bài', assignmentId);
    save();
    return { submission: s };
  }
  function deleteSubmission(id) {
    const s = state.submissions.find((x) => x.id === id);
    if (!s) return { error: 'Không tìm thấy bài nộp.' };
    state.submissions = state.submissions.filter((x) => x.id !== id);
    log('HS', 'Xoá bài nộp', s.assignmentId);
    save();
    return { ok: true };
  }
  function gradeSubmission(id, score, feedback, returned) {
    const s = state.submissions.find((x) => x.id === id);
    if (!s) return { error: 'Không tìm thấy bài nộp.' };
    s.score = Number(score);
    s.feedback = feedback || '';
    s.status = returned ? 'returned' : 'graded';
    log('GV', returned ? 'Trả bài' : 'Chấm bài', s.assignmentId + ' · ' + s.score + ' điểm');
    save();
    return { submission: s };
  }

  /* --------------------------- Trục thời gian --------------------------- */
  function timelineEvents(grade) {
    const lessons = lessonsOf(grade).filter((l) => l.date).map((l) => ({
      id: l.id, title: l.t, date: l.date, year: parseYear(l.date), grade: l.grade,
      place: l.pl, summary: (l.d && l.d[0]) || '', type: 'lesson', chapterTitle: l.chapterTitle
    }));
    const custom = state.customEvents.filter((e) => Number(e.grade) === Number(grade)).map((e) => ({
      id: e.id, title: e.title, date: e.date, year: parseYear(e.date), grade: e.grade,
      place: e.place, summary: e.summary, type: 'custom', chapterTitle: 'Sự kiện do giáo viên thêm'
    }));
    return lessons.concat(custom).sort((a, b) => (a.year - b.year) || String(a.date).localeCompare(String(b.date)));
  }
  function addCustomEvent(teacherId, data) {
    if (!data.title || !data.date) return { error: 'Nhập tên sự kiện và ngày.' };
    const e = { id: uid('e'), grade: Number(data.grade), title: data.title.trim(), date: data.date, place: data.place || '', summary: data.summary || '', teacherId, createdAt: now() };
    state.customEvents.push(e);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm sự kiện', e.title);
    save();
    return { event: e };
  }
  function removeCustomEvent(id) {
    const e = state.customEvents.find((x) => x.id === id);
    if (!e) return { error: 'Không tìm thấy sự kiện.' };
    state.customEvents = state.customEvents.filter((x) => x.id !== id);
    state.causalLinks = state.causalLinks.filter((k) => k.from !== id && k.to !== id);
    log('GV', 'Xoá sự kiện', e.title);
    save();
    return { ok: true };
  }
  function causalLinks(grade) { return state.causalLinks.filter((c) => Number(c.grade) === Number(grade)); }
  function addCausal(teacherId, data) {
    if (!data.from || !data.to) return { error: 'Chọn sự kiện nguyên nhân và kết quả.' };
    if (data.from === data.to) return { error: 'Hai đầu liên kết phải khác nhau.' };
    const link = { id: uid('k'), grade: Number(data.grade), from: data.from, to: data.to, relation: data.relation || 'dẫn đến', strength: Number(data.strength) || 3, note: data.note || '', teacherId, createdAt: now() };
    state.causalLinks.push(link);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm liên kết nhân quả', data.from + ' ⇒ ' + data.to);
    save();
    return { link };
  }
  function removeCausal(id) {
    const k = state.causalLinks.find((x) => x.id === id);
    if (!k) return { error: 'Không tìm thấy liên kết.' };
    state.causalLinks = state.causalLinks.filter((c) => c.id !== id);
    log('GV', 'Xoá liên kết nhân quả', k.from + ' ⇒ ' + k.to);
    save();
    return { ok: true };
  }

  /* ------------------------------ Quiz ---------------------------------- */
  function quizBank(grade) {
    const del = (state.quizDeleted[grade] || []);
    return (SV.QUIZ[grade] || []).map((q, i) => Object.assign({ idx: i }, q)).filter((q) => del.indexOf(q.idx) < 0);
  }
  function deleteQuizQuestion(grade, idx) {
    state.quizDeleted[grade] = state.quizDeleted[grade] || [];
    if (state.quizDeleted[grade].indexOf(idx) < 0) state.quizDeleted[grade].push(idx);
    log('AD', 'Xoá câu hỏi quiz', 'Khối ' + grade + ' · câu ' + (idx + 1));
    save();
    return { ok: true };
  }
  function restoreQuizQuestion(grade, idx) {
    state.quizDeleted[grade] = (state.quizDeleted[grade] || []).filter((i) => i !== idx);
    save();
    return { ok: true };
  }
  function quizBest(studentId, grade) {
    const rs = state.quizResults.filter((r) => r.studentId === studentId && Number(r.grade) === Number(grade));
    if (!rs.length) return null;
    return rs.reduce((m, r) => Math.max(m, Math.round((r.score / r.total) * 10 * 10) / 10), 0);
  }
  function saveQuiz(studentId, grade, score, total) {
    state.quizResults.unshift({ id: uid('q'), studentId, grade: Number(grade), score, total, at: now() });
    save();
  }
  function quizAttempts(studentId, grade) {
    return state.quizResults.filter((r) => r.studentId === studentId && Number(r.grade) === Number(grade)).length;
  }

  /* ------------------------------ Công bố ------------------------------- */
  function getPublishedTimeline(classId, grade) {
    return state.timelines.find((x) => x.classId === classId && x.status === 'published') || null;
  }
  function saveTimeline(teacherId, data) {
    let t = state.timelines.find((x) => x.id === data.id);
    if (t) {
      Object.assign(t, { name: data.name, classId: data.classId, grade: Number(data.grade), eventIds: data.eventIds, status: data.status, updatedAt: now() });
    } else {
      t = { id: uid('t'), name: data.name, classId: data.classId, grade: Number(data.grade), eventIds: data.eventIds, status: data.status, teacherId, createdAt: now() };
      state.timelines.unshift(t);
    }
    if (data.status === 'published') {
      state.timelines.forEach((x) => { if (x.id !== t.id && x.classId === t.classId && x.status === 'published') x.status = 'archived'; });
    }
    log((userById(teacherId) || {}).code || 'GV', data.status === 'published' ? 'Công bố trục thời gian' : 'Lưu nháp trục thời gian', t.name);
    save();
    return { timeline: t };
  }

  /* --------------------------- Nội dung ẩn ------------------------------ */
  function hideLesson(id) {
    const l = lessonById(id);
    if (!l) return { error: 'Không tìm thấy bài học.' };
    if (state.hiddenLessons.indexOf(id) < 0) state.hiddenLessons.push(id);
    log('AD', 'Xoá nội dung bài học', l.t);
    save();
    return { ok: true };
  }
  function restoreLesson(id) {
    state.hiddenLessons = state.hiddenLessons.filter((x) => x !== id);
    save();
    return { ok: true };
  }

  /* ----------------------- Giáo viên biên soạn bài ---------------------- */
  function saveLesson(teacherId, data) {
    const grade = Number(data.grade);
    if (!data.t || !data.t.trim()) return { error: 'Nhập tên bài học.' };
    const payload = {
      t: data.t.trim(), f: data.f || '', p: data.p || '', pl: data.pl || '',
      fig: (data.fig || '').split(',').map((x) => x.trim()).filter(Boolean),
      d: (data.d || '').split('\n').map((x) => x.trim()).filter(Boolean),
      r: (data.r || '').split('\n').map((x) => x.trim()).filter(Boolean),
      s: data.s || '', date: data.date || ''
    };
    if (data.id) {
      const existing = allLessonsRaw().find((l) => l.id === data.id);
      if (!existing) return { error: 'Không tìm thấy bài học.' };
      if (existing.custom) {
        const c = state.customLessons.find((x) => x.id === data.id);
        Object.assign(c, payload, { chapterId: data.chapterId || c.chapterId, grade: grade || c.grade });
      } else {
        state.lessonEdits[data.id] = Object.assign({}, state.lessonEdits[data.id], payload);
      }
      log((userById(teacherId) || {}).code || 'GV', 'Sửa bài học', payload.t);
      save();
      return { ok: true, id: data.id };
    }
    const book = SV.BOOKS.find((b) => b.grade === grade);
    if (!book) return { error: 'Chọn khối lớp cho bài mới.' };
    const chapterId = data.chapterId || book.chapters[0].id;
    const chapter = book.chapters.find((c) => c.id === chapterId) || book.chapters[0];
    const n = String(grade) + '.' + (chapter.id.split('-')[1] || '0') + '.' + (chapter.lessons.length + 1);
    const lesson = Object.assign({ id: 'c-' + Math.random().toString(36).slice(2, 8), n: n, grade: grade, chapterId: chapter.id, teacherId: teacherId, createdAt: now() }, payload);
    state.customLessons.push(lesson);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm bài học', lesson.t);
    save();
    return { ok: true, id: lesson.id };
  }
  function isLessonCustom(id) { return (state.customLessons || []).some((l) => l.id === id); }

  /* ------------------------- Quiz theo từng bài ------------------------- */
  function lessonQuestions(lessonId) { return (state.lessonQuiz[lessonId] || []).slice(); }
  function addLessonQuestion(teacherId, lessonId, data) {
    const opts = (data.o || []).map((x) => String(x || '').trim()).filter(Boolean);
    if (!data.q || !data.q.trim()) return { error: 'Nhập nội dung câu hỏi.' };
    if (opts.length < 2) return { error: 'Cần ít nhất 2 đáp án.' };
    if (data.a === '' || data.a === null || data.a === undefined) return { error: 'Chọn đáp án đúng.' };
    state.lessonQuiz[lessonId] = state.lessonQuiz[lessonId] || [];
    const item = { id: uid('lq'), q: data.q.trim(), o: opts, a: Number(data.a), e: data.e || '', teacherId: teacherId, createdAt: now() };
    state.lessonQuiz[lessonId].push(item);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm câu hỏi quiz bài', lessonId);
    save();
    return { question: item };
  }
  function deleteLessonQuestion(lessonId, qid) {
    state.lessonQuiz[lessonId] = (state.lessonQuiz[lessonId] || []).filter((q) => q.id !== qid);
    log('GV', 'Xoá câu hỏi quiz bài', lessonId);
    save();
    return { ok: true };
  }
  function saveLessonScore(userId, lessonId, correct, total) {
    const score = total ? Math.round((correct / total) * 100) / 10 : 0;
    state.lessonScores[userId] = state.lessonScores[userId] || {};
    const prev = state.lessonScores[userId][lessonId];
    const best = prev ? Math.max(prev.best, score) : score;
    state.lessonScores[userId][lessonId] = { best: best, last: score, at: now(), total: total };
    if (best >= 5) {
      state.progress[userId] = state.progress[userId] || {};
      state.progress[userId][lessonId] = state.progress[userId][lessonId] || now();
    }
    save();
    return { score: score, best: best, passed: best >= 5 };
  }
  function lessonScore(userId, lessonId) { return (state.lessonScores[userId] || {})[lessonId] || null; }
  function lessonDone(userId, lessonId) {
    const sc = lessonScore(userId, lessonId);
    return !!(sc && sc.best >= 5) || !!(state.progress[userId] || {})[lessonId];
  }

  /* ------------------------------ Trò chơi ------------------------------ */
  function gamesFor(grade) { return state.games.filter((g) => !grade || Number(g.grade) === Number(grade)); }
  function saveGame(teacherId, data) {
    if (!data.title || !data.title.trim()) return { error: 'Nhập tên trò chơi.' };
    const items = (data.items || []).filter((it) => (data.type === 'flashcard' ? (it.front || it.back) : it.label));
    if (!items.length) return { error: 'Cần ít nhất 1 thẻ/nội dung.' };
    if (data.id) {
      const g = state.games.find((x) => x.id === data.id);
      if (!g) return { error: 'Không tìm thấy trò chơi.' };
      Object.assign(g, { title: data.title.trim(), type: data.type || g.type, grade: Number(data.grade) || g.grade, items: items, updatedAt: now() });
      log('GV', 'Sửa trò chơi', g.title);
      save();
      return { game: g };
    }
    const g = { id: uid('g'), type: data.type || 'flashcard', title: data.title.trim(), grade: Number(data.grade) || 10, items: items, teacherId: teacherId, createdAt: now() };
    state.games.unshift(g);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm trò chơi', g.title);
    save();
    return { game: g };
  }
  function deleteGame(id) {
    const g = state.games.find((x) => x.id === id);
    if (!g) return { error: 'Không tìm thấy trò chơi.' };
    state.games = state.games.filter((x) => x.id !== id);
    log('GV', 'Xoá trò chơi', g.title);
    save();
    return { ok: true };
  }

  /* ------------------ Tư liệu nhân vật & video theo mốc ---------------- */
  function materialsFor(grade, eventId) {
    return state.materials.filter((m) => (!grade || Number(m.grade) === Number(grade)) && (!eventId || m.eventId === eventId));
  }
  function saveMaterial(teacherId, data) {
    if (!data.title || !data.title.trim()) return { error: 'Nhập tên tư liệu.' };
    if (!data.eventId) return { error: 'Chọn sự kiện/mốc gắn với tư liệu.' };
    const node = timelineEvents(Number(data.grade)).find((e) => e.id === data.eventId) || allLessonsRaw().find((l) => l.id === data.eventId);
    if (!node) return { error: 'Sự kiện không thuộc khối đã chọn.' };
    if (data.type === 'video' && !data.url) return { error: 'Nhập đường dẫn video.' };
    if (data.id) {
      const m = state.materials.find((x) => x.id === data.id);
      if (!m) return { error: 'Không tìm thấy tư liệu.' };
      Object.assign(m, { type: data.type || m.type, title: data.title.trim(), eventId: data.eventId, grade: Number(data.grade) || m.grade, summary: data.summary || '', url: data.url || '', updatedAt: now() });
      log('GV', 'Sửa tư liệu', m.title);
      save();
      return { material: m };
    }
    const m = { id: uid('m'), type: data.type || 'person', title: data.title.trim(), eventId: data.eventId, grade: Number(data.grade) || 10, summary: data.summary || '', url: data.url || '', teacherId: teacherId, createdAt: now() };
    state.materials.unshift(m);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm tư liệu', m.title);
    save();
    return { material: m };
  }
  function deleteMaterial(id) {
    const m = state.materials.find((x) => x.id === id);
    if (!m) return { error: 'Không tìm thấy tư liệu.' };
    state.materials = state.materials.filter((x) => x.id !== id);
    log('GV', 'Xoá tư liệu', m.title);
    save();
    return { ok: true };
  }

  /* -------------------------------- API --------------------------------- */
  SV.store = {
    load, save, reset, get state() { return state; },
    allLessons, allLessonsRaw, bookOf, lessonById, lessonsOf, parseYear,
    currentUser, login, logout, register, joinClass,
    userById, classById, classesOfTeacher, studentsOfClass, createClass,
    progressOf, markLesson, unmarkLesson, progressStats,
    createAssignment, deleteAssignment, submitAssignment, deleteSubmission, gradeSubmission,
    timelineEvents, addCustomEvent, removeCustomEvent, causalLinks, addCausal, removeCausal,
    quizBank, deleteQuizQuestion, restoreQuizQuestion,
    saveLesson, isLessonCustom, lessonQuestions, addLessonQuestion, deleteLessonQuestion,
    saveLessonScore, lessonScore, lessonDone,
    gamesFor, saveGame, deleteGame, materialsFor, saveMaterial, deleteMaterial,
    quizBest, saveQuiz, quizAttempts, getPublishedTimeline, saveTimeline,
    hideLesson, restoreLesson, nextId6, log,
    /* admin */
    setUserStatus(id, status) { const u = userById(id); if (u) { u.status = status; save(); } },
    setUserClass(id, classId) { const u = userById(id); if (u) { u.classId = classId; const c = classById(classId); u.grades = c ? [c.grade] : []; save(); } },
    resetPassword(id, pass) { const u = userById(id); if (u) { u.password = pass; save(); } },
    deleteUser(id) {
      const u = userById(id);
      if (!u) return { error: 'Không tìm thấy tài khoản.' };
      state.users = state.users.filter((x) => x.id !== id);
      state.submissions = state.submissions.filter((s) => s.studentId !== id);
      state.quizResults = state.quizResults.filter((r) => r.studentId !== id);
      delete state.progress[id];
      log('AD', 'Xoá tài khoản', u.code + ' · ' + u.name);
      save();
      return { ok: true };
    },
    createUser(data) {
      const role = data.role || 'student';
      const cls = classById(data.classId);
      const u = { id: uid('u'), code: nextId6(), name: data.name, email: norm(data.email), password: data.password || '123456', role, classId: data.classId || null, grades: cls ? [cls.grade] : [], status: 'active', createdAt: now() };
      state.users.push(u); log('AD', 'Tạo tài khoản', u.code + ' · ' + u.name); save(); return u;
    },
    addClassAsAdmin(data) {
      const cls = { id: uid('c'), name: String(data.name).toUpperCase(), grade: Number(data.grade), code: (data.code || String(data.name).toUpperCase() + '-SV26'), teacherId: data.teacherId || null, room: data.room || '', createdAt: now() };
      state.classes.push(cls); save(); return cls;
    },
    deleteClass(id) {
      const c = classById(id);
      if (!c) return { error: 'Không tìm thấy lớp.' };
      state.classes = state.classes.filter((x) => x.id !== id);
      state.users.forEach((u) => { if (u.classId === id) { u.classId = null; u.grades = []; } });
      log('AD', 'Xoá lớp', c.name);
      save();
      return { ok: true };
    },
    setClassTerm(id, term) { const c = classById(id); if (c) { c.term = term === 'past' ? 'past' : 'current'; save(); } },
    updateSettings(patch) { Object.assign(state.settings, patch); save(); }
  };
  load();
})();
