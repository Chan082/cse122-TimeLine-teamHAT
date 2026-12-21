/* Sử Việt — khu vực quản trị viên */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  function viewAdminHome(params, user) {
    const st = S.state;
    const students = st.users.filter((u) => u.role === 'student');
    const teachers = st.users.filter((u) => u.role === 'teacher');
    const pending = st.submissions.filter((s) => s.status === 'pending');

    const logs = st.logs.slice(0, 8).map((l) =>
      '<div class="agenda-row"><time>' + esc(U.fmtDateTime(l.at).split(' ')[0]) + '</time><div><strong>' + esc(l.actor) + ' · ' + esc(l.action) + '</strong><p>' + esc(l.detail) + '</p></div></div>').join('');

    const html = '<div class="wrap">' + U.pageHeader('Quản trị hệ thống', 'Tổng quan Sử Việt',
      'Toàn bộ tài khoản, lớp học, mã định danh và nội dung 3 quyển trong một bảng điều khiển.',
      U.badge('Mã AD: ' + user.code, 'info')) +
      '<div class="grid grid-4 mb-24">' +
      '<div class="stat"><span>Học sinh</span><strong>' + students.length + '</strong><small>có mã định danh HS</small></div>' +
      '<div class="stat"><span>Giáo viên</span><strong>' + teachers.length + '</strong><small>mã định danh GV</small></div>' +
      '<div class="stat"><span>Lớp học</span><strong>' + st.classes.length + '</strong><small>' + st.classes.map((c) => c.name).join(', ') + '</small></div>' +
      '<div class="stat"><span>Bài chờ chấm</span><strong>' + pending.length + '</strong><small>toàn hệ thống</small></div>' +
      '</div>' +
      '<div class="split">' +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Lớp &amp; mã lớp</h3><a class="btn btn-sm" href="#/admin/classes">Quản lý</a></div>' +
        '<div class="table-wrap"><table><thead><tr><th>Lớp</th><th>Khối</th><th>Mã lớp</th><th>GV phụ trách</th><th>Sĩ số</th></tr></thead><tbody>' +
        st.classes.map((c) => {
          const t = S.userById(c.teacherId);
          return '<tr><td><b>' + esc(c.name) + '</b></td><td>' + c.grade + '</td><td><span class="code-pill">' + esc(c.code) + '</span></td>' +
            '<td>' + esc(t ? t.name + ' · ' + t.code : 'Chưa phân công') + '</td><td>' + S.studentsOfClass(c.id).length + '</td></tr>';
        }).join('') + '</tbody></table></div>') +
      U.card('<div class="row-between mb-16"><h3 class="card-title">Nhật ký hoạt động</h3><a class="btn btn-sm" href="#/admin/logs">Tất cả</a></div><div class="agenda">' + (logs || '<p class="small muted">Chưa có hoạt động.</p>') + '</div>') +
      '</div>' +
      '<div class="grid grid-3 mt-24">' +
      U.card('<p class="kicker">Quản lý</p><h3 class="card-title">Tài khoản</h3><p class="small muted mt-8">Tra cứu theo mã định danh, khoá/mở khoá, đặt lại mật khẩu, gán lớp.</p><a class="btn btn-sm mt-16" href="#/admin/users">Mở quản lý tài khoản</a>') +
      U.card('<p class="kicker">Nội dung</p><h3 class="card-title">Cấu hình 3 quyển</h3><p class="small muted mt-8">' + S.allLessons().length + ' bài học, ' + (S.lessonsOf(10).filter((l) => l.date).length + S.lessonsOf(11).filter((l) => l.date).length + S.lessonsOf(12).filter((l) => l.date).length) + ' mốc thời gian, 3 ngân hàng quiz.</p><a class="btn btn-sm mt-16" href="#/admin/content">Mở cấu hình nội dung</a>') +
      U.card('<p class="kicker">Hệ thống</p><h3 class="card-title">Thiết lập</h3><p class="small muted mt-8">Tên trường, năm học, mã kích hoạt giáo viên, đặt lại dữ liệu mẫu.</p><a class="btn btn-sm mt-16" href="#/admin/content">Mở thiết lập</a>') +
      '</div></div>';
    return { html, mount() {} };
  }

  function viewAdminUsers(params, user) {
    const st = S.state;
    const q = (params[0] || '').toLowerCase();
    const roleFilter = params[1] || 'all';
    let list = st.users.slice().sort((a, b) => a.role.localeCompare(b.role) || a.code.localeCompare(b.code));
    if (roleFilter !== 'all') list = list.filter((u) => u.role === roleFilter);
    if (q) list = list.filter((u) => (u.name + ' ' + u.email + ' ' + u.code).toLowerCase().includes(q));

    const rows = list.map((u) => {
      const cls = S.classById(u.classId);
      return '<tr><td><b>' + esc(u.name) + '</b><div class="small muted">' + esc(u.email) + '</div></td>' +
        '<td><span class="code-pill">' + esc(u.code) + '</span></td>' +
        '<td>' + U.badge(U.roleLabel[u.role], u.role === 'admin' ? 'danger' : u.role === 'teacher' ? 'info' : 'neutral') + '</td>' +
        '<td>' + esc(cls ? cls.name : (u.role === 'teacher' ? (S.classesOfTeacher(u.id).map((c) => c.name).join(', ') || '—') : '—')) + '</td>' +
        '<td>' + U.badge(u.status === 'active' ? 'Hoạt động' : 'Đã khoá', u.status === 'active' ? 'success' : 'danger') + '</td>' +
        '<td><div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '<button class="btn btn-sm" data-status="' + u.id + '">' + (u.status === 'active' ? 'Khoá' : 'Mở') + '</button>' +
        '<button class="btn btn-sm" data-reset="' + u.id + '">Mật khẩu</button>' +
        (u.role === 'student' ? '<button class="btn btn-sm" data-class="' + u.id + '">Gán lớp</button>' : '') +
        (u.role === 'admin' ? '' : '<button class="btn btn-sm" data-del="' + u.id + '">Xoá</button>') +
        '</div></td></tr>';
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Quản trị', 'Tài khoản & mã định danh',
      'Mỗi giáo viên, học sinh có một mã định danh riêng để đối chiếu hồ sơ. Tìm nhanh bằng mã, tên hoặc email.',
      U.badge(st.users.length + ' tài khoản', 'neutral')) +
      '<div class="tabs"><button class="tab ' + (roleFilter === 'all' ? 'active' : '') + '" data-role="all">Tất cả</button>' +
      '<button class="tab ' + (roleFilter === 'student' ? 'active' : '') + '" data-role="student">Học sinh</button>' +
      '<button class="tab ' + (roleFilter === 'teacher' ? 'active' : '') + '" data-role="teacher">Giáo viên</button>' +
      '<button class="tab ' + (roleFilter === 'admin' ? 'active' : '') + '" data-role="admin">Quản trị viên</button></div>' +
      '<div class="row-between mb-16"><input class="input" id="u-search" placeholder="Tìm theo mã định danh, họ tên, email…" value="' + esc(params[0] || '') + '" style="max-width:420px;margin:0">' +
      '<button class="btn btn-primary" id="u-new">Tạo tài khoản</button></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Họ tên</th><th>Mã định danh</th><th>Vai trò</th><th>Lớp</th><th>Trạng thái</th><th></th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="6" class="muted">Không tìm thấy tài khoản phù hợp.</td></tr>') + '</tbody></table></div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-role]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/admin/users/' + (params[0] || '') + '/' + b.dataset.role; }));
        const search = el.querySelector('#u-search');
        search.addEventListener('keydown', (e) => { if (e.key === 'Enter') location.hash = '#/admin/users/' + encodeURIComponent(search.value) + '/' + roleFilter; });

        el.querySelectorAll('[data-status]').forEach((b) => b.addEventListener('click', () => {
          const u = S.userById(b.dataset.status);
          S.setUserStatus(u.id, u.status === 'active' ? 'locked' : 'active');
          U.toast('Đã ' + (u.status === 'active' ? 'mở khoá' : 'khoá') + ' tài khoản ' + u.code + '.'); SV.render();
        }));
        el.querySelectorAll('[data-reset]').forEach((b) => b.addEventListener('click', () => {
          const u = S.userById(b.dataset.reset);
          U.openModal('Đặt lại mật khẩu · ' + u.code, '<label class="label">Mật khẩu mới</label><input class="input" id="np" value="123456">' +
            '<button class="btn btn-primary btn-block" id="np-save">Lưu</button>', (root, close) => {
            root.querySelector('#np-save').addEventListener('click', () => {
              S.resetPassword(u.id, root.querySelector('#np').value); U.toast('Đã đặt lại mật khẩu cho ' + u.code + '.'); close();
            });
          });
        }));
        el.querySelectorAll('[data-class]').forEach((b) => b.addEventListener('click', () => {
          const u = S.userById(b.dataset.class);
          U.openModal('Gán lớp · ' + u.code, '<label class="label">Lớp</label><select class="select" id="cl">' +
            S.state.classes.map((c) => '<option value="' + c.id + '" ' + (c.id === u.classId ? 'selected' : '') + '>' + esc(c.name) + ' · khối ' + c.grade + '</option>').join('') +
            '</select><button class="btn btn-primary btn-block" id="cl-save">Lưu</button>', (root, close) => {
            root.querySelector('#cl-save').addEventListener('click', () => {
              S.setUserClass(u.id, root.querySelector('#cl').value); U.toast('Đã cập nhật lớp cho ' + u.code + '.'); close(); SV.render();
            });
          });
        }));
        el.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
          const u = S.userById(b.dataset.del);
          const ok = await U.confirm({ title: 'Xoá tài khoản', message: 'Xoá tài khoản ' + u.code + ' · ' + u.name + ' (' + u.email + ')?',
            detail: 'Bài nộp, điểm quiz và tiến độ học của tài khoản này cũng bị xoá. Thao tác không thể hoàn tác.' });
          if (!ok) return;
          S.deleteUser(u.id); U.toast('Đã xoá tài khoản ' + u.code + '.'); SV.render();
        }));

        el.querySelector('#u-new').addEventListener('click', () => {
          U.openModal('Tạo tài khoản', '<label class="label">Họ tên</label><input class="input" id="n-name">' +
            '<label class="label">Email</label><input class="input" id="n-email" type="email">' +
            '<label class="label">Vai trò</label><select class="select" id="n-role"><option value="student">Học sinh</option><option value="teacher">Giáo viên</option><option value="admin">Quản trị viên</option></select>' +
            '<label class="label">Lớp (học sinh)</label><select class="select" id="n-class">' + S.state.classes.map((c) => '<option value="' + c.id + '">' + esc(c.name) + ' · khối ' + c.grade + '</option>').join('') + '</select>' +
            '<p class="hint">Mã định danh được cấp tự động theo vai trò và lớp.</p>' +
            '<button class="btn btn-primary btn-block" id="n-save">Tạo tài khoản</button>', (root, close) => {
            root.querySelector('#n-save').addEventListener('click', () => {
              const name = root.querySelector('#n-name').value, email = root.querySelector('#n-email').value;
              if (!name || !email) { U.toast('Nhập họ tên và email.', 'danger'); return; }
              const u = S.createUser({ name, email, role: root.querySelector('#n-role').value, classId: root.querySelector('#n-class').value });
              U.toast('Đã tạo ' + u.code + ' · mật khẩu mặc định 123456.'); close(); SV.render();
            });
          });
        });
      }
    };
  }

  function viewAdminClasses(params, user) {
    const st = S.state;
    const teachers = st.users.filter((u) => u.role === 'teacher');
    const rows = st.classes.map((c) => {
      const t = S.userById(c.teacherId);
      const n = S.studentsOfClass(c.id).length;
      return '<tr><td><b>' + esc(c.name) + '</b><div class="small muted">' + esc(c.room || '') + '</div></td><td>' + c.grade + '</td>' +
        '<td><span class="code-pill">' + esc(c.code) + '</span></td><td>' + esc(t ? t.name + ' · ' + t.code : '—') + '</td><td>' + n + '</td>' +
        '<td><div style="display:flex;gap:6px"><button class="btn btn-sm" data-copy="' + esc(c.code) + '">Chép mã</button>' +
        '<button class="btn btn-sm" data-assign="' + c.id + '">Phân công</button>' +
        '<button class="btn btn-sm" data-delc="' + c.id + '">Xoá</button></div></td></tr>';
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Quản trị', 'Lớp học & mã lớp', 'Mỗi lớp có một mã duy nhất để học sinh vào lớp; mã quyết định khối thư viện bài học của học sinh đó.') +
      '<div class="split"><div>' + U.card('<h3 class="card-title">Danh sách lớp</h3><div class="mt-16"><div class="table-wrap"><table><thead><tr><th>Lớp</th><th>Khối</th><th>Mã lớp</th><th>GV phụ trách</th><th>Sĩ số</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>') + '</div>' +
      U.card('<p class="kicker">Thêm lớp</p><h3 class="card-title">Lớp mới</h3>' +
        '<label class="label mt-16">Tên lớp</label><input class="input" id="ac-name" placeholder="10A3">' +
        '<label class="label">Khối</label><select class="select" id="ac-grade"><option value="10">10</option><option value="11">11</option><option value="12">12</option></select>' +
        '<label class="label">Mã lớp</label><input class="input" id="ac-code" placeholder="Để trống để tự sinh">' +
        '<label class="label">Giáo viên phụ trách</label><select class="select" id="ac-teacher"><option value="">Chưa phân công</option>' +
        teachers.map((t) => '<option value="' + t.id + '">' + esc(t.name) + ' · ' + t.code + '</option>').join('') + '</select>' +
        '<button class="btn btn-primary btn-block" id="ac-create">Tạo lớp</button>') +
      '</div></div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
          navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy); U.toast('Đã chép mã lớp.');
        }));
        el.querySelectorAll('[data-delc]').forEach((b) => b.addEventListener('click', async () => {
          const c = S.classById(b.dataset.delc);
          const n = S.studentsOfClass(c.id).length;
          const ok = await U.confirm({ title: 'Xoá lớp học', message: 'Xoá lớp ' + c.name + ' (khối ' + c.grade + ')?',
            detail: n ? n + ' học sinh sẽ bị gỡ khỏi lớp và mất quyền xem thư viện cho tới khi vào lớp khác.' : 'Lớp này chưa có học sinh.' });
          if (!ok) return;
          S.deleteClass(c.id); U.toast('Đã xoá lớp.'); SV.render();
        }));
        el.querySelectorAll('[data-assign]').forEach((b) => b.addEventListener('click', () => {
          const c = S.classById(b.dataset.assign);
          U.openModal('Phân công giáo viên · ' + c.name, '<label class="label">Giáo viên</label><select class="select" id="as-t">' +
            '<option value="">Chưa phân công</option>' + teachers.map((t) => '<option value="' + t.id + '" ' + (t.id === c.teacherId ? 'selected' : '') + '>' + esc(t.name) + ' · ' + t.code + '</option>').join('') +
            '</select><button class="btn btn-primary btn-block" id="as-save">Lưu</button>', (root, close) => {
            root.querySelector('#as-save').addEventListener('click', () => {
              c.teacherId = root.querySelector('#as-t').value || null;
              const t = S.userById(c.teacherId);
              if (t && !t.grades.includes(c.grade)) t.grades.push(c.grade);
              S.save(); U.toast('Đã phân công lớp ' + c.name + '.'); close(); SV.render();
            });
          });
        }));
        el.querySelector('#ac-create').addEventListener('click', () => {
          const name = el.querySelector('#ac-name').value;
          if (!name) { U.toast('Nhập tên lớp.', 'danger'); return; }
          const c = S.addClassAsAdmin({ name, grade: el.querySelector('#ac-grade').value, code: el.querySelector('#ac-code').value, teacherId: el.querySelector('#ac-teacher').value });
          U.toast('Đã tạo lớp ' + c.name + ' · mã ' + c.code + '.'); SV.render();
        });
      }
    };
  }

  function viewAdminContent(params, user) {
    const st = S.state;
    const hidden = st.hiddenLessons;

    const bookCards = SV.BOOKS.map((b) => {
      const lessons = b.chapters.flatMap((c) => c.lessons.map((l) => Object.assign({}, l, { chapterTitle: c.title })));
      const visible = lessons.filter((l) => hidden.indexOf(l.id) < 0).length;
      return U.card('<div class="row-between mb-8"><h3 class="card-title">' + esc(b.title) + '</h3>' + U.badge('Khối ' + b.grade, 'neutral') + '</div>' +
        '<p class="small muted">' + b.chapters.length + ' chương · ' + visible + '/' + lessons.length + ' bài đang hiển thị</p>' +
        '<div class="divider"></div>' +
        '<div class="admin-lesson-list">' + lessons.map((l) => {
          const isHidden = hidden.indexOf(l.id) >= 0;
          return '<div class="admin-lesson' + (isHidden ? ' off' : '') + '"><div><b>' + esc(l.t) + '</b><small>' + esc(l.chapterTitle) + '</small></div>' +
            (isHidden
              ? '<button class="btn btn-sm" data-restore-lesson="' + esc(l.id) + '">Khôi phục</button>'
              : '<button class="btn btn-sm" data-hide-lesson="' + esc(l.id) + '">Xoá</button>') + '</div>';
        }).join('') + '</div>' +
        '<a class="btn btn-sm mt-16" href="#/library/' + b.grade + '">Mở thư viện</a>', 'admin-book');
    }).join('');

    const quizCards = [10, 11, 12].map((g) => {
      const all = SV.QUIZ[g] || [];
      const del = st.quizDeleted[g] || [];
      return U.card('<div class="row-between mb-8"><h3 class="card-title">Quiz khối ' + g + '</h3>' + U.badge((all.length - del.length) + '/' + all.length + ' câu', 'neutral') + '</div>' +
        '<div class="admin-quiz-list">' + all.map((q, i) => {
          const isDel = del.indexOf(i) >= 0;
          return '<div class="admin-lesson' + (isDel ? ' off' : '') + '"><div><b>Câu ' + (i + 1) + '</b><small>' + esc(q.q) + '</small></div>' +
            (isDel ? '<button class="btn btn-sm" data-restore-quiz="' + g + ':' + i + '">Khôi phục</button>'
              : '<button class="btn btn-sm" data-del-quiz="' + g + ':' + i + '">Xoá</button>') + '</div>';
        }).join('') + '</div>');
    }).join('');

    const html = '<div class="wrap">' + U.pageHeader('Quản trị', 'Cấu hình nội dung & hệ thống',
      'Ẩn/xoá nội dung bài học, xoá câu hỏi quiz, chỉnh thiết lập trường và đặt lại dữ liệu mẫu. Mọi thao tác xoá đều phải xác nhận.',
      U.badge(hidden.length + ' bài đã ẩn', hidden.length ? 'warning' : 'success')) +
      '<div class="split"><div>' +
      '<div class="grid grid-2">' + bookCards + '</div>' +
      '<div class="mt-24">' + quizCards + '</div>' +
      '</div>' +
      U.card('<p class="kicker">Thiết lập</p><h3 class="card-title">Hệ thống</h3>' +
        '<label class="label mt-16">Tên trường</label><input class="input" id="s-school" value="' + esc(st.settings.school) + '">' +
        '<label class="label">Năm học</label><input class="input" id="s-year" value="' + esc(st.settings.year) + '">' +
        '<label class="label">Mã kích hoạt giáo viên</label><input class="input" id="s-invite" value="' + esc(st.settings.teacherInvite) + '">' +
        '<p class="hint">Mã này dùng ở luồng đăng ký giáo viên. Chỉ chia sẻ cho giáo viên do trường bổ nhiệm.</p>' +
        '<button class="btn btn-primary btn-block" id="s-save">Lưu thiết lập</button>' +
        '<div class="divider"></div><h4 style="font-family:var(--serif);font-size:16px;color:var(--ink)">Vùng nguy hiểm</h4>' +
        '<p class="small muted mt-8">Đặt lại sẽ xoá toàn bộ tài khoản, lớp, bài tập đã tạo và khôi phục dữ liệu mẫu ban đầu.</p>' +
        '<button class="btn btn-block mt-16" id="s-reset" style="border-color:var(--red);color:var(--red)">Đặt lại dữ liệu mẫu</button>' +
        '<div class="notice mt-16">ID định danh là 6 chữ số, cấp tự động cho mọi tài khoản mới.</div>' +
        '<div class="divider"></div><h4 style="font-family:var(--serif);font-size:16px;color:var(--ink)">Mục Khác</h4>' +
        '<p class="small muted mt-8">Trò chơi, tư liệu nhân vật và video do giáo viên tạo. Quản trị viên xem, sửa, xoá trực tiếp trong từng mục.</p>' +
        '<div class="row-between mt-8" style="gap:6px"><a class="btn btn-sm" href="#/games">Trò chơi</a><a class="btn btn-sm" href="#/materials">Tư liệu</a><a class="btn btn-sm" href="#/videos">Video</a></div>') +
      '</div></div>';

    return {
      html, mount(el) {
        el.querySelector('#s-save').addEventListener('click', () => {
          S.updateSettings({ school: el.querySelector('#s-school').value, year: el.querySelector('#s-year').value, teacherInvite: el.querySelector('#s-invite').value });
          U.toast('Đã lưu thiết lập hệ thống.');
        });
        el.querySelector('#s-reset').addEventListener('click', async () => {
          const ok = await U.confirm({ title: 'Đặt lại dữ liệu', message: 'Đặt lại toàn bộ hệ thống về dữ liệu mẫu ban đầu?',
            detail: 'Toàn bộ tài khoản, lớp, bài tập, tiến độ và nội dung đã ẩn sẽ bị xoá.', confirmLabel: 'Đặt lại' });
          if (!ok) return;
          S.reset(); U.toast('Đã khôi phục dữ liệu mẫu.'); location.hash = '#/login'; SV.render();
        });

        el.querySelectorAll('[data-hide-lesson]').forEach((b) => b.addEventListener('click', async () => {
          const l = S.lessonById(b.dataset.hideLesson);
          const ok = await U.confirm({ title: 'Xoá nội dung bài học', message: 'Xoá bài “' + (l ? l.t : '') + '” khỏi thư viện?',
            detail: 'Bài học sẽ biến mất khỏi thư viện của học sinh và khỏi trục thời gian. Có thể khôi phục lại sau.' });
          if (!ok) return;
          S.hideLesson(b.dataset.hideLesson); U.toast('Đã xoá nội dung bài học.'); SV.render();
        }));
        el.querySelectorAll('[data-restore-lesson]').forEach((b) => b.addEventListener('click', () => {
          S.restoreLesson(b.dataset.restoreLesson); U.toast('Đã khôi phục bài học.'); SV.render();
        }));
        el.querySelectorAll('[data-del-quiz]').forEach((b) => b.addEventListener('click', async () => {
          const [g, i] = b.dataset.delQuiz.split(':');
          const q = (SV.QUIZ[Number(g)] || [])[Number(i)];
          const ok = await U.confirm({ title: 'Xoá câu hỏi quiz', message: 'Xoá câu ' + (Number(i) + 1) + ' của khối ' + g + '?',
            detail: q ? q.q : 'Câu hỏi sẽ không còn xuất hiện trong lượt làm bài của học sinh.' });
          if (!ok) return;
          S.deleteQuizQuestion(Number(g), Number(i)); U.toast('Đã xoá câu hỏi quiz.'); SV.render();
        }));
        el.querySelectorAll('[data-restore-quiz]').forEach((b) => b.addEventListener('click', () => {
          const [g, i] = b.dataset.restoreQuiz.split(':');
          S.restoreQuizQuestion(Number(g), Number(i)); U.toast('Đã khôi phục câu hỏi.'); SV.render();
        }));
      }
    };
  }

  function viewAdminLogs(params, user) {
    const rows = S.state.logs.map((l) => '<tr><td>' + esc(U.fmtDateTime(l.at)) + '</td><td><span class="code-pill">' + esc(l.actor) + '</span></td><td>' + esc(l.action) + '</td><td class="small">' + esc(l.detail) + '</td></tr>').join('');
    const html = '<div class="wrap">' + U.pageHeader('Quản trị', 'Nhật ký hoạt động', 'Mọi thao tác quan trọng đều được ghi lại kèm mã định danh người thực hiện.') +
      '<div class="table-wrap"><table><thead><tr><th>Thời điểm</th><th>Người thực hiện</th><th>Hành động</th><th>Chi tiết</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4" class="muted">Chưa có hoạt động.</td></tr>') + '</tbody></table></div></div>';
    return { html, mount() {} };
  }

  SV.views.adminHome = viewAdminHome;
  SV.views.adminUsers = viewAdminUsers;
  SV.views.adminClasses = viewAdminClasses;
  SV.views.adminContent = viewAdminContent;
  SV.views.adminLogs = viewAdminLogs;
})();
