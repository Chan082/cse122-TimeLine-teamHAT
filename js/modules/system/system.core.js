/* [SV3] Sử Việt — Trang hệ thống · lõi: cài đặt, thông báo (suy ra từ dữ liệu có sẵn), quên / đổi mật khẩu.
   Không đổi cấu trúc state của store: trạng thái đã đọc / ẩn / tùy chọn lưu riêng trong localStorage.
   Nạp sau store.api.js; views.system.js dùng SV.system do file này tạo. */
window.SV = window.SV || {};
(function () {
  const S = SV.store;

  /* ----------------------------- Lưu trữ an toàn ----------------------------- */
  const mem = {};
  const LS = (function () {
    try { const k = '__sv_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) {
      return { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
    }
  })();
  const read = (k, d) => { try { const v = LS.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { LS.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };

  /* --------------------------------- Giao diện -------------------------------- */
  const DEVICE_KEY = 'suviet-device';
  const device = () => Object.assign({ motion: 'full' }, read(DEVICE_KEY, {}));
  function applyDevice() {
    document.documentElement.setAttribute('data-motion', device().motion === 'reduced' ? 'reduced' : 'full');
  }
  function setMotion(reduced) { const d = device(); d.motion = reduced ? 'reduced' : 'full'; write(DEVICE_KEY, d); applyDevice(); }
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(t) {
    t = t === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { LS.setItem('suviet-theme', t); } catch (e) { /* bỏ qua */ }
    const tt = document.querySelector('[data-theme-toggle]');
    if (tt) tt.innerHTML = t === 'dark' ? SV.icon('sun') : SV.icon('moon');
  }

  /* -------------------------------- Thông báo --------------------------------- */
  const TYPES = {
    assign: { label: 'Bài tập & hạn nộp', icon: SV.icon('notebook-pen'), roles: ['student'] },
    grade: { label: 'Điểm & nhận xét', icon: SV.icon('circle-check'), roles: ['student', 'teacher'] },
    topic: { label: 'Thảo luận mới', icon: SV.icon('message-circle'), roles: ['student'] },
    review: { label: 'Bài đăng chờ duyệt', icon: SV.icon('search'), roles: ['teacher'] },
    account: { label: 'Tài khoản bất thường', icon: '' + SV.icon('user') + '', roles: ['admin'] },
    anomaly: { label: 'Dấu hiệu bất thường của phần mềm', icon: SV.icon('triangle-alert'), roles: ['admin'] },
    access: { label: 'Xin xem bài khác khối', icon: SV.icon('lock-open'), roles: ['teacher'] },
    approved: { label: 'Kết quả xin xem bài', icon: SV.icon('lock-open'), roles: ['student'] }
  };
  const typesOf = (role) => Object.keys(TYPES).filter((k) => TYPES[k].roles.indexOf(role) >= 0);

  const PREF_KEY = (u) => 'suviet-notif-prefs:' + u.id;
  const STATE_KEY = (u) => 'suviet-notif-state:' + u.id;
  function prefsOf(user) {
    const saved = read(PREF_KEY(user), {});
    const out = {};
    typesOf(user.role).forEach((k) => { out[k] = saved[k] !== false; });
    return out;
  }
  function setPref(user, type, on) { const p = Object.assign({}, read(PREF_KEY(user), {})); p[type] = !!on; write(PREF_KEY(user), p); }
  const stateOf = (user) => Object.assign({ read: {}, hidden: {} }, read(STATE_KEY(user), {}));

  const DAY = 86400000;
  const ms = (iso) => { const t = new Date(iso).getTime(); return isNaN(t) ? 0 : t; };
  const dueEnd = (due) => new Date(due + 'T23:59:59').getTime();

  /* Suy ra danh sách thông báo từ state hiện tại; id ổn định để nhớ trạng thái đã đọc. */
  function derive(user) {
    const st = S.state, now = Date.now(), out = [];
    const push = (id, type, title, text, at, href) => out.push({ id, type, title, text, at: at || null, href });
    const asgTitle = (id) => { const a = st.assignments.find((x) => x.id === id); return a ? a.title : 'Bài tập'; };

    if (user.role === 'student') {
      st.assignments.filter((a) => a.classId === user.classId && a.status === 'open').forEach((a) => {
        const sub = st.submissions.find((s) => s.assignmentId === a.id && s.studentId === user.id);
        if (sub || !a.due) return;
        const left = Math.ceil((dueEnd(a.due) - now) / DAY);
        if (left < 0) push('asg:' + a.id + ':late', 'assign', 'Quá hạn nộp bài', a.title + ' · hạn nộp ' + a.due.split('-').reverse().join('/') + '.', a.due + 'T23:59:59', '#/tasks');
        else if (left <= 3) push('asg:' + a.id + ':soon', 'assign', left === 0 ? 'Hôm nay là hạn nộp bài' : 'Còn ' + left + ' ngày đến hạn nộp', a.title, a.due + 'T00:00:00', '#/tasks');
      });
      st.submissions.filter((s) => s.studentId === user.id && (s.status === 'graded' || s.status === 'returned'))
        .sort((a, b) => ms(b.submittedAt) - ms(a.submittedAt)).slice(0, 8).forEach((s) => {
          const back = s.status === 'returned';
          push('sub:' + s.id + ':' + s.status, 'grade', back ? 'Giáo viên trả bài để làm lại' : 'Bài đã được chấm: ' + s.score + ' điểm',
            asgTitle(s.assignmentId) + (s.feedback ? ' · ' + s.feedback : ''), s.submittedAt, '#/tasks');
        });
      let topics = [];
      try { topics = S.topicsFor(user) || []; } catch (e) { topics = []; }
      topics.filter((t) => t.status !== 'closed' && now - ms(t.createdAt) < 21 * DAY).forEach((t) => {
        push('topic:' + t.id, 'topic', 'Topic thảo luận mới', t.title, t.createdAt, '#/topics');
      });
    }

    if (user.role === 'teacher') {
      const mine = new Set(S.classesOfTeacher(user.id).map((c) => c.id));
      st.assignments.filter((a) => mine.has(a.classId)).forEach((a) => {
        const waiting = st.submissions.filter((s) => s.assignmentId === a.id && s.status === 'pending');
        if (!waiting.length) return;
        const latest = waiting.reduce((m, s) => Math.max(m, ms(s.submittedAt)), 0);
        push('queue:' + a.id + ':' + waiting.length, 'grade', waiting.length + ' bài đang chờ chấm', a.title, latest ? new Date(latest).toISOString() : null, '#/teacher/assignments');
      });
      st.articles.filter((a) => a.status === 'pending').forEach((a) => {
        const au = S.userById(a.authorId), cls = au && au.classId ? S.classById(au.classId) : null;
        if (cls && cls.teacherId === user.id) push('review:' + a.id, 'review', 'Bài đăng của học sinh chờ duyệt', a.title + ' · ' + (au.name || ''), a.createdAt, '#/manage');
      });
    }

    if (user.role === 'teacher' && SV.contrib) {
      const pc = SV.contrib.pendingFor(user);
      pc.figures.forEach((f) => push('cf:' + f.id, 'review', 'Học sinh đề xuất nhân vật lịch sử', f.name, null, '#/manage/review'));
      pc.materials.forEach((m) => push('cm:' + m.id, 'review', 'Học sinh thêm video tư liệu', m.title, null, '#/manage/review'));
    }
    if (user.role === 'teacher' && SV.grants) {
      SV.grants.pendingFor(user).forEach((g) => { const s = S.userById(g.studentId), l = S.lessonById(g.lessonId);
        push('grant:' + g.id, 'access', 'Học sinh xin xem bài khối ' + g.grade, (s ? s.name : '') + ' · ' + (l ? l.t : g.lessonId), g.createdAt, '#/teacher/access'); });
    }
    if (user.role === 'student' && SV.grants) {
      SV.grants.of(user.id).filter((g) => g.status !== 'pending' && g.decidedAt && now - ms(g.decidedAt) < 30 * DAY).forEach((g) => { const l = S.lessonById(g.lessonId), ok = g.status === 'approved';
        push('grantres:' + g.id + ':' + g.status, 'approved', ok ? 'Được cấp quyền xem bài khối ' + g.grade + ' (+' + SV.grants.POINTS + ' điểm tích cực)' : 'Yêu cầu xem bài khối ' + g.grade + ' chưa được duyệt',
          (l ? l.t : g.lessonId) + (g.note ? ' · ' + g.note : ''), g.decidedAt, ok ? '#/library/' + g.grade + '/' + g.lessonId : '#/library'); });
    }
    if (user.role === 'admin') {
      /* Chỉ báo: (1) tài khoản bất thường, (2) dấu hiệu bất thường của phần mềm */
      const locked = st.users.filter((u) => u.status !== 'active');
      if (locked.length) push('acct:locked:' + locked.map((u) => u.id).join(','), 'account', locked.length + ' tài khoản đang bị khóa', locked.slice(0, 3).map((u) => u.name).join(', ') + (locked.length > 3 ? '…' : ''), null, '#/admin/users');
      const clsIds = new Set(st.classes.map((c) => c.id));
      st.users.filter((u) => u.role === 'student' && (!u.classId || !clsIds.has(u.classId))).forEach((u) =>
        push('acct:noclass:' + u.id, 'account', 'Học sinh chưa thuộc lớp nào', u.name + ' · ' + (u.email || u.code), u.createdAt, '#/admin/users'));
      const seen = {};
      st.users.forEach((u) => { const k = String(u.email || '').trim().toLowerCase(); if (!k) return; (seen[k] = seen[k] || []).push(u); });
      Object.keys(seen).filter((k) => seen[k].length > 1).forEach((k) => push('acct:dup:' + k, 'account', 'Email trùng ở nhiều tài khoản', k + ' · ' + seen[k].length + ' tài khoản', null, '#/admin/users'));
      const fails = {};
      st.logs.filter((l) => l.action === 'Đăng nhập sai mật khẩu' && now - ms(l.at) < DAY).forEach((l) => { (fails[l.actor] = fails[l.actor] || []).push(l); });
      Object.keys(fails).filter((k) => fails[k].length >= 3).forEach((k) => push('acct:fail:' + k + ':' + fails[k].length, 'account', 'Nhập sai mật khẩu nhiều lần', k + ' · ' + fails[k].length + ' lần trong 24 giờ', fails[k][0].at, '#/admin/logs'));

      st.classes.filter((c) => !c.teacherId || !st.users.some((u) => u.id === c.teacherId)).forEach((c) =>
        push('anom:noteacher:' + c.id, 'anomaly', 'Lớp chưa có giáo viên phụ trách', 'Lớp ' + (c.name || c.id), null, '#/admin/classes'));
      const asgIds = new Set(st.assignments.map((a) => a.id)), uIds = new Set(st.users.map((u) => u.id));
      const orphan = st.submissions.filter((s) => !asgIds.has(s.assignmentId) || !uIds.has(s.studentId));
      if (orphan.length) push('anom:orphan:' + orphan.length, 'anomaly', orphan.length + ' bài nộp mất liên kết dữ liệu', 'Bài nộp trỏ tới bài tập hoặc học sinh không còn tồn tại.', null, '#/admin/logs');
      let bytes = 0;
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); bytes += (k.length + (localStorage.getItem(k) || '').length) * 2; } } catch (e) {}
      const pct = Math.round(bytes / (5 * 1024 * 1024) * 100);
      if (pct >= 70) push('anom:quota:' + Math.floor(pct / 10), 'anomaly', 'Bộ nhớ trình duyệt gần đầy (' + pct + '%)', 'Dữ liệu lưu cục bộ sắp chạm giới hạn; hãy dọn bớt ảnh/dữ liệu lớn.', null, '#/admin/logs');
      const errs = st.logs.filter((l) => /lỗi|error/i.test(l.action || '') && now - ms(l.at) < 7 * DAY);
      if (errs.length) push('anom:err:' + errs.length, 'anomaly', errs.length + ' sự kiện lỗi trong 7 ngày', errs[0].action + ' · ' + (errs[0].detail || ''), errs[0].at, '#/admin/logs');
    }
    return out;
  }

  function list(user, opts) {
    if (!user) return [];
    const o = opts || {}, prefs = prefsOf(user), ns = stateOf(user);
    return derive(user)
      .filter((n) => prefs[n.type] !== false && (o.includeHidden || !ns.hidden[n.id]))
      .map((n) => Object.assign(n, { unread: !ns.read[n.id], hidden: !!ns.hidden[n.id] }))
      .sort((a, b) => ms(b.at) - ms(a.at));
  }
  const unreadCount = (user) => list(user).filter((n) => n.unread).length;
  function patchState(user, fn) { const s = stateOf(user); fn(s); write(STATE_KEY(user), s); }
  const markRead = (user, id) => patchState(user, (s) => { s.read[id] = 1; });
  const markAllRead = (user) => patchState(user, (s) => { list(user).forEach((n) => { s.read[n.id] = 1; }); });
  const hide = (user, id) => patchState(user, (s) => { s.hidden[id] = 1; s.read[id] = 1; });
  const hideAll = (user) => patchState(user, (s) => { list(user).forEach((n) => { s.hidden[n.id] = 1; s.read[n.id] = 1; }); });

  function ago(iso) {
    const t = ms(iso); if (!t) return '';
    const d = Date.now() - t, m = Math.round(d / 60000);
    if (d < 0) { const days = Math.ceil(-d / DAY); return 'sau ' + days + ' ngày'; }
    if (m < 1) return 'Vừa xong';
    if (m < 60) return m + ' phút trước';
    if (m < 1440) return Math.round(m / 60) + ' giờ trước';
    const days = Math.round(m / 1440);
    return days < 30 ? days + ' ngày trước' : new Date(t).toLocaleDateString('vi-VN');
  }

  /* ------------------------------ Mật khẩu ------------------------------------ */
  const MIN_PASS = 6, CODE_TTL = 10 * 60 * 1000, MAX_TRIES = 5;
  let pending = null;   /* chỉ giữ trong bộ nhớ trang: tải lại là phải xin mã mới */
  const normId = (x) => String(x == null ? '' : x).trim().toLowerCase();

  function maskEmail(e) {
    const m = String(e || '').match(/^([^@]{1,})@(.+)$/); if (!m) return '';
    return m[1].slice(0, 2) + '•••@' + m[2];
  }
  function requestReset(identifier) {
    const key = normId(identifier);
    if (!key) return { error: 'Nhập email hoặc ID 6 số.' };
    const u = S.state.users.find((x) => normId(x.email) === key || normId(x.code) === key);
    if (!u) return { error: 'Không tìm thấy tài khoản với email hoặc ID này.' };
    if (u.status !== 'active') return { error: 'Tài khoản đang bị khóa. Liên hệ quản trị viên.' };
    const code = String(Math.floor(100000 + Math.random() * 900000));
    pending = { userId: u.id, code, expires: Date.now() + CODE_TTL, tries: 0 };
    return { ok: true, code, email: maskEmail(u.email), name: u.name, minutes: CODE_TTL / 60000 };
  }
  function passwordProblem(pass, pass2) {
    if (String(pass || '').length < MIN_PASS) return 'Mật khẩu mới cần tối thiểu ' + MIN_PASS + ' ký tự.';
    if (pass !== pass2) return 'Hai lần nhập mật khẩu chưa khớp.';
    return '';
  }
  function confirmReset(code, pass, pass2) {
    if (!pending) return { error: 'Phiên khôi phục đã hết hạn. Hãy xin mã mới.', expired: true };
    if (Date.now() > pending.expires) { pending = null; return { error: 'Mã xác nhận đã hết hạn. Hãy xin mã mới.', expired: true }; }
    if (pending.tries >= MAX_TRIES) { pending = null; return { error: 'Nhập sai quá ' + MAX_TRIES + ' lần. Hãy xin mã mới.', expired: true }; }
    if (String(code || '').trim() !== pending.code) { pending.tries += 1; return { error: 'Mã xác nhận chưa đúng (còn ' + (MAX_TRIES - pending.tries) + ' lần thử).' }; }
    const bad = passwordProblem(pass, pass2); if (bad) return { error: bad };
    const u = S.userById(pending.userId); if (!u) { pending = null; return { error: 'Không tìm thấy tài khoản.', expired: true }; }
    S.log(u.code, 'Đặt lại mật khẩu', 'Qua trang Quên mật khẩu');
    S.resetPassword(u.id, pass);
    pending = null;
    return { ok: true, user: u };
  }
  const cancelReset = () => { pending = null; };

  function changePassword(user, current, pass, pass2) {
    const u = S.userById(user.id);
    if (!u) return { error: 'Không tìm thấy tài khoản.' };
    if (u.password !== current) return { error: 'Mật khẩu hiện tại chưa đúng.' };
    const bad = passwordProblem(pass, pass2); if (bad) return { error: bad };
    if (pass === current) return { error: 'Mật khẩu mới cần khác mật khẩu hiện tại.' };
    S.log(u.code, 'Đổi mật khẩu', 'Trong Cài đặt');
    S.resetPassword(u.id, pass);
    return { ok: true };
  }

  SV.system = Object.assign(SV.system || {}, {
    MIN_PASS, TYPES, typesOf, prefsOf, setPref, device, applyDevice, setMotion, currentTheme, setTheme,
    notifications: { list, unreadCount, markRead, markAllRead, hide, hideAll, ago },
    password: { requestReset, confirmReset, cancelReset, changePassword, passwordProblem, maskEmail }
  });
  applyDevice();
})();
