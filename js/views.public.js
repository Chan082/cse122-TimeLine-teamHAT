/* Sử Việt — trang công khai: trang chủ, đăng nhập, đăng ký */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  const FEATURED = ['10.5.1', '11.1.3', '11.6.4', '12.3.3', '12.4.3', '12.6.1'];

  function viewHome(params, user) {
    const featured = FEATURED.map((id) => S.lessonById(id)).filter(Boolean);
    const rail = featured.map((l) =>
      '<button class="rail-card" data-go="#/library/' + l.grade + '/' + l.id + '">' +
      '<span class="rail-year">' + esc(SV.flow.fmtYear(l.date)) + '</span>' +
      '<h4>' + esc(l.t) + '</h4><p>' + esc(l.pl) + '</p></button>').join('');

    const html = '<section class="hero"><div class="wrap"><div class="hero-inner">' +
      '<div><span class="kicker">Sử Việt · TimeLine học Lịch sử THPT</span>' +
      '<h1>Học lịch sử bằng <em>dòng chảy</em> và <em>nhân quả</em></h1>' +
      '<p class="hero-lead">Trục thời gian tương tác và mindmap nhân quả nằm trong một màn hình: chạm vào một mốc là thấy ngay nguyên nhân phía trước, kết quả phía sau, cùng diễn biến, địa điểm và ý nghĩa. Nội dung đầy đủ 3 quyển Lịch sử 10, 11, 12, chia đúng theo lớp học.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/register">Tạo tài khoản</a><a class="btn" href="#/library">Xem thư viện bài học</a><a class="btn btn-ghost" href="#/flow">Dòng chảy lịch sử</a></div>' +
      '<div class="hero-stats"><div class="hero-stat"><strong>3</strong><span>Quyển 10 · 11 · 12</span></div>' +
      '<div class="hero-stat"><strong>' + S.allLessons().length + '</strong><span>Bài học đầy đủ</span></div>' +
      '<div class="hero-stat"><strong>4</strong><span>Vai trò phân quyền</span></div>' +
      '<div class="hero-stat"><strong>6</strong><span>Số của mỗi ID định danh</span></div></div></div>' +
      '<figure class="hero-art"><img src="assets/dien-bien-phu.png" alt="Minh họa chiến dịch Điện Biên Phủ 1954">' +
      '<figcaption><strong>Điện Biên Phủ, 7/5/1954</strong>55 ngày đêm, 3 đợt tiến công, kết thúc 9 năm kháng chiến chống Pháp.</figcaption></figure>' +
      '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="section-head"><div>' +
      '<span class="kicker">Mốc nổi bật</span><h2 class="section-title">Sáu mốc neo của chương trình</h2>' +
      '<p class="section-desc">Mỗi mốc mở ra một chuỗi nhân quả riêng. Bấm để xem bài học đầy đủ.</p></div>' +
      '<a class="btn btn-ghost" href="#/flow">Xem toàn bộ dòng chảy →</a></div>' +
      '<div class="rail">' + rail + '</div></div></section>' +

      '<section class="section"><div class="wrap"><div class="grid grid-2" style="align-items:start">' +
      U.card('<span class="kicker">Bắt đầu</span><h2 class="section-title" style="font-size:30px">Một tài khoản, đúng một vai</h2>' +
        '<p class="muted mt-8" style="font-size:13.5px;line-height:1.85">Đăng nhập bằng email hoặc ID 6 số. Học sinh vào lớp bằng mã lớp do giáo viên cấp; giáo viên đăng ký bằng mã kích hoạt của trường; quản trị viên dùng tài khoản do nhà trường cấp.</p>' +
        '<div class="row-between mt-24"><a class="btn btn-primary" href="#/login">Đăng nhập</a><a class="btn" href="#/register">Đăng ký</a></div>') +
      U.card('<span class="kicker">Tài khoản demo</span><p class="small muted mb-8">Mật khẩu chung <b>123456</b>. Bấm để đăng nhập nhanh.</p>' +
        '<div class="demo-list">' +
        '<button class="demo-item" data-demo="minhanh@suviet.edu.vn"><span>🎒</span><span><strong>Học sinh · Nguyễn Minh Anh</strong><small>minhanh@suviet.edu.vn · lớp 12A1</small></span></button>' +
        '<button class="demo-item" data-demo="huong.nguyen@suviet.edu.vn"><span>📚</span><span><strong>Giáo viên · Nguyễn Thu Hương</strong><small>huong.nguyen@suviet.edu.vn · 10A2, 11A7</small></span></button>' +
        '<button class="demo-item" data-demo="admin@suviet.edu.vn"><span>🛡️</span><span><strong>Quản trị viên · Trần Hoài An</strong><small>admin@suviet.edu.vn</small></span></button>' +
        '</div>') +
      '</div></div></section>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { location.hash = b.dataset.go; }));
        el.querySelectorAll('[data-demo]').forEach((b) => b.addEventListener('click', () => {
          const r = S.login(b.dataset.demo, '123456');
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Xin chào ' + r.user.name + '!'); location.hash = SV.homePath(r.user);
        }));
      }
    };
  }

  /* --------------------------- KHUNG XÁC THỰC ---------------------------- */
  function authShell(inner) {
    return '<div class="auth-page">' +
      '<div class="auth-bg"></div><div class="auth-veil"></div>' +
      '<div class="auth-center">' +
      '<a class="auth-brand" href="#/"><span class="logo-mark">S</span><span><strong>Lịch Sử</strong><small>Sử Việt · THPT</small></span></a>' +
      '<div class="auth-card">' + inner + '</div>' +
      '<p class="auth-legal">Sử Việt · TimeLine học Lịch sử THPT · ' + esc(S.state.settings.year) + '</p>' +
      '</div></div>';
  }

  function authDemo() {
    const picks = ['student', 'teacher', 'admin'].map((r) => S.state.users.find((u) => u.role === r)).filter(Boolean);
    if (!picks.length) return '';
    return '<div class="auth-demo"><p>Đăng nhập nhanh bản demo · mật khẩu 123456</p>' + picks.map((u) =>
      '<button type="button" class="auth-demo-item" data-fill="' + esc(u.email) + '"><b>' + U.roleLabel[u.role] + ' · ' + esc(u.name) + '</b><span>' + esc(u.email) + ' · ID ' + esc(u.code) + '</span></button>').join('') + '</div>';
  }

  /* ------------------------------ ĐĂNG NHẬP ----------------------------- */
  function viewLogin(params, user) {
    const html = authShell(
      '<h1 class="auth-title">Đăng nhập</h1>' +
      '<p class="auth-sub">Dùng email hoặc ID 6 số của bạn. Hệ thống tự nhận diện vai trò: quản trị viên, giáo viên hoặc học sinh.</p>' +
      '<div id="auth-err"></div>' +
      '<label class="label">Email hoặc ID</label><input class="input" id="lg-id" placeholder="email@truong.edu.vn hoặc 610001" autocomplete="username">' +
      '<label class="label">Mật khẩu</label><input class="input" id="lg-pass" type="password" placeholder="••••••" autocomplete="current-password">' +
      '<button class="btn btn-primary btn-block mt-24" id="lg-submit">Đăng nhập</button>' +
      '<div class="auth-foot">Nếu chưa có tài khoản? <a href="#/register">Đăng ký</a></div>' +
      authDemo()
    );

    return {
      html, mount(el) {
        const err = el.querySelector('#auth-err');
        const submit = () => {
          const id = el.querySelector('#lg-id').value, pass = el.querySelector('#lg-pass').value;
          const r = S.login(id, pass);
          if (r.error) { err.innerHTML = '<div class="error-line">' + esc(r.error) + '</div>'; return; }
          U.toast('Xin chào ' + r.user.name + '!');
          location.hash = SV.homePath(r.user);
        };
        el.querySelector('#lg-submit').addEventListener('click', submit);
        el.querySelectorAll('#lg-id, #lg-pass').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); }));
        el.querySelectorAll('[data-fill]').forEach((b) => b.addEventListener('click', () => {
          const r = S.login(b.dataset.fill, '123456');
          if (r.error) { err.innerHTML = '<div class="error-line">' + esc(r.error) + '</div>'; return; }
          U.toast('Xin chào ' + r.user.name + '!');
          location.hash = SV.homePath(r.user);
        }));
      }
    };
  }

  /* ------------------------------ ĐĂNG KÝ ------------------------------- */
  function viewRegister(params, user) {
    const classes = S.state.classes;
    const html = authShell(
      '<h1 class="auth-title">Đăng ký</h1>' +
      '<p class="auth-sub">Học sinh nhập mã lớp, giáo viên nhập mã kích hoạt của trường. Hệ thống tự nhận diện vai trò, bạn không cần chọn.</p>' +
      '<div id="auth-err"></div>' +
      '<label class="label">Họ và tên</label><input class="input" id="rg-name" placeholder="Nguyễn Văn A">' +
      '<label class="label">Email</label><input class="input" id="rg-email" type="email" placeholder="email@truong.edu.vn" autocomplete="email">' +
      '<label class="label">Mật khẩu</label><input class="input" id="rg-pass" type="password" placeholder="Tối thiểu 6 ký tự" autocomplete="new-password">' +
      '<label class="label">Mã lớp hoặc mã kích hoạt</label><input class="input" id="rg-code" placeholder="12A1-SV26" style="text-transform:uppercase">' +
      '<p class="hint">Học sinh: mã lớp do giáo viên cấp (mã lớp quyết định khối thư viện). Giáo viên: mã kích hoạt của trường. Quản trị viên không tự đăng ký.</p>' +
      '<button class="btn btn-primary btn-block mt-8" id="rg-submit">Tạo tài khoản</button>' +
      '<div class="auth-foot">Nếu đã có tài khoản? <a href="#/login">Đăng nhập</a></div>' +
      '<details class="auth-more"><summary>Mã lớp đang mở</summary><p>' + classes.map((c) => esc(c.name) + ' → <b>' + esc(c.code) + '</b>').join(' · ') + '</p>' +
      '<p>Mã kích hoạt giáo viên (demo): <b>' + esc(S.state.settings.teacherInvite) + '</b></p></details>'
    );

    return {
      html, mount(el) {
        const err = el.querySelector('#auth-err');
        const submit = () => {
          const r = S.register({
            name: el.querySelector('#rg-name').value,
            email: el.querySelector('#rg-email').value,
            password: el.querySelector('#rg-pass').value,
            code: el.querySelector('#rg-code').value
          });
          if (r.error) { err.innerHTML = '<div class="error-line">' + esc(r.error) + '</div>'; return; }
          S.login(r.user.email, el.querySelector('#rg-pass').value);
          U.toast('Đã tạo tài khoản ' + U.roleLabel[r.role] + ' · ID ' + r.user.code + '.');
          location.hash = SV.homePath(r.user);
        };
        el.querySelector('#rg-submit').addEventListener('click', submit);
        el.querySelectorAll('#rg-name, #rg-email, #rg-pass, #rg-code').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); }));
      }
    };
  }

  SV.views.home = viewHome;
  SV.views.login = viewLogin;
  SV.views.register = viewRegister;
})();
