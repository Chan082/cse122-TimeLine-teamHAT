/* Sử Việt — các màn hình dùng chung: tổng quan, thư viện, dòng chảy, ôn tập, bài tập, thông tin cá nhân */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  /* ------------------------- Quyền xem bài học -------------------------- */
  const SAMPLES = { 10: '10.1.1', 11: '11.1.1', 12: '12.1.1' };
  function canRead(lesson, user) {
    if (!lesson) return false;
    if (!user) return SAMPLES[lesson.grade] === lesson.id;
    if (user.role === 'admin' || user.role === 'teacher') return true;
    return Number(user.grades[0]) === Number(lesson.grade);
  }
  function visibleGrades(user) {
    if (!user) return [10, 11, 12];
    if (user.role === 'student') return [Number(user.grades[0])];
    return [10, 11, 12];
  }

  /* --------------------------- Định dạng ngày --------------------------- */
  function fmtYear(date) {
    if (!date) return '';
    const neg = date.startsWith('-');
    const parts = (neg ? date.slice(1) : date).split('-').map(Number);
    if (neg) return parts[0] + ' TCN';
    const [y, m, d] = parts;
    if (!m) return String(y);
    if (!d || d === 1) return m + '/' + y;
    return d + '/' + m + '/' + y;
  }
  function daysLeft(due) {
    if (!due) return null;
    const t = new Date(due + 'T23:59:59');
    const n = new Date();
    return Math.ceil((t - n) / 86400000);
  }

  /* --------------------------- Đồ thị nhân quả -------------------------- */
  function allNodes() {
    const nodes = S.allLessons().filter((l) => l.date).map((l) => ({
      id: l.id, title: l.t, date: l.date, grade: l.grade, place: l.pl,
      summary: (l.d && l.d[0]) || '', lessonId: l.id, kind: 'lesson'
    }));
    S.state.customEvents.forEach((e) => nodes.push({
      id: e.id, title: e.title, date: e.date, grade: Number(e.grade), place: e.place,
      summary: e.summary, kind: 'custom'
    }));
    return nodes;
  }
  function nodeById(id) { return allNodes().find((n) => n.id === id) || null; }
  function linksFor(grade) {
    const map = {};
    const put = (k) => {
      const key = k.from + '|' + k.to;
      if (map[key] && k.source !== 'custom') return;
      map[key] = k;
    };
    S.lessonsOf(grade).forEach((l) => {
      (l.c || []).forEach((cid) => { if (S.lessonById(cid)) put({ from: cid, to: l.id, relation: 'dẫn đến', source: 'data' }); });
      (l.e || []).forEach((eid) => { if (S.lessonById(eid)) put({ from: l.id, to: eid, relation: 'dẫn đến', source: 'data' }); });
    });
    S.causalLinks(grade).forEach((k) => put({ id: k.id, from: k.from, to: k.to, relation: k.relation, strength: k.strength, note: k.note, source: 'custom' }));
    return Object.keys(map).map((k) => map[k]);
  }
  function uniqNodes(list) {
    const seen = {};
    return list.filter((n) => { if (!n || !n.id || seen[n.id]) return false; seen[n.id] = 1; return true; });
  }
  function causesOf(id, grade) { return uniqNodes(linksFor(grade).filter((k) => k.to === id).map((k) => Object.assign({ link: k }, nodeById(k.from)))); }
  function effectsOf(id, grade) { return uniqNodes(linksFor(grade).filter((k) => k.from === id).map((k) => Object.assign({ link: k }, nodeById(k.to)))); }
  /* Tầng 2 cho mindmap: do đâu của nguyên nhân, kéo theo của kết quả */
  function deepFor(list, grade, dir) {
    const out = [];
    list.forEach((item) => {
      const more = dir === 'cause' ? causesOf(item.id, grade) : effectsOf(item.id, grade);
      out.push(...more.slice(0, 2));
    });
    const seen = {};
    return out.filter((n) => { if (seen[n.id]) return false; seen[n.id] = 1; return true; }).slice(0, 3);
  }

  /* ============================ TỔNG QUAN =============================== */
  function viewOverview(params, user) {
    const grade = Number(user.grades[0]);
    const cls = S.classById(user.classId);
    const stats = S.progressStats(user.id, grade);
    const book = S.bookOf(grade);

    const assignments = S.state.assignments.filter((a) => a.classId === user.classId);
    const subs = S.state.submissions.filter((s) => s.studentId === user.id);
    const todo = assignments.map((a) => {
      const sub = subs.find((s) => s.assignmentId === a.id);
      return { a, sub, need: !sub || sub.status === 'returned' };
    }).filter((x) => x.need).sort((x, y) => String(x.a.due).localeCompare(String(y.a.due)));

    const best = S.quizBest(user.id, grade);
    const attempts = S.quizAttempts(user.id, grade);
    const failed = S.lessonsOf(grade).filter((l) => {
      const sc = S.lessonScore(user.id, l.id);
      return sc && sc.best < 5;
    }).slice(0, 3);

    const todoRows = todo.map(({ a, sub }) => {
      const dl = daysLeft(a.due);
      const late = dl !== null && dl < 0;
      return '<div class="todo-item' + (late ? ' late' : '') + '">' +
        '<div><strong>' + esc(a.title) + '</strong>' +
        '<p>Hạn nộp: ' + esc(U.fmtDate(a.due)) + ' · ' + (late ? 'đã quá hạn ' + Math.abs(dl) + ' ngày' : dl === 0 ? 'hạn hôm nay' : 'còn ' + dl + ' ngày') +
        (sub && sub.status === 'returned' ? ' · giáo viên đã trả lại bài' : '') + '</p></div>' +
        '<a class="btn btn-sm btn-primary" href="#/tasks">' + (sub ? 'Làm lại' : 'Nộp bài') + '</a></div>';
    }).join('');

    const chapterRows = stats.byChapter.map((c) =>
      '<div class="ov-chapter"><div class="row-between"><span>' + esc(c.title) + '</span><span class="small muted">' + c.done + '/' + c.total + '</span></div>' +
      U.progressBar(c.total ? Math.round((c.done / c.total) * 100) : 0) + '</div>').join('');

    const html = '<div class="wrap">' +
      U.pageHeader('Tổng quan', 'Xin chào ' + user.name.split(' ').slice(-2).join(' '),
        'Lớp ' + (cls ? cls.name : '—') + ' · ID ' + user.code + ' · Lịch sử ' + grade + '.',
        '<a class="btn btn-ghost" href="#/profile">Thông tin của tôi</a>') +
      '<div class="grid grid-4 mb-24">' +
      '<div class="stat"><span>Tiến độ học</span><strong>' + stats.percent + '%</strong><small>' + stats.done + '/' + stats.total + ' bài đã học</small></div>' +
      '<div class="stat"><span>Bài cần nộp</span><strong>' + todo.length + '</strong><small>' + (todo.length ? 'trong việc cần làm hôm nay' : 'đã xong hết') + '</small></div>' +
      '<div class="stat"><span>Quiz cao nhất</span><strong>' + (best === null ? '—' : best) + '</strong><small>' + attempts + ' lượt đã làm</small></div>' +
      '<div class="stat"><span>ID định danh</span><strong style="font-family:var(--mono,monospace);letter-spacing:2px">' + esc(user.code) + '</strong><small>dùng để quản trị tra cứu</small></div>' +
      '</div>' +
      '<div class="split">' +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Bài đang học</h3>' + U.badge('Lịch sử ' + grade, 'neutral') + '</div>' +
        (stats.next ?
          '<div class="now-card"><span class="kicker">Tiếp theo</span><h4>' + esc(stats.next.t) + '</h4>' +
          '<p class="small muted">' + esc(stats.next.chapterTitle) + ' · ' + esc(stats.next.pl) + '</p>' +
          '<a class="btn btn-primary btn-sm mt-16" href="#/library/' + grade + '/' + stats.next.id + '">Vào bài học →</a></div>'
          : '<div class="notice">Bạn đã học xong toàn bộ ' + stats.total + ' bài của khối ' + grade + '. Có thể ôn tập bằng quiz hoặc xem lại mindmap nhân quả.</div>') +
        (stats.last ? '<p class="small muted mt-16">Bài học gần nhất: <b>' + esc(stats.last.t) + '</b></p>' : '') +
        '<div class="divider"></div>' +
        '<div class="row-between mb-8"><p class="kicker" style="margin:0">Tiến độ từng chương</p><span class="small muted">' + stats.percent + '%</span></div>' +
        chapterRows) +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Việc cần làm hôm nay</h3>' + U.badge(todo.length + ' việc', todo.length ? 'warning' : 'success') + '</div>' +
        (todoRows || '<p class="small muted">Không còn bài nào cần nộp. Bạn có thể ôn tập quiz hoặc xem lại dòng chảy nhân quả.</p>') +
        '<div class="divider"></div>' +
        '<div class="agenda">' +
        '<div class="agenda-row"><time>Quiz</time><div><strong>' + (attempts ? 'Làm lại quiz khối ' + grade : 'Chưa làm quiz khối ' + grade) + '</strong><p>' + (best === null ? 'Kiểm tra nhanh kiến thức toàn chương.' : 'Điểm cao nhất hiện tại: ' + best + '/10.') + '</p></div></div>' +
        '<div class="agenda-row"><time>Dòng chảy</time><div><strong>Ôn theo mindmap nhân quả</strong><p>Nhìn chuỗi do đâu ⇒ sự kiện ⇒ kéo theo để nhớ nhanh.</p></div></div>' +
        '</div>' +
        '<div class="divider"></div>' +
        '<p class="kicker">Quiz bắt buộc</p>' +
        '<div class="agenda">' +
        (stats.next ? '<div class="agenda-row"><time>Bắt buộc</time><div><strong>Quiz bài ' + esc(stats.next.t) + '</strong><p>Đạt 5/10 để hoàn thành bài đang học.</p><a class="btn btn-sm mt-8" href="#/library/' + grade + '/' + stats.next.id + '">Vào làm quiz</a></div></div>' : '') +
        failed.map((l) => '<div class="agenda-row"><time>Chưa đạt</time><div><strong>Quiz bài ' + esc(l.t) + '</strong><p>Điểm hiện tại ' + (S.lessonScore(user.id, l.id) ? S.lessonScore(user.id, l.id).best : 0) + '/10 · cần ≥5/10.</p><a class="btn btn-sm mt-8" href="#/library/' + grade + '/' + l.id + '">Làm lại</a></div></div>').join('') +
        '</div>' +
        '<div class="row-between mt-16"><a class="btn btn-sm" href="#/quiz">Quiz toàn quyển</a><a class="btn btn-sm" href="#/flow/' + grade + '">Mở dòng chảy</a></div>') +
      '</div></div>';

    return { html, mount() {} };
  }

  /* ====================== TRANG THÔNG TIN CỦA TÔI ======================= */
  function viewProfile(params, user) {
    const cls = S.classById(user.classId);
    const teacher = cls ? S.userById(cls.teacherId) : null;
    const isStudent = user.role === 'student';
    const grade = isStudent ? Number(user.grades[0]) : null;
    const stats = isStudent ? S.progressStats(user.id, grade) : null;
    const classes = user.role === 'teacher' ? S.classesOfTeacher(user.id) : [];

    const html = '<div class="wrap">' +
      U.pageHeader('Thông tin của tôi', user.name, 'Tên đăng nhập, ID định danh 6 số và lớp học của bạn.', U.badge(U.roleLabel[user.role], 'info')) +
      '<div class="split">' +
      U.card('<div class="profile-head"><span class="avatar avatar-lg">' + U.initials(user.name) + '</span>' +
        '<div><h3 class="card-title">' + esc(user.name) + '</h3><p class="small muted">' + esc(U.roleLabel[user.role]) + '</p></div></div>' +
        '<div class="divider"></div>' +
        '<div class="field-row"><span>Tên đăng nhập</span><b>' + esc(user.email) + '</b></div>' +
        '<div class="field-row"><span>ID định danh</span><b class="id-badge">' + esc(user.code) + '</b></div>' +
        '<div class="field-row"><span>Lớp của tôi</span><b>' + esc(cls ? cls.name : (classes.length ? classes.map((c) => c.name).join(', ') : '—')) + '</b></div>' +
        (isStudent ? '<div class="field-row"><span>Khối thư viện</span><b>Lịch sử ' + grade + '</b></div>' : '') +
        '<div class="field-row"><span>Trạng thái</span><b>' + (user.status === 'active' ? 'Đang hoạt động' : 'Đã khoá') + '</b></div>' +
        '<div class="divider"></div>' +
        '<button class="btn btn-block" data-logout>Đăng xuất</button>') +
      (isStudent ?
        U.card('<h3 class="card-title">Lớp của tôi</h3>' +
          (cls ? '<p class="small muted mt-8">Giáo viên phụ trách: ' + esc(teacher ? teacher.name : '—') + '</p>' +
            '<div class="field-row"><span>Mã lớp</span><b class="code-pill">' + esc(cls.code) + '</b></div>' +
            '<div class="field-row"><span>Phòng</span><b>' + esc(cls.room || '—') + '</b></div>' +
            '<div class="field-row"><span>Sĩ số</span><b>' + S.studentsOfClass(cls.id).length + ' học sinh</b></div>'
            : '<p class="small muted mt-8">Bạn chưa vào lớp nào. Nhập mã lớp do giáo viên cấp để mở thư viện bài học.</p>') +
          '<label class="label mt-16">Vào lớp bằng mã lớp</label>' +
          '<input class="input" id="join-code" placeholder="Ví dụ 12A1-SV26" style="text-transform:uppercase">' +
          '<button class="btn btn-primary btn-block" id="join-btn">Vào lớp</button>' +
          '<div class="divider"></div>' +
          '<div class="row-between"><span class="small muted">Tiến độ học kỳ</span><b>' + stats.percent + '%</b></div>' +
          U.progressBar(stats.percent, stats.done + '/' + stats.total + ' bài · Lịch sử ' + grade))
        : U.card('<h3 class="card-title">Lớp phụ trách</h3>' +
          (classes.length ? '<div class="agenda mt-16">' + classes.map((c) => '<div class="agenda-row"><time>' + esc(c.name) + '</time><div><strong>Khối ' + c.grade + ' · ' + S.studentsOfClass(c.id).length + ' học sinh</strong><p>Mã lớp ' + esc(c.code) + '</p></div></div>').join('') + '</div>'
            : '<p class="small muted mt-8">Chưa phụ trách lớp nào.</p>') +
          '<a class="btn btn-sm mt-16" href="#/teacher/classes">Quản lý lớp học</a>')) +
      '</div></div>';

    return {
      html, mount(el) {
        const out = el.querySelector('[data-logout]');
        if (out) out.addEventListener('click', () => { S.logout(); U.toast('Đã đăng xuất.'); location.hash = '#/'; SV.render(); });
        const btn = el.querySelector('#join-btn');
        if (btn) btn.addEventListener('click', () => {
          const r = S.joinClass(user.id, el.querySelector('#join-code').value);
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã vào lớp ' + r.cls.name + '. Thư viện cập nhật theo khối ' + r.cls.grade + '.');
          SV.render();
        });
      }
    };
  }

  /* ============================== THƯ VIỆN ============================== */

  /* Quiz bắt buộc của từng bài: đạt 5/10 mới tính hoàn thành */
  function openLessonQuiz(lesson, user) {
    const extras = S.lessonQuestions(lesson.id);
    const qs = SV.lessonQuizFor(lesson, extras);
    const prev = S.lessonScore(user.id, lesson.id);
    const body = '<p class="small muted mb-16">Cần đạt <b>5/10</b> để hoàn thành bài “' + esc(lesson.t) + '”. Ngân hàng câu hỏi gồm câu tự sinh từ nội dung bài và câu giáo viên thêm.</p>' +
      (prev ? '<div class="notice mb-16">Điểm cao nhất của bạn: <b>' + prev.best + '/10</b></div>' : '') +
      '<div id="lq-list">' + qs.map((q, i) =>
        '<div class="lq-item" data-q="' + i + '"><p class="lq-q"><b>Câu ' + (i + 1) + '.</b> ' + esc(q.q) + '</p>' +
        q.o.map((o, j) => '<label class="lq-opt"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + esc(o) + '</span></label>').join('') +
        '</div>').join('') + '</div>' +
      '<div id="lq-result"></div>' +
      '<button class="btn btn-primary btn-block mt-16" id="lq-send">Nộp bài quiz</button>';

    U.openModal('Quiz bài ' + lesson.n + ' · ' + lesson.t, body, (root, close) => {
      root.querySelector('#lq-send').addEventListener('click', () => {
        const answers = qs.map((q, i) => {
          const sel = root.querySelector('input[name="q' + i + '"]:checked');
          return sel ? Number(sel.value) : null;
        });
        if (answers.some((a) => a === null)) { U.toast('Trả lời đủ ' + qs.length + ' câu trước khi nộp.', 'danger'); return; }
        const correct = qs.filter((q, i) => answers[i] === q.a).length;
        const r = S.saveLessonScore(user.id, lesson.id, correct, qs.length);
        root.querySelector('#lq-result').innerHTML = '<div class="notice mt-16" style="border-color:' + (r.passed ? 'var(--teal)' : 'var(--red)') + '">' +
          '<b>' + correct + '/' + qs.length + ' câu đúng · ' + r.score + '/10</b> · ' + (r.passed ? 'Đạt yêu cầu, bài học đã được đánh dấu hoàn thành.' : 'Chưa đạt 5/10. Làm lại bài quiz để hoàn thành bài học.') + '</div>' +
          qs.map((q, i) => '<div class="mt-16"><p class="small" style="font-weight:700;color:var(--ink)">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
            '<p class="small" style="color:' + (answers[i] === q.a ? '#1c6b40' : 'var(--red)') + ';font-weight:600">' + (answers[i] === q.a ? '✔ Đúng' : '✘ Đáp án: ' + 'ABCD'[q.a]) + '</p>' +
            (q.e ? '<div class="explain">' + esc(q.e) + '</div>' : '') + '</div>').join('') +
          '<button class="btn btn-block mt-16" id="lq-again">Làm lại</button>';
        root.querySelector('#lq-send').style.display = 'none';
        root.querySelector('#lq-again').addEventListener('click', () => { close(); openLessonQuiz(lesson, user); });
        if (r.passed) { U.toast('Đã hoàn thành bài học · ' + r.score + '/10'); SV.render(); }
        else U.toast('Chưa đạt 5/10, thử lại nhé.', 'danger');
      });
    });
  }

  /* Giáo viên / quản trị viên: thêm, sửa, xoá bài học */
  function openLessonEditor(lesson, grade, user) {
    const isEdit = !!lesson;
    const book = S.bookOf(lesson ? Number(lesson.grade) : grade);
    const chapters = book.chapters.map((c) => '<option value="' + c.id + '"' + (lesson && lesson.chapterId === c.id ? ' selected' : '') + '>' + esc(c.title) + '</option>').join('');
    const val = (k, d) => esc(lesson && lesson[k] != null ? lesson[k] : (d || ''));
    const qs = lesson ? S.lessonQuestions(lesson.id) : [];
    const body =
      '<label class="label">Tên bài học</label><input class="input" id="le-t" value="' + val('t') + '">' +
      '<label class="label">Chương</label><select class="select" id="le-ch">' + chapters + '</select>' +
      '<div class="grid grid-2" style="gap:12px">' +
      '<div><label class="label">Mốc ngày (yyyy-mm-dd hoặc -3500)</label><input class="input" id="le-date" value="' + val('date') + '" placeholder="1954-05-07"></div>' +
      '<div><label class="label">Thời gian hiển thị</label><input class="input" id="le-p" value="' + val('p') + '" placeholder="1954"></div>' +
      '</div>' +
      '<label class="label">Địa điểm</label><input class="input" id="le-pl" value="' + val('pl') + '">' +
      '<label class="label">Nhân vật (cách nhau bằng dấu phẩy)</label><input class="input" id="le-fig" value="' + esc(lesson && lesson.fig ? lesson.fig.join(', ') : '') + '">' +
      '<label class="label">Bối cảnh</label><textarea class="textarea" id="le-f" style="min-height:70px">' + val('f') + '</textarea>' +
      '<label class="label">Diễn biến (mỗi dòng một ý)</label><textarea class="textarea" id="le-d" style="min-height:90px">' + esc(lesson && lesson.d ? lesson.d.join('\n') : '') + '</textarea>' +
      '<label class="label">Kết quả (mỗi dòng một ý)</label><textarea class="textarea" id="le-r" style="min-height:70px">' + esc(lesson && lesson.r ? lesson.r.join('\n') : '') + '</textarea>' +
      '<label class="label">Ý nghĩa lịch sử</label><textarea class="textarea" id="le-s" style="min-height:70px">' + val('s') + '</textarea>' +
      (isEdit ? '<div class="divider"></div><p class="kicker">Câu hỏi quiz của bài (' + qs.length + ' câu GV thêm)</p>' +
        (qs.length ? '<div class="admin-quiz-list">' + qs.map((q) => '<div class="admin-lesson"><div><b>' + esc(q.q) + '</b><small>Đáp án: ' + esc(q.o[q.a]) + '</small></div><button class="btn btn-sm" data-del-q="' + q.id + '">Xoá</button></div>').join('') + '</div>' : '<p class="small muted">Chưa có câu hỏi nào do giáo viên thêm. Hệ thống vẫn tự sinh câu hỏi từ nội dung bài.</p>') +
        '<label class="label mt-16">Thêm câu hỏi</label><input class="input" id="lq-q" placeholder="Nội dung câu hỏi">' +
        '<div class="grid grid-2" style="gap:8px;margin-top:8px">' +
        [0, 1, 2, 3].map((i) => '<input class="input" id="lq-o' + i + '" placeholder="Đáp án ' + 'ABCD'[i] + '">').join('') + '</div>' +
        '<div class="grid grid-2" style="gap:8px;margin-top:8px"><select class="select" id="lq-a"><option value="0">Đáp án đúng: A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select>' +
        '<input class="input" id="lq-e" placeholder="Giải thích (tuỳ chọn)"></div>' +
        '<button class="btn btn-sm mt-8" id="lq-add">Thêm câu hỏi</button>' : '') +
      '<div class="row-between mt-24"><button class="btn" id="le-cancel">Huỷ</button><button class="btn btn-primary" id="le-save">' + (isEdit ? 'Lưu thay đổi' : 'Tạo bài học') + '</button></div>';

    U.openModal(isEdit ? 'Sửa bài học' : 'Thêm bài học mới', body, (root, close) => {
      root.querySelector('#le-cancel').addEventListener('click', close);
      root.querySelector('#le-save').addEventListener('click', () => {
        const r = S.saveLesson(user.id, {
          id: lesson ? lesson.id : null, grade: lesson ? lesson.grade : grade,
          chapterId: root.querySelector('#le-ch').value,
          t: root.querySelector('#le-t').value, date: root.querySelector('#le-date').value.trim(),
          p: root.querySelector('#le-p').value, pl: root.querySelector('#le-pl').value,
          fig: root.querySelector('#le-fig').value, f: root.querySelector('#le-f').value,
          d: root.querySelector('#le-d').value, r: root.querySelector('#le-r').value, s: root.querySelector('#le-s').value
        });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(isEdit ? 'Đã lưu bài học.' : 'Đã thêm bài học mới.');
        close(); SV.render();
      });
      const addQ = root.querySelector('#lq-add');
      if (addQ) {
        addQ.addEventListener('click', () => {
          const r = S.addLessonQuestion(user.id, lesson.id, {
            q: root.querySelector('#lq-q').value,
            o: [0, 1, 2, 3].map((i) => root.querySelector('#lq-o' + i).value),
            a: root.querySelector('#lq-a').value, e: root.querySelector('#lq-e').value
          });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã thêm câu hỏi quiz.'); close(); openLessonEditor(lesson, grade, user);
        });
        root.querySelectorAll('[data-del-q]').forEach((b) => b.addEventListener('click', async () => {
          const ok = await U.confirm({ title: 'Xoá câu hỏi quiz', message: 'Xoá câu hỏi này khỏi quiz của bài?', detail: 'Học sinh sẽ không còn gặp câu hỏi này khi làm quiz bài.' });
          if (!ok) return;
          S.deleteLessonQuestion(lesson.id, b.dataset.delQ); U.toast('Đã xoá câu hỏi.'); close(); openLessonEditor(lesson, grade, user);
        }));
      }
    });
  }

  function viewLibrary(params, user) {
    const grades = visibleGrades(user);
    const requested = Number(params[0]);
    const grade = grades.includes(requested) ? requested : grades[0];
    const book = S.bookOf(grade);
    const lessonId = params[1];
    const current = lessonId ? S.lessonById(lessonId) : null;
    const readable = canRead(current, user);
    const isStudent = user && user.role === 'student';
    const canEdit = user && (user.role === 'teacher' || user.role === 'admin');
    const done = isStudent ? S.progressOf(user.id) : {};

    const gradeTabs = isStudent ? '' : '<div class="tabs">' + [10, 11, 12].map((g) => {
      const allowed = grades.includes(g);
      return '<button class="tab ' + (g === grade ? 'active' : '') + (allowed ? '' : ' locked') + '" data-grade="' + g + '">Lịch sử ' + g + (allowed ? '' : ' 🔒') + '</button>';
    }).join('') + '</div>';

    const chapters = book.chapters.map((c) => {
      const items = c.lessons.map((l) => {
        const ok = canRead(Object.assign({}, l, { grade }), user);
        const read = isStudent ? S.lessonDone(user.id, l.id) : false;
        return '<li><button class="lesson-link ' + (current && current.id === l.id ? 'active' : '') + (ok ? '' : ' locked') + '" data-lesson="' + l.id + '">' +
          '<span class="n">' + (read ? '✓' : l.n) + '</span><span>' + esc(l.t) + (ok ? '' : ' · 🔒') + '</span></button></li>';
      }).join('');
      const total = c.lessons.length;
      const read = isStudent ? c.lessons.filter((l) => S.lessonDone(user.id, l.id)).length : 0;
      return '<div class="chapter"><button class="chapter-head" data-toggle><div><h4>' + esc(c.title) + '</h4><small>' + esc(c.theme) + '</small></div>' +
        '<span class="chapter-toggle">' + (isStudent ? read + '/' + total : total + ' bài') + '</span></button>' +
        '<ul class="lesson-list">' + items + '</ul></div>';
    }).join('');

    let detail;
    if (!current) {
      detail = U.card(
        '<span class="kicker">' + esc(book.title) + '</span>' +
        '<h2 class="lesson-head-h2" style="font-family:var(--serif);font-size:30px;color:var(--ink)">' + esc(book.title) + '</h2>' +
        '<p class="muted mt-8" style="font-size:13.5px;line-height:1.8">' + esc(book.subtitle) + '</p>' +
        '<div class="divider"></div>' +
        '<div class="grid grid-3">' +
        '<div class="stat"><span>Chương</span><strong>' + book.chapters.length + '</strong><small>chủ đề lớn</small></div>' +
        '<div class="stat"><span>Bài học</span><strong>' + S.lessonsOf(grade).length + '</strong><small>đầy đủ diễn biến, kết quả, địa điểm</small></div>' +
        '<div class="stat"><span>Mốc thời gian</span><strong>' + S.timelineEvents(grade).length + '</strong><small>trên trục thời gian</small></div>' +
        '</div>' +
        '<div class="notice mt-24">' + (user ? 'Chọn một bài ở cột bên trái để đọc toàn văn: bối cảnh, diễn biến, kết quả, địa điểm và ý nghĩa. Học xong mỗi bài cần làm quiz đạt 5/10 để tính hoàn thành.' : 'Bạn đang xem với tư cách khách. Mỗi quyển được mở 1 bài học thử; đăng nhập bằng tài khoản học sinh để đọc đầy đủ nội dung của khối lớp mình.') + '</div>'
      );
    } else if (!readable) {
      detail = U.card(
        '<span class="kicker">Bài ' + current.n + ' · Lịch sử ' + grade + '</span><h2 style="font-family:var(--serif);font-size:28px;color:var(--ink)">' + esc(current.t) + '</h2>' +
        '<p class="muted mt-8">' + esc(current.f) + '</p>' +
        '<div class="lock-box"><p>🔒 Bài học này không thuộc phạm vi bạn được xem.</p>' +
        (user ? '<p>Thư viện của lớp bạn chỉ gồm nội dung sách Lịch sử ' + grades[0] + '. Nội dung các khối khác do giáo viên và quản trị viên quản lý.</p>'
          : '<p>Đăng nhập bằng tài khoản học sinh để đọc đầy đủ bài học của khối lớp bạn theo mã lớp.</p>') +
        '<a class="btn btn-primary" href="#/login">Đăng nhập</a></div>'
      );
    } else {
      const li = (arr, tag) => '<' + tag + '>' + arr.map((x) => '<li>' + esc(x) + '</li>').join('') + '</' + tag + '>';
      const causes = causesOf(current.id, grade), effects = effectsOf(current.id, grade);
      const sc = isStudent ? S.lessonScore(user.id, current.id) : null;
      const passed = isStudent && sc && sc.best >= 5;
      const mats = S.materialsFor(grade, current.id);
      detail = U.card(
        '<div class="lesson-head"><span class="kicker">Bài ' + current.n + ' · ' + esc(current.chapterTitle) + (current.custom ? ' · GV thêm' : '') + '</span>' +
        '<h2>' + esc(current.t) + '</h2>' +
        '<p class="muted mt-8" style="font-size:14px;line-height:1.8">' + esc(current.f) + '</p>' +
        '<div class="lesson-meta">' +
        '<span class="meta-pill">🕘 ' + esc(current.p) + '</span>' +
        '<span class="meta-pill">📍 ' + esc(current.pl) + '</span>' +
        (current.fig && current.fig.length ? '<span class="meta-pill">👤 ' + esc(current.fig.join(', ')) + '</span>' : '') +
        (isStudent ? '<span class="meta-pill">' + (passed ? '✓ Đã hoàn thành · ' + sc.best + '/10' : 'Quiz bắt buộc ≥5/10') + '</span>' : '') +
        '</div></div>' +
        '<div class="lesson-block"><h3>Diễn biến</h3>' + li(current.d, 'ol') + '</div>' +
        '<div class="lesson-block"><h3>Kết quả</h3>' + li(current.r, 'ul') + '</div>' +
        '<div class="lesson-block"><h3>Ý nghĩa lịch sử</h3><p style="font-size:14px;line-height:1.9">' + esc(current.s) + '</p></div>' +
        ((causes.length || effects.length) ? '<div class="lesson-block"><h3>Liên kết nhân quả</h3><div class="grid grid-2">' +
          '<div><p class="small muted mb-8"><b>Do đâu / tiền đề</b></p>' + (causes.length ? '<ul style="font-size:13px;line-height:1.9">' + causes.map((c) => '<li>' + esc(c.title) + '</li>').join('') + '</ul>' : '<p class="small muted">Không có liên kết.</p>') + '</div>' +
          '<div><p class="small muted mb-8"><b>Kéo theo</b></p>' + (effects.length ? '<ul style="font-size:13px;line-height:1.9">' + effects.map((c) => '<li>' + esc(c.title) + '</li>').join('') + '</ul>' : '<p class="small muted">Không có liên kết.</p>') + '</div>' +
          '</div><a class="btn btn-sm mt-16" href="#/flow/' + grade + '/' + current.id + '">Xem mindmap nhân quả →</a></div>' : '') +
        (mats.length ? '<div class="lesson-block"><h3>Tư liệu &amp; video của mốc này</h3><div class="agenda">' +
          mats.map((m) => '<div class="agenda-row"><time>' + (m.type === 'video' ? '🎬' : '👤') + '</time><div><strong>' + esc(m.title) + '</strong><p>' + esc(m.summary || '') + '</p>' +
            (m.type === 'video' ? '<a class="btn btn-sm mt-8" href="' + esc(m.url) + '" target="_blank" rel="noopener">Mở video</a>' : '') + '</div></div>').join('') +
          '</div><a class="btn btn-sm mt-8" href="#/materials">Xem toàn bộ tư liệu →</a></div>' : '') +
        (current.date ? '<div class="quote">“' + esc(current.t) + '” — ' + esc(fmtYear(current.date)) + ', ' + esc(current.pl) + '</div>' : '') +
        (isStudent ? '<div class="row-between mt-24"><button class="btn ' + (passed ? '' : 'btn-primary') + '" data-quiz="' + esc(current.id) + '">' +
          (passed ? 'Làm lại quiz · cao nhất ' + sc.best + '/10' : 'Làm quiz hoàn thành bài (≥5/10)') + '</button>' +
          '<a class="btn btn-ghost" href="#/quiz">Ôn tập toàn quyển →</a></div>' : '') +
        (canEdit ? '<div class="row-between mt-24"><button class="btn" data-edit="' + esc(current.id) + '">Sửa bài học</button>' +
          '<button class="btn" style="color:var(--red);border-color:var(--red)" data-del-lesson="' + esc(current.id) + '">Xoá bài học</button></div>' : '')
      );
    }

    const heading = isStudent ? 'Lịch sử ' + grade + ' · lớp ' + ((S.classById(user.classId) || {}).name || '—') : 'Lịch sử ' + grade;
    const html = '<div class="wrap">' +
      U.pageHeader('Thư viện bài học', heading,
        isStudent ? 'Toàn bộ bài học của sách Lịch sử ' + grade + ' theo đúng lớp bạn. Học xong mỗi bài cần làm quiz đạt 5/10 để tính hoàn thành.'
          : 'Nội dung 3 quyển Lịch sử 10, 11, 12: mỗi bài có bối cảnh, diễn biến, kết quả, địa điểm và ý nghĩa. Học sinh chỉ thấy quyển của lớp mình.',
        (canEdit ? '<button class="btn btn-primary" data-new-lesson>+ Thêm bài học</button> ' : '') + '<a class="btn btn-ghost" href="#/flow/' + grade + '">Dòng chảy &amp; nhân quả</a>') +
      gradeTabs +
      '<div class="lib-layout"><div>' + U.card(chapters) + '</div><div>' + detail + '</div></div>' +
      '</div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => {
          const g = Number(b.dataset.grade);
          if (!grades.includes(g)) { U.toast('Khối ' + g + ' không thuộc phạm vi lớp của bạn.', 'danger'); return; }
          location.hash = '#/library/' + g;
        }));
        el.querySelectorAll('[data-lesson]').forEach((b) => b.addEventListener('click', () => {
          location.hash = '#/library/' + grade + '/' + b.dataset.lesson;
        }));
        el.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', () => {
          const list = b.parentElement.querySelector('.lesson-list');
          list.style.display = list.style.display === 'none' ? '' : 'none';
        }));
        const qb = el.querySelector('[data-quiz]');
        if (qb) qb.addEventListener('click', () => openLessonQuiz(S.lessonById(qb.dataset.quiz), user));
        const eb = el.querySelector('[data-edit]');
        if (eb) eb.addEventListener('click', () => openLessonEditor(S.lessonById(eb.dataset.edit), grade, user));
        const nb = el.querySelector('[data-new-lesson]');
        if (nb) nb.addEventListener('click', () => openLessonEditor(null, grade, user));
        const db = el.querySelector('[data-del-lesson]');
        if (db) db.addEventListener('click', async () => {
          const l = S.lessonById(db.dataset.delLesson);
          const ok = await U.confirm({ title: 'Xoá bài học', message: 'Xoá bài “' + (l ? l.t : '') + '” khỏi thư viện?', detail: 'Bài học sẽ không còn hiển thị với học sinh và trên trục thời gian. Quản trị viên có thể khôi phục trong mục Nội dung.' });
          if (!ok) return;
          S.hideLesson(db.dataset.delLesson); U.toast('Đã xoá bài học.'); location.hash = '#/library/' + grade; SV.render();
        });
      }
    };
  }

  /* ========================= DÒNG CHẢY & NHÂN QUẢ ======================== */
  let flowZoom = 100;

  function viewFlow(params, user) {
    const grades = visibleGrades(user);
    const req = Number(params[0]);
    const grade = grades.includes(req) ? req : grades[0];
    const published = (user && user.role === 'student') ? S.getPublishedTimeline(user.classId, grade) : null;
    const allEvents = S.timelineEvents(grade);
    const events = published ? allEvents.filter((e) => published.eventIds.includes(e.id)) : allEvents;
    const book = S.bookOf(grade);
    const focusId = params[1] || (events[Math.floor(events.length / 2)] || {}).id;
    const node = nodeById(focusId);
    const isStudent = user && user.role === 'student';
    const done = isStudent ? S.progressOf(user.id) : {};

    /* Danh sách bài học bên cạnh trục thời gian */
    const eventIds = {};
    events.forEach((e) => { eventIds[e.id] = true; });
    const sideList = book.chapters.map((c) => {
      const items = c.lessons.filter((l) => S.lessonById(l.id)).map((l) => {
        const linked = !!eventIds[l.id];
        return '<li><button class="side-lesson ' + (l.id === focusId ? 'active' : '') + (linked ? '' : ' nodate') + '" data-open="' + l.id + '">' +
          '<span class="dot' + (done[l.id] ? ' done' : '') + '"></span>' +
          '<span><b>' + esc(l.t) + '</b><small>' + (l.date ? esc(fmtYear(l.date)) : 'không có mốc ngày') + '</small></span></button></li>';
      }).join('');
      return '<div class="side-chapter"><p class="side-chapter-title">' + esc(c.title) + '</p><ul>' + items + '</ul></div>';
    }).join('');

    const rail = events.map((e) => {
      const sel = e.id === focusId;
      return '<button class="tl-item ' + (sel ? 'selected ' : '') + (e.type === 'custom' ? 'custom' : '') + '" data-ev="' + esc(e.id) + '">' +
        '<span class="yr">' + esc(fmtYear(e.date)) + '</span><span class="dot"></span>' +
        '<span class="lbl">' + esc(e.title) + '</span></button>';
    }).join('');

    let graph, detail;
    if (!node) {
      graph = U.empty('Chưa có sự kiện nào', 'Thêm sự kiện hoặc chọn một mốc trên trục thời gian.');
      detail = '';
    } else {
      const causes = causesOf(node.id, grade).slice(0, 4);
      const effects = effectsOf(node.id, grade).slice(0, 4);
      const withLabels = (arr) => arr.map((c) => Object.assign({}, c, { dateLabel: fmtYear(c.date) }));
      graph = '<div class="mm-toolbar"><span class="kicker" style="margin:0">Mindmap nhân quả</span>' +
        '<div class="zoom-group" style="margin-left:auto"><button data-zoom="-1" aria-label="Thu nhỏ">−</button>' +
        '<button class="zoom-value" data-zoom="0">' + flowZoom + '%</button>' +
        '<button data-zoom="1" aria-label="Phóng to">+</button><button data-zoom="reset">Vừa</button></div></div>' +
        '<div class="mm-box"><div class="mm-scale" style="width:' + flowZoom + '%">' +
        U.mindmap({
          title: node.title, dateLabel: fmtYear(node.date),
          causes: withLabels(causes), effects: withLabels(effects),
          deepCauses: withLabels(deepFor(causes, grade, 'cause')), deepEffects: withLabels(deepFor(effects, grade, 'effect'))
        }) + '</div></div>' +
        '<div class="legend"><span><i style="background:#fbf3ef;border:1px solid #dcc4b8"></i> Nguyên nhân</span>' +
        '<span><i style="background:#18283d"></i> Sự kiện đang xem</span>' +
        '<span><i style="background:#eef5f4;border:1px solid #bcd6d1"></i> Kết quả</span>' +
        '<span><b>⇒</b> dấu suy ra</span></div>';

      const lesson = node.lessonId ? S.lessonById(node.lessonId) : null;
      const canReadThis = lesson ? canRead(lesson, user) : true;
      detail = U.card(
        '<div class="row-between"><span class="kicker">' + esc(fmtYear(node.date)) + ' · ' + esc(node.place || '') + '</span>' + U.badge(node.kind === 'custom' ? 'GV thêm' : 'Sách ' + grade, node.kind === 'custom' ? 'info' : 'neutral') + '</div>' +
        '<h3 class="card-title" style="font-size:22px">' + esc(node.title) + '</h3>' +
        (lesson && canReadThis ? (
          '<div class="lesson-block"><h3>Diễn biến</h3><ol style="font-size:13.5px;line-height:1.85">' + lesson.d.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol></div>' +
          '<div class="lesson-block"><h3>Kết quả</h3><ul style="font-size:13.5px;line-height:1.85">' + lesson.r.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
          '<div class="lesson-block"><h3>Địa điểm</h3><p style="font-size:13.5px;line-height:1.85">📍 ' + esc(lesson.pl) + ' · 🕘 ' + esc(lesson.p) + '</p></div>' +
          '<a class="btn btn-sm mt-16" href="#/library/' + grade + '/' + lesson.id + '">Đọc bài đầy đủ →</a>'
        ) : ('<p style="font-size:13.5px;line-height:1.85">' + esc(node.summary) + '</p>' +
          (lesson ? '<div class="lock-box"><p>🔒 Nội dung chi tiết thuộc sách Lịch sử ' + grade + '. Đăng nhập bằng tài khoản học sinh của lớp khối ' + grade + ' để đọc đầy đủ.</p></div>' : '')))
      );
    }

    /* Tư liệu nhân vật & video gắn với mốc đang xem */
    if (node) {
      const mats = S.materialsFor(grade, node.id);
      detail += U.card('<div class="row-between mb-8"><p class="kicker" style="margin:0">Tư liệu &amp; video của mốc này</p>' +
        (user && (user.role === 'teacher' || user.role === 'admin') ? '<button class="btn btn-sm" data-add-mat="' + esc(node.id) + '">+ Thêm</button>' : '') + '</div>' +
        (mats.length ? '<div class="agenda">' + mats.map((m) => '<div class="agenda-row"><time>' + (m.type === 'video' ? '🎬' : '👤') + '</time>' +
          '<div><strong>' + esc(m.title) + '</strong><p>' + esc(m.summary || '') + '</p>' +
          (m.type === 'video' ? '<a class="btn btn-sm mt-8" href="' + esc(m.url) + '" target="_blank" rel="noopener">Mở video</a>' : '') + '</div></div>').join('') + '</div>'
          : '<p class="small muted">Chưa có tư liệu cho mốc này. Giáo viên có thể thêm nhân vật, video gắn với sự kiện.</p>') +
        '<div class="row-between mt-16"><a class="btn btn-sm btn-ghost" href="#/materials">Tư liệu lịch sử →</a><a class="btn btn-sm btn-ghost" href="#/videos">Video →</a></div>');
    }

    const chain = node ? causesOf(node.id, grade).map((c) => '<div class="agenda-row"><time>' + esc(fmtYear(c.date)) + '</time><div><strong>' + esc(c.title) + '</strong><p>' + esc((c.link && c.link.relation) || 'dẫn đến') + '</p></div></div>').join('') : '';
    const chainOut = node ? effectsOf(node.id, grade).map((c) => '<div class="agenda-row"><time>' + esc(fmtYear(c.date)) + '</time><div><strong>' + esc(c.title) + '</strong><p>' + esc((c.link && c.link.relation) || 'dẫn đến') + '</p></div></div>').join('') : '';

    const gradeTabs = isStudent ? '' : '<div class="tabs">' + [10, 11, 12].map((g) => '<button class="tab ' + (g === grade ? 'active' : '') + (grades.includes(g) ? '' : ' locked') + '" data-g="' + g + '">Lịch sử ' + g + (grades.includes(g) ? '' : ' 🔒') + '</button>').join('') + '</div>';

    const html = '<div class="wrap">' +
      U.pageHeader('Dòng chảy lịch sử', 'Trục thời gian & mindmap nhân quả',
        'Trục thời gian ở trên gắn với danh sách bài học bên trái. Chọn một mốc để xem mindmap do đâu ⇒ sự kiện ⇒ kéo theo, có thể phóng to để nhìn rõ từng dấu suy ra.',
        '<a class="btn btn-ghost" href="#/library/' + grade + '">Thư viện bài học</a>') +
      gradeTabs +
      (published ? '<div class="notice mb-16">Trục thời gian do giáo viên công bố: <b>' + esc(published.name) + '</b> · ' + events.length + ' mốc.</div>' : '') +
      '<div class="flow-layout">' +
      '<aside class="flow-side">' + U.card('<p class="kicker">Bài học lớp ' + grade + '</p>' + sideList +
        '<p class="small muted mt-16">Chấm đỏ là bài đã có mốc trên trục thời gian.</p>') + '</aside>' +
      '<div class="flow-main">' +
      U.card('<div class="flow-toolbar"><span class="kicker" style="margin:0">' + esc(book ? book.title : '') + ' · ' + events.length + ' mốc</span>' +
        '<span class="small muted" style="margin-left:auto">Bấm vào mốc để đổi sự kiện</span></div>' +
        '<div class="tl"><div class="tl-inner"><div class="tl-axis"></div>' + rail + '</div></div>') +
      '<div class="mt-16">' + U.card(graph) + '</div>' +
      '<div class="mt-16">' + detail +
      (node ? U.card('<p class="kicker">Chuỗi nhân quả</p><div class="agenda">' + (chain || '<p class="small muted">Chưa có sự kiện dẫn tới mốc này.</p>') + '</div><div class="divider"></div><p class="small muted mb-8"><b>Kéo theo</b></p><div class="agenda">' + (chainOut || '<p class="small muted">Chưa có sự kiện kế tiếp.</p>') + '</div>') : '') +
      '</div></div></div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
          const g = Number(b.dataset.g);
          if (!grades.includes(g)) { U.toast('Bạn chỉ xem được khối lớp của mình.', 'danger'); return; }
          location.hash = '#/flow/' + g;
        }));
        el.querySelectorAll('[data-ev]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/flow/' + grade + '/' + b.dataset.ev; }));
        el.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
          const id = b.dataset.open;
          if (eventIds[id]) location.hash = '#/flow/' + grade + '/' + id;
          else { U.toast('Bài này chưa có mốc ngày, mở trong thư viện bài học.'); location.hash = '#/library/' + grade + '/' + id; }
        }));
        el.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
          const v = b.dataset.zoom;
          if (v === 'reset') flowZoom = 100;
          else if (v === '1') flowZoom = Math.min(200, flowZoom + 20);
          else if (v === '-1') flowZoom = Math.max(60, flowZoom - 20);
          SV.render();
        }));
        const amb = el.querySelector('[data-add-mat]');
        if (amb) amb.addEventListener('click', () => SV.extra.openMaterialEditor(null, grade, 'person', user, amb.dataset.addMat));
        el.querySelectorAll('.causal-node').forEach((n) => {
          const go = () => { if (n.dataset.id) location.hash = '#/flow/' + grade + '/' + n.dataset.id; };
          n.addEventListener('click', go);
          n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        });
      }
    };
  }

  /* ============================== ÔN TẬP ================================ */
  function viewQuiz(params, user) {
    const grade = Number(user.grades[0]);
    const bank = S.quizBank(grade);
    const attempts = S.quizAttempts(user.id, grade);
    const best = S.quizBest(user.id, grade);

    const introHtml = () => U.card('<p class="kicker">Sẵn sàng</p><h3 class="card-title">' + bank.length + ' câu hỏi · Lịch sử ' + grade + '</h3>' +
      '<p class="muted mt-8" style="font-size:13.5px;line-height:1.8">Câu hỏi lấy từ nội dung quyển Lịch sử ' + grade + ' của lớp bạn. Bạn có thể làm lại nhiều lượt, hệ thống ghi nhận điểm cao nhất.</p>' +
      '<div class="grid grid-3 mt-24"><div class="stat"><span>Lượt đã làm</span><strong>' + attempts + '</strong></div>' +
      '<div class="stat"><span>Điểm cao nhất</span><strong>' + (best === null ? '—' : best) + '</strong></div>' +
      '<div class="stat"><span>Số câu</span><strong>' + bank.length + '</strong></div></div>' +
      '<button class="btn btn-primary btn-block mt-24" data-start>Bắt đầu làm bài</button>');

    const html = '<div class="wrap"><div class="quiz-shell">' +
      U.pageHeader('Ôn tập', 'Quiz Lịch sử ' + grade, 'Bộ câu hỏi bám theo thư viện bài học của khối lớp bạn. Mỗi lượt chấm ngay và giải thích đáp án.',
        U.badge('Lượt đã làm: ' + attempts, 'neutral') + (best !== null ? U.badge('Cao nhất: ' + best + '/10', 'success') : '')) +
      '<div id="quiz-stage">' + introHtml() + '</div></div></div>';

    return {
      html, mount(el) {
        const stage = el.querySelector('#quiz-stage');
        let idx = 0, answers = [], started = false;
        function start() { started = true; idx = 0; answers = []; render(); }
        function render() {
          if (!started) { stage.innerHTML = introHtml(); bindIntro(); return; }
          if (idx >= bank.length) { stage.innerHTML = quizResult(); bindResult(); return; }
          const q = bank[idx];
          stage.innerHTML = '<div class="row-between mb-8"><span class="small muted">Câu ' + (idx + 1) + ' / ' + bank.length + '</span><span class="small muted">Đã chọn ' + answers.filter((a) => a !== null && a !== undefined).length + '</span></div>' +
            '<div class="quiz-progress"><i style="width:' + ((idx / bank.length) * 100) + '%"></i></div>' +
            U.card('<h3 style="font-family:var(--serif);font-size:20px;line-height:1.4;margin-bottom:16px">' + esc(q.q) + '</h3>' +
              q.o.map((o, i) => '<button class="option" data-opt="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>').join('') +
              '<div class="row-between mt-16"><button class="btn btn-ghost" data-prev ' + (idx === 0 ? 'disabled' : '') + '>← Trước</button><button class="btn btn-primary" data-next>Tiếp →</button></div>');
          stage.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => { answers[idx] = Number(b.dataset.opt); render(); }));
          const prev = stage.querySelector('[data-prev]'); if (prev) prev.addEventListener('click', () => { idx--; render(); });
          stage.querySelector('[data-next]').addEventListener('click', () => { if (answers[idx] === undefined) { U.toast('Chọn một đáp án trước khi tiếp tục.', 'danger'); return; } idx++; render(); });
        }
        function bindIntro() { const b = stage.querySelector('[data-start]'); if (b) b.addEventListener('click', start); }
        function quizResult() {
          const correct = bank.filter((q, i) => answers[i] === q.a).length;
          const score10 = Math.round((correct / bank.length) * 100) / 10;
          S.saveQuiz(user.id, grade, correct, bank.length);
          return U.card('<p class="kicker">Kết quả</p><h3 class="card-title">' + correct + ' / ' + bank.length + ' câu đúng · ' + score10 + ' điểm</h3>' +
            '<div class="quiz-progress"><i style="width:' + ((correct / bank.length) * 100) + '%"></i></div>' +
            bank.map((q, i) => '<div class="mt-24"><p style="font-size:13.5px;font-weight:700;color:var(--ink)">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
              '<p class="small" style="color:' + (answers[i] === q.a ? '#1c6b40' : 'var(--red)') + ';font-weight:600;margin-top:6px">' +
              (answers[i] === q.a ? '✔ Đúng' : '✘ Chọn: ' + 'ABCD'[answers[i]] + ' — Đáp án: ' + 'ABCD'[q.a]) + '</p>' +
              '<div class="explain">' + esc(q.e) + '</div></div>').join('') +
            '<div class="row-between mt-24"><a class="btn btn-ghost" href="#/library/' + grade + '">Về thư viện bài học</a><button class="btn btn-primary" data-again>Làm lại</button></div>');
        }
        function bindResult() { const b = stage.querySelector('[data-again]'); if (b) b.addEventListener('click', start); }
        bindIntro();
      }
    };
  }

  /* ============================== BÀI TẬP =============================== */
  function viewTasks(params, user) {
    const grade = Number(user.grades[0]);
    const cls = S.classById(user.classId);
    const list = S.state.assignments.filter((a) => a.classId === user.classId);
    const subs = S.state.submissions.filter((s) => s.studentId === user.id);
    const subOf = (aid) => subs.find((s) => s.assignmentId === aid);
    const statusBadge = (s) => !s ? U.badge('Chưa nộp', 'warning') : s.status === 'graded' ? U.badge('Đã chấm ' + s.score, 'success') : s.status === 'returned' ? U.badge('Bị trả lại', 'danger') : U.badge('Chờ chấm', 'info');

    const rows = list.map((a) => {
      const s = subOf(a.id);
      const dl = daysLeft(a.due);
      return '<tr><td><b>' + esc(a.title) + '</b> ' + U.badge('Bắt buộc', 'danger') + '<div class="small muted">' + esc(a.desc.slice(0, 80)) + '…</div></td>' +
        '<td>' + esc(U.fmtDate(a.due)) + (dl !== null && dl < 0 && (!s || s.status === 'returned') ? '<div class="small" style="color:var(--red)">quá hạn</div>' : '') + '</td>' +
        '<td>' + statusBadge(s) + (s && s.score != null ? '<div class="small muted">' + s.score + '/10</div>' : '') + '</td>' +
        '<td><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-sm btn-primary" data-submit="' + a.id + '">' + (s ? (s.status === 'graded' ? 'Xem bài' : 'Nộp lại') : 'Nộp bài') + '</button>' +
        (s ? '<button class="btn btn-sm" data-del-sub="' + s.id + '">Xoá bài nộp</button>' : '') + '</div></td></tr>';
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Bài tập', 'Bài tập của lớp ' + (cls ? cls.name : '—'),
      'Bài tự luận giáo viên giao cho lớp. Hạn nộp hiển thị ngay trên từng bài; bài đã chấm không nộp lại được.',
      U.badge(subs.length + ' bài đã nộp', 'neutral')) +
      '<div class="table-wrap"><table><thead><tr><th>Bài tập</th><th>Hạn nộp</th><th>Trạng thái</th><th></th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4" class="muted">Lớp chưa có bài tập nào.</td></tr>') + '</tbody></table></div>' +
      '<div class="mt-24">' + U.card('<h3 class="card-title">Nhận xét của giáo viên</h3>' +
        (subs.filter((s) => s.feedback).length ? '<div class="agenda mt-16">' + subs.filter((s) => s.feedback).map((s) => {
          const a = S.state.assignments.find((x) => x.id === s.assignmentId);
          return '<div class="agenda-row"><time>' + esc(s.score != null ? s.score + ' điểm' : '—') + '</time><div><strong>' + esc(a ? a.title : '') + '</strong><p>' + esc(s.feedback) + '</p></div></div>';
        }).join('') + '</div>' : '<p class="small muted mt-8">Chưa có nhận xét nào.</p>')) + '</div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-submit]').forEach((b) => b.addEventListener('click', () => {
          const a = S.state.assignments.find((x) => x.id === b.dataset.submit);
          const s = subOf(a.id);
          const body = '<p class="small muted mb-8">' + esc(a.desc) + '</p>' +
            '<p class="small muted mb-16">Hạn nộp: <b>' + esc(U.fmtDate(a.due)) + '</b></p>' +
            (s && s.score != null ? '<div class="notice mb-16">Đã chấm: <b>' + s.score + '/10</b> · ' + esc(s.feedback || 'không có nhận xét') + '</div>' : '') +
            '<label class="label">Bài làm</label><textarea class="textarea" id="sub-content" style="min-height:200px" ' + (s && s.status === 'graded' ? 'readonly' : '') + '>' + esc(s ? s.content : '') + '</textarea>' +
            '<p class="hint" id="sub-count">' + (s ? s.content.length : 0) + ' ký tự · tối thiểu 30</p>' +
            (s && s.status === 'graded' ? '' : '<button class="btn btn-primary btn-block" id="sub-send">Nộp bài</button>');
          U.openModal(a.title, body, (root, close) => {
            const ta = root.querySelector('#sub-content'), cnt = root.querySelector('#sub-count');
            ta.addEventListener('input', () => { cnt.textContent = ta.value.length + ' ký tự · tối thiểu 30'; });
            const send = root.querySelector('#sub-send');
            if (send) send.addEventListener('click', () => {
              const r = S.submitAssignment(user.id, a.id, ta.value);
              if (r.error) { U.toast(r.error, 'danger'); return; }
              U.toast('Đã nộp bài. Giáo viên sẽ chấm và trả nhận xét.'); close(); SV.render();
            });
          });
        }));
        el.querySelectorAll('[data-del-sub]').forEach((b) => b.addEventListener('click', async () => {
          const s = subs.find((x) => x.id === b.dataset.delSub);
          const a = S.state.assignments.find((x) => x.id === s.assignmentId);
          const ok = await U.confirm({
            title: 'Xoá bài nộp',
            message: 'Xoá bài nộp của bạn cho bài “' + (a ? a.title : '') + '”?',
            detail: 'Bài làm và điểm/nhận xét của bài nộp này sẽ mất, bạn sẽ phải nộp lại từ đầu.'
          });
          if (!ok) return;
          S.deleteSubmission(s.id); U.toast('Đã xoá bài nộp.'); SV.render();
        }));
      }
    };
  }

  SV.access = { canRead, visibleGrades, SAMPLES };
  SV.flow = { allNodes, nodeById, linksFor, causesOf, effectsOf, fmtYear };
  SV.views = SV.views || {};
  SV.views.overview = viewOverview;
  SV.views.profile = viewProfile;
  SV.views.library = viewLibrary;
  SV.views.flow = viewFlow;
  SV.views.quiz = viewQuiz;
  SV.views.tasks = viewTasks;
  SV.views.myclass = viewProfile;
})();
