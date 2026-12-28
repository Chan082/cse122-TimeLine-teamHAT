/* [PHAN-CONG SV2] Sử Việt — Xin quyền xem bài khác khối: học sinh gửi yêu cầu, giáo viên chủ nhiệm/phụ trách lớp duyệt.
   Mỗi bài được duyệt cộng 5 "điểm tích cực" (tính riêng, không nằm trong EXP, hiện trên đầu danh hiệu & thành tích).
   Nạp sau views.teacher.js. Dữ liệu: state.lessonGrants = [{ id, studentId, classId, lessonId, grade, status, reason, note, createdAt, decidedAt, decidedBy }] */
window.SV = window.SV || {};
SV.grants = (function () {
  const S = SV.store, U = SV.ui, esc = U.esc;
  const POINTS = 5;
  const all = () => { const st = S.state; if (!st.lessonGrants) st.lessonGrants = []; return st.lessonGrants; };

  const of = (userId) => all().filter((g) => g.studentId === userId).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const find = (userId, lessonId) => all().find((g) => g.studentId === userId && g.lessonId === lessonId && g.status !== 'rejected') || null;
  const has = (user, lessonId) => !!user && user.role === 'student' && all().some((g) => g.studentId === user.id && g.lessonId === lessonId && g.status === 'approved');
  const statusOf = (userId, lessonId) => { const g = all().filter((x) => x.studentId === userId && x.lessonId === lessonId).pop(); return g ? g.status : null; };
  const approvedCount = (userId) => all().filter((g) => g.studentId === userId && g.status === 'approved').length;
  const positiveOf = (userId) => approvedCount(userId) * POINTS;
  const teacherOfStudent = (stu) => { const c = stu && stu.classId ? S.classById(stu.classId) : null; return c ? c.teacherId : null; };
  const pendingFor = (teacher) => all().filter((g) => g.status === 'pending' && teacherOfStudent(S.userById(g.studentId)) === teacher.id);
  const handledFor = (teacher) => all().filter((g) => g.status !== 'pending' && teacherOfStudent(S.userById(g.studentId)) === teacher.id)
    .sort((a, b) => String(b.decidedAt || '').localeCompare(String(a.decidedAt || '')));

  function request(user, lessonId, reason) {
    if (!user || user.role !== 'student') return { error: 'Chỉ học sinh mới gửi yêu cầu này.' };
    const lesson = S.lessonById(lessonId);
    if (!lesson) return { error: 'Không tìm thấy bài học.' };
    if (Number(lesson.grade) === Number((user.grades || [])[0])) return { error: 'Bài này thuộc sách của lớp bạn, không cần xin quyền.' };
    const cls = user.classId ? S.classById(user.classId) : null;
    if (!cls || !cls.teacherId) return { error: 'Lớp của bạn chưa có giáo viên phụ trách để duyệt yêu cầu.' };
    const cur = find(user.id, lessonId);
    if (cur) return { error: cur.status === 'approved' ? 'Bạn đã được cấp quyền xem bài này.' : 'Yêu cầu của bạn đang chờ giáo viên duyệt.' };
    const g = { id: S.state.lessonGrants ? 'lg-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) : 'lg-' + Date.now().toString(36), studentId: user.id, classId: cls.id,
      lessonId, grade: Number(lesson.grade), status: 'pending', reason: String(reason || '').trim().slice(0, 300), note: '', createdAt: new Date().toISOString(), decidedAt: null, decidedBy: null };
    all().push(g);
    S.log(user.code, 'Xin quyền xem bài khác khối', lesson.t);
    S.save();
    return { ok: true, grant: g };
  }
  function cancel(user, id) {
    const i = all().findIndex((g) => g.id === id && g.studentId === user.id && g.status === 'pending');
    if (i < 0) return { error: 'Không thể hủy yêu cầu này.' };
    all().splice(i, 1); S.save(); return { ok: true };
  }
  function decide(teacher, id, approve, note) {
    const g = all().find((x) => x.id === id);
    if (!g) return { error: 'Không tìm thấy yêu cầu.' };
    if (teacherOfStudent(S.userById(g.studentId)) !== teacher.id) return { error: 'Học sinh này không thuộc lớp bạn phụ trách.' };
    g.status = approve ? 'approved' : 'rejected';
    g.note = String(note || '').trim().slice(0, 300); g.decidedAt = new Date().toISOString(); g.decidedBy = teacher.id;
    const l = S.lessonById(g.lessonId);
    S.log(teacher.code, approve ? 'Cấp quyền xem bài khác khối' : 'Từ chối xin xem bài khác khối', (l ? l.t : g.lessonId) + ' · ' + ((S.userById(g.studentId) || {}).name || ''));
    S.save();
    return { ok: true };
  }
  function revoke(teacher, id) {
    const g = all().find((x) => x.id === id && x.status === 'approved');
    if (!g || teacherOfStudent(S.userById(g.studentId)) !== teacher.id) return { error: 'Không thể thu hồi.' };
    g.status = 'rejected'; g.note = 'Giáo viên đã thu hồi quyền xem.'; g.decidedAt = new Date().toISOString(); S.save(); return { ok: true };
  }

  const STATUS = { pending: ['Chờ duyệt', 'warning'], approved: ['Đã cấp quyền', 'success'], rejected: ['Không được cấp', 'danger'] };
  const badge = (st) => U.badge(STATUS[st][0], STATUS[st][1]);

  /* Hộp thoại học sinh xin xem một bài của khối khác */
  function askModal(user, lesson, done) {
    const cur = find(user.id, lesson.id);
    if (cur && cur.status === 'approved') { location.hash = '#/library/' + lesson.grade + '/' + lesson.id; return; }
    const cls = user.classId ? S.classById(user.classId) : null, t = cls && cls.teacherId ? S.userById(cls.teacherId) : null;
    U.openModal('Xin xem bài khối ' + lesson.grade,
      '<p class="u-43ff79"><b>' + esc(lesson.t) + '</b> · Lịch sử ' + lesson.grade + '</p>' +
      '<p class="small muted mt-8">Bài này không thuộc sách của lớp bạn. Giáo viên ' + (t ? '<b>' + esc(t.name) + '</b> ' : '') + 'sẽ xem và quyết định cấp quyền. Khi được cấp quyền, bạn nhận <b>+' + POINTS + ' điểm tích cực</b> (tính riêng, hiện trên đầu thành tích).</p>' +
      (cur ? '<div class="notice mt-16">Yêu cầu của bạn đang chờ giáo viên duyệt.</div>' :
        '<label class="label mt-16" for="ag-reason">Lý do muốn xem (không bắt buộc)</label><textarea class="textarea" id="ag-reason" maxlength="300" placeholder="Ví dụ: em muốn tìm hiểu trước nội dung để làm bài thuyết trình…"></textarea>' +
        '<div class="row-between mt-24"><button class="btn" data-close>Để sau</button><button class="btn btn-primary" id="ag-send">Gửi giáo viên</button></div>'),
      (root, close) => {
        const b = root.querySelector('#ag-send'); if (!b) return;
        b.addEventListener('click', () => {
          const r = request(user, lesson.id, root.querySelector('#ag-reason').value);
          if (r.error) { U.toast(r.error, 'danger'); return; }
          close(); U.toast('Đã gửi yêu cầu cho giáo viên.'); if (done) done();
        });
      });
  }

  /* Khối "Bài khối khác" trong Thư viện của học sinh */
  function studentPanel(user) {
    const mine = of(user.id), own = Number((user.grades || [])[0]);
    const others = [10, 11, 12].filter((g) => g !== own);
    const rows = mine.map((g) => { const l = S.lessonById(g.lessonId);
      return '<div class="mine-row"><div><b>' + esc(l ? l.t : g.lessonId) + '</b> · Lịch sử ' + g.grade + '<div class="small muted">Gửi ' + U.fmtDate(g.createdAt) + (g.note ? ' · Giáo viên: ' + esc(g.note) : '') + '</div></div>' +
        '<div data-css="display:flex;gap:8px;align-items:center">' + badge(g.status) +
        (g.status === 'approved' ? '<a class="btn btn-sm btn-primary" href="#/library/' + g.grade + '/' + esc(g.lessonId) + '">Xem bài</a>' : '') +
        (g.status === 'pending' ? '<button class="btn btn-sm btn-danger-o" data-ag-cancel="' + esc(g.id) + '">Hủy</button>' : '') + '</div></div>'; }).join('');
    return '<details class="card mt-16 ag-panel"' + (mine.length ? ' open' : '') + ('><summary><b>'+SV.icon('lock-open')+' Xin xem bài của khối khác</b> <span class="small muted">· được cấp quyền +') + POINTS + ' điểm tích cực/bài</span></summary>' +
      '<p class="small muted mt-8">Chọn bài ở khối khác và gửi giáo viên của lớp bạn. Bài được duyệt sẽ mở ra để bạn đọc, làm ghi chú và mindmap.</p>' +
      '<div class="u-af49a3 row-between mt-8"><select class="select" id="ag-grade">' + others.map((g) => '<option value="' + g + '">Lịch sử ' + g + '</option>').join('') + '</select>' +
      '<select class="u-890011 select" id="ag-lesson"></select><button class="btn btn-primary" id="ag-open">Xin xem bài này</button></div>' +
      (rows ? '<div class="mt-16">' + rows + '</div>' : '') + '</details>';
  }
  /* Khối nhỏ trên trang Dòng thời gian: danh sách yêu cầu xem bài của học sinh + trạng thái */
  function timelinePanel(user) {
    const mine = of(user.id);
    const rows = mine.map((g) => { const l = S.lessonById(g.lessonId);
      return '<div class="mine-row"><div><b>' + esc(l ? l.t : g.lessonId) + '</b> · Lịch sử ' + g.grade + '<div class="small muted">Gửi ' + U.fmtDate(g.createdAt) + (g.note ? ' · Giáo viên: ' + esc(g.note) : '') + '</div></div>' +
        '<div data-css="display:flex;gap:8px;align-items:center">' + badge(g.status) +
        (g.status === 'approved' ? '<a class="btn btn-sm btn-primary" href="#/library/' + g.grade + '/' + esc(g.lessonId) + '">Xem bài</a>' : '') +
        (g.status === 'pending' ? '<button class="btn btn-sm btn-danger-o" data-ag-cancel="' + esc(g.id) + '">Hủy</button>' : '') + '</div></div>'; }).join('');
    return '<details class="card mt-16 ag-panel"' + (mine.length ? ' open' : '') + ('><summary><b>'+SV.icon('lock-open')+' Bài khối khác em đã xin xem</b> <span class="small muted">· bấm một mốc có bài học khối khác để xin giáo viên cấp quyền (+') + POINTS + ' điểm tích cực/bài)</span></summary>' +
      (rows ? '<div class="mt-16">' + rows + '</div>' : '<p class="small muted mt-8">Chưa có yêu cầu nào. Bấm vào một mốc trên dòng thời gian; nếu bài học thuộc khối khác, bạn sẽ thấy nút “Xin giáo viên cấp quyền xem”.</p>') + '</details>';
  }
  function mountStudentPanel(el, user) {
    const g = el.querySelector('#ag-grade'), l = el.querySelector('#ag-lesson');
    if (g && l) {
      const fill = () => { l.innerHTML = S.lessonsOf(Number(g.value)).map((x) => '<option value="' + esc(x.id) + '">Bài ' + esc(x.n) + ' · ' + esc(x.t) + '</option>').join(''); };
      g.addEventListener('change', fill); fill();
      el.querySelector('#ag-open').addEventListener('click', () => { const les = S.lessonById(l.value); if (les) askModal(user, les, () => SV.render()); });
    }
    el.querySelectorAll('[data-ag-cancel]').forEach((b) => b.addEventListener('click', async () => {
      const ok = await U.confirm({ title: 'Hủy yêu cầu', message: 'Hủy yêu cầu xin xem bài này?', confirmLabel: 'Hủy yêu cầu' });
      if (!ok) return; cancel(user, b.dataset.agCancel); U.toast('Đã hủy yêu cầu.'); SV.render();
    }));
  }

  /* Trang của giáo viên: #/teacher/access */
  function viewTeacherAccess(params, user) {
    const pend = pendingFor(user), done = handledFor(user).slice(0, 30);
    const who = (g) => { const s = S.userById(g.studentId), c = S.classById(g.classId); return esc(s ? s.name : '?') + (c ? ' · lớp ' + esc(c.name) : ''); };
    const lessonOf = (g) => { const l = S.lessonById(g.lessonId); return esc(l ? l.t : g.lessonId) + ' · Lịch sử ' + g.grade; };
    const html = '<div class="wrap">' + U.pageHeader('Giáo viên', 'Yêu cầu xem bài khác khối', 'Học sinh lớp bạn phụ trách xin đọc bài của khối khác. Duyệt = mở bài cho học sinh đó và cộng ' + POINTS + ' điểm tích cực.') +
      U.card('<h3 class="card-title">Đang chờ duyệt (' + pend.length + ')</h3>' + (pend.length ? pend.map((g) =>
        '<div class="mine-row"><div><b>' + who(g) + '</b><div>' + lessonOf(g) + '</div><div class="small muted">' + U.fmtDateTime(g.createdAt) + (g.reason ? ' · “' + esc(g.reason) + '”' : '') + '</div></div>' +
        '<div data-css="display:flex;gap:8px"><button class="btn btn-sm btn-primary" data-ok="' + esc(g.id) + '">Duyệt</button><button class="btn btn-sm btn-danger-o" data-no="' + esc(g.id) + '">Từ chối</button></div></div>').join('') : '<p class="muted">Không có yêu cầu nào.</p>')) +
      '<div class="mt-24">' + U.card('<h3 class="card-title">Đã xử lý gần đây</h3>' + (done.length ? done.map((g) =>
        '<div class="mine-row"><div><b>' + who(g) + '</b><div>' + lessonOf(g) + '</div><div class="small muted">' + (g.decidedAt ? U.fmtDateTime(g.decidedAt) : '') + (g.note ? ' · ' + esc(g.note) : '') + '</div></div>' +
        '<div data-css="display:flex;gap:8px;align-items:center">' + badge(g.status) + (g.status === 'approved' ? '<button class="btn btn-sm btn-danger-o" data-revoke="' + esc(g.id) + '">Thu hồi</button>' : '') + '</div></div>').join('') : '<p class="muted">Chưa có.</p>')) + '</div></div>';
    return { html, mount(el) {
      el.querySelectorAll('[data-ok]').forEach((b) => b.addEventListener('click', () => { const r = decide(user, b.dataset.ok, true, ''); U.toast(r.error || ('Đã cấp quyền · học sinh nhận +' + POINTS + ' điểm tích cực.'), r.error ? 'danger' : undefined); SV.render(); }));
      el.querySelectorAll('[data-no]').forEach((b) => b.addEventListener('click', () => {
        U.openModal('Từ chối yêu cầu', '<label class="label" for="ag-note">Lý do (học sinh sẽ thấy)</label><textarea class="textarea" id="ag-note" maxlength="300"></textarea><div class="row-between mt-24"><button class="btn" data-close>Quay lại</button><button class="btn btn-danger-o" id="ag-no">Từ chối</button></div>',
          (root, close) => root.querySelector('#ag-no').addEventListener('click', () => { decide(user, b.dataset.no, false, root.querySelector('#ag-note').value); close(); U.toast('Đã từ chối yêu cầu.'); SV.render(); }));
      }));
      el.querySelectorAll('[data-revoke]').forEach((b) => b.addEventListener('click', async () => {
        const ok = await U.confirm({ title: 'Thu hồi quyền xem', message: 'Thu hồi quyền xem bài này của học sinh?', detail: 'Học sinh sẽ không xem được bài nữa và mất điểm tích cực của bài này.', confirmLabel: 'Thu hồi' });
        if (!ok) return; revoke(user, b.dataset.revoke); U.toast('Đã thu hồi.'); SV.render();
      }));
    } };
  }
  SV.views = SV.views || {};
  SV.views.teacherAccess = viewTeacherAccess;

  return { POINTS, of, find, has, statusOf, approvedCount, positiveOf, pendingFor, handledFor, request, cancel, decide, revoke, askModal, studentPanel, timelinePanel, mountStudentPanel };
})();
