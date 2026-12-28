/* [PHAN-CONG SV2] Sử Việt — Tầng dữ liệu · lớp học, bài tập, công bố trục, soạn bài, trò chơi, topic.
   Tách từ store.js; các phần nạp theo thứ tự store.core -> student -> teacher -> content -> api và chia sẻ qua SV._store. */
window.SV = window.SV || {};
(function () {
  const ctx = SV._store = SV._store || {};
  const state = new Proxy({}, { get: (_, k) => ctx.state[k], set: (_, k, v) => { ctx.state[k] = v; return true; } });
  const uid = (...a) => ctx.uid(...a);
  const now = (...a) => ctx.now(...a);
  const save = (...a) => ctx.save(...a);
  const allLessonsRaw = (...a) => ctx.allLessonsRaw(...a);
  const lessonById = (...a) => ctx.lessonById(...a);
  const userById = (...a) => ctx.userById(...a);
  const classById = (...a) => ctx.classById(...a);
  const classesOfTeacher = (...a) => ctx.classesOfTeacher(...a);
  const log = (...a) => ctx.log(...a);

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
    const asg = state.assignments.find((x) => x.id === assignmentId);
    if (!asg) return { error: 'Không tìm thấy bài tập.' };
    if (asg.status === 'closed') return { error: 'Giáo viên đã đóng nhận bài này.' };
    const stu = userById(studentId);
    if (!stu || stu.classId !== asg.classId) return { error: 'Bài tập này không thuộc lớp của bạn.' };
    const late = !!asg.due && new Date(asg.due + 'T23:59:59') < new Date();
    const existing = state.submissions.find((s) => s.assignmentId === assignmentId && s.studentId === studentId);
    if (existing) {
      if (existing.status === 'graded') return { error: 'Bài đã được chấm, không thể nộp lại.' };
      existing.content = content; existing.status = 'pending'; existing.submittedAt = now(); existing.feedback = ''; existing.score = null; existing.late = late || undefined;
      log((userById(studentId) || {}).code || 'HS', 'Nộp lại bài', assignmentId);
      save(); return { submission: existing };
    }
    const s = { id: uid('s'), assignmentId, studentId, content, score: null, feedback: '', status: 'pending', late: late || undefined, submittedAt: now() };
    state.submissions.unshift(s);
    log((userById(studentId) || {}).code || 'HS', 'Nộp bài', assignmentId);
    save();
    return { submission: s };
  }
  function deleteSubmission(id, actor) {
    const s = state.submissions.find((x) => x.id === id);
    if (!s) return { error: 'Không tìm thấy bài nộp.' };
    /* Học sinh chỉ rút được bài của mình khi chưa chấm; bài đã chấm/trả lại chỉ được xem nhận xét */
    if (actor && actor.role === 'student' && (s.studentId !== actor.id || s.status !== 'pending')) return { error: 'Bài đã chấm hoặc đã trả lại nên không thể xóa. Bạn chỉ xem được nhận xét của giáo viên.' };
    if (actor && actor.role === 'admin') return { error: 'Quản trị viên chỉ có quyền xem bài nộp.' };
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
      s: data.s || '', date: data.date || '', imageUrl: data.imageUrl || ''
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


  /* ---------------------- Topic thảo luận theo lớp --------------------- */
  function topicById(id) { return state.topics.find((t) => t.id === id) || null; }
  /* Học sinh chỉ thấy topic được giao cho lớp mình; giáo viên thấy topic của lớp mình phụ trách; quản trị chỉ xem */
  function topicsFor(user) {
    if (!user) return [];
    let list = state.topics;
    if (user.role === 'student') list = list.filter((t) => t.classIds.indexOf(user.classId) >= 0);
    else if (user.role === 'teacher') { const mine = classesOfTeacher(user.id).map((c) => c.id); list = list.filter((t) => t.teacherId === user.id || t.classIds.some((c) => mine.indexOf(c) >= 0)); }
    return list.slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  }
  function canSeeTopic(user, t) { return !!t && topicsFor(user).some((x) => x.id === t.id); }
  function postsOf(topicId) { return state.topicPosts.filter((p) => p.topicId === topicId).sort((a, b) => String(a.at).localeCompare(String(b.at))); }
  function saveTopic(user, data) {
    const title = String(data.title || '').trim();
    if (title.length < 5) return { error: 'Tiêu đề topic cần ít nhất 5 ký tự.' };
    if (!data.classIds || !data.classIds.length) return { error: 'Chọn ít nhất một lớp được xem topic này.' };
    const mine = classesOfTeacher(user.id).map((c) => c.id);
    if (data.classIds.some((c) => mine.indexOf(c) < 0)) return { error: 'Chỉ giao topic cho lớp bạn phụ trách.' };
    const payload = { title, desc: String(data.desc || '').trim(), lessonId: data.lessonId || null, classIds: data.classIds.slice() };
    if (data.id) {
      const t = topicById(data.id); if (!t) return { error: 'Không tìm thấy topic.' };
      Object.assign(t, payload); log(user.code, 'Sửa topic thảo luận', t.title); save(); return { topic: t };
    }
    const t = Object.assign({ id: uid('t'), teacherId: user.id, status: 'open', createdAt: now() }, payload);
    state.topics.unshift(t); log(user.code, 'Tạo topic thảo luận', t.title); save();
    return { topic: t };
  }
  function setTopicStatus(id, status) { const t = topicById(id); if (t) { t.status = status === 'closed' ? 'closed' : 'open'; save(); } }
  function deleteTopic(id, user) {
    const t = topicById(id); if (!t) return { error: 'Không tìm thấy topic.' };
    state.topics = state.topics.filter((x) => x.id !== id);
    state.topicPosts = state.topicPosts.filter((p) => p.topicId !== id);
    log((user && user.code) || 'GV', 'Xóa topic thảo luận', t.title); save();
    return { ok: true };
  }
  function addPost(user, topicId, text) {
    const t = topicById(topicId);
    if (!t || !canSeeTopic(user, t)) return { error: 'Bạn không có quyền vào topic này.' };
    if (t.status === 'closed') return { error: 'Topic đã đóng, không thể gửi thêm ý kiến.' };
    const txt = String(text || '').trim();
    if (txt.length < 5) return { error: 'Ý kiến cần ít nhất 5 ký tự.' };
    const p = { id: uid('tp'), topicId, userId: user.id, text: txt.slice(0, 1200), at: now() };
    state.topicPosts.push(p); log(user.code, 'Thảo luận', t.title); save();
    return { post: p };
  }
  function deletePost(id, user) {
    const p = state.topicPosts.find((x) => x.id === id); if (!p) return { error: 'Không tìm thấy ý kiến.' };
    const t = topicById(p.topicId);
    const own = p.userId === user.id;
    const owner = user.role === 'teacher' && t && (t.teacherId === user.id);
    if (!own && !owner) return { error: 'Bạn không có quyền xóa ý kiến này.' };
    state.topicPosts = state.topicPosts.filter((x) => x.id !== id); save();
    return { ok: true };
  }


  Object.assign(ctx, { createClass, createAssignment, deleteAssignment, submitAssignment, deleteSubmission, gradeSubmission, getPublishedTimeline, saveTimeline, hideLesson, restoreLesson, saveLesson, isLessonCustom, gamesFor, saveGame, deleteGame, topicById, topicsFor, canSeeTopic, postsOf, saveTopic, setTopicStatus, deleteTopic, addPost, deletePost });
})();
