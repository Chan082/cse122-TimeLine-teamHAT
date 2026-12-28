/* [SV1] Sử Việt — màn hình học sinh (tổng quan, thư viện, sổ tay, quiz, bài tập, hồ sơ). Trình soạn bài học -> views.lesson-editor.js (SV2); Hướng dẫn -> views.guide.js (SV3). Gốc: các màn hình dùng chung: tổng quan, thư viện, dòng chảy, ôn tập, bài tập, thông tin cá nhân */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  /* ------------------------- Quyền xem bài học -------------------------- */
  const SAMPLES = { 10: '10.1.1', 11: '11.1.1', 12: '12.1.1' };
  function canRead(lesson, user) {
    if (!lesson) return false;
    // Học sinh/khách đều mở được mọi bài (không khóa chương).
    return true;
  }
  function visibleGrades(user) {
    return [10, 11, 12];
  }

  /* --------------------------- Định dạng ngày --------------------------- */
  function parseYear(date) {
    if (!date) return null;
    const raw = String(date);
    const neg = raw.startsWith('-');
    const y = parseInt((neg ? raw.slice(1) : raw).split('-')[0], 10);
    if (Number.isNaN(y)) return null;
    return neg ? -y : y;
  }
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
  /* Nút dẫn tới năm của bài học trên Dòng lịch sử */
  function yearJump(lesson, cls) {
    const y = parseYear(lesson && lesson.date);
    if (y == null) return '';
    return '<a class="tl-jump ' + (cls || '') + '" href="#/timeline/' + y + '" title="Mở năm ' + (y < 0 ? (-y) + ' TCN' : y) + (' trên Dòng lịch sử">'+SV.icon('clock')+' Đến năm ') + (y < 0 ? (-y) + ' TCN' : y) + (' trên timeline '+SV.icon('arrow-up-right')+'</a>');
  }
  function daysLeft(due) {
    if (!due) return null;
    const t = new Date(due + 'T23:59:59');
    const n = new Date();
    return Math.ceil((t - n) / 86400000);
  }

  /* ===================== Tiện ích cho bài học & bài tập ===================== */
  const P = SV.perm;
  const shortPeriod = (p) => String(p || '').replace(/^Khoảng\s+/i, '').replace(/^Năm\s+/i, '');
  /* Lấy mốc năm đầu tiên xuất hiện trong một câu diễn biến: 8/8/1967 · 2/1945 · năm 1010 · 938 */
  function yearIn(text) {
    const m = String(text || '').match(/(\d{1,2}\/\d{1,2}\/\d{3,4}|\d{1,2}\/\d{4}|\b\d{3,4}\b)/);
    return m ? m[1] : null;
  }
  function clip(text, n) {
    const t = String(text || '').trim();
    const cut = t.split(/[;:]/)[0];
    const base = cut.length >= 24 ? cut : t;
    return base.length > n ? base.slice(0, n - 1).replace(/[\s,.]+$/, '') + '…' : base.replace(/\.$/, '');
  }
  /* Tóm tắt ý chính: mỗi dòng = năm + sự kiện */
  function summaryRows(l) {
    const rows = [];
    const first = l.date ? fmtYear(l.date) : shortPeriod(l.p);
    rows.push({ when: first, what: l.t });
    (l.d || []).forEach((x) => rows.push({ when: yearIn(x) || shortPeriod(l.p), what: clip(x, 120) }));
    return rows.slice(0, 7);
  }
  function lessonSources(l, mats) {
    const out = ['SGK Lịch sử ' + l.grade + ' (Kết nối tri thức với cuộc sống), bài ' + l.n + ': ' + l.t, 'Bảo tàng Lịch sử Quốc gia (baotanglichsu.vn) — tư liệu và ảnh tư liệu', 'Cổng thông tin lichsunuocta.vn và hinhanhlichsu.org'];
    (mats || []).forEach((m) => { if (m.title) out.push(m.title); });
    return out;
  }
  function redirectView(hash, msg) {
    setTimeout(() => { if (msg) U.toast(msg, 'danger'); location.replace(hash); }, 0);
    return { html: '<div class="wrap"></div>', mount() {} };
  }
  function dueChip(a, sub) {
    if (sub && sub.status !== 'returned') return sub.late ? U.badge('Nộp muộn', 'warning') : U.badge('Nộp đúng hạn', 'success');
    const dl = daysLeft(a.due);
    if (dl === null) return '';
    if (a.status === 'closed') return U.badge('Đã đóng nhận bài', 'neutral');
    if (dl < 0) return U.badge('Quá hạn ' + (-dl) + ' ngày', 'danger');
    if (dl === 0) return U.badge('Hạn nộp hôm nay', 'warning');
    return U.badge('Còn ' + dl + ' ngày', dl <= 3 ? 'warning' : 'info');
  }
  /* graded · returned · pending · overdue · open (chưa nộp, còn hạn) · closed */
  function submissionState(a, sub) {
    if (sub) return sub.status;
    if (a.status === 'closed') return 'closed';
    const dl = daysLeft(a.due);
    return dl !== null && dl < 0 ? 'overdue' : 'open';
  }
  const STATE_LABEL = { graded: ['Đã chấm', 'success'], returned: ['Bị trả lại', 'danger'], pending: ['Chờ chấm', 'info'], overdue: ['Quá hạn chưa nộp', 'danger'], open: ['Chưa nộp', 'warning'], closed: ['Đã đóng', 'neutral'] };
  const stateBadge = (st) => U.badge(STATE_LABEL[st][0], STATE_LABEL[st][1]);
  SV.tasks = { daysLeft, dueChip, submissionState, stateBadge, STATE_LABEL };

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
    if (!grade || !cls) {
      return { html: '<div class="wrap">' + U.pageHeader('Tổng quan', 'Xin chào ' + user.name.split(' ').slice(-2).join(' '), 'Bạn chưa vào lớp nào.') +
        U.card('<p class="muted">Nhập mã lớp do giáo viên cấp để mở sách giáo khoa đúng khối của bạn.</p><a class="btn btn-primary mt-16" href="#/profile">Vào lớp bằng mã lớp</a>') + '</div>', mount() {} };
    }
    const stats = S.progressStats(user.id, grade);
    const G = SV.game, exp = G.expOf(user.id), lv = G.levelOf(exp), earned = G.earnedCount(user.id);

    const list = S.state.assignments.filter((a) => a.classId === user.classId).sort((x, y) => String(x.due).localeCompare(String(y.due)));
    const subs = S.state.submissions.filter((s) => s.studentId === user.id);
    const subOf = (aid) => subs.find((s) => s.assignmentId === aid);
    const rows = list.map((a) => ({ a, sub: subOf(a.id), st: submissionState(a, subOf(a.id)) }));
    const todo = rows.filter((r) => r.st === 'open' || r.st === 'overdue' || r.st === 'returned');
    const overdue = rows.filter((r) => r.st === 'overdue').length;
    const waiting = rows.filter((r) => r.st === 'pending');
    const feedback = subs.filter((s) => s.feedback).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt))).slice(0, 3);
    const best = S.quizBest(user.id, grade);
    const topics = S.topicsFor(user).slice(0, 3);

    const todoRows = todo.map(({ a, sub, st }) => '<div class="todo-item' + (st === 'overdue' ? ' late' : '') + '"><div><strong>' + esc(a.title) + '</strong>' +
      '<p>Hạn nộp ' + esc(U.fmtDate(a.due)) + ' · ' + dueChip(a, sub) + (st === 'returned' ? ' · ' + U.badge('Giáo viên trả lại', 'danger') : '') + '</p></div>' +
      '<a class="btn btn-sm btn-primary" href="#/tasks">' + (st === 'returned' ? 'Làm lại' : 'Nộp bài') + '</a></div>').join('');
    const waitRows = waiting.map(({ a, sub }) => '<div class="agenda-row"><time>Chờ chấm</time><div><strong>' + esc(a.title) + '</strong><p>Đã nộp ' + esc(U.fmtDateTime(sub.submittedAt)) + (sub.late ? ' · nộp muộn' : ' · đúng hạn') + '</p></div></div>').join('');
    const fbRows = feedback.map((s) => { const a = S.state.assignments.find((x) => x.id === s.assignmentId); return '<div class="agenda-row"><time>' + (s.score != null ? esc(s.score) + ' điểm' : 'Nhận xét') + '</time><div><strong>' + esc(a ? a.title : '') + '</strong><p>“' + esc(s.feedback) + '”</p></div></div>'; }).join('');
    const chapterRows = stats.byChapter.map((c) => '<div class="ov-chapter"><div class="row-between"><span>' + esc(c.title) + '</span><span class="small muted">' + c.done + '/' + c.total + '</span></div>' +
      U.progressBar(c.total ? Math.round((c.done / c.total) * 100) : 0) + '</div>').join('');

    const html = '<div class="wrap">' +
      U.pageHeader('Tổng quan', 'Xin chào ' + user.name.split(' ').slice(-2).join(' '), 'Lớp ' + cls.name + ' · ID ' + user.code + ' · sách Lịch sử ' + grade + ' của lớp bạn.',
        '<a class="btn btn-ghost" href="#/profile">Hồ sơ & huy hiệu</a>') +
      '<div class="grid grid-4 mb-24">' +
      '<div class="stat"><span>Tiến độ học</span><strong>' + stats.percent + '%</strong><small>' + stats.done + '/' + stats.total + ' bài đã học</small></div>' +
      '<div class="stat"><span>EXP · Cấp ' + lv.level + '</span><strong>' + exp + '</strong><small>' + lv.into + '/' + lv.size + ' EXP lên cấp ' + (lv.level + 1) + '</small>' + U.progressBar(lv.percent) + '</div>' +
      '<div class="stat"><span>Bài cần nộp</span><strong>' + todo.length + '</strong><small>' + (overdue ? '<b class="u-e09362">' + overdue + ' bài quá hạn</b>' : todo.length ? 'chưa có bài quá hạn' : 'đã nộp hết') + '</small></div>' +
      '<div class="stat"><span>Huy hiệu</span><strong>' + earned + '/' + G.BADGES.length + '</strong><small>quiz toàn quyển: ' + (best === null ? 'chưa làm' : best + '/10') + '</small></div>' +
      '</div>' +
      '<div class="split">' +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Bài đang học</h3>' + U.badge('Lịch sử ' + grade, 'neutral') + '</div>' +
        (stats.next ? '<div class="now-card"><span class="kicker">Tiếp theo</span><h4>' + esc(stats.next.t) + '</h4><p class="small muted">' + esc(stats.next.chapterTitle) + ' · ' + esc(stats.next.pl || '') + '</p>' +
          '<a class="btn btn-primary btn-sm mt-16" href="#/library/' + grade + '/' + stats.next.id + ('">Vào bài học '+SV.icon('arrow-right')+'</a></div>')
          : '<div class="notice">Bạn đã học xong toàn bộ ' + stats.total + ' bài của khối ' + grade + '. Có thể ôn tập bằng quiz toàn quyển hoặc tranh tương tác cuối mỗi bài.</div>') +
        (stats.last ? '<p class="small muted mt-16">Bài học gần nhất: <b>' + esc(stats.last.t) + '</b></p>' : '') +
        '<div class="divider"></div><div class="row-between mb-8"><p class="u-1386d5 kicker">Tiến độ từng chương</p><span class="small muted">' + stats.percent + '%</span></div>' + chapterRows +
        '<div class="row-between mt-16"><a class="btn btn-sm" href="#/quiz">Quiz toàn quyển</a><a class="btn btn-sm" href="#/timeline">Dòng thời gian</a></div>') +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Việc cần làm</h3>' + U.badge(todo.length + ' việc', todo.length ? (overdue ? 'danger' : 'warning') : 'success') + '</div>' +
        (todoRows || '<p class="small muted">Không còn bài nào cần nộp. Bạn có thể ôn tập bằng tranh tương tác hoặc quiz toàn quyển.</p>') +
        (waitRows ? '<div class="divider"></div><p class="kicker">Đã nộp · đang chờ chấm</p><div class="agenda">' + waitRows + '</div>' : '') +
        '<div class="divider"></div><p class="kicker">Nhận xét mới của giáo viên</p>' +
        (fbRows ? '<div class="agenda">' + fbRows + '</div>' : '<p class="small muted">Chưa có nhận xét nào.</p>') +
        ('<a class="btn btn-sm mt-16" href="#/tasks">Mở bài tập của tôi '+SV.icon('arrow-right')+'</a>')) +
      '</div>' +
      '<div class="split mt-24">' +
      U.card('<div class="row-between mb-8"><h3 class="card-title">Thành tích & huy hiệu</h3><a class="btn btn-sm" href="#/profile">Xem tất cả</a></div>' + G.badgeGrid(user.id, { compact: true })) +
      U.card('<div class="row-between mb-8"><h3 class="card-title">Topic thảo luận của lớp</h3><a class="btn btn-sm" href="#/topics">Mở thảo luận</a></div>' +
        (topics.length ? '<div class="agenda">' + topics.map((t) => '<div class="agenda-row"><time>' + S.postsOf(t.id).length + ' ý kiến</time><div><strong><a href="#/topics/' + esc(t.id) + '">' + esc(t.title) + '</a></strong><p>' + esc(U.fmtDate(t.createdAt)) + (t.status === 'closed' ? ' · đã đóng' : '') + '</p></div></div>').join('') + '</div>' : '<p class="small muted">Giáo viên chưa giao topic nào cho lớp bạn.</p>')) +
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
          '<input class="u-5f7abe input" id="join-code" placeholder="Ví dụ 12A1-SV26">' +
          '<button class="btn btn-primary btn-block" id="join-btn">Vào lớp</button>' +
          '<div class="divider"></div>' +
          '<div class="row-between"><span class="small muted">Tiến độ học kỳ</span><b>' + stats.percent + '%</b></div>' +
          U.progressBar(stats.percent, stats.done + '/' + stats.total + ' bài · Lịch sử ' + grade))
        : U.card('<h3 class="card-title">Lớp phụ trách</h3>' +
          (classes.length ? '<div class="agenda mt-16">' + classes.map((c) => '<div class="agenda-row"><time>' + esc(c.name) + '</time><div><strong>Khối ' + c.grade + ' · ' + S.studentsOfClass(c.id).length + ' học sinh</strong><p>Mã lớp ' + esc(c.code) + '</p></div></div>').join('') + '</div>'
            : '<p class="small muted mt-8">Chưa phụ trách lớp nào.</p>') +
          '<a class="btn btn-sm mt-16" href="#/teacher/classes">Quản lý lớp học</a>')) +
      '</div>' + (isStudent ? '<div class="mt-24">' + U.card('<div class="row-between"><h3 class="card-title">Thành tích & huy hiệu</h3>' + U.badge('Cấp ' + SV.game.levelOf(SV.game.expOf(user.id)).level + ' · ' + SV.game.expOf(user.id) + ' EXP', 'info') + '</div>' + U.progressBar(SV.game.levelOf(SV.game.expOf(user.id)).percent, 'EXP đến cấp tiếp theo') + SV.game.badgeGrid(user.id)) + '</div>' : '') + '</div>';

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

  /* ====================== SỔ TAY: GHI CHÚ & MINDMAP ====================== */
  const uid = (p) => p + '-' + Math.random().toString(36).slice(2, 9);
  /* Mindmap cá nhân của học sinh: node tự do kéo thả + cạnh nối, lưu theo bài */
  /* Node mindmap: ô trên = ý chính; ô dưới gắn liền = diễn giải (nếu cần). Không có diễn giải -> chỉ 1 ô (node chính) */
  function mmInner(n) {
    const d = String(n.detail || '').trim();
    return '<div class="mm-main">' + esc(n.text) + '</div>' + (d ? '<div class="mm-detail">' + esc(d) + '</div>' : '');
  }
  SV.views = SV.views || {}; SV.views.mmInner = mmInner;
  function notebookPanel(lesson, user) {
    if (!user || user.role !== 'student') return '';
    const note = S.noteOf(user.id, lesson.id);
    const mm = S.mindmapOf(user.id, lesson.id);
    const html = '<div class="notebook">' +
      ('<div class="notebook-tabs"><button class="nb-tab active" data-nbtab="note">'+SV.icon('notebook-pen')+' Ghi chú của tôi</button>') +
      ('<button class="nb-tab" data-nbtab="mind">'+SV.icon('puzzle')+' Mindmap của tôi</button>') + yearJump(lesson, 'nb-jump') + '</div>' +
      '<div class="nb-pane" data-nbpane="note">' +
      '<textarea class="textarea nb-note" id="nb-note" placeholder="Viết ghi chú của bạn về bài ' + esc(lesson.t) + '...">' + esc(note) + '</textarea>' +
      '<div class="row-between mt-8"><small class="muted" id="nb-note-meta"></small>' +
      '<button class="btn btn-sm btn-primary" id="nb-save">Lưu ghi chú</button></div></div>' +
      '<div class="nb-pane" data-nbpane="mind" hidden>' +
      '<div class="mm-shell" id="mm-shell">' +
      '<div class="nb-toolbar mm-toolbar"><div class="mm-tool-left"><span class="mm-dot"></span><span class="small muted">Mindmap bài học (kéo node, nháy đúp để sửa, chọn 2 node để nối)</span></div>' +
      '<div class="mm-tool-actions">' +
      '<button class="btn btn-sm" id="mm-add">+ Node</button>' +
      '<button class="btn btn-sm" id="mm-link" disabled>Nối</button>' +
      '<button class="btn btn-sm" id="mm-del" disabled>Xóa</button>' +
      '<button class="btn btn-sm" id="mm-full">⤢ Toàn màn hình</button>' +
      '<button class="btn btn-sm" id="mm-zoom-out">−</button>' +
      '<button class="btn btn-sm" id="mm-zoom-in">+</button>' +
      '<small class="muted" id="mm-status"></small>' +
      '<button class="btn btn-sm" id="mm-draft">Lưu nháp</button>' +
      '<button class="btn btn-sm btn-primary" id="mm-send">Gửi giáo viên</button></div></div>' +
      '<div class="mm-canvas mm-canvas-pro" id="mm-canvas" data-lesson="' + esc(lesson.id) + '"></div>' +
      '<div class="mm-hint"><small class="muted">Mẹo: nháy nền trống để thêm node. Kéo node để sắp xếp. Nháy node A rồi bấm “Nối” rồi nháy node B để tạo mũi tên nhân quả. Dùng “Toàn màn hình” để chỉnh sửa thoải mái.</small></div>' +
      '</div></div></div>' +
      '</div>';

    return { html, mount(el) {
      const state_ = { nodes: mm.nodes.slice(), edges: mm.edges.slice(), sel: null, linkFrom: null };
      const noteArea = el.querySelector('#nb-note');
      const noteMeta = el.querySelector('#nb-note-meta');
      const mark = () => { noteMeta.textContent = note && note.at ? 'Lần lưu cuối: ' + U.fmtDateTime(note.at) : ''; };
      mark();
      el.querySelector('#nb-save').addEventListener('click', () => {
        S.saveNote(user.id, lesson.id, noteArea.value);
        U.toast('Đã lưu ghi chú của bạn.');
      });

      /* Tabs */
      el.querySelectorAll('.nb-tab').forEach((t) => t.addEventListener('click', () => {
        el.querySelectorAll('.nb-tab').forEach((x) => x.classList.remove('active'));
        t.classList.add('active');
        el.querySelectorAll('.nb-pane').forEach((p) => { p.hidden = p.dataset.nbpane !== t.dataset.nbtab; });
        if (t.dataset.nbtab === 'mind') draw();
      }));

      const canvas = el.querySelector('#mm-canvas');
      const btnLink = el.querySelector('#mm-link');
      const btnDel = el.querySelector('#mm-del');
      const mmStatus = el.querySelector('#mm-status');
      const nodeById = (id) => state_.nodes.find((n) => n.id === id);
      const showStatus = () => {
        if (!mmStatus) return;
        if (mm.status === 'submitted' && mm.submittedAt) mmStatus.textContent = 'Đã gửi · ' + U.fmtDateTime(mm.submittedAt);
        else if (mm.status === 'draft' && mm.at) mmStatus.textContent = 'Nháp · ' + U.fmtDateTime(mm.at);
        else mmStatus.textContent = '';
      };
      showStatus();

      function draw() {
        const sc = typeof mmScale === 'number' ? mmScale : 1;
        canvas.innerHTML = '<div class="mm-stage" data-css="transform:scale(' + sc + ');transform-origin:0 0;position:absolute;left:0;top:0;min-width:1200px;min-height:900px">' +
          state_.nodes.map((n) =>
          '<div class="mm-node' + (state_.sel === n.id ? ' sel' : '') + (state_.linkFrom === n.id ? ' from' : '') + '" data-node="' + esc(n.id) + '" data-css="left:' + n.x + 'px;top:' + n.y + 'px">' + mmInner(n) + '</div>').join('') +
          '<svg class="u-a9876b mm-wires">' + state_.edges.map((e) => {
            const a = nodeById(e.from), b = nodeById(e.to);
            if (!a || !b) return '';
            return '<line x1="' + (a.x + 70) + '" y1="' + (a.y + 20) + '" x2="' + (b.x + 70) + '" y2="' + (b.y + 20) + '" class="wire" marker-end="url(#arr)"/>';
          }).join('') + '<defs><marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="var(--teal)"/></marker></defs></svg></div>';
        canvas.querySelectorAll('.mm-node').forEach((nEl) => {
          const id = nEl.dataset.node;
          nEl.addEventListener('click', (ev) => {
            ev.stopPropagation();
            if (state_.linkFrom && state_.linkFrom !== id) {
              if (!state_.edges.some((e) => e.from === state_.linkFrom && e.to === id)) state_.edges.push({ from: state_.linkFrom, to: id });
              state_.linkFrom = null; btnLink.textContent = 'Nối'; btnLink.disabled = !state_.sel;
              draw(); return;
            }
            state_.sel = id;
            btnDel.disabled = false;
            btnLink.disabled = !state_.sel;
            draw();
          });
          nEl.addEventListener('dblclick', (ev) => {
            ev.stopPropagation();
            const n = nodeById(id); if (!n) return;
            editNode(n);
          });
          nEl.addEventListener('mousedown', (ev) => startDrag(ev, id));
        });
        canvas.onmousedown = (ev) => {
          if (ev.target.closest('.mm-node')) return;
          if (!(ev.target === canvas || ev.target.classList.contains('mm-stage') || ev.target.classList.contains('mm-wires'))) return;
          const rect = canvas.getBoundingClientRect();
          const sc = typeof mmScale === 'number' ? mmScale : 1;
          const id = uid('mn');
          state_.nodes.push({ id, x: Math.max(10, (ev.clientX - rect.left) / sc - 60), y: Math.max(10, (ev.clientY - rect.top) / sc - 18), text: 'Ý mới' });
          state_.sel = id; draw();
        };
        btnDel.disabled = !state_.sel;
        btnLink.disabled = !state_.sel;
      }

      function editNode(n) {
        U.openModal('Sửa node', '<label class="label" for="mn-text">Ý chính (ô trên)</label><input class="input" id="mn-text" maxlength="80" value="' + esc(n.text || '') + '">' +
          '<label class="label mt-16" for="mn-detail">Diễn giải (ô dưới, không bắt buộc)</label><textarea class="u-3f36b3 textarea" id="mn-detail" maxlength="300" placeholder="Để trống nếu không cần diễn giải — node chỉ còn 1 ô.">' + esc(n.detail || '') + '</textarea>' +
          '<div class="row-between mt-24"><button class="btn" data-close>Hủy</button><button class="btn btn-primary" id="mn-ok">Lưu</button></div>',
          (root, close) => root.querySelector('#mn-ok').addEventListener('click', () => {
            n.text = root.querySelector('#mn-text').value.trim() || n.text;
            const d = root.querySelector('#mn-detail').value.trim(); if (d) n.detail = d; else delete n.detail;
            close(); draw();
          }));
      }

      function startDrag(ev, id) {
        const n = nodeById(id); if (!n) return;
        const canvasRect = canvas.getBoundingClientRect();
        const sc = typeof mmScale === 'number' ? mmScale : 1;
        const dx = (ev.clientX - canvasRect.left) / sc - n.x;
        const dy = (ev.clientY - canvasRect.top) / sc - n.y;
        const move = (e2) => {
          n.x = Math.max(0, (e2.clientX - canvasRect.left) / sc - dx);
          n.y = Math.max(0, (e2.clientY - canvasRect.top) / sc - dy);
          draw();
        };
        const up = () => { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
        document.addEventListener('mousemove', move);
        document.addEventListener('mouseup', up);
        ev.preventDefault();
      }

      const mmShell = el.querySelector('#mm-shell');
      const mmFull = el.querySelector('#mm-full');
      const mmZoomIn = el.querySelector('#mm-zoom-in');
      const mmZoomOut = el.querySelector('#mm-zoom-out');
      let mmScale = 1;
      function applyMmScale(){ if(canvas) canvas.style.setProperty('--mm-scale', String(mmScale)); canvas.style.backgroundSize = (24*mmScale)+'px '+(24*mmScale)+'px'; }
      function setMmScale(v){ mmScale = Math.max(0.5, Math.min(2, v)); applyMmScale(); draw(); }
      if (mmZoomIn) mmZoomIn.addEventListener('click', ()=> setMmScale(mmScale+0.1));
      if (mmZoomOut) mmZoomOut.addEventListener('click', ()=> setMmScale(mmScale-0.1));
      if (mmFull && mmShell) mmFull.addEventListener('click', async () => {
        try {
          if (!document.fullscreenElement) { await mmShell.requestFullscreen(); mmFull.textContent='⤡ Thu nhỏ'; }
          else { await document.exitFullscreen(); mmFull.textContent='⤢ Toàn màn hình'; }
        } catch(e) {
          mmShell.classList.toggle('mm-fullscreen-fallback');
          mmFull.textContent = mmShell.classList.contains('mm-fullscreen-fallback') ? '⤡ Thu nhỏ' : '⤢ Toàn màn hình';
        }
        setTimeout(draw, 50);
      });
      document.addEventListener('fullscreenchange', () => { if (!mmFull) return; if (!document.fullscreenElement) { mmFull.textContent='⤢ Toàn màn hình'; mmShell && mmShell.classList.remove('mm-fullscreen-fallback'); } });

      el.querySelector('#mm-add').addEventListener('click', () => {
        state_.nodes.push({ id: uid('mn'), x: 30 + state_.nodes.length * 24, y: 24 + state_.nodes.length * 18, text: 'Ý mới' });
        state_.sel = state_.nodes[state_.nodes.length - 1].id; draw();
      });
      btnLink.addEventListener('click', () => {
        if (!state_.sel) return;
        state_.linkFrom = state_.linkFrom ? null : state_.sel;
        btnLink.textContent = state_.linkFrom ? 'Chọn node đích…' : 'Nối';
        btnLink.disabled = !state_.linkFrom;
        draw();
      });
      btnDel.addEventListener('click', async () => {
        if (!state_.sel) return;
        const dn = nodeById(state_.sel);
        if (!(await U.confirm({ title: 'Xóa node', message: 'Xóa node "' + (dn ? dn.text : '') + '"?', detail: 'Các mũi tên nối với node này cũng bị xóa.' }))) return;
        state_.edges = state_.edges.filter((e) => e.from !== state_.sel && e.to !== state_.sel);
        state_.nodes = state_.nodes.filter((n) => n.id !== state_.sel);
        state_.sel = null; draw();
      });
      el.querySelector('#mm-draft').addEventListener('click', () => {
        S.saveMindmap(user.id, lesson.id, { nodes: state_.nodes, edges: state_.edges }, 'draft');
        U.toast('Đã lưu nháp mindmap — chỉ bạn nhìn thấy.');
        showStatus();
      });
      el.querySelector('#mm-send').addEventListener('click', () => {
        if (!state_.nodes.length) { U.toast('Mindmap trống, hãy thêm node trước khi gửi.', 'danger'); return; }
        S.saveMindmap(user.id, lesson.id, { nodes: state_.nodes, edges: state_.edges }, 'submitted');
        U.toast('Đã gửi mindmap cho giáo viên.');
        showStatus();
      });

      if (mm.nodes.length) draw(); else draw();
    }};
  }

  /* ============================== THƯ VIỆN ============================== */

  /* Thanh EXP của bài học: chỉ đầy khi người học kéo xuống cuối bài; chạm đáy thì tự cộng EXP (không cần bấm) */
  function setupReadProgress(el, user, lesson, exp) {
    const bar = el.querySelector('#la-expbar'), card = el.querySelector('#lesson-card');
    if (!bar || !card) return;
    const fill = el.querySelector('#la-exp-fill'), pctEl = el.querySelector('#la-exp-pct'), txt = el.querySelector('#la-exp-t');
    const armedAt = Date.now(); let finished = false, raf = 0;
    const set = (p) => { const v = Math.round(p * 100); fill.style.width = v + '%'; pctEl.textContent = v + '%'; bar.setAttribute('aria-valuenow', v); };
    function finish() {
      if (finished) return; finished = true;
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
      S.markLesson(user.id, lesson.id);
      set(1); bar.classList.add('done'); txt.textContent = 'Đã nhận +' + exp + ' EXP'; bar.querySelector('.la-exp-ic').innerHTML = SV.icon('check');
      U.toast('Bạn đã đọc hết bài · +' + exp + ' EXP');
      const tocBtn = el.querySelector('.lesson-link.active');
      if (tocBtn && !tocBtn.querySelector('.learned-ic')) tocBtn.insertAdjacentHTML('beforeend', ('<span class="learned-ic" title="Đã học">'+SV.icon('check')+'</span>'));
      const cnt = el.querySelector('#lib-learned-count'); if (cnt) cnt.textContent = String((Number(cnt.textContent) || 0) + 1);
    }
    function update() {
      raf = 0; if (finished) return;
      const r = card.getBoundingClientRect(), vh = window.innerHeight || document.documentElement.clientHeight;
      const p = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, r.height)));
      const atEnd = r.bottom <= vh + 6;
      /* chưa chạm đáy thì thanh luôn dưới 100% */
      set(atEnd ? 1 : Math.min(p, 0.99));
      if (atEnd) {
        const wait = 1200 - (Date.now() - armedAt);
        if (wait > 0) { setTimeout(() => { if (!finished) update(); }, wait + 20); set(0.99); } else finish();
      }
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll);
    /* rời trang thì gỡ lắng nghe */
    const obs = new MutationObserver(() => { if (!document.body.contains(card)) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); obs.disconnect(); } });
    obs.observe(document.body, { childList: true, subtree: true });
    update();
  }

  function viewLibrary(params, user) {
    const role = user ? user.role : 'guest';
    const isStudent = role === 'student', isTeacher = role === 'teacher', isAdmin = role === 'admin', isGuest = role === 'guest';
    const myGrades = P.gradesOf(user);

    /* Học sinh chỉ có sách khối của lớp mình */
    if (isStudent) {
      if (!myGrades.length) return { html: '<div class="wrap">' + U.pageHeader('Thư viện bài học', 'Bạn chưa vào lớp', 'Nhập mã lớp để mở sách giáo khoa đúng khối lớp của bạn.', '<a class="btn btn-primary" href="#/profile">Vào lớp bằng mã lớp</a>') + '</div>', mount() {} };
      const req = Number(params[0]);
      const wantL = S.lessonById(params[1]);
      const grantedOther = req && req !== myGrades[0] && wantL && Number(wantL.grade) === req && P.canViewLesson(user, wantL);
      if (!grantedOther && (!req || req !== myGrades[0])) return redirectView('#/library/' + myGrades[0], req ? 'Bạn chỉ xem được sách Lịch sử ' + myGrades[0] + ' của lớp mình.' : null);
    }
    const reqGrade = Number(params[0]);
    const grade = [10, 11, 12].includes(reqGrade) ? reqGrade : null;

    if (!grade) {
      const cards = [10, 11, 12].map((g) => {
        const b = S.bookOf(g);
        const count = S.lessonsOf(g).length;
        const open = isGuest ? S.lessonsOf(g).filter((l) => S.isGuestLesson(l.id)).length : count;
        return '<a class="book-card" href="#/library/' + g + '"><span class="grade">LỚP ' + g + '</span><h3>Lịch sử ' + g + '</h3><p>' + esc(b.title) + '</p>' +
          '<div class="u-4a909e lib-book-stats"><span><b>' + b.chapters.length + '</b> chủ đề</span><span><b>' + (isGuest ? open + '/' + count : count) + '</b> bài ' + (isGuest ? 'xem thử' : 'học') + '</span></div>' +
          '<div class="mt-16"><span class="btn btn-sm btn-primary">Mở sách</span></div></a>';
      }).join('');
      const html = '<div class="wrap">' + U.pageHeader('Thư viện bài học', 'Sách giáo khoa Lịch sử THPT',
        isGuest ? 'Khách chỉ xem được một số bài học xem thử. Đăng nhập bằng tài khoản của lớp để mở toàn bộ sách đúng khối lớp của bạn.' : 'Chọn quyển để xem bài học theo chương trình.', '') +
        '<div class="book-grid">' + cards + '</div>' +
        (isGuest ? '<div class="notice mt-24">Bạn đang xem với tư cách <b>Khách</b>. <a href="#/login">Đăng nhập</a> hoặc <a href="#/register">đăng ký bằng mã lớp</a> để học đầy đủ.</div>' : '') + '</div>';
      return { html, mount() {} };
    }

    const book = S.bookOf(grade);
    const allowed = (l) => P.canViewLesson(user, l);
    const gradeLessons = S.lessonsOf(grade);
    let current = S.lessonById(params[1]);
    if (current && Number(current.grade) !== grade) current = null;
    if (current && !allowed(current)) {
      return redirectView(isStudent ? '#/library/' + myGrades[0] : '#/library/' + grade, isGuest ? 'Bài này dành cho tài khoản đã đăng nhập.' : 'Bạn không có quyền xem bài này.');
    }
    if (!current) current = gradeLessons.find(allowed) || (isStudent ? null : gradeLessons[0]) || null;

    const done = isStudent ? S.progressOf(user.id) : {};
    const learned = !!(current && done[current.id]);
    const exp = SV.game.EXP_LESSON;

    const gradeTabs = (myGrades.length > 1) ? '<div class="tabs">' + [10, 11, 12].map((g) => '<button class="tab ' + (g === grade ? 'active' : '') + '" data-grade="' + g + '">Lịch sử ' + g + '</button>').join('') + '</div>' : '';

    const chapters = book.chapters.map((ch) => {
      const lessons = gradeLessons.filter((l) => (l.chapterId || l.ch) === ch.id);
      return '<div class="chapter"><div class="chapter-head" data-toggle="chapter"><h3>' + esc(ch.title) + '</h3><small>' + lessons.length + ' bài</small></div>' +
        '<div class="lesson-list">' + lessons.map((l) => {
          const locked = !allowed(l);
          return '<button class="lesson-link ' + (current && l.id === current.id ? 'active' : '') + (locked ? ' locked' : '') + '" data-lesson="' + l.id + '"' + (locked ? ' data-locked="1"' : '') + '>' +
            '<span class="n">' + esc(l.n) + '</span><span>' + esc(l.t) + '</span>' +
            (locked ? '<span class="lock-ic" title="' + (isStudent ? 'Bài khối khác: xin quyền ở Dòng thời gian' : 'Đăng nhập để xem') + ('">'+SV.icon('lock')+'</span>') : (isStudent && done[l.id] ? ('<span class="learned-ic" title="Đã học">'+SV.icon('check')+'</span>') : '')) + '</button>';
        }).join('') + '</div></div>';
    }).join('');

    let detail = U.empty('Chọn bài học', 'Chọn một bài ở cột bên trái để xem nội dung chi tiết.');
    if (current) {
      const causes = causesOf(current.id, grade), effects = effectsOf(current.id, grade);
      const mats = S.materialsFor(grade).filter((m) => m.eventId === current.id && m.url && m.type !== 'video');
      const rows = summaryRows(current);
      const sibs = gradeLessons.filter((l) => (l.chapterId || l.ch) === (current.chapterId || current.ch));
      const li = (arr, ordered) => arr && arr.length ? '<' + (ordered ? 'ol' : 'ul') + ' class="la-list">' + arr.map((x) => '<li>' + esc(x) + '</li>').join('') + '</' + (ordered ? 'ol' : 'ul') + '>' : '<p class="muted">Chưa có nội dung.</p>';
      const table = (rs, hl) => '<div class="table-wrap la-table"><table><thead><tr><th class="u-957822">Thời gian</th><th>Sự kiện</th></tr></thead><tbody>' +
        rs.map((r) => '<tr' + (hl && hl === r.id ? ' class="hl"' : '') + '><td><b>' + esc(r.when) + '</b></td><td>' + (r.id ? '<a href="#/library/' + grade + '/' + esc(r.id) + '">' + esc(r.what) + '</a>' : esc(r.what)) + '</td></tr>').join('') + '</tbody></table></div>';
      const sibRows = sibs.map((l) => ({ id: l.id, when: l.date ? fmtYear(l.date) : shortPeriod(l.p), what: l.t })).filter((r) => allowed(S.lessonById(r.id)));
      const expBar = isStudent ? '<div class="la-expbar' + (learned ? ' done' : '') + '" id="la-expbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + (learned ? 100 : 0) + '">' +
        '<span class="la-exp-ic">' + (learned ? SV.icon('check') : SV.icon('square')) + '</span><span class="la-exp-t" id="la-exp-t">' + (learned ? 'Đã nhận +' + exp + ' EXP' : 'Đọc hết bài để nhận +' + exp + ' EXP') + '</span>' +
        '<span class="la-exp-track"><i id="la-exp-fill" data-css="width:' + (learned ? 100 : 0) + '%"></i></span><b class="la-exp-pct" id="la-exp-pct">' + (learned ? '100%' : '0%') + '</b></div>' : '';
      const banner = '<img class="la-banner" src="' + esc(current.imageUrl || SV.art.lessonBanner(current)) + '" alt="" loading="lazy">';
      const cLink = (c) => {
        const l = c.kind === 'lesson' ? S.lessonById(c.id) : null;
        const rel = c.link && c.link.relation ? '<small class="muted"> · ' + esc(c.link.relation) + '</small>' : '';
        if (l && allowed(l)) return '<li><a class="la-xlink" href="#/library/' + l.grade + '/' + esc(l.id) + '">' + esc(c.title) + (' <span aria-hidden="true">'+SV.icon('arrow-right')+'</span></a> <small class="muted">Bài ') + esc(l.n) + (c.date ? ' · ' + esc(fmtYear(c.date)) : '') + '</small>' + rel + '</li>';
        if (l) return '<li><span class="la-xlink off" title="Bài này thuộc quyển sách bạn chưa mở được">' + esc(c.title) + (' '+SV.icon('lock')+'</span> <small class="muted">Bài ') + esc(l.n) + '</small>' + rel + '</li>';
        return '<li>' + esc(c.title) + rel + '</li>';
      };
      const relFigs = S.relatedFigures(current).filter((f) => user || f.demo).slice(0, 8);
      const relDocs = S.relatedArticles(current, user);
      const relEvs = S.eventsOfLesson(current.id).slice(0, 8);
      const relBlock = (relFigs.length ? '<div class="rel-block"><h4>Nhân vật lịch sử liên quan</h4><div class="rel-figs">' + relFigs.map((f) =>
          '<a class="rel-fig" href="#/more/figures/' + esc(f.id) + '"><img src="' + esc(f.imageUrl || SV.art.portrait(S.figureFull(f))) + '" alt=""><span><b>' + esc(String(f.name).split(' – ')[0]) + '</b><small>' + esc(f.years || f.dynasty || '') + '</small></span></a>').join('') + '</div></div>' : '') +
        (relDocs.length ? '<div class="rel-block"><h4>Tư liệu lịch sử liên quan</h4><div class="rel-docs">' + relDocs.map((a) =>
          '<a class="rel-doc" href="#/more/documents/' + esc(a.periodId) + '/' + esc(a.id) + '"><img src="' + esc(a.imageUrl || SV.art.articleCover(a)) + '" alt="" loading="lazy"><span><b>' + esc(a.title) + '</b><small>' + esc(a.summary) + '</small></span></a>').join('') + '</div></div>' : '') +
        (relEvs.length ? '<div class="rel-block"><h4>Mốc trên dòng thời gian</h4><div class="rel-chips">' + relEvs.map((e) => '<a href="#/timeline/' + e.year + '">' + esc(e.label || fmtYear(String(e.year))) + ' · ' + esc(e.title) + '</a>').join('') + '</div></div>' : '');
      const sc = isStudent ? S.paintingScoreOf(user.id, current.id) : null;
      const paintBlock = '<div class="lesson-block la-paint"><h3>Tranh tương tác</h3>' +
        '<p class="small muted">Bấm vào các chấm đỏ trên tranh để trả lời câu hỏi và ôn lại diễn biến của bài. Đây là phần ôn tập cuối bài thay cho quiz.</p>' +
        '<div class="u-c122bc row-between mt-16">' +
        (isGuest ? ('<a class="btn" href="#/login">'+SV.icon('lock')+' Đăng nhập để mở tranh tương tác</a>') : '<a class="btn btn-primary" href="#/paintings/' + grade + '/' + esc(current.id) + ('">'+SV.icon('image')+' Mở tranh tương tác</a>')) +
        (isStudent ? '<span class="small muted">' + (sc ? 'Điểm cao nhất của bạn: <b>' + sc.best + '/10</b>' : 'Bạn chưa làm tranh này.') + '</span>' : '') +
        (isTeacher ? '<button class="btn" data-manage-painting>Quản lý tranh của bài</button>' : '') + '</div></div>';

      let classBlock = '';
      if (isTeacher) {
        const cs = S.classesOfTeacher(user.id).filter((c) => c.grade === grade && (c.term || 'current') === 'current');
        if (cs.length) classBlock = '<div class="lesson-block"><h3>Theo dõi lớp của bạn</h3><div class="grid grid-2">' + cs.map((c) => {
          const st = S.studentsOfClass(c.id);
          const read = st.filter((x) => S.progressOf(x.id)[current.id]).length;
          const pt = st.filter((x) => S.paintingScoreOf(x.id, current.id)).length;
          return '<div class="stat"><span>Lớp ' + esc(c.name) + '</span><strong>' + read + '/' + st.length + '</strong><small>đã học bài này · ' + pt + ' học sinh đã làm tranh tương tác</small></div>';
        }).join('') + '</div></div>';
      }

      detail = U.card('<div id="lesson-card">' + expBar + banner +
        '<div class="lesson-head la-head"><div><p class="kicker">' + esc(book.title) + ' · ' + esc(current.chapterTitle || '') + ' · Bài ' + esc(current.n) + '</p>' +
        '<h2 class="la-title">' + esc(current.t) + '</h2></div></div>' +
        ('<div class="lesson-meta"><span class="meta-pill">'+SV.icon('calendar')+' ') + esc(current.p || '') + ('</span><span class="meta-pill">'+SV.icon('map-pin')+' ') + esc(current.pl || '') + '</span>' +
        (current.fig && current.fig.length ? ('<span class="meta-pill">'+SV.icon('user')+' ') + esc(current.fig.join(', ')) + '</span>' : '') +
        (isStudent && sc ? '<span class="meta-pill">Tranh tương tác: ' + sc.best + '/10</span>' : '') + '</div>' +
        (yearJump(current) ? '<div class="mt-16">' + yearJump(current) + '</div>' : '') +
        (isGuest ? '<div class="notice mt-16">Đây là bài học xem thử dành cho khách. <a href="#/login">Đăng nhập</a> để đánh dấu đã học, làm tranh tương tác, ghi chú và mở toàn bộ sách của lớp.</div>' : '') +
        (isAdmin ? '<div class="notice mt-16">Quản trị viên chỉ có quyền xem nội dung bài học.</div>' : '') +

        '<div class="la-summary"><h3>Tóm tắt ý chính <small>(năm + sự kiện)</small></h3>' + table(rows) + '</div>' +

        '<div class="lesson-block"><h3>1. Bối cảnh</h3><p class="la-p">' + esc(current.f || 'Chưa có nội dung.') + '</p></div>' +
        '<div class="lesson-block"><h3>2. Diễn biến</h3>' + li(current.d, 'ol') + '</div>' +
        '<div class="lesson-block"><h3>3. Kết quả</h3>' + li(current.r, 'ul') + '</div>' +
        '<div class="lesson-block"><h3>4. Ý nghĩa lịch sử</h3><p class="la-p">' + esc(current.s || 'Chưa có nội dung.') + '</p></div>' +
        ((causes.length || effects.length) ? '<div class="lesson-block"><h3>5. Liên hệ nhân quả</h3><div class="grid grid-2">' +
          '<div><p class="small muted mb-8"><b>Do đâu / tiền đề</b></p>' + (causes.length ? '<ul class="la-list">' + causes.map(cLink).join('') + '</ul>' : '<p class="small muted">Chưa có liên kết.</p>') + '</div>' +
          '<div><p class="small muted mb-8"><b>Kéo theo</b></p>' + (effects.length ? '<ul class="la-list">' + effects.map(cLink).join('') + '</ul>' : '<p class="small muted">Chưa có liên kết.</p>') + '</div></div></div>' : '') +

        '<div class="lesson-block"><h3>Tìm hiểu thêm</h3>' + relBlock + '<h4 class="rel-h">Các bài cùng chương</h4>' + table(sibRows, current.id) +
          '<ul class="la-list mt-16"><li>Vì sao “' + esc(current.t) + '” được xem là một nội dung quan trọng của chương trình Lịch sử ' + grade + '?</li>' +
          '<li>Hãy liên hệ nội dung bài với một sự kiện khác trong cùng chương và nêu điểm giống, khác nhau.</li></ul></div>' +

        (isStudent ? '<div id="notebook-slot"></div>' : '') +
        classBlock +
        paintBlock +
        '<div class="lesson-block la-sources"><h3>Nguồn tham khảo</h3><ul class="la-list">' + lessonSources(current, mats).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
        '<p class="la-note">Học sinh mở SGK để xem tư liệu, hình và hoạt động.</p>' +
        (isTeacher ? '<div class="row-between mt-24"><button class="btn" data-edit="' + esc(current.id) + '">Sửa bài học</button><button class="btn btn-danger-o" data-del-lesson="' + esc(current.id) + '">Xóa bài học</button></div>' : '') +
        '<div id="la-end" aria-hidden="true"></div></div>'
      );
    }

    const heroSub = isStudent ? 'Sách giáo khoa Lịch sử ' + grade + ' của lớp ' + ((S.classById(user.classId) || {}).name || '') + '. Bạn chỉ xem được sách đúng khối lớp của mình.' : 'Học liệu theo chương/bài (Kết nối tri thức với cuộc sống). Bấm vào bài để đọc nội dung.';
    const html = '<div class="wrap">' +
      U.pageHeader('Thư viện bài học', 'Sách giáo khoa Lịch sử ' + grade, heroSub,
        (isTeacher ? '<button class="btn btn-primary" data-new-lesson>+ Thêm bài học</button> ' : '') + '<a class="btn btn-ghost" href="#/timeline">Dòng thời gian</a>') +
      gradeTabs +
      '<div class="lib-book-hero"><div class="lib-book-cover"><span class="lib-book-grade">Lớp ' + grade + '</span><b>Lịch sử ' + grade + '</b><small>Kết nối tri thức với cuộc sống</small></div>' +
      '<div class="lib-book-meta"><p class="kicker">Mục lục sách</p><h3>' + esc(book.title) + '</h3><p class="muted">' + esc(book.subtitle) + '</p>' +
      '<div class="lib-book-stats"><span><b>' + book.chapters.length + '</b> chủ đề</span><span><b>' + gradeLessons.length + '</b> bài học</span>' +
      (isStudent ? '<span><b id="lib-learned-count">' + gradeLessons.filter((l) => done[l.id]).length + '</b> bài đã học</span>' : '') + '</div></div></div>' +
      '<div class="lib-layout"><div class="lib-toc">' + chapters + '</div><div>' + detail + '</div></div></div>';

    const nb = (isStudent && current) ? notebookPanel(current, user) : null;
    return {
      html, mount(el) {
        if (nb) { const slot = el.querySelector('#notebook-slot'); if (slot) { slot.innerHTML = nb.html; nb.mount(slot); } }
        el.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/library/' + b.dataset.grade; }));
        el.querySelectorAll('[data-lesson]').forEach((b) => b.addEventListener('click', () => {
          if (b.dataset.locked && isStudent) { U.toast('Bài khối khác: vào “Dòng thời gian”, mở mốc tương ứng để xin giáo viên cấp quyền xem.', 'danger'); return; }
          if (b.dataset.locked) { U.toast('Bài này dành cho tài khoản đã đăng nhập. Khách chỉ xem được bài xem thử.', 'danger'); return; }
          location.hash = '#/library/' + grade + '/' + b.dataset.lesson;
        }));
        el.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', () => { const l = b.parentElement.querySelector('.lesson-list'); if (l) l.style.display = l.style.display === 'none' ? '' : 'none'; }));
        if (isStudent && current && !learned) setupReadProgress(el, user, current, exp);
        const eb = el.querySelector('[data-edit]'); if (eb) eb.addEventListener('click', () => SV.views.openLessonEditor(S.lessonById(eb.dataset.edit), grade, user));
        const nlb = el.querySelector('[data-new-lesson]'); if (nlb) nlb.addEventListener('click', () => SV.views.openLessonEditor(null, grade, user));
        const mp = el.querySelector('[data-manage-painting]');
        if (mp) mp.addEventListener('click', () => {
          const custom = (S.state.paintings || []).find((p) => p.lessonId === current.id);
          SV.extra.openPaintingEditor(custom || { lessonId: current.id, grade, title: 'Tranh tương tác: ' + current.t, imageUrl: '', desc: '', hotspots: [], isNew: true }, grade, user);
        });
        const db = el.querySelector('[data-del-lesson]');
        if (db) db.addEventListener('click', async () => {
          const l = S.lessonById(db.dataset.delLesson);
          const ok = await U.confirm({ title: 'Xóa bài học', message: 'Xóa bài "' + (l ? l.t : '') + '" khỏi thư viện?', detail: 'Bài học sẽ không còn hiển thị với học sinh và trên dòng thời gian. Quản trị viên có thể khôi phục trong mục Nội dung.' });
          if (!ok) return;
          S.hideLesson(db.dataset.delLesson); U.toast('Đã xóa bài học.'); location.hash = '#/library/' + grade; SV.render();
        });
      }
    };
  }

  function viewQuiz(params, user) {
    const grade = Number(user.grades[0]);
    const bank = S.quizBank(grade);
    const attempts = S.quizAttempts(user.id, grade);
    const best = S.quizBest(user.id, grade);

    const introHtml = () => U.card('<p class="kicker">Sẵn sàng</p><h3 class="card-title">' + bank.length + ' câu hỏi · Lịch sử ' + grade + '</h3>' +
      '<p class="u-f8d486 muted mt-8">Câu hỏi lấy từ nội dung quyển Lịch sử ' + grade + ' của lớp bạn. Bạn có thể làm lại nhiều lượt, hệ thống ghi nhận điểm cao nhất.</p>' +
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
            '<div class="quiz-progress"><i data-css="width:' + ((idx / bank.length) * 100) + '%"></i></div>' +
            U.card('<h3 class="u-7996ef">' + esc(q.q) + '</h3>' +
              q.o.map((o, i) => '<button class="option" data-opt="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>').join('') +
              '<div class="row-between mt-16"><button class="btn btn-ghost" data-prev ' + (idx === 0 ? 'disabled' : '') + ('>'+SV.icon('arrow-left')+' Trước</button><button class="btn btn-primary" data-next>Tiếp '+SV.icon('arrow-right')+'</button></div>'));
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
            '<div class="quiz-progress"><i data-css="width:' + ((correct / bank.length) * 100) + '%"></i></div>' +
            bank.map((q, i) => '<div class="mt-24"><p class="u-22f778">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
              '<p class="small" data-css="color:' + (answers[i] === q.a ? '#1c6b40' : 'var(--red)') + ';font-weight:600;margin-top:6px">' +
              (answers[i] === q.a ? (SV.icon('check')+' Đúng') : (SV.icon('x')+' Chọn: ') + 'ABCD'[answers[i]] + ' — Đáp án: ' + 'ABCD'[q.a]) + '</p>' +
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
    const cls = S.classById(user.classId);
    const list = S.state.assignments.filter((a) => a.classId === user.classId).sort((x, y) => String(x.due).localeCompare(String(y.due)));
    const subs = S.state.submissions.filter((s) => s.studentId === user.id);
    const subOf = (aid) => subs.find((s) => s.assignmentId === aid);
    const rows = list.map((a) => ({ a, s: subOf(a.id), st: submissionState(a, subOf(a.id)) }));
    const count = (st) => rows.filter((r) => r.st === st).length;
    const graded = rows.filter((r) => r.st === 'graded' && r.s.score != null);
    const avg = graded.length ? (graded.reduce((n, r) => n + Number(r.s.score), 0) / graded.length).toFixed(1) : '—';

    const body = rows.map(({ a, s, st }) => {
      let act;
      if (st === 'graded') act = '<button class="btn btn-sm" data-open="' + a.id + '">Xem nhận xét</button>';
      else if (st === 'returned') act = '<button class="btn btn-sm btn-primary" data-open="' + a.id + '">Xem nhận xét & làm lại</button>';
      else if (st === 'pending') act = '<button class="btn btn-sm" data-open="' + a.id + '">Xem / sửa bài</button><button class="btn btn-sm" data-del-sub="' + s.id + '">Rút bài nộp</button>';
      else if (st === 'closed') act = '<span class="small muted">Giáo viên đã đóng nhận bài</span>';
      else act = '<button class="btn btn-sm btn-primary" data-open="' + a.id + '">' + (st === 'overdue' ? 'Nộp muộn' : 'Nộp bài') + '</button>';
      return '<tr' + (st === 'overdue' ? ' class="row-late"' : '') + '><td><b>' + esc(a.title) + '</b><div class="small muted">' + esc((a.desc || '').slice(0, 90)) + (a.desc && a.desc.length > 90 ? '…' : '') + '</div></td>' +
        '<td>' + esc(U.fmtDate(a.due)) + '<div class="mt-8">' + dueChip(a, s) + '</div></td>' +
        '<td>' + stateBadge(st) + (s ? '<div class="small muted mt-8">Nộp ' + esc(U.fmtDateTime(s.submittedAt)) + '</div>' : '') + '</td>' +
        '<td>' + (s && s.score != null ? '<b class="score">' + s.score + '</b>/10' : '<span class="muted">—</span>') + (s && s.feedback ? '<div class="small muted mt-8" title="' + esc(s.feedback) + '">“' + esc(s.feedback.slice(0, 70)) + (s.feedback.length > 70 ? '…' : '') + '”</div>' : '') + '</td>' +
        '<td><div data-css="display:flex;gap:6px;flex-wrap:wrap">' + act + '</div></td></tr>';
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Bài tập', 'Bài tập của lớp ' + (cls ? cls.name : '—'),
      'Bài tự luận giáo viên giao cho lớp. Hạn nộp và trạng thái hiện ngay trên từng bài. Bài đã chấm hoặc đã trả lại chỉ xem được nhận xét, không xóa được.',
      U.badge(subs.length + '/' + list.length + ' bài đã nộp', 'neutral')) +
      '<div class="grid grid-4 mb-24">' +
      '<div class="stat"><span>Chờ nộp</span><strong>' + (count('open') + count('returned')) + '</strong><small>còn hạn nộp</small></div>' +
      '<div class="stat"><span>Quá hạn</span><strong data-css="color:' + (count('overdue') ? 'var(--red)' : 'inherit') + '">' + count('overdue') + '</strong><small>chưa nộp</small></div>' +
      '<div class="stat"><span>Chờ chấm</span><strong>' + count('pending') + '</strong><small>đã nộp</small></div>' +
      '<div class="stat"><span>Đã chấm</span><strong>' + count('graded') + '</strong><small>điểm trung bình ' + avg + '</small></div></div>' +
      '<div class="table-wrap"><table class="tasks-table"><thead><tr><th>Bài tập</th><th>Hạn nộp</th><th>Trạng thái</th><th>Điểm & nhận xét</th><th></th></tr></thead><tbody>' +
      (body || '<tr><td colspan="5" class="muted">Lớp chưa có bài tập nào.</td></tr>') + '</tbody></table></div>' +
      '<div class="mt-24">' + U.card('<h3 class="card-title">Nhận xét của giáo viên</h3>' +
        (subs.filter((s) => s.feedback).length ? '<div class="agenda mt-16">' + subs.filter((s) => s.feedback).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt))).map((s) => {
          const a = S.state.assignments.find((x) => x.id === s.assignmentId);
          return '<div class="agenda-row"><time>' + esc(s.score != null ? s.score + ' điểm' : '—') + '</time><div><strong>' + esc(a ? a.title : '') + '</strong><p>' + esc(s.feedback) + '</p></div></div>';
        }).join('') + '</div>' : '<p class="small muted mt-8">Chưa có nhận xét nào.</p>')) + '</div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
          const a = S.state.assignments.find((x) => x.id === b.dataset.open);
          const s = subOf(a.id);
          const st = submissionState(a, s);
          const locked = st === 'graded';
          const modalBody = '<p class="small muted mb-8">' + esc(a.desc) + '</p>' +
            '<p class="small muted mb-16">Hạn nộp: <b>' + esc(U.fmtDate(a.due)) + '</b> · ' + dueChip(a, s) + '</p>' +
            (s && (st === 'graded' || st === 'returned') ? '<div class="notice mb-16"><b>' + (s.score != null ? 'Điểm: ' + s.score + '/10' : 'Giáo viên đã trả bài') + '</b><br>Nhận xét của giáo viên: ' + esc(s.feedback || 'không có nhận xét') + '</div>' : '') +
            '<label class="label">Bài làm' + (locked ? ' (đã chấm, chỉ xem)' : '') + '</label><textarea class="u-78d000 textarea" id="sub-content" ' + (locked ? 'readonly' : '') + '>' + esc(s ? s.content : '') + '</textarea>' +
            (locked ? '' : '<p class="hint" id="sub-count">' + (s ? s.content.length : 0) + ' ký tự · tối thiểu 30</p><button class="btn btn-primary btn-block" id="sub-send">' + (s ? 'Nộp lại' : 'Nộp bài') + '</button>');
          U.openModal(a.title, modalBody, (root, close) => {
            const ta = root.querySelector('#sub-content'), cnt = root.querySelector('#sub-count');
            if (cnt) ta.addEventListener('input', () => { cnt.textContent = ta.value.length + ' ký tự · tối thiểu 30'; });
            const send = root.querySelector('#sub-send');
            if (send) send.addEventListener('click', () => {
              const r = S.submitAssignment(user.id, a.id, ta.value);
              if (r.error) { U.toast(r.error, 'danger'); return; }
              U.toast(r.submission.late ? 'Đã nộp bài (nộp muộn). Giáo viên sẽ chấm và trả nhận xét.' : 'Đã nộp bài. Giáo viên sẽ chấm và trả nhận xét.'); close(); SV.render();
            });
          });
        }));
        el.querySelectorAll('[data-del-sub]').forEach((b) => b.addEventListener('click', async () => {
          const s = subs.find((x) => x.id === b.dataset.delSub);
          const a = S.state.assignments.find((x) => x.id === s.assignmentId);
          const ok = await U.confirm({ title: 'Rút bài nộp', message: 'Rút bài nộp của bạn cho bài “' + (a ? a.title : '') + '”?', detail: 'Bài làm sẽ mất, bạn cần nộp lại từ đầu trước hạn. Chỉ rút được khi giáo viên chưa chấm.', confirmLabel: 'Rút bài nộp' });
          if (!ok) return;
          const r = S.deleteSubmission(s.id, user);
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã rút bài nộp.'); SV.render();
        }));
      }
    };
  }

  SV.access = { canRead, visibleGrades, SAMPLES };
  SV.flow = { allNodes, nodeById, linksFor, causesOf, effectsOf, fmtYear };
  SV.views = SV.views || {};
  SV.views.fmtYear = fmtYear;
  SV.views.overview = viewOverview;
  SV.views.profile = viewProfile;
  SV.views.library = viewLibrary;
  SV.views.quiz = viewQuiz;
  SV.views.tasks = viewTasks;
  SV.views.myclass = viewProfile;
})();
