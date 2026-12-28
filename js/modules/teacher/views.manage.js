/* Sử Việt — Quản lý nội dung (giáo viên): tư liệu, nhân vật, duyệt bài học sinh, topic, huy hiệu */
(function () {
  const S = SV.store, U = SV.ui, P = SV.perm, M = SV.MORE, esc = U.esc;
  const nameOf = (id) => { const u = S.userById(id); return u ? u.name : 'Thành viên'; };
  const TABS = [['docs', (SV.icon('library')+' Tư liệu lịch sử')], ['figures', (SV.icon('user')+' Nhân vật lịch sử')], ['review', (SV.icon('inbox')+' Duyệt bài học sinh')], ['topics', (SV.icon('message-circle')+' Topic thảo luận')], ['badges', (SV.icon('medal')+' Huy hiệu')]];
  const statusBadge = (st) => st === 'pending' ? U.badge('Chờ duyệt', 'warning') : st === 'rejected' ? U.badge('Bị từ chối', 'danger') : U.badge('Đã đăng', 'success');

  function viewManage(params, user) {
    const tab = TABS.some((t) => t[0] === params[0]) ? params[0] : 'docs';
    const pending = S.listArticles({ status: 'pending' }).filter((a) => P.canReviewArticle(user, a));
    const tabs = '<div class="tabs">' + TABS.map((t) => '<a class="tab ' + (t[0] === tab ? 'active' : '') + '" href="#/manage/' + t[0] + '">' + t[1] + (t[0] === 'review' && (pending.length + (SV.contrib ? SV.contrib.countFor(user) : 0)) ? ' (' + (pending.length + (SV.contrib ? SV.contrib.countFor(user) : 0)) + ')' : '') + '</a>').join('') + '</div>';
    let inner = '', mount = () => {};
    if (tab === 'docs') ({ inner, mount } = docs(user));
    else if (tab === 'figures') ({ inner, mount } = figures(user));
    else if (tab === 'review') ({ inner, mount } = review(user, pending));
    else if (tab === 'topics') ({ inner, mount } = topics(user));
    else ({ inner, mount } = badges(user));
    return { html: '<div class="wrap">' + U.pageHeader('Giáo viên', 'Quản lý nội dung', 'Đăng, sửa, xóa tư liệu và nhân vật lịch sử; duyệt bài đăng của học sinh; tạo topic thảo luận cho lớp. Mọi thao tác xóa đều hỏi lại để xác nhận.') + tabs + inner + '</div>', mount };
  }

  function docs(user) {
    const list = S.listArticles({}).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    const inner = '<div class="row-between mb-16"><span class="small muted">' + list.length + ' tư liệu (gồm bản demo và bài học sinh gửi)</span><button class="btn btn-primary" data-new-doc>+ Đăng tư liệu</button></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Tiêu đề</th><th>Thời kỳ</th><th>Người đăng</th><th>Trạng thái</th><th></th></tr></thead><tbody>' +
      list.map((a) => '<tr><td><b>' + esc(a.title) + '</b>' + (a.demo ? ' ' + U.badge('Demo', 'neutral') : '') + '</td><td>' + esc(SV.moreUI.periodById(a.periodId).name) + '</td><td>' + esc(nameOf(a.authorId)) + '</td><td>' + statusBadge(a.status) + '</td>' +
        '<td><div data-css="display:flex;gap:6px"><a class="btn btn-sm" href="#/more/documents/' + a.periodId + '/' + a.id + '">Xem</a><button class="btn btn-sm" data-edit-doc="' + a.id + '">Sửa</button><button class="btn btn-sm btn-danger-o" data-del-doc="' + a.id + '">Xóa</button></div></td></tr>').join('') + '</tbody></table></div>';
    return { inner, mount(el) {
      el.querySelector('[data-new-doc]').addEventListener('click', () => SV.moreUI.openArticleEditor(user, null, ''));
      el.querySelectorAll('[data-edit-doc]').forEach((b) => b.addEventListener('click', () => SV.moreUI.openArticleEditor(user, S.articleById(b.dataset.editDoc))));
      el.querySelectorAll('[data-del-doc]').forEach((b) => b.addEventListener('click', async () => {
        const a = S.articleById(b.dataset.delDoc);
        if (!(await U.confirm({ title: 'Xóa tư liệu', message: 'Xóa "' + (a ? a.title : '') + '"?', detail: 'Tư liệu sẽ bị xóa vĩnh viễn khỏi mục Khác.' }))) return;
        S.deleteArticle(a.id, user); U.toast('Đã xóa tư liệu.'); SV.render();
      }));
    } };
  }

  function figures(user) {
    const list = S.allFigures();
    const inner = '<div class="row-between mb-16"><input class="u-f758c5 input" id="fg-find" placeholder="Tìm nhân vật..."><button class="btn btn-primary" data-new-fig>+ Thêm nhân vật</button></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Nhân vật</th><th>Niên đại</th><th>Vai trò</th><th></th></tr></thead><tbody id="fg-rows"></tbody></table></div><p class="small muted mt-8" id="fg-n"></p>';
    return { inner, mount(el) {
      const draw = () => {
        const q = el.querySelector('#fg-find').value.trim().toLowerCase();
        const rows = list.filter((f) => !q || (f.name + ' ' + f.role).toLowerCase().includes(q)).slice(0, 60);
        el.querySelector('#fg-n').textContent = 'Hiển thị ' + rows.length + '/' + list.length + ' hồ sơ';
        el.querySelector('#fg-rows').innerHTML = rows.map((f) => '<tr><td><b>' + esc(f.name) + '</b></td><td>' + esc(f.years || '—') + '</td><td class="small">' + esc(f.role) + '</td><td><div data-css="display:flex;gap:6px"><button class="btn btn-sm" data-ef="' + f.id + '">Sửa</button><button class="btn btn-sm btn-danger-o" data-df="' + f.id + '">Xóa</button></div></td></tr>').join('');
        el.querySelectorAll('[data-ef]').forEach((b) => b.addEventListener('click', () => SV.moreUI.openFigureEditor(user, S.allFigures().find((x) => x.id === b.dataset.ef))));
        el.querySelectorAll('[data-df]').forEach((b) => b.addEventListener('click', async () => {
          const f = S.allFigures().find((x) => x.id === b.dataset.df);
          if (!(await U.confirm({ title: 'Xóa nhân vật', message: 'Xóa nhân vật "' + (f ? f.name : '') + '"?', detail: 'Hồ sơ sẽ biến mất khỏi mục Nhân vật lịch sử.' }))) return;
          S.deleteFigure(f.id, user); U.toast('Đã xóa nhân vật.'); SV.render();
        }));
      };
      el.querySelector('#fg-find').addEventListener('input', draw);
      el.querySelector('[data-new-fig]').addEventListener('click', () => SV.moreUI.openFigureEditor(user));
      draw();
    } };
  }

  function review(user, pending) {
    const rejected = S.listArticles({}).filter((a) => a.status === 'rejected' && P.canReviewArticle(user, a)).slice(-5);
    const row = (a) => { const au = S.userById(a.authorId); const c = au && S.classById(au.classId);
      return U.card('<div class="u-d216bb row-between"><div><span class="kicker">' + esc(SV.moreUI.periodById(a.periodId).name) + '</span><h3 class="card-title">' + esc(a.title) + '</h3>' +
        '<p class="small muted">Gửi bởi <b>' + esc(nameOf(a.authorId)) + '</b>' + (c ? ' · lớp ' + esc(c.name) : '') + ' · ' + esc(U.fmtDateTime(a.createdAt)) + '</p></div>' + statusBadge(a.status) + '</div>' +
        '<details class="mt-8"><summary>Xem nội dung</summary><div class="review-body"><p><i>' + esc(a.summary) + '</i></p>' + (a.body || []).map((t) => '<p>' + esc(t) + '</p>').join('') + (a.source ? '<p class="small muted">Nguồn: ' + esc(a.source) + '</p>' : '') + '</div></details>' +
        (a.status === 'pending' ? '<div class="row-between mt-16"><span></span><span data-css="display:flex;gap:8px"><button class="btn" data-reject="' + a.id + '">Từ chối</button><button class="btn btn-primary" data-approve="' + a.id + '">Duyệt & đăng</button></span></div>' : (a.reviewNote ? '<p class="small mt-8">Lý do: ' + esc(a.reviewNote) + '</p>' : ''))); };
    const inner = (SV.contrib ? SV.contrib.reviewHtml(user) : '') + (pending.length ? '<div class="review-list">' + pending.map(row).join('') + '</div>' : U.empty('Không có bài nào chờ duyệt', 'Khi học sinh lớp bạn gửi tư liệu, bài sẽ hiện ở đây.')) +
      (rejected.length ? '<h3 class="section-title mt-24">Đã từ chối gần đây</h3><div class="review-list">' + rejected.map(row).join('') + '</div>' : '');
    return { inner, mount(el) { SV.moreUI.bindReview(el, user); if (SV.contrib) SV.contrib.bindReview(el, user); } };
  }

  function topics(user) {
    const list = S.topicsFor(user);
    const inner = '<div class="row-between mb-16"><span class="small muted">Topic chỉ hiện với các lớp được giao.</span><button class="btn btn-primary" data-new-topic>+ Tạo topic</button></div>' +
      (list.length ? '<div class="table-wrap"><table><thead><tr><th>Topic</th><th>Lớp được giao</th><th>Ý kiến</th><th>Trạng thái</th><th></th></tr></thead><tbody>' + list.map((t) =>
        '<tr><td><b><a href="#/topics/' + t.id + '">' + esc(t.title) + '</a></b><div class="small muted">' + esc(U.fmtDate(t.createdAt)) + '</div></td><td>' + esc(SV.topicsUI.classNames(t)) + '</td><td>' + S.postsOf(t.id).length + '</td><td>' + (t.status === 'closed' ? U.badge('Đã đóng', 'neutral') : U.badge('Đang mở', 'success')) + '</td>' +
        '<td><div data-css="display:flex;gap:6px;flex-wrap:wrap"><a class="btn btn-sm" href="#/topics/' + t.id + '">Mở</a><button class="btn btn-sm" data-edit-topic="' + t.id + '">Sửa</button><button class="btn btn-sm" data-toggle-topic="' + t.id + '">' + (t.status === 'closed' ? 'Mở lại' : 'Đóng') + '</button><button class="btn btn-sm btn-danger-o" data-del-topic="' + t.id + '">Xóa</button></div></td></tr>').join('') + '</tbody></table></div>' : U.empty('Chưa có topic', 'Tạo topic để học sinh chuẩn bị bài trước.'));
    return { inner, mount(el) {
      el.querySelector('[data-new-topic]').addEventListener('click', () => SV.topicsUI.openTopicEditor(user, null));
      el.querySelectorAll('[data-edit-topic]').forEach((b) => b.addEventListener('click', () => SV.topicsUI.openTopicEditor(user, S.topicById(b.dataset.editTopic))));
      el.querySelectorAll('[data-toggle-topic]').forEach((b) => b.addEventListener('click', () => { const t = S.topicById(b.dataset.toggleTopic); S.setTopicStatus(t.id, t.status === 'closed' ? 'open' : 'closed'); SV.render(); }));
      el.querySelectorAll('[data-del-topic]').forEach((b) => b.addEventListener('click', async () => {
        const t = S.topicById(b.dataset.delTopic);
        if (!(await U.confirm({ title: 'Xóa topic', message: 'Xóa topic "' + (t ? t.title : '') + '"?', detail: 'Toàn bộ ' + S.postsOf(t.id).length + ' ý kiến của học sinh trong topic cũng bị xóa.' }))) return;
        S.deleteTopic(t.id, user); U.toast('Đã xóa topic.'); SV.render();
      }));
    } };
  }

  function badges(user) {
    const G = SV.game;
    const classes = S.classesOfTeacher(user.id).filter((c) => (c.term || 'current') === 'current');
    const inner = U.card('<h3 class="card-title">Hệ thống huy hiệu & EXP</h3><p class="small muted mt-8">Huy hiệu tự động cấp khi học sinh đạt điều kiện. Mở hồ sơ học sinh trong “Lớp học” để xem huy hiệu của từng em.</p>' +
      '<div class="table-wrap mt-16"><table><thead><tr><th>Huy hiệu</th><th>Nhóm</th><th>Điều kiện</th></tr></thead><tbody>' + G.BADGES.map((b) => '<tr><td>' + b.icon + ' <b>' + esc(b.name) + '</b></td><td>' + esc(b.group) + '</td><td>' + esc(b.desc) + '</td></tr>').join('') + '</tbody></table></div>' +
      '<p class="small muted mt-16">EXP: +' + G.EXP_LESSON + ' mỗi bài đã học · +10 mỗi ý kiến thảo luận · +30 mỗi bài nộp · +15 mỗi tranh tương tác · +50 mỗi tư liệu được duyệt. Cấp mới sau mỗi 200 EXP.</p>') +
      classes.map((c) => { const top = S.studentsOfClass(c.id).map((s) => ({ s, exp: G.expOf(s.id), n: G.earnedCount(s.id) })).sort((a, b) => b.exp - a.exp).slice(0, 5);
        return '<div class="mt-24">' + U.card('<div class="row-between"><h3 class="card-title">Top EXP lớp ' + esc(c.name) + '</h3><a class="btn btn-sm" href="#/teacher/class/' + c.id + '">Xem lớp</a></div><div class="agenda mt-16">' +
          top.map((x, i) => '<div class="agenda-row"><time>#' + (i + 1) + '</time><div><strong>' + esc(x.s.name) + '</strong><p>' + x.exp + ' EXP · cấp ' + G.levelOf(x.exp).level + ' · ' + x.n + '/' + G.BADGES.length + ' huy hiệu</p></div></div>').join('') + '</div>') + '</div>'; }).join('');
    return { inner, mount() {} };
  }

  SV.views = SV.views || {};
  SV.views.manage = viewManage;
})();
