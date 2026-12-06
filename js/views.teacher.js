/* Sử Việt — khu vực giáo viên */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  function myClasses(user) { return S.classesOfTeacher(user.id); }
  function myStudents(user) {
    const ids = myClasses(user).map((c) => c.id);
    return S.state.users.filter((u) => u.role === 'student' && ids.includes(u.classId));
  }

  /* ---------------------------- TỔNG QUAN ------------------------------- */
  function viewTeacherHome(params, user) {
    const classes = myClasses(user);
    const students = myStudents(user);
    const subs = S.state.submissions.filter((s) => {
      const a = S.state.assignments.find((x) => x.id === s.assignmentId);
      return a && classes.some((c) => c.id === a.classId);
    });
    const pending = subs.filter((s) => s.status === 'pending');
    const avgQuiz = students.length ? (students.reduce((n, st) => n + (S.quizBest(st.id, Number(st.grades[0])) || 0), 0) / students.length).toFixed(1) : '—';

    const rows = classes.map((c) => {
      const st = S.studentsOfClass(c.id);
      const asg = S.state.assignments.filter((a) => a.classId === c.id);
      const done = S.state.submissions.filter((s) => asg.some((a) => a.id === s.assignmentId) && st.some((x) => x.id === s.studentId)).length;
      return '<tr><td><b>' + esc(c.name) + '</b><div class="small muted">Khối ' + c.grade + '</div></td>' +
        '<td><span class="code-pill">' + esc(c.code) + '</span></td><td>' + st.length + '</td><td>' + asg.length + '</td><td>' + done + '</td>' +
        '<td><button class="btn btn-sm" data-copy="' + esc(c.code) + '">Chép mã</button></td></tr>';
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Khu vực giáo viên', 'Xin chào ' + user.name,
      'Bạn phụ trách ' + classes.length + ' lớp · mã định danh ' + user.code + ' · được dựng nội dung cả 3 quyển Lịch sử 10, 11, 12.',
      '<a class="btn btn-primary" href="#/teacher/classes">Tạo lớp học</a><a class="btn btn-ghost" href="#/teacher/flow/10">Dựng trục thời gian</a>') +
      '<div class="grid grid-4 mb-24">' +
      '<div class="stat"><span>Lớp phụ trách</span><strong>' + classes.length + '</strong><small>' + classes.map((c) => c.name).join(', ') + '</small></div>' +
      '<div class="stat"><span>Học sinh</span><strong>' + students.length + '</strong><small>trong các lớp của bạn</small></div>' +
      '<div class="stat"><span>Bài chờ chấm</span><strong>' + pending.length + '</strong><small>cần phản hồi</small></div>' +
      '<div class="stat"><span>Quiz TB</span><strong>' + avgQuiz + '</strong><small>thang điểm 10</small></div>' +
      '</div>' +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Lớp học của tôi</h3><a class="btn btn-sm" href="#/teacher/classes">Quản lý lớp</a></div>' +
        (classes.length ? '<div class="table-wrap"><table><thead><tr><th>Lớp</th><th>Mã lớp</th><th>Học sinh</th><th>Bài giao</th><th>Bài đã nộp</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>'
          : U.empty('Chưa có lớp nào', 'Tạo lớp học để nhận mã lớp và gửi cho học sinh.', '<a class="btn btn-primary" href="#/teacher/classes">Tạo lớp</a>'))) +
      '<div class="split mt-24">' +
      U.card('<h3 class="card-title">Cần chấm bài</h3>' + (pending.length ? '<div class="agenda">' + pending.slice(0, 5).map((s) => {
        const a = S.state.assignments.find((x) => x.id === s.assignmentId);
        const st = S.userById(s.studentId);
        return '<div class="agenda-row"><time>' + esc(U.fmtDate(s.submittedAt)) + '</time><div><strong>' + esc(st ? st.name : '—') + ' · ' + esc(st ? st.code : '') + '</strong><p>' + esc(a ? a.title : '') + '</p></div></div>';
      }).join('') + '</div><a class="btn btn-sm mt-16" href="#/teacher/assignments">Chấm ngay →</a>' : '<p class="small muted">Không có bài nào đang chờ chấm.</p>')) +
      U.card('<h3 class="card-title">Thư viện &amp; dựng nội dung</h3><p class="small muted mt-8">Giáo viên xem được cả 3 quyển, không giới hạn theo lớp. Học sinh chỉ thấy quyển của khối lớp mình.</p>' +
        '<div class="agenda mt-16">' + [10, 11, 12].map((g) => '<div class="agenda-row"><time>Lớp ' + g + '</time><div><strong>' + S.bookOf(g).title + '</strong><p>' + S.lessonsOf(g).length + ' bài · ' + S.timelineEvents(g).length + ' mốc thời gian</p></div></div>').join('') + '</div>' +
        '<div class="row-between mt-16"><a class="btn btn-sm" href="#/library/10">Mở thư viện</a><a class="btn btn-sm" href="#/teacher/flow/10">Dựng trục thời gian</a></div>') +
      '</div></div>';

    return { html, mount(el) { el.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
      U.toast('Đã chép mã lớp ' + b.dataset.copy);
    })); } };
  }

  /* ------------------------------- LỚP ---------------------------------- */
  function viewTeacherClasses(params, user) {
    const classes = myClasses(user);
    const active = classes.filter((c) => (c.term || 'current') === 'current');
    const past = classes.filter((c) => c.term === 'past');

    const classCard = (c) => {
      const st = S.studentsOfClass(c.id);
      const rows = st.map((s) => {
        const best = S.quizBest(s.id, c.grade);
        const doneN = S.lessonsOf(c.grade).filter((l) => S.lessonDone(s.id, l.id)).length;
        return '<li class="student-row"><span class="avatar">' + U.initials(s.name) + '</span>' +
          '<span class="student-meta"><b>' + esc(s.name) + '</b><small>ID ' + esc(s.code) + '</small></span>' +
          '<span class="student-stats"><small>' + doneN + '/' + S.lessonsOf(c.grade).length + ' bài</small><small>quiz ' + (best === null ? '—' : best) + '</small></span></li>';
      }).join('');
      return U.card('<div class="row-between mb-8"><h3 class="card-title">' + esc(c.name) + ' · khối ' + c.grade + '</h3>' +
        U.badge(c.term === 'past' ? 'Đã dạy' : 'Đang dạy', c.term === 'past' ? 'neutral' : 'success') + '</div>' +
        '<p class="small muted">Mã lớp gửi học sinh · ' + esc(c.room || 'chưa xếp phòng') + '</p>' +
        '<p class="code-pill" style="font-size:15px;display:inline-block;margin-top:4px">' + esc(c.code) + '</p>' +
        '<div class="row-between mt-16"><span class="small muted">' + st.length + ' học sinh</span>' +
        '<span style="display:flex;gap:6px"><button class="btn btn-sm" data-copy="' + esc(c.code) + '">Chép mã</button>' +
        '<button class="btn btn-sm" data-term="' + c.id + '">' + (c.term === 'past' ? 'Chuyển sang đang dạy' : 'Chuyển sang đã dạy') + '</button></span></div>' +
        (st.length ? '<div class="divider"></div><ul class="student-list">' + rows + '</ul>'
          : '<p class="small muted mt-16">Chưa có học sinh. Gửi mã lớp để học sinh vào lớp.</p>'), 'class-card');
    };

    const html = '<div class="wrap">' + U.pageHeader('Lớp học', 'Lớp đang dạy và lớp đã dạy',
      'Mỗi lớp gắn một khối. Danh sách học sinh hiện tên ở trên, ID 6 số ở dưới. Chuyển lớp sang “đã dạy” khi hết học kỳ.',
      U.badge('Mã GV: ' + user.code, 'info')) +
      '<div class="split"><div>' +
      '<div class="row-between mb-8"><p class="kicker" style="margin:0">Đang dạy · học kỳ này</p>' + U.badge(active.length + ' lớp', 'success') + '</div>' +
      (active.length ? '<div class="grid grid-2">' + active.map(classCard).join('') + '</div>' : U.empty('Chưa có lớp đang dạy', 'Tạo lớp mới ở khung bên phải.')) +
      '<div class="row-between mt-24 mb-8"><p class="kicker" style="margin:0">Đã dạy · kỳ trước</p>' + U.badge(past.length + ' lớp', 'neutral') + '</div>' +
      (past.length ? '<div class="grid grid-2">' + past.map(classCard).join('') + '</div>' : '<p class="small muted">Chưa có lớp nào được lưu từ kỳ trước.</p>') +
      '</div>' +
      U.card('<p class="kicker">Tạo lớp học</p><h3 class="card-title">Lớp mới</h3>' +
        '<label class="label mt-16">Tên lớp</label><input class="input" id="cl-name" placeholder="Ví dụ 10A3">' +
        '<label class="label">Khối</label><select class="select" id="cl-grade"><option value="10">Khối 10 · sách Lịch sử 10</option><option value="11">Khối 11 · sách Lịch sử 11</option><option value="12">Khối 12 · sách Lịch sử 12</option></select>' +
        '<label class="label">Học kỳ</label><select class="select" id="cl-term"><option value="current">Đang dạy · học kỳ này</option><option value="past">Đã dạy · kỳ trước</option></select>' +
        '<label class="label">Mã lớp (tuỳ chọn)</label><input class="input" id="cl-code" placeholder="Để trống để tự sinh, ví dụ 10A3-SV26">' +
        '<label class="label">Phòng học</label><input class="input" id="cl-room" placeholder="P.204">' +
        '<button class="btn btn-primary btn-block" id="cl-create">Tạo lớp &amp; lấy mã</button>' +
        '<div class="notice mt-16">Mã lớp do hệ thống sinh nếu bạn để trống. Học sinh dùng mã này để đăng ký hoặc vào lớp.</div>') +
      '</div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
          navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
          U.toast('Đã chép mã lớp ' + b.dataset.copy);
        }));
        el.querySelectorAll('[data-term]').forEach((b) => b.addEventListener('click', () => {
          const c = S.classById(b.dataset.term);
          S.setClassTerm(c.id, c.term === 'past' ? 'current' : 'past');
          U.toast('Đã chuyển lớp ' + c.name + ' sang ' + (c.term === 'past' ? 'đã dạy' : 'đang dạy') + '.');
          SV.render();
        }));
        el.querySelector('#cl-create').addEventListener('click', () => {
          const r = S.createClass(user.id, {
            name: el.querySelector('#cl-name').value,
            grade: el.querySelector('#cl-grade').value,
            code: el.querySelector('#cl-code').value,
            room: el.querySelector('#cl-room').value
          });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          S.setClassTerm(r.cls.id, el.querySelector('#cl-term').value);
          U.openModal('Đã tạo lớp ' + r.cls.name, '<p class="small muted">Gửi mã này cho học sinh để vào lớp:</p>' +
            '<p class="code-pill" style="font-size:20px;display:inline-block;margin:12px 0">' + esc(r.cls.code) + '</p>' +
            '<p class="small muted">Học sinh nhập mã khi đăng ký tài khoản, hoặc vào mục “Lớp của tôi” để vào lớp.</p>');
          SV.render();
        });
      }
    };
  }

  /* ------------------------- DỰNG TRỤC THỜI GIAN ------------------------ */
  function viewTeacherFlow(params, user) {
    const grade = [10, 11, 12].includes(Number(params[0])) ? Number(params[0]) : 10;
    const events = S.timelineEvents(grade);
    const classes = myClasses(user);
    const target = classes.find((c) => c.grade === grade) || classes[0];
    const published = target ? S.getPublishedTimeline(target.id, grade) : null;
    const selected = new Set(published ? published.eventIds : events.map((e) => e.id));

    const evRows = events.map((e) =>
      '<label class="lesson-link" style="cursor:pointer"><input type="checkbox" data-ev="' + esc(e.id) + '" ' + (selected.has(e.id) ? 'checked' : '') + ' style="margin-right:8px">' +
      '<span class="n">' + esc(SV.flow.fmtYear(e.date)) + '</span><span>' + esc(e.title) + '</span></label>').join('');

    const customEvents = S.state.customEvents.filter((e) => Number(e.grade) === grade);
    const links = S.causalLinks(grade);
    const linkRows = links.length ? '<div class="table-wrap"><table><thead><tr><th>Từ</th><th>Quan hệ</th><th>Đến</th><th>Độ mạnh</th><th></th></tr></thead><tbody>' +
      links.map((k) => {
        const a = SV.flow.nodeById(k.from), b = SV.flow.nodeById(k.to);
        return '<tr><td>' + esc(a ? a.title : k.from) + '</td><td>' + esc(k.relation) + '</td><td>' + esc(b ? b.title : k.to) + '</td><td>' + '★'.repeat(k.strength) + '</td>' +
          '<td><button class="btn btn-sm" data-del="' + k.id + '">Xoá</button></td></tr>';
      }).join('') + '</tbody></table></div>' : '<p class="small muted">Chưa có liên kết tự tạo. Sách đã có sẵn các liên kết nhân quả mặc định, giáo viên có thể bổ sung.</p>';

    const opts = events.map((e) => '<option value="' + esc(e.id) + '">' + esc(SV.flow.fmtYear(e.date)) + ' · ' + esc(e.title) + '</option>').join('');

    const html = '<div class="wrap">' + U.pageHeader('Dựng nội dung', 'Trục thời gian & sơ đồ nhân quả',
      'Giáo viên được dựng cho cả 3 quyển. Chọn các mốc, công bố cho lớp; học sinh sẽ thấy đúng bản đã công bố.',
      '<a class="btn btn-ghost" href="#/flow/' + grade + '">Xem như học sinh</a>') +
      '<div class="tabs">' + [10, 11, 12].map((g) => '<button class="tab ' + (g === grade ? 'active' : '') + '" data-g="' + g + '">Quyển Lịch sử ' + g + '</button>').join('') + '</div>' +
      '<div class="split">' +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Chọn mốc cho trục thời gian</h3>' + U.badge(events.length + ' mốc', 'neutral') + '</div>' +
        '<label class="label">Tên bộ trục thời gian</label><input class="input" id="tl-name" value="' + esc(published ? published.name : 'Trục thời gian Lịch sử ' + grade) + '">' +
        '<label class="label">Công bố cho lớp</label><select class="select" id="tl-class">' +
        (classes.length ? classes.map((c) => '<option value="' + c.id + '" ' + (target && c.id === target.id ? 'selected' : '') + '>' + esc(c.name) + ' · khối ' + c.grade + '</option>').join('')
          : '<option value="">Chưa có lớp — tạo lớp trước</option>') + '</select>' +
        '<div style="max-height:340px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:8px;margin-bottom:16px">' + evRows + '</div>' +
        '<div class="row-between"><button class="btn" id="tl-draft">Lưu nháp</button><button class="btn btn-primary" id="tl-publish">Công bố cho lớp</button></div>' +
        (published ? '<div class="notice mt-16">Đang công bố: <b>' + esc(published.name) + '</b> · ' + published.eventIds.length + ' mốc · cập nhật ' + esc(U.fmtDateTime(published.updatedAt)) + '</div>' : '')) +

      U.card('<p class="kicker">Sự kiện do giáo viên thêm</p><h3 class="card-title">Thêm mốc mới</h3>' +
        '<label class="label mt-16">Tên sự kiện</label><input class="input" id="ev-title" placeholder="Ví dụ: Đại hội Đảng toàn quốc lần thứ VI">' +
        '<div class="form-row two"><div><label class="label">Ngày</label><input class="input" id="ev-date" type="date"></div>' +
        '<div><label class="label">Địa điểm</label><input class="input" id="ev-place" placeholder="Hà Nội"></div></div>' +
        '<label class="label">Tóm tắt</label><textarea class="textarea" id="ev-sum" style="min-height:80px"></textarea>' +
        '<button class="btn btn-primary btn-block" id="ev-add">Thêm vào trục thời gian khối ' + grade + '</button>' +
        (customEvents.length ? '<div class="divider"></div><p class="kicker">Sự kiện GV đã thêm</p><div class="agenda">' +
          customEvents.map((e) => '<div class="agenda-row"><time>' + esc(e.date) + '</time><div><strong>' + esc(e.title) + '</strong><p>' + esc(e.place || '') + '</p></div>' +
            '<button class="btn btn-sm" data-del-ev="' + e.id + '">Xoá</button></div>').join('') + '</div>' : '')) +
      '</div>' +

      '<div class="split mt-24">' +
      U.card('<h3 class="card-title">Sơ đồ nhân quả</h3><p class="small muted mt-8">Tạo liên kết giữa hai mốc. Liên kết sẽ hiện trong màn hình “Dòng chảy &amp; nhân quả” của học sinh.</p>' +
        '<div class="form-row two mt-16"><div><label class="label">Nguyên nhân</label><select class="select" id="k-from">' + opts + '</select></div>' +
        '<div><label class="label">Kết quả</label><select class="select" id="k-to">' + opts + '</select></div></div>' +
        '<div class="form-row two"><div><label class="label">Quan hệ</label><select class="select" id="k-rel"><option>dẫn đến</option><option>là nguyên nhân trực tiếp</option><option>tạo tiền đề cho</option><option>làm sâu sắc thêm</option><option>kéo theo</option></select></div>' +
        '<div><label class="label">Độ mạnh</label><select class="select" id="k-str"><option value="1">★</option><option value="2">★★</option><option value="3" selected>★★★</option></select></div></div>' +
        '<label class="label">Giải thích</label><textarea class="textarea" id="k-note" style="min-height:70px" placeholder="Vì sao sự kiện này dẫn tới sự kiện kia?"></textarea>' +
        '<button class="btn btn-primary btn-block" id="k-add">Thêm liên kết</button>' +
        '<div class="divider"></div><h4 style="font-family:var(--serif);font-size:16px;color:var(--ink)">Liên kết giáo viên đã tạo</h4><div class="mt-16">' + linkRows + '</div>') +
      U.card('<p class="kicker">Xem trước</p><h3 class="card-title">Sơ đồ của mốc đang chọn</h3>' +
        '<select class="select mt-16" id="pv-id">' + opts + '</select><div id="pv-box"></div>') +
      '</div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/teacher/flow/' + b.dataset.g; }));

        function collect() { return Array.from(el.querySelectorAll('[data-ev]')).filter((c) => c.checked).map((c) => c.dataset.ev); }
        function saveTl(status) {
          const classId = el.querySelector('#tl-class').value;
          if (!classId) { U.toast('Cần tạo lớp trước khi công bố.', 'danger'); return; }
          const r = S.saveTimeline(user.id, { id: published && published.id, name: el.querySelector('#tl-name').value || 'Trục thời gian khối ' + grade, classId, grade, eventIds: collect(), status });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast(status === 'published' ? 'Đã công bố trục thời gian cho lớp.' : 'Đã lưu nháp.');
          SV.render();
        }
        el.querySelector('#tl-draft').addEventListener('click', () => saveTl('draft'));
        el.querySelector('#tl-publish').addEventListener('click', () => saveTl('published'));

        el.querySelector('#ev-add').addEventListener('click', () => {
          const r = S.addCustomEvent(user.id, { grade, title: el.querySelector('#ev-title').value, date: el.querySelector('#ev-date').value, place: el.querySelector('#ev-place').value, summary: el.querySelector('#ev-sum').value });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã thêm sự kiện vào trục thời gian khối ' + grade + '.'); SV.render();
        });

        el.querySelectorAll('[data-del-ev]').forEach((b) => b.addEventListener('click', async () => {
          const ev = S.state.customEvents.find((x) => x.id === b.dataset.delEv);
          const ok = await U.confirm({ title: 'Xoá sự kiện', message: 'Xoá sự kiện “' + (ev ? ev.title : '') + '” khỏi trục thời gian?', detail: 'Các liên kết nhân quả gắn với sự kiện này cũng bị xoá.' });
          if (!ok) return;
          S.removeCustomEvent(b.dataset.delEv); U.toast('Đã xoá sự kiện.'); SV.render();
        }));
        el.querySelector('#k-add').addEventListener('click', () => {
          const r = S.addCausal(user.id, { grade, from: el.querySelector('#k-from').value, to: el.querySelector('#k-to').value, relation: el.querySelector('#k-rel').value, strength: el.querySelector('#k-str').value, note: el.querySelector('#k-note').value });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã thêm liên kết nhân quả.'); SV.render();
        });
        el.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
          const ok = await U.confirm({ title: 'Xoá liên kết nhân quả', message: 'Xoá liên kết này khỏi sơ đồ của khối ' + grade + '?', detail: 'Học sinh sẽ không còn thấy dấu suy ra này trong mindmap.' });
          if (!ok) return;
          S.removeCausal(b.dataset.del); U.toast('Đã xoá liên kết.'); SV.render();
        }));

        const pvSel = el.querySelector('#pv-id'), pvBox = el.querySelector('#pv-box');
        function renderPreview() {
          const node = SV.flow.nodeById(pvSel.value);
          if (!node) { pvBox.innerHTML = ''; return; }
          const cs = SV.flow.causesOf(node.id, grade).slice(0, 4).map((c) => Object.assign({}, c, { dateLabel: SV.flow.fmtYear(c.date) }));
          const es = SV.flow.effectsOf(node.id, grade).slice(0, 4).map((c) => Object.assign({}, c, { dateLabel: SV.flow.fmtYear(c.date) }));
          pvBox.innerHTML = '<div class="causal-wrap mt-16">' + U.causalSvg({ id: node.id, title: node.title, dateLabel: SV.flow.fmtYear(node.date) }, cs, es) + '</div>';
        }
        pvSel.addEventListener('change', renderPreview);
        renderPreview();
      }
    };
  }

  /* --------------------------- GIAO & CHẤM BÀI -------------------------- */
  function viewTeacherAssignments(params, user) {
    const classes = myClasses(user);
    const classIds = classes.map((c) => c.id);
    const asg = S.state.assignments.filter((a) => classIds.includes(a.classId));
    const subs = S.state.submissions.filter((s) => asg.some((a) => a.id === s.assignmentId));

    const asgRows = asg.map((a) => {
      const cls = S.classById(a.classId);
      const ss = subs.filter((s) => s.assignmentId === a.id);
      return '<tr><td><b>' + esc(a.title) + '</b><div class="small muted">' + esc(cls ? cls.name : '') + '</div></td>' +
        '<td>' + esc(U.fmtDate(a.due)) + '</td><td>' + ss.length + '</td>' +
        '<td>' + ss.filter((s) => s.status === 'pending').length + '</td>' +
        '<td><div style="display:flex;gap:6px"><button class="btn btn-sm" data-toggle-asg="' + a.id + '">' + (a.status === 'open' ? 'Đóng nhận bài' : 'Mở nhận bài') + '</button>' +
        '<button class="btn btn-sm" data-del-asg="' + a.id + '">Xoá</button></div></td></tr>';
    }).join('');

    const pending = subs.filter((s) => s.status === 'pending');
    const graded = subs.filter((s) => s.status !== 'pending');
    const subRow = (s) => {
      const a = S.state.assignments.find((x) => x.id === s.assignmentId);
      const st = S.userById(s.studentId);
      return '<tr><td><b>' + esc(st ? st.name : '—') + '</b><div class="small muted">' + esc(st ? st.code : '') + '</div></td>' +
        '<td>' + esc(a ? a.title : '') + '</td><td><span class="small">' + esc((s.content || '').slice(0, 90)) + '…</span></td>' +
        '<td>' + (s.score != null ? '<b>' + s.score + '</b>' : '—') + '</td>' +
        '<td>' + U.badge(s.status === 'pending' ? 'Chờ chấm' : s.status === 'graded' ? 'Đã chấm' : 'Trả lại', s.status === 'pending' ? 'info' : s.status === 'graded' ? 'success' : 'danger') + '</td>' +
        '<td><button class="btn btn-sm" data-grade="' + s.id + '">Chấm</button></td></tr>';
    };

    const html = '<div class="wrap">' + U.pageHeader('Giao &amp; chấm bài', 'Bài tập của các lớp', 'Tạo bài theo lớp, theo dõi lượt nộp, chấm điểm và trả nhận xét. Học sinh thấy đúng bài của lớp mình.',
      U.badge(pending.length + ' bài chờ chấm', pending.length ? 'warning' : 'success')) +
      '<div class="split"><div>' +
      U.card('<h3 class="card-title">Bài đã giao</h3><div class="mt-16">' + (asg.length ? '<div class="table-wrap"><table><thead><tr><th>Bài</th><th>Hạn</th><th>Đã nộp</th><th>Chờ chấm</th><th></th></tr></thead><tbody>' + asgRows + '</tbody></table></div>' : U.empty('Chưa giao bài', 'Tạo bài tập đầu tiên ở khung bên phải.')) + '</div>') +
      U.card('<h3 class="card-title mt-0">Bài chờ chấm</h3><div class="mt-16">' + (pending.length ? '<div class="table-wrap"><table><thead><tr><th>Học sinh</th><th>Bài</th><th>Trích bài làm</th><th>Điểm</th><th>Trạng thái</th><th></th></tr></thead><tbody>' + pending.map(subRow).join('') + '</tbody></table></div>' : '<p class="small muted">Không có bài nào chờ chấm.</p>') + '</div>') +
      (graded.length ? U.card('<h3 class="card-title mt-0">Đã chấm gần đây</h3><div class="mt-16"><div class="table-wrap"><table><thead><tr><th>Học sinh</th><th>Bài</th><th>Trích bài làm</th><th>Điểm</th><th>Trạng thái</th><th></th></tr></thead><tbody>' + graded.slice(0, 8).map(subRow).join('') + '</tbody></table></div></div>') : '') +
      '</div>' +
      U.card('<p class="kicker">Giao bài mới</p><h3 class="card-title">Tạo bài tập</h3>' +
        '<label class="label mt-16">Tiêu đề</label><input class="input" id="as-title" placeholder="Ví dụ: Phân tích ý nghĩa chiến thắng Bạch Đằng 1288">' +
        '<label class="label">Lớp nhận bài</label><select class="select" id="as-class">' + classes.map((c) => '<option value="' + c.id + '">' + esc(c.name) + ' · khối ' + c.grade + '</option>').join('') + '</select>' +
        '<label class="label">Hạn nộp</label><input class="input" id="as-due" type="date">' +
        '<label class="label">Yêu cầu</label><textarea class="textarea" id="as-desc" placeholder="Mô tả yêu cầu, độ dài, tiêu chí chấm"></textarea>' +
        '<button class="btn btn-primary btn-block" id="as-create">Giao bài</button>' +
        (classes.length ? '' : '<div class="notice mt-16">Bạn cần tạo lớp trước khi giao bài.</div>')) +
      '</div></div>';

    return {
      html, mount(el) {
        const create = el.querySelector('#as-create');
        if (create) create.addEventListener('click', () => {
          const r = S.createAssignment(user.id, {
            title: el.querySelector('#as-title').value, classId: el.querySelector('#as-class').value,
            due: el.querySelector('#as-due').value, desc: el.querySelector('#as-desc').value
          });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã giao bài cho lớp.'); SV.render();
        });
        el.querySelectorAll('[data-del-asg]').forEach((b) => b.addEventListener('click', async () => {
          const a = S.state.assignments.find((x) => x.id === b.dataset.delAsg);
          const n = S.state.submissions.filter((s) => s.assignmentId === b.dataset.delAsg).length;
          const ok = await U.confirm({ title: 'Xoá bài tập', message: 'Xoá bài “' + (a ? a.title : '') + '” khỏi lớp?', detail: n ? 'Có ' + n + ' bài nộp kèm theo cũng sẽ bị xoá và không thể khôi phục.' : 'Bài tập này chưa có bài nộp nào.' });
          if (!ok) return;
          S.deleteAssignment(b.dataset.delAsg); U.toast('Đã xoá bài tập.'); SV.render();
        }));
        el.querySelectorAll('[data-toggle-asg]').forEach((b) => b.addEventListener('click', () => {
          const a = S.state.assignments.find((x) => x.id === b.dataset.toggleAsg);
          a.status = a.status === 'open' ? 'closed' : 'open'; S.save();
          U.toast('Đã ' + (a.status === 'open' ? 'mở' : 'đóng') + ' nhận bài.'); SV.render();
        }));
        el.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => {
          const s = S.state.submissions.find((x) => x.id === b.dataset.grade);
          const st = S.userById(s.studentId);
          const a = S.state.assignments.find((x) => x.id === s.assignmentId);
          U.openModal('Chấm bài · ' + (st ? st.name : ''), '<p class="small muted mb-8">' + esc(a ? a.title : '') + '</p>' +
            '<div class="notice mb-16" style="white-space:pre-wrap;max-height:200px;overflow:auto">' + esc(s.content) + '</div>' +
            '<label class="label">Điểm (0 - 10)</label><input class="input" id="g-score" type="number" min="0" max="10" step="0.5" value="' + (s.score != null ? s.score : 8) + '">' +
            '<label class="label">Nhận xét</label><textarea class="textarea" id="g-fb" style="min-height:100px">' + esc(s.feedback || '') + '</textarea>' +
            '<div class="row-between"><button class="btn" id="g-del" style="color:var(--red);border-color:var(--red)">Xoá bài nộp</button><button class="btn btn-primary" id="g-save">Lưu điểm</button></div>' +
            '<button class="btn btn-block mt-8" id="g-return">Trả lại bài để làm lại</button>',
            (root, close) => {
              root.querySelector('#g-save').addEventListener('click', () => {
                S.gradeSubmission(s.id, root.querySelector('#g-score').value, root.querySelector('#g-fb').value, false);
                U.toast('Đã chấm và trả nhận xét.'); close(); SV.render();
              });
              root.querySelector('#g-del').addEventListener('click', async () => {
                const ok = await U.confirm({ title: 'Xoá bài nộp', message: 'Xoá bài nộp của ' + (st ? st.name : 'học sinh') + '?', detail: 'Bài làm, điểm và nhận xét sẽ mất. Học sinh sẽ phải nộp lại.' });
                if (!ok) return;
                S.deleteSubmission(s.id); U.toast('Đã xoá bài nộp.'); close(); SV.render();
              });
              root.querySelector('#g-return').addEventListener('click', () => {
                S.gradeSubmission(s.id, root.querySelector('#g-score').value, root.querySelector('#g-fb').value, true);
                U.toast('Đã trả lại bài để học sinh làm lại.'); close(); SV.render();
              });
            });
        }));
      }
    };
  }

  SV.views.teacherHome = viewTeacherHome;
  SV.views.teacherClasses = viewTeacherClasses;
  SV.views.teacherFlow = viewTeacherFlow;
  SV.views.teacherAssignments = viewTeacherAssignments;
})();
