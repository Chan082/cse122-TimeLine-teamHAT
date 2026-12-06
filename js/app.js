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
    guest: [['#/', 'Trang chủ'], ['#/library', 'Thư viện bài học'], ['#/flow', 'Dòng chảy & nhân quả'], ['#/more', 'Khác']],
    student: [['#/overview', 'Tổng quan'], ['#/library', 'Thư viện lớp tôi'], ['#/flow', 'Dòng chảy & nhân quả'], ['#/quiz', 'Ôn tập'], ['#/tasks', 'Bài tập'], ['#/more', 'Khác']],
    teacher: [['#/teacher', 'Tổng quan'], ['#/teacher/classes', 'Lớp học'], ['#/library', 'Thư viện 3 quyển'], ['#/teacher/flow/10', 'Dựng trục thời gian'], ['#/teacher/assignments', 'Giao & chấm bài'], ['#/more', 'Khác']],
    admin: [['#/admin', 'Tổng quan'], ['#/admin/users', 'Tài khoản'], ['#/admin/classes', 'Lớp & mã lớp'], ['#/admin/content', 'Nội dung'], ['#/more', 'Khác'], ['#/admin/logs', 'Nhật ký']]
  };

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/').filter((x) => x !== '');
    return parts.length ? parts : [''];
  }

  const GUARD = {
    overview: ['student'], profile: ['student', 'teacher', 'admin'],
    quiz: ['student'], tasks: ['student'],
    games: ['student', 'teacher', 'admin'], materials: ['student', 'teacher', 'admin'], videos: ['student', 'teacher', 'admin'],
    teacher: ['teacher'], 'teacher/classes': ['teacher'], 'teacher/flow': ['teacher'], 'teacher/assignments': ['teacher'],
    admin: ['admin'], 'admin/users': ['admin'], 'admin/classes': ['admin'], 'admin/content': ['admin'], 'admin/logs': ['admin']
  };

  function resolve(parts) {
    const key = parts[0] || '';
    const rest = parts.slice(1);
    const v = SV.views;
    switch (key) {
      case '': return { fn: v.home, params: rest, id: 'home' };
      case 'login': return { fn: v.login, params: rest, id: 'login' };
      case 'register': return { fn: v.register, params: rest, id: 'register' };
      case 'overview': return { fn: v.overview, params: rest, id: 'overview' };
      case 'profile': return { fn: v.profile, params: rest, id: 'profile' };
      case 'myclass': return { fn: v.profile, params: rest, id: 'profile' };
      case 'library': return { fn: v.library, params: rest, id: 'library' };
      case 'flow': return { fn: v.flow, params: rest, id: 'flow' };
      case 'quiz': return { fn: v.quiz, params: rest, id: 'quiz' };
      case 'tasks': return { fn: v.tasks, params: rest, id: 'tasks' };
      case 'more': return { fn: v.more, params: rest, id: 'more' };
      case 'games': return { fn: v.games, params: rest, id: 'games' };
      case 'materials': return { fn: v.materials, params: rest, id: 'materials' };
      case 'videos': return { fn: v.videos, params: rest, id: 'videos' };
      case 'teacher':
        if (rest[0] === 'classes') return { fn: v.teacherClasses, params: rest.slice(1), id: 'teacher/classes' };
        if (rest[0] === 'flow') return { fn: v.teacherFlow, params: rest.slice(1), id: 'teacher/flow' };
        if (rest[0] === 'assignments') return { fn: v.teacherAssignments, params: rest.slice(1), id: 'teacher/assignments' };
        return { fn: v.teacherHome, params: rest, id: 'teacher' };
      case 'admin':
        if (rest[0] === 'users') return { fn: v.adminUsers, params: rest.slice(1), id: 'admin/users' };
        if (rest[0] === 'classes') return { fn: v.adminClasses, params: rest.slice(1), id: 'admin/classes' };
        if (rest[0] === 'content') return { fn: v.adminContent, params: rest.slice(1), id: 'admin/content' };
        if (rest[0] === 'logs') return { fn: v.adminLogs, params: rest.slice(1), id: 'admin/logs' };
        return { fn: v.adminHome, params: rest, id: 'admin' };
      default: return { fn: v.home, params: [], id: 'home' };
    }
  }

  const AUTH_PAGES = { login: 1, register: 1 };

  function header(user, routeId) {
    const nav = NAV[user ? user.role : 'guest'];
    const active = (href) => {
      const h = href.replace(/^#\/?/, '').split('/')[0];
      const cur = routeId.split('/')[0];
      return h === cur || (h === '' && cur === 'home');
    };
    return '<header class="site-header"><div class="wrap header-inner">' +
      '<button class="logo" data-home><span class="logo-mark">S</span><span class="logo-text"><strong>Lịch Sử</strong><small>Sử Việt · THPT</small></span></button>' +
      '<nav class="nav-main">' + nav.map(([href, label]) => '<button data-nav="' + href + '" class="' + (active(href) ? 'active' : '') + '">' + label + '</button>').join('') + '</nav>' +
      '<div class="header-actions">' +
      '<button class="icon-btn" data-theme-toggle title="Chế độ sáng/tối" aria-label="Chế độ sáng/tối">◐</button>' +
      (user
        ? '<button class="user-chip" data-nav="#/profile" title="Thông tin của tôi"><span class="avatar">' + U.initials(user.name) + '</span><span class="user-meta"><span class="u-name">' + esc(user.name.split(' ').slice(-2).join(' ')) + '</span><span class="u-code">ID ' + esc(user.code) + '</span></span></button>' +
          '<button class="btn btn-sm" data-logout>Đăng xuất</button>'
        : '<a class="btn btn-sm" href="#/login">Đăng nhập</a><a class="btn btn-sm btn-primary" href="#/register">Đăng ký</a>') +
      '</div></div></header>';
  }

  function footer() {
    return '<footer class="site-footer"><div class="wrap footer-inner">' +
      '<div><strong style="color:var(--ink)">Sử Việt</strong> · TimeLine học Lịch sử THPT · ' + esc(S.state.settings.year) + '</div>' +
      '<div class="footer-links"><button data-nav="#/library">Thư viện bài học</button><button data-nav="#/flow">Dòng chảy &amp; nhân quả</button><button data-nav="#/login">Đăng nhập</button></div>' +
      '</div></footer>';
  }

  SV.render = function () {
    const parts = parseHash();
    const user = S.currentUser();
    const route = resolve(parts);

    /* Kiểm soát quyền truy cập theo vai trò */
    const need = GUARD[route.id];
    if (need && (!user || !need.includes(user.role))) {
      const target = !user ? '#/login' : SV.homePath(user);
      if (location.hash !== target) {
        location.hash = target;
        U.toast(!user ? 'Cần đăng nhập để dùng chức năng này.' : 'Vai trò ' + U.roleLabel[user.role] + ' không có quyền vào mục này.', 'danger');
        return;
      }
    }

    const app = document.getElementById('app');
    const view = route.fn(route.params, user);
    const bare = AUTH_PAGES[route.id];
    app.innerHTML = (bare ? '' : header(user, route.id)) +
      '<main class="app-main' + (route.id === 'home' ? ' tight' : '') + (bare ? ' bare' : '') + '"><div id="view">' + view.html + '</div></main>' +
      (bare ? '' : footer());

    /* Sự kiện khung */
    app.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => { location.hash = b.dataset.nav; }));
    const homeBtn = app.querySelector('[data-home]');
    if (homeBtn) homeBtn.addEventListener('click', () => { location.hash = user ? SV.homePath(user) : '#/'; });
    const lo = app.querySelector('[data-logout]');
    if (lo) lo.addEventListener('click', () => { S.logout(); U.toast('Đã đăng xuất.'); location.hash = '#/'; SV.render(); });
    const tt = app.querySelector('[data-theme-toggle]');
    if (tt) tt.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      localStorage.setItem('suviet-theme', cur);
    });

    if (view.mount) view.mount(document.getElementById('view'));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('suviet-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    if (!location.hash) location.hash = '#/';
    window.addEventListener('hashchange', SV.render);
    SV.render();
  });
})();
