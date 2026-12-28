if (!location.hash && document.body.dataset.route) history.replaceState(null, '', location.pathname + document.body.dataset.route);
/* Sử Việt — bộ định tuyến & khung ứng dụng */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  SV.homePath = function (user) {
    if (!user) return '#/';
    if (user.role === 'admin') return '#/admin';
    if (user.role === 'teacher') return '#/teacher';
    return '#/overview';
  };

  const NAV = {
    guest: [['#/', 'Trang chủ'], ['#/library', 'Thư viện bài học'], ['#/timeline', 'Dòng thời gian'], ['#/more', 'Khác']],
    student: [['#/overview', 'Tổng quan'], ['#/library', 'Thư viện bài học'], ['#/timeline', 'Dòng thời gian'], ['#/topics', 'Thảo luận'], ['#/more', 'Khác'], ['#/tasks', 'Bài tập của tôi']],
    teacher: [['#/teacher', 'Tổng quan'], ['#/teacher/classes', 'Lớp học'], ['#/library', 'Thư viện 3 khối'], ['#/timeline', 'Dòng thời gian'], ['#/teacher/assignments', 'Bài tập học sinh'], ['#/manage', 'Quản lý nội dung'], ['#/more', 'Khác']],
    admin: [['#/admin', 'Tổng quan'], ['#/admin/users', 'Tài khoản'], ['#/admin/classes', 'Lớp & mã lớp'], ['#/admin/content', 'Nội dung'], ['#/teacher/assignments', 'Bài tập'], ['#/admin/logs', 'Nhật ký'], ['#/more', 'Khác']]
  };
  /* Trang con được tô sáng ở mục menu nào */
  const NAV_OF = { games: 'more', simulations: 'more', 'timeline-game': 'more', videos: 'more', materials: 'more', figures: 'more', paintings: 'library', 'teacher/class': 'teacher/classes', 'teacher/flow': 'teacher', 'teacher/access': 'teacher' };

  /* Đường dẫn cũ chuyển sang mục Khác */
  const ALIAS = { materials: '#/more/documents', figures: '#/more/figures' };

  /* "Dòng thời gian" trên menu nay là Dòng lịch sử đối chiếu; đường dẫn cũ #/flow/... đổi sang #/timeline/<năm> */
  function legacyRedirect(parts) {
    if (parts[0] === 'flow') {
      const l = parts[2] ? S.lessonById(parts[2]) : null;
      const y = l && l.date ? S.parseYear(l.date) : null;
      return '#/timeline' + (y != null ? '/' + y : '');
    }
    if (parts[0] === 'more' && parts[1] === 'timeline') return '#/timeline' + (parts[2] ? '/' + parts[2] : '');
    if (parts[0] === 'story') return '#/more';
    return null;
  }

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/').filter((x) => x !== '');
    return parts.length ? parts : [''];
  }

  const GUARD = {
    overview: ['student'], profile: ['student', 'teacher', 'admin'], guide: ['student', 'teacher', 'admin'],
    quiz: ['student'], tasks: ['student'], topics: ['student', 'teacher', 'admin'],
    games: ['student', 'teacher', 'admin'], simulations: ['student', 'teacher', 'admin'], videos: ['student', 'teacher', 'admin'], 'timeline-game': ['student', 'teacher', 'admin'],
    teacher: ['teacher'], 'teacher/classes': ['teacher'], 'teacher/class': ['teacher', 'admin'], 'teacher/flow': ['teacher'], 'teacher/assignments': ['teacher', 'admin'], 'teacher/mindmaps': ['teacher', 'admin'],
    manage: ['teacher'], 'teacher/access': ['teacher'],
    admin: ['admin'], 'admin/users': ['admin'], 'admin/classes': ['admin'], 'admin/content': ['admin'], 'admin/logs': ['admin']
  };

  /* Trang hệ thống (SV3): quên mật khẩu, cài đặt, thông báo, 403, 404 — đăng ký quyền vào GUARD */
  if (SV.system && SV.system.GUARD) Object.assign(GUARD, SV.system.GUARD);

  function resolve(parts) {
    const sys = SV.system && SV.system.route(parts);
    if (sys) return sys;
    const key = parts[0] || '';
    const rest = parts.slice(1);
    const v = SV.views;
    switch (key) {
      case '': return { fn: v.home, params: rest, id: 'home' };
      case 'login': return { fn: v.login, params: rest, id: 'login' };
      case 'register': return { fn: v.register, params: rest, id: 'register' };
      case 'overview': return { fn: v.overview, params: rest, id: 'overview' };
      case 'profile': return { fn: v.profile, params: rest, id: 'profile' };
      case 'guide': return { fn: v.guide, params: rest, id: 'guide' };
      case 'myclass': return { fn: v.profile, params: rest, id: 'profile' };
      case 'library': return { fn: v.library, params: rest, id: 'library' };
      case 'timeline': return { fn: v.timeline, params: rest, id: 'timeline' };
      case 'quiz': return { fn: v.quiz, params: rest, id: 'quiz' };
      case 'tasks': return { fn: v.tasks, params: rest, id: 'tasks' };
      case 'more':
        if (rest[0] === 'documents') return { fn: v.moreDocuments, params: rest.slice(1), id: 'more' };
        if (rest[0] === 'figures') return { fn: v.moreFigures, params: rest.slice(1), id: 'more' };
        return { fn: v.more, params: rest, id: 'more' };
      case 'topics': return { fn: v.topics, params: rest, id: 'topics' };
      case 'manage': return { fn: v.manage, params: rest, id: 'manage' };
      case 'games': return { fn: v.games, params: rest, id: 'games' };
      case 'timeline-game': return { fn: v['timeline-game'], params: rest, id: 'timeline-game' };
      case 'paintings': return { fn: v.paintings, params: rest, id: 'paintings' };
      case 'videos': return { fn: v.videos, params: rest, id: 'videos' };
      case 'teacher':
        if (rest[0] === 'classes') return { fn: v.teacherClasses, params: rest.slice(1), id: 'teacher/classes' };
        if (rest[0] === 'class') return { fn: v.teacherClass, params: rest.slice(1), id: 'teacher/class' };
        if (rest[0] === 'access') return { fn: v.teacherAccess, params: rest.slice(1), id: 'teacher/access' };
        if (rest[0] === 'flow') return { fn: v.teacherFlow, params: rest.slice(1), id: 'teacher/flow' };
        if (rest[0] === 'assignments') return { fn: v.teacherAssignments, params: rest.slice(1), id: 'teacher/assignments' };
        if (rest[0] === 'mindmaps') return { fn: v.teacherAssignments, params: Object.assign(rest.slice(1), {tab:'mindmaps'}), id: 'teacher/assignments' };
        return { fn: v.teacherHome, params: rest, id: 'teacher' };
      case 'admin':
        if (rest[0] === 'users') return { fn: v.adminUsers, params: rest.slice(1), id: 'admin/users' };
        if (rest[0] === 'classes') return { fn: v.adminClasses, params: rest.slice(1), id: 'admin/classes' };
        if (rest[0] === 'content') return { fn: v.adminContent, params: rest.slice(1), id: 'admin/content' };
        if (rest[0] === 'logs') return { fn: v.adminLogs, params: rest.slice(1), id: 'admin/logs' };
        return { fn: v.adminHome, params: rest, id: 'admin' };
      default: return SV.system ? SV.system.notFound() : { fn: v.home, params: [], id: 'home' };
    }
  }

  const AUTH_PAGES = { login: 1, register: 1 };

  function header(user, routeId) {
    const nav = NAV[user ? user.role : 'guest'];
    const active = (href) => {
      const hp = href.replace(/^#\/?/, '').split('/').slice(0, 2).join('/');
      const rid = routeId === 'home' ? '' : (NAV_OF[routeId] || routeId);
      return hp === rid;
    };
    const displayName = (user ? (user.name || '') : '').trim();
    const shortName = displayName ? displayName.split(/\s+/).slice(-2).join(' ') : 'Tài khoản';
    const roleText = user ? (U.roleLabel[user.role] || user.role) : '';
    const userMenu = user ? `
      <div class="user-menu" id="user-menu">
        <button class="user-chip" data-user-menu-toggle aria-haspopup="true" aria-expanded="false" title="Tài khoản">
          <span class="avatar">${U.initials(displayName || 'U')}</span>
          <span class="user-meta"><span class="u-name">${esc(shortName)}</span><span class="u-code">${esc(roleText)}</span></span>
          <span class="user-caret">${SV.icon('chevron-down')}</span>
        </button>
        <div class="user-menu-pop" id="user-menu-pop" role="menu" aria-label="Menu tài khoản">
          <div class="user-menu-head">
            <div class="user-menu-head-name">${esc(displayName)}</div>
            <div class="user-menu-head-sub">${esc(roleText)}</div>
          </div>
          <button class="user-menu-item" data-nav="#/profile" role="menuitem"><span class="mi">${SV.icon('user')}</span><span>Hồ sơ cá nhân</span></button>
          ${SV.system ? SV.system.menuItems(user) : ''}
          <button class="user-menu-item" data-nav="#/guide" role="menuitem"><span class="mi">?</span><span>Hướng dẫn sử dụng</span></button>
          <div class="user-menu-sep"></div>
          <button class="user-menu-item danger" data-logout role="menuitem"><span class="mi">${SV.icon('log-out')}</span><span>Đăng xuất</span></button>
        </div>
      </div>` : '<a class="btn btn-sm" href="#/login">Đăng nhập</a><a class="btn btn-sm btn-primary" href="#/register">Đăng ký</a>';
    return '<header class="site-header"><div class="wrap header-inner">' +
      '<button class="logo" data-logo-home aria-label="Sử Việt"><span class="logo-mark">S</span><span class="logo-text"><strong>Sử Việt</strong><small>TimeLine học Lịch sử THPT</small></span></button>' +
      '<nav class="nav-main">' + nav.map(([href, label]) => '<button data-nav="' + href + '" class="' + (active(href) ? 'active' : '') + '">' + label + '</button>').join('') + '</nav>' +
      '<div class="header-actions">' +
      '<button class="icon-btn" data-theme-toggle title="Chuyển nền sáng / tối" aria-label="Chuyển nền sáng / tối">' + (document.documentElement.getAttribute('data-theme') === 'dark' ? SV.icon('sun') : SV.icon('moon')) + '</button>' +
      (SV.system ? SV.system.headerBell(user) : '') +
      userMenu +
      '</div></div></header>';
  }
  function footer() {
    return '<footer class="site-footer"><div class="wrap footer-inner">' +
      '<div><strong class="u-f7d924">Sử Việt</strong> · TimeLine học Lịch sử THPT · ' + esc(S.state.settings.year) + '</div>' +
      '<div class="footer-links"><button data-nav="#/library">Thư viện bài học</button><button data-nav="#/timeline">Dòng thời gian</button><button data-nav="#/login">Đăng nhập</button></div>' +
      '</div></footer>';
  }

  function setMenu(open) {
    const wrap = document.getElementById('user-menu');
    const tg = document.querySelector('[data-user-menu-toggle]');
    if (!wrap || !tg) return;
    wrap.classList.toggle('open', !!open);   /* CSS: .user-menu.open .user-menu-pop { display:block } */
    tg.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  /* Màn hình báo lỗi thay cho trang trắng khi một view bị lỗi */
  function showFatal(err) {
    console.error(err);
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = '<main id="main" tabindex="-1" class="app-main"><div class="u-357287 wrap">' +
      U.errorState('Đã có lỗi khi hiển thị trang này: ' + String(err && err.message || err)) +
      '<p><a class="btn btn-primary" href="#/">Về trang chủ</a> ' +
      '<button class="btn" id="fatal-reset">Đặt lại dữ liệu mẫu</button></p></div></main>';
    const rt = app.querySelector('[data-retry]'); if (rt) rt.addEventListener('click', () => SV.render());
    const rb = document.getElementById('fatal-reset');
    if (rb) rb.addEventListener('click', () => {
      if (!window.confirm('Đặt lại toàn bộ dữ liệu về dữ liệu mẫu? Mọi thay đổi sẽ bị xóa.')) return;
      try { S.reset(); } catch (e) { try { localStorage.clear(); } catch (e2) {} }
      location.hash = '#/'; location.reload();
    });
  }

  SV.render = function () {
    try { renderInner(); } catch (err) { showFatal(err); }
  };

  function renderInner() {
    const parts = parseHash();
    if (ALIAS[parts[0]]) { location.replace(ALIAS[parts[0]]); return; }
    const legacy = legacyRedirect(parts);
    if (legacy) { location.replace(legacy); return; }
    const user = S.currentUser();

    /* Kiểm soát quyền truy cập theo vai trò */
    let route = resolve(parts);
    const need = GUARD[route.id];
    if (need && !need.includes(user ? user.role : 'guest')) {
      if (!user) {
        if (location.hash !== '#/login') {
          location.hash = '#/login';
          U.toast('Cần đăng nhập để dùng chức năng này.', 'danger');
          return;
        }
      } else if (SV.system) {
        route = SV.system.forbidden();   /* đã đăng nhập nhưng sai vai trò: hiện trang 403 tại chỗ */
      } else {
        const target = SV.homePath(user);
        if (location.hash !== target) {
          location.hash = target;
          U.toast('Vai trò ' + U.roleLabel[user.role] + ' không có quyền vào mục này.', 'danger');
          return;
        }
      }
    }

    const app = document.getElementById('app');
    const view = route.fn(route.params, user);
    const bare = route.bare || AUTH_PAGES[route.id];
    app.innerHTML = (bare ? '' : header(user, route.id)) +
      '<main id="main" tabindex="-1" class="app-main' + (route.id === 'home' ? ' tight' : '') + (bare ? ' bare' : '') + '"><div id="view">' + view.html + '</div></main>' +
      (bare ? '' : footer());

    /* Sự kiện khung */
    app.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => { location.hash = b.dataset.nav; }));
    /* Logo / tên trang: đã đăng nhập -> về màn hình của vai trò; khách -> trang giới thiệu */
    const homeBtn = app.querySelector('[data-logo-home]');
    if (homeBtn) homeBtn.addEventListener('click', () => { const cu = S.currentUser && S.currentUser(); location.hash = cu ? SV.homePath(cu) : '#/'; });

    /* Menu người dùng: bấm avatar/tên để mở-đóng; chọn mục thì đóng; bấm ra ngoài hoặc Esc để đóng */
    const menuToggle = app.querySelector('[data-user-menu-toggle]');
    const menuPop = app.querySelector('#user-menu-pop');
    if (menuToggle && menuPop) {
      menuToggle.addEventListener('click', () => setMenu(!document.getElementById('user-menu').classList.contains('open')));
      menuPop.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => { setMenu(false); location.hash = b.dataset.nav; }));
      const lo = menuPop.querySelector('[data-logout]');
      if (lo) lo.addEventListener('click', () => { setMenu(false); S.logout(); U.toast('Đã đăng xuất.'); location.hash = '#/'; SV.render(); });
    }
    const tt = app.querySelector('[data-theme-toggle]');
    if (tt) tt.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      tt.innerHTML = cur === 'dark' ? SV.icon('sun') : SV.icon('moon');
      try { localStorage.setItem('suviet-theme', cur); } catch (e) { /* bỏ qua */ }
    });

    if (view.mount) view.mount(document.getElementById('view'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function boot() {
    try {
      const saved = localStorage.getItem('suviet-theme');
      if (saved) document.documentElement.setAttribute('data-theme', saved);
    } catch (e) { /* localStorage bị chặn: bỏ qua */ }
    if (!location.hash) location.hash = '#/';
    window.addEventListener('hashchange', SV.render);
    document.addEventListener('click', (e) => { if (!e.target.closest || !e.target.closest('#user-menu')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    SV.render();
  }
  /* Liên kết "Bỏ qua" không đổi hash (router dùng hash) mà chuyển tiêu điểm vào nội dung chính */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.skip-link'); if (!a) return;
    e.preventDefault(); const m = document.getElementById('main'); if (m) { m.focus(); m.scrollIntoView(); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
