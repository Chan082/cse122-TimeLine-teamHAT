/* [PHAN-CONG SV1] Sử Việt — Tầng dữ liệu · xác thực, tiến độ, quiz, sổ tay, tranh, bài xem thử cho khách.
   Tách từ store.js; các phần nạp theo thứ tự store.core -> student -> teacher -> content -> api và chia sẻ qua SV._store. */
window.SV = window.SV || {};
(function () {
  const ctx = SV._store = SV._store || {};
  const state = new Proxy({}, { get: (_, k) => ctx.state[k], set: (_, k, v) => { ctx.state[k] = v; return true; } });
  const { localStorage, SESSION } = ctx;
  const uid = (...a) => ctx.uid(...a);
  const now = (...a) => ctx.now(...a);
  const norm = (...a) => ctx.norm(...a);
  const save = (...a) => ctx.save(...a);
  const bookOf = (...a) => ctx.bookOf(...a);
  const lessonById = (...a) => ctx.lessonById(...a);
  const lessonsOf = (...a) => ctx.lessonsOf(...a);
  const userById = (...a) => ctx.userById(...a);
  const classById = (...a) => ctx.classById(...a);
  const studentsOfClass = (...a) => ctx.studentsOfClass(...a);
  const log = (...a) => ctx.log(...a);

  /* ------------------------------ Xác thực ------------------------------ */
  function currentUser() {
    const id = localStorage.getItem(SESSION);
    if (!id) return null;
    const u = userById(id);
    if (!u || u.status !== 'active') return null;
    return u;
  }

  function login(identifier, password) {
    const key = norm(identifier);
    const u = state.users.find((x) => norm(x.email) === key || x.code === key);
    if (!u) return { error: 'Không tìm thấy tài khoản với email hoặc ID này.' };
    if (u.password !== password) { log(u.code, 'Đăng nhập sai mật khẩu', u.name); return { error: 'Mật khẩu chưa đúng.' }; }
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
    state.lessonScores[userId] = state.lessonScores[userId] || {};
    const prev = state.lessonScores[userId][lessonId];
    const score10 = Math.round((correct / total) * 100) / 10;
    const best = prev ? Math.max(prev.best, score10) : score10;
    state.lessonScores[userId][lessonId] = { best, last: score10, correct, total, at: now() };
    // Lưu lịch sử làm quiz theo bài (để giáo viên xem điểm cả lớp)
    state.lessonQuizResults = state.lessonQuizResults || [];
    state.lessonQuizResults.unshift({ id: uid('lqr'), userId, lessonId, score: score10, correct, total, at: now() });
    if (state.lessonQuizResults.length > 2000) state.lessonQuizResults.length = 2000;
    // Không khóa bài học: chỉ ghi nhận đã học khi người dùng mở/đọc hoặc làm quiz.
    state.progress[userId] = state.progress[userId] || {};
    if (!state.progress[userId][lessonId]) state.progress[userId][lessonId] = now();
    save();
    return { score: score10, best, passed: true };
  }
  function lessonScore(userId, lessonId) { return (state.lessonScores[userId] || {})[lessonId] || null; }
  function lessonQuizResults(lessonId) { return (state.lessonQuizResults || []).filter((r) => r.lessonId === lessonId); }
  function lessonQuizResultsForClass(lessonId, classId) {
    const ids = (studentsOfClass(classId) || []).map((s) => s.id);
    return lessonQuizResults(lessonId).filter((r) => ids.includes(r.userId));
  }
  function classQuizDoneStatus(lessonId, classId) {
    const students = studentsOfClass(classId) || [];
    const results = lessonQuizResultsForClass(lessonId, classId);
    const byUser = {};
    results.forEach((r) => { if (!byUser[r.userId] || r.score > byUser[r.userId].score) byUser[r.userId] = r; });
    const done = students.filter((s) => byUser[s.id]).length;
    return { total: students.length, done, allDone: students.length > 0 && done >= students.length, byUser, results };
  }
  function lessonDone(userId, lessonId) {
    const sc = lessonScore(userId, lessonId);
    return !!(sc && sc.best >= 5) || !!(state.progress[userId] || {})[lessonId];
  }

  /* ---------------- Sổ tay học tập: ghi chú & mindmap -------------------- */
  function noteOf(userId, lessonId) {
    const n = ((state.notes || {})[userId] || {})[lessonId];
    return n ? (n.text || '') : '';
  }
  function saveNote(userId, lessonId, text) {
    state.notes[userId] = state.notes[userId] || {};
    state.notes[userId][lessonId] = { text: String(text || ''), at: now() };
    log((userById(userId) || {}).code || 'HS', 'Lưu ghi chú bài học', lessonId);
    save();
  }
  function mindmapOf(userId, lessonId) {
    const m = ((state.mindmaps || {})[userId] || {})[lessonId];
    if (!m || !m.nodes || !m.nodes.length) return { nodes: [], edges: [], status: null, at: null, submittedAt: null };
    return { nodes: m.nodes, edges: m.edges || [], status: m.status || 'draft', at: m.at, submittedAt: m.submittedAt || null };
  }
  function saveMindmap(userId, lessonId, data, status) {
    state.mindmaps[userId] = state.mindmaps[userId] || {};
    const cur = state.mindmaps[userId][lessonId] || {};
    const st = status === 'submitted' ? 'submitted' : 'draft';
    const rec = { nodes: data.nodes || [], edges: data.edges || [], status: st, at: now() };
    if (st === 'submitted') rec.submittedAt = now();
    else if (cur.submittedAt && cur.status === 'submitted') rec.submittedAt = cur.submittedAt;
    state.mindmaps[userId][lessonId] = rec;
    log((userById(userId) || {}).code || 'HS', st === 'submitted' ? 'Gửi mindmap cho giáo viên' : 'Lưu nháp mindmap', lessonId);
    save();
  }
  /* Mindmap học sinh đã gửi: giáo viên thấy của lớp mình, quản trị thấy tất cả */
  function submittedMindmaps(viewer) {
    const out = [];
    Object.keys(state.mindmaps || {}).forEach((sid) => {
      const st = userById(sid);
      if (!st || st.role !== 'student') return;
      if (viewer && viewer.role === 'teacher') {
        const c = classById(st.classId);
        if (!c || c.teacherId !== viewer.id) return;
      }
      Object.keys(state.mindmaps[sid]).forEach((lessonId) => {
        const m = state.mindmaps[sid][lessonId];
        if (!m || m.status !== 'submitted') return;
        const l = lessonById(lessonId);
        out.push({
          studentId: sid, student: st, lessonId,
          lessonTitle: l ? l.t : lessonId, grade: l ? l.grade : null,
          nodes: m.nodes, edges: m.edges || [],
          submittedAt: m.submittedAt || m.at
        });
      });
    });
    return out.sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  }

  /* --------------- Tranh lịch sử & quiz chèn vào tranh ------------------- */
  function paintingsFor(grade, lessonId) {
    return (state.paintings || []).filter((p) => (!grade || Number(p.grade) === Number(grade)) && (!lessonId || p.lessonId === lessonId));
  }
  function savePainting(teacherId, data) {
    if (!data.title || !data.title.trim()) return { error: 'Nhập tên tranh.' };
    if (!data.imageUrl) return { error: 'Nhập đường dẫn hình ảnh tranh.' };
    const payload = {
      title: data.title.trim(), imageUrl: data.imageUrl, grade: Number(data.grade) || 10,
      lessonId: data.lessonId || null, desc: data.desc || '', teacherId: teacherId, updatedAt: now()
    };
    if (data.id) {
      const p = (state.paintings || []).find((x) => x.id === data.id);
      if (!p) return { error: 'Không tìm thấy tranh.' };
      Object.assign(p, payload);
      log('GV', 'Sửa tranh + quiz', p.title); save();
      return { painting: p };
    }
    const p = Object.assign({ id: uid('p'), createdAt: now(), hotspots: [] }, payload);
    (state.paintings = state.paintings || []).unshift(p);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm tranh + quiz', p.title); save();
    return { painting: p };
  }
  function deletePainting(id) {
    const p = (state.paintings || []).find((x) => x.id === id);
    if (!p) return { error: 'Không tìm thấy tranh.' };
    state.paintings = state.paintings.filter((x) => x.id !== id);
    log('GV', 'Xoá tranh + quiz', p.title); save();
    return { ok: true };
  }
  function addHotspot(paintingId, h) {
    const p = (state.paintings || []).find((x) => x.id === paintingId);
    if (!p) return { error: 'Không tìm thấy tranh.' };
    if (!h.question || !h.question.trim()) return { error: 'Nhập câu hỏi.' };
    const opts = (h.options || []).map((x) => String(x || '').trim()).filter(Boolean);
    if (opts.length < 2) return { error: 'Cần ít nhất 2 đáp án.' };
    p.hotspots = p.hotspots || [];
    p.hotspots.push({ id: uid('hs'), x: Math.max(0, Math.min(100, Number(h.x) || 50)), y: Math.max(0, Math.min(100, Number(h.y) || 50)), question: h.question.trim(), options: opts, correct: Number(h.correct) || 0, explain: h.explain || '' });
    log('GV', 'Thêm câu hỏi vào tranh', p.title); save();
    return { ok: true };
  }
  function deleteHotspot(paintingId, hotspotId) {
    const p = (state.paintings || []).find((x) => x.id === paintingId);
    if (!p) return { error: 'Không tìm thấy tranh.' };
    p.hotspots = (p.hotspots || []).filter((h) => h.id !== hotspotId);
    log('GV', 'Xoá câu hỏi khỏi tranh', p.title); save();
    return { ok: true };
  }
  function savePaintingScore(userId, paintingId, correct, total) {
    state.paintingScores = state.paintingScores || {};
    state.paintingScores[userId] = state.paintingScores[userId] || {};
    const prev = state.paintingScores[userId][paintingId];
    const score = total ? Math.round((correct / total) * 100) / 10 : 0;
    state.paintingScores[userId][paintingId] = { best: prev ? Math.max(prev.best, score) : score, at: now() };
    log((userById(userId) || {}).code || 'HS', 'Hoàn thành quiz tranh', paintingId);
    save();
    return { score: score, best: state.paintingScores[userId][paintingId].best };
  }


  /* --------------------- Bài học xem thử cho khách --------------------- */
  function guestLessonIds() { return (state.settings.guestLessons || []).slice(); }
  function isGuestLesson(id) { return guestLessonIds().indexOf(id) >= 0; }
  function setGuestLessons(ids) { state.settings.guestLessons = ids.slice(); log('AD', 'Cập nhật bài học xem thử cho khách', ids.length + ' bài'); save(); }

  /* Điểm tranh tương tác của một học sinh theo bài */
  function paintingScoreOf(userId, lessonId) {
    const m = (state.paintingScores || {})[userId] || {};
    return m['auto-' + lessonId] || m[(((state.paintings || []).find((p) => p.lessonId === lessonId)) || {}).id] || null;
  }



  Object.assign(ctx, { currentUser, login, logout, nextId6, register, joinClass, progressOf, markLesson, unmarkLesson, progressStats, quizBank, deleteQuizQuestion, restoreQuizQuestion, quizBest, saveQuiz, quizAttempts, lessonQuestions, addLessonQuestion, deleteLessonQuestion, saveLessonScore, lessonScore, lessonQuizResults, lessonQuizResultsForClass, classQuizDoneStatus, lessonDone, noteOf, saveNote, mindmapOf, saveMindmap, submittedMindmaps, paintingsFor, savePainting, deletePainting, addHotspot, deleteHotspot, savePaintingScore, guestLessonIds, isGuestLesson, setGuestLessons, paintingScoreOf });
})();
