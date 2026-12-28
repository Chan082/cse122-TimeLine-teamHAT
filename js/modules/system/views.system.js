/* [SV3] Sử Việt — Trang hệ thống: Quên mật khẩu, Cài đặt, Thông báo, 403, 404.
   app.js (SV2) gọi các móc SV.system.route / notFound / forbidden / headerBell / menuItems. */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc, SYS = SV.system;
  const N = SYS.notifications, PW = SYS.password;
  const $ = (el, sel) => el.querySelector(sel);

  /* --------------------------- Khung giống trang đăng nhập -------------------- */
  function authShell(inner) {
    return '<div class="auth-page"><div class="auth-bg"></div><div class="auth-veil"></div><div class="auth-center">' +
      '<a class="auth-brand" href="#/"><span class="logo-mark">S</span><span><strong>Lịch Sử</strong><small>Sử Việt · THPT</small></span></a>' +
      '<div class="auth-card">' + inner + '</div>' +
      '<p class="auth-legal">Sử Việt · TimeLine học Lịch sử THPT · ' + esc(S.state.settings.year) + '</p></div></div>';
  }
  const errLine = (msg) => '<div class="error-line" role="alert">' + esc(msg) + '</div>';
  const showPassToggle = (id) => '<label class="check-inline"><input type="checkbox" data-show-pass="' + id + '"> Hiện mật khẩu</label>';
  function bindShowPass(root) {
    root.querySelectorAll('[data-show-pass]').forEach((cb) => cb.addEventListener('change', () => {
      cb.dataset.showPass.split(',').forEach((id) => { const f = root.querySelector('#' + id); if (f) f.type = cb.checked ? 'text' : 'password'; });
    }));
  }
  const onEnter = (els, fn) => els.forEach((i) => i && i.addEventListener('keydown', (e) => { if (e.key === 'Enter') fn(); }));

  /* ------------------------------ QUÊN MẬT KHẨU -------------------------------- */
  function viewForgot(params, user) {
    const html = authShell('<div id="fg-body"></div>');
    return {
      html, mount(el) {
        const body = $(el, '#fg-body');
        let lastId = '';   /* định danh đã nhập, để "Gửi lại mã" dùng lại */
        const step1 = (msg, prefill) => {
          body.innerHTML =
            '<h1 class="auth-title">Quên mật khẩu</h1>' +
            '<p class="auth-sub">Nhập email hoặc ID 6 số của tài khoản. Hệ thống sẽ cấp mã xác nhận để bạn đặt mật khẩu mới.</p>' +
            '<div id="fg-err">' + (msg ? errLine(msg) : '') + '</div>' +
            '<label class="label" for="fg-id">Email hoặc ID</label>' +
            '<input class="input" id="fg-id" placeholder="email@truong.edu.vn hoặc 610001" autocomplete="username" value="' + esc(prefill || '') + '">' +
            '<button class="btn btn-primary btn-block mt-24" id="fg-send">Gửi mã xác nhận</button>' +
            '<div class="auth-foot">Đã nhớ mật khẩu? <a href="#/login">Đăng nhập</a></div>';
          const go = () => {
            lastId = $(body, '#fg-id').value;
            const r = PW.requestReset(lastId);
            if (r.error) { $(body, '#fg-err').innerHTML = errLine(r.error); $(body, '#fg-id').focus(); return; }
            step2(r, '');
          };
          $(body, '#fg-send').addEventListener('click', go);
          onEnter([$(body, '#fg-id')], go);
          $(body, '#fg-id').focus();
        };
        const step2 = (info, msg) => {
          body.innerHTML =
            '<h1 class="auth-title">Đặt mật khẩu mới</h1>' +
            '<p class="auth-sub">Xin chào ' + esc(info.name) + (info.email ? ' (' + esc(info.email) + ')' : '') + '. Nhập mã xác nhận và mật khẩu mới.</p>' +
            '<div class="notice" id="fg-demo"><b>Bản demo không gửi email thật.</b> Mã xác nhận của bạn: <b class="code-demo">' + esc(info.code) + '</b> · hiệu lực ' + info.minutes + ' phút.</div>' +
            '<div id="fg-err" class="mt-16">' + (msg ? errLine(msg) : '') + '</div>' +
            '<label class="label" for="fg-code">Mã xác nhận (6 số)</label><input class="input" id="fg-code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="••••••">' +
            '<label class="label" for="fg-p1">Mật khẩu mới</label><input class="input" id="fg-p1" type="password" autocomplete="new-password" placeholder="Tối thiểu ' + SYS.MIN_PASS + ' ký tự">' +
            '<label class="label" for="fg-p2">Nhập lại mật khẩu mới</label><input class="input" id="fg-p2" type="password" autocomplete="new-password" placeholder="Nhập lại">' +
            showPassToggle('fg-p1,fg-p2') +
            '<button class="btn btn-primary btn-block mt-24" id="fg-ok">Đổi mật khẩu</button>' +
            '<div class="auth-foot"><button class="link-btn" id="fg-again" type="button">Gửi lại mã</button> · <a href="#/login">Quay lại đăng nhập</a></div>';
          bindShowPass(body);
          const go = () => {
            const r = PW.confirmReset($(body, '#fg-code').value, $(body, '#fg-p1').value, $(body, '#fg-p2').value);
            if (r.expired) { step1(r.error); return; }
            if (r.error) { $(body, '#fg-err').innerHTML = errLine(r.error); return; }
            step3(r.user);
          };
          $(body, '#fg-ok').addEventListener('click', go);
          onEnter(['#fg-code', '#fg-p1', '#fg-p2'].map((s) => $(body, s)), go);
          $(body, '#fg-again').addEventListener('click', () => {
            const r = PW.requestReset(lastId);
            if (r.error) { step1(r.error, lastId); return; }
            step2(r, ''); U.toast('Đã cấp mã mới.');
          });
          $(body, '#fg-code').focus();
        };
        const step3 = (u) => {
          body.innerHTML =
            '<h1 class="auth-title">Đã đổi mật khẩu</h1>' +
            '<p class="auth-sub">Mật khẩu của <b>' + esc(u.name) + '</b> đã được cập nhật. Hãy đăng nhập bằng mật khẩu mới.</p>' +
            '<a class="btn btn-primary btn-block mt-24" href="#/login">Đến trang đăng nhập</a>';
        };
        step1('');
        window.addEventListener('hashchange', () => PW.cancelReset(), { once: true });
      }
    };
  }

  /* --------------------------------- CÀI ĐẶT ----------------------------------- */
  const sw = (id, on, label, hint) =>
    '<label class="switch-row" for="' + id + '"><span><b>' + esc(label) + '</b>' + (hint ? '<small>' + esc(hint) + '</small>' : '') + '</span>' +
    '<input type="checkbox" role="switch" class="switch" id="' + id + '"' + (on ? ' checked' : '') + '></label>';

  function viewSettings(params, user) {
    const cls = user.classId ? S.classById(user.classId) : null;
    const theme = SYS.currentTheme(), reduced = SYS.device().motion === 'reduced';
    const hasNotif = SYS.typesOf(user.role).length > 0;
    const prefs = SYS.prefsOf(user);
    const SECTIONS = [['account', 'Tài khoản', '' + SV.icon('user') + ''], ['appearance', 'Giao diện', SV.icon('palette')]]
      .concat(hasNotif ? [['notifications', 'Thông báo', SV.icon('bell')]] : [])
      .concat([['password', 'Mật khẩu', SV.icon('key-round')]]);
    const want = params && params[0];
    const cur = SECTIONS.some((x) => x[0] === want) ? want : 'account';
    const info = [['Họ và tên', user.name], ['Email', user.email], ['ID', user.code], ['Vai trò', U.roleLabel[user.role]]];
    if (cls) info.push(['Lớp', cls.name]);

    const panels = {
      account:
        '<section class="card sys-card"><h2>Tài khoản</h2><dl class="kv">' + info.map((r) => '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1] || '—') + '</dd>').join('') + '</dl>' +
        '<div class="sys-actions"><a class="btn btn-sm" href="#/profile">Xem hồ sơ</a><button class="btn btn-sm" id="st-logout">Đăng xuất</button></div></section>',
      appearance:
        '<section class="card sys-card"><h2>Giao diện</h2>' +
        '<p class="sys-hint" id="theme-lbl">Nền màn hình (áp dụng ngay trên thiết bị này)</p>' +
        '<div class="segmented" role="group" aria-labelledby="theme-lbl">' +
        '<button type="button" data-theme-set="light" aria-pressed="' + (theme === 'light') + '">' + SV.icon('sun') + ' Sáng</button>' +
        '<button type="button" data-theme-set="dark" aria-pressed="' + (theme === 'dark') + '">' + SV.icon('moon') + ' Tối</button></div>' +
        sw('st-motion', reduced, 'Giảm hiệu ứng chuyển động', 'Tắt hiệu ứng trượt, mờ dần; hữu ích nếu bạn dễ chóng mặt.') + '</section>',
      notifications:
        '<section class="card sys-card"><h2>Thông báo</h2><p class="sys-hint">Chọn loại thông báo hiện trong chuông và trang Thông báo.</p>' +
        SYS.typesOf(user.role).map((t) => sw('np-' + t, prefs[t] !== false, SYS.TYPES[t].label, '')).join('') +
        '<div class="sys-actions"><a class="btn btn-sm" href="#/notifications">Mở trang Thông báo</a></div></section>',
      password:
        '<section class="card sys-card"><h2>Đổi mật khẩu</h2><div id="pw-msg"></div>' +
        '<label class="label" for="pw-cur">Mật khẩu hiện tại</label><input class="input" id="pw-cur" type="password" autocomplete="current-password">' +
        '<label class="label" for="pw-new">Mật khẩu mới</label><input class="input" id="pw-new" type="password" autocomplete="new-password" placeholder="Tối thiểu ' + SYS.MIN_PASS + ' ký tự">' +
        '<label class="label" for="pw-new2">Nhập lại mật khẩu mới</label><input class="input" id="pw-new2" type="password" autocomplete="new-password">' +
        showPassToggle('pw-cur,pw-new,pw-new2') +
        '<div class="sys-actions mt-16"><button class="btn btn-primary" id="pw-save">Cập nhật mật khẩu</button></div>' +
        '<div class="sys-sep"><b>Quên mật khẩu hiện tại?</b><p class="sys-hint">Bạn có thể đặt lại bằng mã xác nhận gửi theo email hoặc ID.</p><a class="btn btn-sm" href="#/forgot">Quên mật khẩu</a></div></section>'
    };
    const menu = '<nav class="card set-menu" aria-label="Mục cài đặt"><p class="set-menu-title">Cài đặt</p>' +
      SECTIONS.map((x) => '<a href="#/settings/' + x[0] + '" class="set-menu-item' + (x[0] === cur ? ' active' : '') + '"' + (x[0] === cur ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + x[2] + '</span>' + x[1] + '</a>').join('') + '</nav>';
    const html =
      '<div class="wrap">' +
      U.pageHeader('Cài đặt', 'Cài đặt tài khoản', 'Tài khoản, giao diện' + (hasNotif ? ', thông báo' : '') + ' và mật khẩu. Chọn mục ở menu bên phải.') +
      '<div class="set-layout"><div class="set-main">' + panels[cur] + '</div>' + menu + '</div></div>';

    return {
      html, mount(el) {
        const on = (sel, ev, fn) => { const x = $(el, sel); if (x) x.addEventListener(ev, fn); return x; };
        el.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => {
          SYS.setTheme(b.dataset.themeSet);
          el.querySelectorAll('[data-theme-set]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        }));
        on('#st-motion', 'change', (e) => SYS.setMotion(e.target.checked));
        SYS.typesOf(user.role).forEach((t) => on('#np-' + t, 'change', (e) => { SYS.setPref(user, t, e.target.checked); U.toast('Đã lưu tùy chọn thông báo.'); }));
        bindShowPass(el);
        const save = () => {
          const r = PW.changePassword(user, $(el, '#pw-cur').value, $(el, '#pw-new').value, $(el, '#pw-new2').value);
          const box = $(el, '#pw-msg');
          if (r.error) { box.innerHTML = errLine(r.error); return; }
          box.innerHTML = ''; ['#pw-cur', '#pw-new', '#pw-new2'].forEach((q) => { $(el, q).value = ''; });
          U.toast('Đã đổi mật khẩu.');
        };
        on('#pw-save', 'click', save);
        if ($(el, '#pw-cur')) onEnter(['#pw-cur', '#pw-new', '#pw-new2'].map((q) => $(el, q)), save);
        on('#st-logout', 'click', () => { S.logout(); U.toast('Đã đăng xuất.'); location.hash = '#/'; SV.render(); });
      }
    };
  }

  /* -------------------------------- THÔNG BÁO ---------------------------------- */
  function viewNotifications(params, user) {
    const filter = params && params[0] === 'unread' ? 'unread' : 'all';
    const all = N.list(user), unread = all.filter((n) => n.unread);
    const shown = filter === 'unread' ? unread : all;
    const item = (n) =>
      '<li class="notif' + (n.unread ? ' unread' : '') + '" data-id="' + esc(n.id) + '">' +
      '<span class="notif-ic" aria-hidden="true">' + SYS.TYPES[n.type].icon + '</span>' +
      '<div class="notif-main"><p class="notif-title">' + (n.unread ? '<span class="notif-dot" aria-label="Chưa đọc"></span>' : '') + esc(n.title) + '</p>' +
      '<p class="notif-text">' + esc(n.text) + '</p>' +
      '<p class="notif-meta">' + esc(SYS.TYPES[n.type].label) + (n.at ? ' · ' + esc(N.ago(n.at)) : '') + '</p></div>' +
      '<div class="notif-actions"><button class="btn btn-sm" data-open="' + esc(n.href) + '">Mở</button>' +
      (n.unread ? '<button class="btn btn-sm" data-read>Đã đọc</button>' : '') +
      '<button class="btn btn-sm btn-ghost-danger" data-del>Xóa</button></div></li>';
    const extra = '<button class="btn btn-sm" id="nt-readall"' + (unread.length ? '' : ' disabled') + '>Đánh dấu tất cả đã đọc</button>' +
      '<button class="btn btn-sm btn-ghost-danger" id="nt-delall"' + (all.length ? '' : ' disabled') + '>Xóa tất cả</button>';
    const html = '<div class="wrap">' +
      U.pageHeader('Thông báo', 'Trung tâm thông báo', unread.length ? 'Bạn có ' + unread.length + ' thông báo chưa đọc.' : 'Bạn đã đọc hết thông báo.', extra) +
      '<div class="tabs" role="tablist">' +
      '<button class="tab' + (filter === 'all' ? ' active' : '') + '" role="tab" aria-selected="' + (filter === 'all') + '" data-nav="#/notifications">Tất cả (' + all.length + ')</button>' +
      '<button class="tab' + (filter === 'unread' ? ' active' : '') + '" role="tab" aria-selected="' + (filter === 'unread') + '" data-nav="#/notifications/unread">Chưa đọc (' + unread.length + ')</button></div>' +
      (shown.length ? '<ul class="notif-list">' + shown.map(item).join('') + '</ul>'
        : U.empty(filter === 'unread' ? 'Không còn thông báo chưa đọc' : 'Chưa có thông báo nào', 'Thông báo mới sẽ xuất hiện ở đây khi có bài tập, điểm số hoặc hoạt động liên quan đến bạn.',
          '<a class="btn btn-sm" href="#/settings">Tùy chọn thông báo</a>')) +
      '</div>';

    return {
      html, mount(el) {
        const byId = (li) => li.dataset.id;
        el.querySelectorAll('.notif').forEach((li) => {
          const id = byId(li);
          const open = $(li, '[data-open]');
          if (open) open.addEventListener('click', () => { N.markRead(user, id); location.hash = open.dataset.open; });
          const rd = $(li, '[data-read]');
          if (rd) rd.addEventListener('click', () => { N.markRead(user, id); SV.render(); });
          $(li, '[data-del]').addEventListener('click', async () => {
            const ok = await U.confirm({ title: 'Xóa thông báo', message: 'Xóa thông báo này khỏi danh sách của bạn?', confirmLabel: 'Xóa' });
            if (ok) { N.hide(user, id); SV.render(); U.toast('Đã xóa thông báo.'); }
          });
        });
        const ra = $(el, '#nt-readall');
        if (ra) ra.addEventListener('click', () => { N.markAllRead(user); SV.render(); U.toast('Đã đánh dấu tất cả là đã đọc.'); });
        const da = $(el, '#nt-delall');
        if (da) da.addEventListener('click', async () => {
          const ok = await U.confirm({ title: 'Xóa tất cả thông báo', message: 'Xóa toàn bộ ' + all.length + ' thông báo khỏi danh sách của bạn?', detail: 'Thông báo được tạo từ dữ liệu bài tập, điểm số… nên dữ liệu gốc không bị ảnh hưởng.', confirmLabel: 'Xóa tất cả' });
          if (ok) { N.hideAll(user); SV.render(); U.toast('Đã xóa thông báo.'); }
        });
      }
    };
  }

  /* ------------------------------- 403 / 404 ----------------------------------- */
  const pathOf = () => decodeURIComponent((location.hash || '#/').replace(/^#/, '') || '/');
  function errorPage(code, title, desc, actions, tips) {
    return '<div class="wrap"><section class="err-page" aria-labelledby="err-h"><p class="err-code" aria-hidden="true">' + code + '</p>' +
      '<h1 id="err-h">' + esc(title) + '</h1><p class="err-desc">' + desc + '</p>' +
      (tips ? '<div class="err-tips">' + tips + '</div>' : '') +
      '<div class="err-actions">' + actions + '</div></section></div>';
  }
  function backBtn() { return '<button class="btn" data-back>Quay lại</button>'; }
  function bindBack(el) { const b = $(el, '[data-back]'); if (b) b.addEventListener('click', () => { if (history.length > 1) history.back(); else location.hash = '#/'; }); }

  function view403(params, user) {
    const home = SV.homePath(user), role = user ? U.roleLabel[user.role] : 'Khách';
    const html = errorPage('403', 'Bạn không có quyền vào trang này',
      'Vai trò <b>' + esc(role) + '</b> không được phép truy cập <code>' + esc(pathOf()) + '</code>. Nếu bạn nghĩ đây là nhầm lẫn, hãy liên hệ quản trị viên.',
      '<a class="btn btn-primary" href="' + home + '">Về trang của tôi</a><a class="btn" href="#/guide">Xem phân quyền</a>' + backBtn());
    return { html, mount: bindBack };
  }
  function view404(params, user) {
    const links = user
      ? [[SV.homePath(user), 'Trang chính của bạn'], ['#/library', 'Thư viện bài học'], ['#/timeline', 'Dòng thời gian'], ['#/more', 'Khác']]
      : [['#/', 'Trang chủ'], ['#/library', 'Thư viện bài học'], ['#/timeline', 'Dòng thời gian'], ['#/login', 'Đăng nhập']];
    const html = errorPage('404', 'Không tìm thấy trang',
      'Đường dẫn <code>' + esc(pathOf()) + '</code> không tồn tại hoặc đã được chuyển đi.',
      '<a class="btn btn-primary" href="#/">Về trang chủ</a>' + backBtn(),
      '<p>Có thể bạn đang tìm:</p><ul>' + links.map((l) => '<li><a href="' + l[0] + '">' + esc(l[1]) + '</a></li>').join('') + '</ul>');
    return { html, mount: bindBack };
  }

  /* --------------------------- Móc cho app.js (SV2) ---------------------------- */
  const ROUTES = {
    forgot: { fn: viewForgot, id: 'forgot', bare: true },
    settings: { fn: viewSettings, id: 'settings' },
    notifications: { fn: viewNotifications, id: 'notifications' },
    403: { fn: view403, id: '403' },
    404: { fn: view404, id: '404' }
  };
  /* Quyền vào các trang hệ thống (khách phải đăng nhập mới vào được Cài đặt / Thông báo) */
  const GUARD = { settings: ['student', 'teacher', 'admin'], notifications: ['student', 'teacher', 'admin'] };

  Object.assign(SYS, {
    GUARD,
    route(parts) { const r = ROUTES[parts[0]]; return r ? { fn: r.fn, params: parts.slice(1), id: r.id, bare: !!r.bare } : null; },
    notFound() { return { fn: view404, params: [], id: '404' }; },
    forbidden() { return { fn: view403, params: [], id: '403' }; },
    headerBell(user) {
      if (!user) return '';
      const n = N.unreadCount(user);
      return '<button class="icon-btn bell" data-nav="#/notifications" title="Thông báo" aria-label="Thông báo' + (n ? ', ' + n + ' chưa đọc' : '') + '">' + SV.icon('bell') + '' +
        (n ? '<span class="bell-dot" aria-hidden="true">' + (n > 9 ? '9+' : n) + '</span>' : '') + '</button>';
    },
    menuItems(user) {
      if (!user) return '';
      const n = N.unreadCount(user);
      return '<button class="user-menu-item" data-nav="#/notifications" role="menuitem"><span class="mi">' + SV.icon('bell') + '</span><span>Thông báo' + (n ? ' (' + n + ')' : '') + '</span></button>' +
        (user.role === 'teacher' && SV.grants ? ('<button class="user-menu-item" data-nav="#/teacher/access" role="menuitem"><span class="mi">'+SV.icon('lock-open')+'</span><span>Yêu cầu xem bài') + (SV.grants.pendingFor(user).length ? ' (' + SV.grants.pendingFor(user).length + ')' : '') + '</span></button>' : '') +
        ('<button class="user-menu-item" data-nav="#/settings" role="menuitem"><span class="mi">'+SV.icon('settings')+'</span><span>Cài đặt</span></button>');
    }
  });

  /* Thêm liên kết "Quên mật khẩu?" vào trang đăng nhập (file views.public.js của SV1 giữ nguyên) */
  const loginOrig = SV.views.login;
  if (typeof loginOrig === 'function') {
    SV.views.login = function (params, user) {
      const v = loginOrig(params, user);
      if (v && typeof v.html === 'string' && v.html.indexOf('href="#/forgot"') < 0) {
        v.html = v.html.replace(/(id="lg-pass"[^>]*>)/, '$1<div class="auth-forgot"><a href="#/forgot">Quên mật khẩu?</a></div>');
      }
      return v;
    };
  }
})();
