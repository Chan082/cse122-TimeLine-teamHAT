/* Sử Việt — mục "Khác": Tư liệu lịch sử · Nhân vật lịch sử · Dòng lịch sử */
(function () {
  const S = SV.store, U = SV.ui, P = SV.perm, M = SV.MORE, esc = U.esc;
  const roleOf = (u) => (u ? u.role : 'guest');
  const isStaff = (u) => P.isStaff(u);
  const norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const fmtYearNum = (y) => (y < 0 ? (-y) + ' TCN' : String(y));
  const periodById = (id) => M.periods.find((p) => p.id === id) || M.periods[0];
  const nameOf = (uid) => { const u = S.userById(uid); return u ? u.name : 'Thành viên'; };
  const num = (n) => Number(n || 0).toLocaleString('vi-VN');

  /* Trong các trang con của Khác chỉ còn một nút dẫn: quay về Khác */
  function moreTabs() {
    return ('<div class="tabs more-tabs"><a class="tab" href="#/more">'+SV.icon('arrow-left')+' Khác</a></div>');
  }
  const visibleTo = (user) => (a) => !!user || !!a.demo;

  /* ============================== HUB: KHÁC ============================== */
  function viewMore(params, user) {
    const r = roleOf(user);
    const pending = isStaff(user) ? S.listArticles({ status: 'pending' }).filter((a) => P.canReviewArticle(user, a)).length : 0;
    const docs = S.listArticles({ status: 'approved' }).filter(visibleTo(user)).length;
    const figs = S.allFigures(user ? null : { demoOnly: true }).length;
    const items = [
      { icon: SV.icon('library'), t: 'Tư liệu lịch sử', d: 'Bài viết, câu chuyện lịch sử theo từng thời kỳ do giáo viên đăng.' + (r === 'student' ? ' Bạn có thể gửi bài để giáo viên lớp duyệt.' : ''), href: '#/more/documents', meta: docs + ' bài viết' + (user ? '' : ' (bản demo)'), badge: pending ? pending + ' bài chờ duyệt' : '' },
      { icon: SV.icon('user'), t: 'Nhân vật lịch sử', d: 'Hồ sơ nhân vật theo thời kỳ, triều đại, vai trò; tra cứu nhanh theo tên.', href: '#/more/figures', meta: figs + ' hồ sơ' + (user ? '' : ' (bản demo)') },
      { icon: SV.icon('clapperboard'), t: 'Video tư liệu', d: 'Video tham khảo theo khối và bài học.', href: '#/videos', meta: user ? 'Mở' : 'Cần đăng nhập', lock: !user },
      { icon: SV.icon('gamepad-2'), t: 'Minigame', d: 'Flashcard và kéo thả sắp xếp mốc thời gian để ôn tập nhanh.', href: '#/games', meta: user ? 'Mở' : 'Cần đăng nhập', lock: !user }
    ];
    const html = '<div class="wrap">' + U.pageHeader('Khác', 'Kho nội dung bổ trợ', 'Tư liệu lịch sử, nhân vật lịch sử, video tư liệu và minigame ôn tập ngoài bài học.') +
      '<div class="more-hub">' + items.map((it) =>
        '<a class="more-card" href="' + (it.lock ? '#/login' : it.href) + '"' + (it.lock ? ' data-locked="1"' : '') + '><span class="more-ic">' + it.icon + '</span>' +
        '<h3>' + esc(it.t) + '</h3><p>' + esc(it.d) + '</p>' +
        '<div class="more-foot"><span class="more-meta' + (it.lock ? ' lock' : '') + '">' + (it.lock ? (SV.icon('lock')+' ') : '') + esc(it.meta) + '</span>' +
        (it.badge ? '<span class="badge badge-warning">' + esc(it.badge) + '</span>' : '') + '<span class="more-go">' + (it.lock ? ('Đăng nhập '+SV.icon('arrow-right')) : ('Mở '+SV.icon('arrow-right'))) + '</span></div></a>').join('') + '</div>' +
      (r === 'guest' ? '<div class="notice mt-24">Bạn đang xem với tư cách <b>Khách</b>: chỉ đọc được tư liệu và nhân vật bản demo. <a href="#/login">Đăng nhập</a> hoặc <a href="#/register">đăng ký</a> để mở video, minigame và gửi tư liệu.</div>' : '') +
      (r === 'admin' ? '<div class="notice mt-24">Quản trị viên chỉ có quyền xem các nội dung này.</div>' : '') +
      '</div>';
    return { html, mount() {} };
  }

  /* ========================== TƯ LIỆU LỊCH SỬ ========================== */
  function cover(a) {
    const p = periodById(a.periodId);
    const idx = Math.max(0, M.periods.indexOf(p));
    return a.imageUrl ? '<img class="doc-img" src="' + esc(a.imageUrl) + '" alt="' + esc(a.title) + '" loading="lazy">'
      : '<img class="doc-img" src="' + esc(SV.art.articleCover(a)) + '" alt="' + esc(a.title) + '" loading="lazy">';
  }
  const statusBadge = (st) => st === 'pending' ? U.badge('Chờ duyệt', 'warning') : st === 'rejected' ? U.badge('Bị từ chối', 'danger') : U.badge('Đã đăng', 'success');

  function articleCard(a, i) {
    const p = periodById(a.periodId);
    return '<a class="doc-card" href="#/more/documents/' + esc(a.periodId) + '/' + esc(a.id) + '">' +
      '<div class="doc-media"><span class="doc-no">' + (i + 1) + '</span>' + cover(a) + '<span class="doc-tag">' + esc(p.name) + '</span></div>' +
      '<div class="doc-body"><h3>' + esc(a.title) + '</h3><p>' + esc(a.summary) + '</p>' +
      '<div class="doc-meta"><span>' + esc(nameOf(a.authorId)) + '</span><span>' + U.fmtDate(a.createdAt) + '</span><span>' + a.readMin + ' phút đọc</span><span>' + num(a.views) + ' lượt xem</span></div></div></a>';
  }

  function viewDocuments(params, user) {
    if (params[0] === 'review') return docReview(user);
    if (params[0] && params[1]) return docDetail(params[0], params[1], user);
    if (params[0]) return docPeriod(params[0], user);
    return docPeriods(user);
  }

  function submitButton(user, pid) {
    if (!user) return '<a class="btn" href="#/login">Đăng nhập để gửi tư liệu</a>';
    if (user.role === 'admin') return '';
    return '<button class="btn btn-primary" data-new-doc="' + esc(pid || '') + '">' + (P.publishesDirectly(user) ? '+ Đăng tư liệu' : '+ Gửi tư liệu (chờ giáo viên duyệt)') + '</button>';
  }
  function pendingBanner(user) {
    if (!isStaff(user)) return '';
    const n = S.listArticles({ status: 'pending' }).filter((a) => P.canReviewArticle(user, a)).length;
    return ('<div class="notice notice-warn row-between mb-16"><span>'+SV.icon('inbox')+' ') + (n ? '<b>' + n + ' tư liệu</b> của học sinh đang chờ bạn duyệt.' : 'Không có tư liệu nào đang chờ duyệt.') + '</span><a class="btn btn-sm' + (n ? ' btn-primary' : '') + '" href="#/more/documents/review">Mở hàng chờ duyệt</a></div>';
  }
  function bindNewDoc(el, user) {
    el.querySelectorAll('[data-new-doc]').forEach((b) => b.addEventListener('click', () => openArticleEditor(user, null, b.dataset.newDoc)));
  }

  function docPeriods(user) {
    const mine = user && user.role === 'student' ? S.listArticles({ authorId: user.id }) : [];
    const cards = M.periods.map((p) => {
      const n = S.listArticles({ periodId: p.id, status: 'approved' }).filter(visibleTo(user)).length;
      return '<a class="period-card" href="#/more/documents/' + p.id + '"><span class="period-ic">' + p.icon + '</span>' +
        '<h3>' + esc(p.name) + '</h3><small>' + esc(p.range) + '</small><p>' + esc(p.desc) + '</p><b class="period-go">' + n + (' bài viết '+SV.icon('arrow-right')+'</b></a>');
    }).join('');
    const mineHtml = mine.length ? '<h3 class="section-title mt-24">Tư liệu tôi đã gửi</h3><div class="mine-list">' + mine.map((a) =>
      '<div class="mine-row"><div><b>' + esc(a.title) + '</b><div class="small muted">' + esc(periodById(a.periodId).name) + ' · ' + U.fmtDate(a.createdAt) + '</div>' +
      (a.status === 'rejected' && a.reviewNote ? '<div class="u-e09362 small">Lý do: ' + esc(a.reviewNote) + '</div>' : '') + '</div>' +
      '<div class="mine-act">' + statusBadge(a.status) +
      (a.status === 'approved' ? '<a class="btn btn-sm" href="#/more/documents/' + a.periodId + '/' + a.id + '">Xem</a>' : '<button class="btn btn-sm" data-edit-doc="' + a.id + '">Sửa & gửi lại</button><button class="btn btn-sm" data-del-doc="' + a.id + '">Xóa</button>') +
      '</div></div>').join('') + '</div>' : '';
    const html = '<div class="wrap">' + U.pageHeader('Khác · Tư liệu lịch sử', 'Các thời kỳ lịch sử', 'Chọn một niên đại để đọc bài viết và các sự kiện liên quan. Tư liệu do giáo viên tải lên; học sinh có thể gửi bài và chờ giáo viên duyệt.', submitButton(user)) +
      moreTabs() + pendingBanner(user) +
      '<div class="period-grid">' + cards + '</div>' + mineHtml +
      (!user ? '<div class="notice mt-24">Khách chỉ xem được các tư liệu bản demo. Đăng nhập để xem toàn bộ tư liệu của giáo viên và gửi tư liệu của bạn.</div>' : '') + '</div>';
    return { html, mount(el) { bindNewDoc(el, user); bindMine(el, user); } };
  }

  function bindMine(el, user) {
    el.querySelectorAll('[data-edit-doc]').forEach((b) => b.addEventListener('click', () => openArticleEditor(user, S.articleById(b.dataset.editDoc))));
    el.querySelectorAll('[data-del-doc]').forEach((b) => b.addEventListener('click', async () => {
      const a = S.articleById(b.dataset.delDoc);
      if (!a || !P.canEditArticle(user, a)) return;
      if (!(await U.confirm({ title: 'Xóa tư liệu', message: 'Xóa "' + a.title + '"?', detail: 'Tư liệu sẽ bị xóa vĩnh viễn.' }))) return;
      S.deleteArticle(a.id, user); U.toast('Đã xóa tư liệu.'); SV.render();
    }));
  }

  function docPeriod(pid, user) {
    const p = M.periods.find((x) => x.id === pid);
    if (!p) return { html: '<div class="wrap">' + U.empty('Không tìm thấy thời kỳ', 'Quay lại danh sách thời kỳ.', '<a class="btn btn-primary" href="#/more/documents">Về danh sách</a>') + '</div>', mount() {} };
    const list = S.listArticles({ periodId: pid, status: 'approved' }).filter(visibleTo(user));
    const html = '<div class="wrap">' + U.pageHeader('Tư liệu lịch sử · ' + p.range, p.name, p.desc, submitButton(user, pid)) +
      ('<div class="tabs more-tabs"><a class="tab" href="#/more">'+SV.icon('arrow-left')+' Khác</a><a class="tab" href="#/more/documents">Tất cả thời kỳ</a></div>') + pendingBanner(user) +
      (list.length ? '<div class="doc-grid">' + list.map(articleCard).join('') + '</div>' :
        U.empty('Chưa có bài viết', isStaff(user) ? 'Hãy đăng tư liệu đầu tiên cho thời kỳ này.' : 'Giáo viên chưa đăng tư liệu cho thời kỳ này.' + (user ? ' Bạn có thể gửi tư liệu để giáo viên duyệt.' : ''))) + '</div>';
    return { html, mount(el) { bindNewDoc(el, user); } };
  }

  function docDetail(pid, aid, user) {
    const a = S.articleById(aid);
    if (!a || !P.canViewArticle(user, a)) {
      return { html: '<div class="wrap">' + U.empty('Không tìm thấy tư liệu', 'Tư liệu không tồn tại hoặc chưa được duyệt.', '<a class="btn btn-primary" href="#/more/documents/' + esc(pid) + '">Quay lại</a>') + '</div>', mount() {} };
    }
    const p = periodById(a.periodId);
    const canReview = a.status === 'pending' && P.canReviewArticle(user, a);
    const canEdit = P.canEditArticle(user, a);
    const html = ('<div class="wrap doc-read"><div class="tabs more-tabs"><a class="tab" href="#/more">'+SV.icon('arrow-left')+' Khác</a><a class="tab" href="#/more/documents/') + esc(a.periodId) + '">' + esc(p.name) + '</a></div>' +
      (a.status !== 'approved' ? '<div class="notice notice-warn mb-16">Trạng thái: ' + statusBadge(a.status) + (a.status === 'pending' ? ' — Tư liệu chỉ hiển thị với mọi người sau khi giáo viên duyệt.' : (a.reviewNote ? ' — Lý do: ' + esc(a.reviewNote) : '')) + '</div>' : '') +
      '<article class="card doc-article">' + (a.imageUrl ? '<img class="doc-hero" src="' + esc(a.imageUrl) + '" alt="' + esc(a.title) + '">' : '') +
      '<span class="kicker">' + esc(p.name) + ' · ' + esc(p.range) + '</span><h1>' + esc(a.title) + '</h1>' +
      ('<div class="doc-meta big"><span>'+SV.icon('pen-line')+' ') + esc(nameOf(a.authorId)) + ('</span><span>'+SV.icon('calendar')+' ') + U.fmtDate(a.createdAt) + ('</span><span>'+SV.icon('timer')+' ') + a.readMin + (' phút đọc</span><span>'+SV.icon('eye')+' ') + num(a.views) + ' lượt xem</span></div>' +
      '<p class="doc-lead">' + esc(a.summary) + '</p>' +
      (a.body || []).map((t) => '<p>' + esc(t) + '</p>').join('') +
      (a.source ? '<p class="small muted">Nguồn tham khảo: ' + esc(/^https?:\/\//.test(a.source) ? a.source.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : a.source) + '</p>' : '') +
      '<div class="u-af49a3 row-between mt-24"><a class="btn" href="#/timeline">Xem trên dòng thời gian</a><span data-css="display:flex;gap:8px;flex-wrap:wrap">' +
      (canReview ? '<button class="btn btn-primary" data-approve="' + a.id + '">Duyệt & đăng</button><button class="btn" data-reject="' + a.id + '">Từ chối</button>' : '') +
      (canEdit ? '<button class="btn" data-edit-doc="' + a.id + '">Sửa</button><button class="btn" data-del-doc="' + a.id + '">Xóa</button>' : '') + '</span></div>' +
      '</article></div>';
    return { html, mount(el) {
      if (a.status === 'approved') {
        const key = 'sv-seen-' + a.id;
        let seen = false; try { seen = sessionStorage.getItem(key); sessionStorage.setItem(key, '1'); } catch (e) { /* bỏ qua */ }
        if (!seen) S.bumpArticleView(a.id);
      }
      bindMine(el, user);
      el.querySelectorAll('[data-edit-doc]').forEach((b) => b.addEventListener('click', () => openArticleEditor(user, a)));
      bindReview(el, user);
    } };
  }

  function bindReview(el, user) {
    el.querySelectorAll('[data-approve]').forEach((b) => b.addEventListener('click', () => {
      const a = S.articleById(b.dataset.approve); if (!a || !P.canReviewArticle(user, a)) return;
      S.reviewArticle(a.id, user, true, ''); U.toast('Đã duyệt và đăng tư liệu.'); SV.render();
    }));
    el.querySelectorAll('[data-reject]').forEach((b) => b.addEventListener('click', () => {
      const a = S.articleById(b.dataset.reject); if (!a || !P.canReviewArticle(user, a)) return;
      U.openModal('Từ chối tư liệu', '<p class="small muted">Ghi rõ lý do để học sinh chỉnh sửa và gửi lại.</p>' +
        '<label class="label mt-16">Lý do / góp ý</label><textarea class="u-3f36b3 textarea" id="rj-note" placeholder="Ví dụ: Cần bổ sung nguồn tham khảo…"></textarea>' +
        '<button class="btn btn-primary btn-block mt-16" id="rj-ok">Từ chối tư liệu</button>', (root, close) => {
        root.querySelector('#rj-ok').addEventListener('click', () => {
          S.reviewArticle(a.id, user, false, root.querySelector('#rj-note').value); U.toast('Đã từ chối tư liệu.', 'warning'); close(); SV.render();
        });
      });
    }));
  }

  function docReview(user) {
    if (!isStaff(user)) {
      return { html: '<div class="wrap">' + U.empty('Chỉ giáo viên và quản trị viên mới duyệt được tư liệu', 'Học sinh gửi tư liệu sẽ được giáo viên của lớp kiểm tra.', '<a class="btn btn-primary" href="#/more/documents">Về Tư liệu lịch sử</a>') + '</div>', mount() {} };
    }
    const pending = S.listArticles({ status: 'pending' }).filter((a) => P.canReviewArticle(user, a));
    const recent = S.listArticles({}).filter((a) => a.status === 'rejected' && P.canReviewArticle(user, a)).slice(-5);
    const row = (a) => '<article class="card review-card"><div class="u-d0923b row-between"><div class="u-7b62ef">' +
      '<span class="kicker">' + esc(periodById(a.periodId).name) + '</span><h3 class="card-title">' + esc(a.title) + '</h3>' +
      '<p class="small muted">Gửi bởi <b>' + esc(nameOf(a.authorId)) + '</b>' + (S.userById(a.authorId) && S.userById(a.authorId).classId ? ' · lớp ' + esc((S.classById(S.userById(a.authorId).classId) || {}).name || '') : '') + ' · ' + U.fmtDateTime(a.createdAt) + '</p></div>' +
      (a.imageUrl ? '<img class="review-thumb" src="' + esc(a.imageUrl) + '" alt="">' : '') + '</div>' +
      '<details class="mt-8"><summary>Xem nội dung</summary><div class="review-body"><p><i>' + esc(a.summary) + '</i></p>' + (a.body || []).map((t) => '<p>' + esc(t) + '</p>').join('') + (a.source ? '<p class="small muted">Nguồn: ' + esc(a.source) + '</p>' : '') + '</div></details>' +
      (a.status === 'pending' ? '<div class="u-304cd5 row-between mt-16"><span></span><span data-css="display:flex;gap:8px"><button class="btn" data-reject="' + a.id + '">Từ chối</button><button class="btn btn-primary" data-approve="' + a.id + '">Duyệt & đăng</button></span></div>' : '<div class="mt-8">' + statusBadge(a.status) + (a.reviewNote ? ' <span class="small muted">' + esc(a.reviewNote) + '</span>' : '') + '</div>') + '</article>';
    const html = '<div class="wrap">' + U.pageHeader('Tư liệu lịch sử', 'Hàng chờ duyệt', 'Tư liệu do học sinh gửi. Chỉ sau khi bạn duyệt, bài mới hiển thị cho mọi người.') +
      ('<div class="tabs more-tabs"><a class="tab" href="#/more">'+SV.icon('arrow-left')+' Khác</a></div>') +
      (pending.length ? '<div class="review-list">' + pending.map(row).join('') + '</div>' : U.empty('Không có tư liệu nào chờ duyệt', 'Khi học sinh gửi tư liệu mới, bài sẽ xuất hiện ở đây.')) +
      (recent.length ? '<h3 class="section-title mt-24">Đã từ chối gần đây</h3><div class="review-list">' + recent.map(row).join('') + '</div>' : '') + '</div>';
    return { html, mount(el) { bindReview(el, user); } };
  }

  /* ------- Đọc ảnh: thu nhỏ về JPEG để vừa bộ nhớ trình duyệt ------- */
  function readImage(file, cb) {
    if (!/^image\//.test(file.type)) return cb(null, 'Chỉ nhận file ảnh.');
    if (file.size > 12 * 1024 * 1024) return cb(null, 'Ảnh tối đa 12 MB.');
    const fr = new FileReader();
    fr.onerror = () => cb(null, 'Không đọc được ảnh.');
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => cb(null, 'Không đọc được ảnh.');
      img.onload = () => {
        const k = Math.min(1, 900 / img.width), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', 0.72));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function openArticleEditor(user, art, pid) {
    if (!user) { location.hash = '#/login'; return; }
    const direct = P.publishesDirectly(user);
    let image = art ? art.imageUrl || '' : '';
    const body = '<div class="notice mb-16">' + (direct ? 'Tư liệu sẽ hiển thị công khai ngay sau khi đăng.' : 'Tư liệu sẽ ở trạng thái <b>chờ duyệt</b> và chỉ hiển thị với mọi người sau khi giáo viên đồng ý.') + '</div>' +
      '<label class="label">Thời kỳ lịch sử</label><select class="select" id="ae-period">' + M.periods.map((p) => '<option value="' + p.id + '"' + ((art ? art.periodId : pid) === p.id ? ' selected' : '') + '>' + esc(p.name) + ' (' + esc(p.range) + ')</option>').join('') + '</select>' +
      '<label class="label">Tiêu đề</label><input class="input" id="ae-title" maxlength="140" value="' + esc(art ? art.title : '') + '" placeholder="Ví dụ: Chiến thắng Bạch Đằng năm 938">' +
      '<label class="label">Tóm tắt (tùy chọn)</label><textarea class="u-68dd93 textarea" id="ae-summary" maxlength="300">' + esc(art ? art.summary : '') + '</textarea>' +
      '<label class="label">Nội dung (mỗi đoạn một dòng)</label><textarea class="u-27d508 textarea" id="ae-body">' + esc(art ? (art.body || []).join('\n') : '') + '</textarea>' +
      '<label class="label">Nguồn tham khảo (tùy chọn)</label><input class="input" id="ae-source" value="' + esc(art ? art.source : '') + '" placeholder="Tên sách hoặc tài liệu tham khảo">' +
      '<label class="label">Ảnh bìa (tùy chọn)</label><input type="file" id="ae-file" accept="image/*" class="input">' +
      '<div id="ae-prev" class="ae-prev"></div>' +
      '<button class="btn btn-primary btn-block mt-16" id="ae-save">' + (art ? 'Lưu' + (!direct ? ' & gửi lại' : '') : (direct ? 'Đăng tư liệu' : 'Gửi cho giáo viên duyệt')) + '</button>';
    U.openModal(art ? 'Sửa tư liệu' : (direct ? 'Đăng tư liệu lịch sử' : 'Gửi tư liệu cho giáo viên duyệt'), body, (root, close) => {
      const prev = root.querySelector('#ae-prev');
      const showPrev = () => { prev.innerHTML = image ? '<img src="' + esc(image) + '" alt="Ảnh bìa"><button type="button" class="btn btn-sm" id="ae-rm">Bỏ ảnh</button>' : ''; const rm = prev.querySelector('#ae-rm'); if (rm) rm.addEventListener('click', () => { image = ''; root.querySelector('#ae-file').value = ''; showPrev(); }); };
      showPrev();
      root.querySelector('#ae-file').addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        readImage(f, (data, err) => { if (err) { U.toast(err, 'danger'); e.target.value = ''; return; } image = data; showPrev(); });
      });
      root.querySelector('#ae-save').addEventListener('click', () => {
        const data = { periodId: root.querySelector('#ae-period').value, title: root.querySelector('#ae-title').value, summary: root.querySelector('#ae-summary').value,
          body: root.querySelector('#ae-body').value, source: root.querySelector('#ae-source').value, imageUrl: image };
        const r = art ? S.updateArticle(art.id, user, data) : S.submitArticle(user, data);
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(art ? (direct ? 'Đã lưu tư liệu.' : 'Đã gửi lại, chờ giáo viên duyệt.') : (direct ? 'Đã đăng tư liệu.' : 'Đã gửi! Tư liệu sẽ hiển thị sau khi giáo viên duyệt.'));
        close();
        const h = location.hash;
        if (/^#\/more\/documents\/[^/]+\/[^/]+$/.test(h) && !art) location.hash = '#/more/documents'; else SV.render();
      });
    });
  }

  /* ========================== NHÂN VẬT LỊCH SỬ ========================== */
  const ROLE_ORDER = ['Vua, chúa và người lập chính quyền', 'Lãnh đạo khởi nghĩa, phong trào và anh hùng', 'Tướng lĩnh, quan lại, nhà ngoại giao và hoạt động chính trị',
    'Nhà tư tưởng, văn hóa, giáo dục và khoa học', 'Nhân vật nước ngoài liên quan trực tiếp', 'Lãnh đạo thế giới và nhân vật đối chiếu'];
  const ROLE_SHORT = ['Vua, chúa', 'Lãnh đạo khởi nghĩa, anh hùng', 'Tướng lĩnh, quan lại', 'Nhà tư tưởng, văn hóa', 'Nhân vật nước ngoài', 'Lãnh đạo thế giới'];
  const ROLE_PHRASE = ['một vị vua, chúa hoặc người lập nên chính quyền', 'người lãnh đạo khởi nghĩa, phong trào hoặc anh hùng dân tộc',
    'tướng lĩnh, quan lại hoặc nhà hoạt động chính trị', 'nhà tư tưởng, văn hóa, giáo dục', 'nhân vật nước ngoài có liên quan trực tiếp đến lịch sử Việt Nam',
    'nhà lãnh đạo thế giới, thường được nhắc đến để đối chiếu lịch sử'];
  const UNDATED = 'Chưa xác định rõ niên đại';
  const roleIdx = (f) => Math.max(0, ROLE_ORDER.indexOf(f.role));
  const yearLabel = (e) => e.label || fmtYearNum(e.year);

  const imgOf = (f) => f.imageUrl || SV.art.portrait(S.figureFull(f));
  function figAvatar(f) {
    return '<span class="fig-av"><img src="' + esc(imgOf(f)) + '" alt="" loading="lazy"></span>';
  }
  function subtitleOf(f) {
    if (f.kind === 'Nhân vật truyền thuyết') return 'Truyền thuyết thời ' + (f.dynasty || 'dựng nước');
    return ROLE_SHORT[roleIdx(f)] + (f.dynasty ? ' · ' + f.dynasty : '');
  }
  /* Tiểu sử: dùng bài viết có sẵn / do giáo viên nhập; nếu chưa có thì tự dựng từ dữ liệu của hồ sơ */
  function bioOf(f) {
    if (f.bio && f.bio.length) return f.bio;
    const p = M.figurePeriods.find((q) => q.id === f.periodId);
    const short = String(f.name).split(' – ')[0];
    const who = f.kind === 'Nhân vật truyền thuyết' ? 'nhân vật truyền thuyết' : ROLE_PHRASE[roleIdx(f)];
    const out = [short + (f.years ? ' (' + f.years + ')' : '') + ' là ' + who + (f.dynasty ? ', gắn với ' + f.dynasty : '') + '. ' + f.summary];
    if (p) out.push('Bối cảnh lịch sử: ' + p.title + ' (' + p.sub + '). ' + p.note);
    const evs = S.eventsOfFigure(f);
    if (evs.length) out.push('Trên dòng thời gian, tên tuổi ' + short + ' gắn với: ' + evs.slice(0, 5).map((e) => yearLabel(e) + ' – ' + e.title).join('; ') + '.');
    return out;
  }
  function findFigureToken(tok) { return tok ? S.findFigure(tok) : null; }

  function viewFigures(params, user) {
    const all = S.allFigures(user ? null : { demoOnly: true });
    const uniq = (k) => [...new Set(all.map((x) => x[k]).filter(Boolean))];
    const tok = params[0] ? decodeURIComponent(params[0]) : '';
    const target = findFigureToken(tok);
    const f = { q: target ? '' : tok, period: '', dynasty: '', role: '', scope: '', kind: '' };
    const sel = (id, label, opts) => '<label class="fl"><span>' + label + '</span><select class="select" id="' + id + '"><option value="">Tất cả</option>' + opts.map((o) => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>').join('') + '</select></label>';
    const roles = ROLE_ORDER.filter((r) => all.some((x) => x.role === r)).concat(uniq('role').filter((r) => !ROLE_ORDER.includes(r)));
    const html = '<div class="wrap fig-page">' +
      '<div class="fig-hero"><h1>Nhân vật lịch sử</h1><p>Hồ sơ nhân vật lịch sử, niên đại, sự kiện và những mối liên hệ với dòng thời gian. Bấm vào một nhân vật để mở hồ sơ đầy đủ.</p></div>' + moreTabs() +
      '<div class="fig-search"><label class="fl"><span>Tìm nhân vật</span><input class="input" id="fg-q" placeholder="Tên, tên khác, niên đại, vai trò, sự kiện…" value="' + esc(f.q) + '"></label><b id="fg-count" class="fig-count"></b></div>' +
      '<div class="fig-filters">' +
      sel('fg-period', 'Thời kỳ', M.figurePeriods.map((p, i) => [p.id, String(i + 1).padStart(2, '0') + ' · ' + p.title])) +
      sel('fg-dynasty', 'Triều đại, chính thể', uniq('dynasty').map((x) => [x, x])) +
      sel('fg-role', 'Vai trò', roles.map((x) => [x, x])) +
      sel('fg-scope', 'Phạm vi lịch sử', uniq('scope').map((x) => [x, x])) +
      sel('fg-kind', 'Loại hồ sơ', uniq('kind').map((x) => [x, x])) + '</div>' +
      (P.canContribute(user) ? '<div class="fig-admin"><button class="btn btn-sm btn-primary" id="fg-add">+ ' + (user.role === 'student' ? 'Đề xuất nhân vật (giáo viên duyệt)' : 'Thêm nhân vật') + '</button></div>' + (user.role === 'student' ? SV.contrib.figurePanel(user) : '') : '') +
      '<p class="fig-sub" id="fg-sub"></p><div id="fg-chips" class="fig-chips"></div><div id="fg-list"></div></div>';

    return { html, mount(el) {
      const $ = (s) => el.querySelector(s);
      const matches = (x) => {
        if (f.period && x.periodId !== f.period) return false;
        if (f.dynasty && x.dynasty !== f.dynasty) return false;
        if (f.role && x.role !== f.role) return false;
        if (f.scope && x.scope !== f.scope) return false;
        if (f.kind && x.kind !== f.kind) return false;
        if (f.q) { const hay = norm([x.name, x.years, x.role, x.dynasty, x.summary, x.kind].join(' ')); return norm(f.q).split(/\s+/).every((w) => hay.includes(w)); }
        return true;
      };
      function renderList() {
        const list = S.allFigures(user ? null : { demoOnly: true }).filter(matches);
        $('#fg-count').textContent = list.length + ' hồ sơ';
        $('#fg-sub').textContent = list.length + ' hồ sơ · sắp xếp theo dòng thời gian Việt Nam';
        $('#fg-chips').innerHTML = M.figurePeriods.map((p, i) => {
          const n = list.filter((x) => x.periodId === p.id).length;
          return n ? '<button class="fig-chip" data-scroll="fp-' + p.id + '"><i>' + (i + 1) + '</i>' + esc(p.title) + ' <small>' + n + '</small></button>' : '';
        }).join('');
        if (!list.length) { $('#fg-list').innerHTML = U.empty('Không có hồ sơ phù hợp', 'Thử bỏ bớt bộ lọc hoặc đổi từ khóa tìm kiếm.'); return; }
        $('#fg-list').innerHTML = M.figurePeriods.map((p, i) => {
          const inP = list.filter((x) => x.periodId === p.id); if (!inP.length) return '';
          const dated = inP.filter((x) => x.years), undated = inP.filter((x) => !x.years);
          const groups = roles.map((r) => [r, dated.filter((x) => x.role === r)]).filter((g) => g[1].length);
          if (undated.length) groups.push([UNDATED, undated]);
          return '<section class="fig-sec" id="fp-' + p.id + '"><div class="fig-sec-head"><span class="fig-no">' + String(i + 1).padStart(2, '0') + '</span><div><h2>' + esc(p.title) + '</h2><small>' + esc(p.sub) + ' · ' + inP.length + ' hồ sơ</small></div></div>' +
            '<div class="fig-note">' + esc(p.note) + '</div>' +
            groups.map((g) => '<h4 class="fig-group">' + esc(g[0]) + ' <small>' + g[1].length + '</small></h4><div class="fig-grid">' + g[1].map((x) =>
              '<button class="fig-card" data-fig="' + esc(x.id) + '">' + figAvatar(x) + '<span class="fig-info"><b>' + esc(x.name) + '</b>' + (x.years ? '<em>' + esc(x.years) + '</em>' : '') +
              '<small>' + esc(x.summary) + '</small><span class="fig-tags">' + (x.dynasty ? '<i>' + esc(x.dynasty) + '</i>' : '') + (x.kind === 'Nhân vật truyền thuyết' ? '<i class="alt">Truyền thuyết</i>' : '') + '</span></span></button>').join('') + '</div>').join('') + '</section>';
        }).join('');
        el.querySelectorAll('[data-fig]').forEach((b) => b.addEventListener('click', () => openFigure(S.allFigures().find((x) => x.id === b.dataset.fig), user)));
        el.querySelectorAll('[data-scroll]').forEach((b) => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.scroll); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
      }
      const bind = (id, key) => $(id).addEventListener(key === 'q' ? 'input' : 'change', (e) => { f[key] = e.target.value; renderList(); });
      bind('#fg-q', 'q'); bind('#fg-period', 'period'); bind('#fg-dynasty', 'dynasty'); bind('#fg-role', 'role'); bind('#fg-scope', 'scope'); bind('#fg-kind', 'kind');
      const add = $('#fg-add'); if (add) add.addEventListener('click', () => openFigureEditor(user));
      renderList();
      if (target && (user || target.demo)) openFigure(target, user);
    } };
  }

  /* ------------------------- Hồ sơ nhân vật phóng to ------------------------- */
  const SIZE_KEY = 'suviet-fig-size';
  const getSize = () => { try { const s = localStorage.getItem(SIZE_KEY); if (s === 'm' || s === 'l' || s === 'f') return s; } catch (e) { /* bỏ qua */ } return 'l'; };
  const setSize = (v) => { try { localStorage.setItem(SIZE_KEY, v); } catch (e) { /* bỏ qua */ } };
  let figKeyHandler = null;

  function youtubeId(url) {
    const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    return m ? m[1] : '';
  }

  function openFigure(fig0, user, opts) {
    if (!fig0) return;
    const root = document.getElementById('modal-root');
    const isStudent = !!user && user.role === 'student';
    const canManage = P.canManageFigures(user);
    const stack = (opts && opts.stack) || [];
    let fig = S.figureFull(fig0), tab = 'overview', size = getSize(), awarded = false, timer = 0;
    const hashTok = () => (location.hash.match(/^#\/more\/figures\/(.+)$/) || [])[1];

    function close() {
      root.classList.remove('open'); root.innerHTML = ''; document.body.style.overflow = '';
      if (figKeyHandler) { document.removeEventListener('keydown', figKeyHandler); figKeyHandler = null; }
      clearTimeout(timer);
      if (hashTok()) { try { history.replaceState(null, '', '#/more/figures'); } catch (e) { /* bỏ qua */ } }
    }

    const alreadyRead = () => !isStudent || !!S.figureReadOf(user.id)[fig.id];
    const expBar = () => {
      if (!isStudent) return '';
      const done = alreadyRead();
      return '<div class="fp-exp' + (done ? ' done' : '') + '" id="fp-exp"><span class="fp-exp-ic">' + (done ? SV.icon('check') : SV.icon('square')) + '</span><span class="fp-exp-t">' + (done ? 'Đã nhận +' + SV.game.EXP_FIGURE + ' EXP' : 'Đọc hết bài để nhận +' + SV.game.EXP_FIGURE + ' EXP') + '</span>' +
        '<span class="fp-exp-track"><i id="fp-exp-fill" data-css="width:' + (done ? 100 : 0) + '%"></i></span></div>';
    };

    /* ---- Tổng quan ---- */
    function tabOverview() {
      const p = M.figurePeriods.find((q) => q.id === fig.periodId);
      const bio = bioOf(fig), cons = S.contemporaries(fig, 12), evs = S.eventsOfFigure(fig), lessons = S.lessonsOfFigure(fig).filter((l) => P.canViewLesson(user, l));
      const arts = S.articlesOfFigure(fig, user);
      const kindPill = fig.kind === 'Nhân vật truyền thuyết' ? 'Nhân vật truyền thuyết' : 'Nhân vật lịch sử';
      return '<section class="fp-card fp-intro"><div class="fp-portrait"><img src="' + esc(imgOf(fig)) + '" alt="' + esc(fig.name) + '"></div><div class="fp-intro-body">' +
        '<div class="fp-pills"><span class="fp-pill alt">' + kindPill + '</span><b class="fp-subtitle">' + esc(subtitleOf(fig)) + '</b>' +
        '<span class="fp-lineage">' + esc([fig.dynasty, p ? p.title : ''].filter(Boolean).join(' · ')) + '</span></div>' +
        (fig.years ? '<div class="fp-years">' + esc(fig.years) + '</div>' : '') +
        '<p class="fp-lead">' + esc(fig.summary) + '</p>' +
        '<div class="fp-jumps"><button data-jump="fp-bio">Tiểu sử</button>' + (cons.length ? '<button data-jump="fp-cons">Nhân vật cùng thời</button>' : '') + '<button data-jump="fp-src">Nguồn</button></div></div></section>' +
        '<section class="fp-card" id="fp-bio"><h3>Tiểu sử</h3>' + bio.map((t) => '<p>' + esc(t) + '</p>').join('') + '</section>' +
        ((evs.length || lessons.length) ? '<section class="fp-card"><h3>Liên hệ bài học và dòng thời gian</h3><div class="fp-links2">' +
          (lessons.length ? '<div><h4>Bài học nhắc đến nhân vật</h4><ul>' + lessons.map((l) => '<li><a href="#/library/' + l.grade + '/' + esc(l.id) + '" data-go>Lịch sử ' + l.grade + ' · Bài ' + esc(l.n) + ' — ' + esc(l.t) + '</a></li>').join('') + '</ul></div>' : '') +
          (evs.length ? '<div><h4>Mốc trên dòng thời gian</h4><ul>' + evs.map((e) => '<li><a href="#/timeline/' + e.year + '" data-go><b>' + esc(yearLabel(e)) + '</b> — ' + esc(e.title) + '</a></li>').join('') + '</ul></div>' : '') +
          '</div></section>' : '') +
        (cons.length ? '<section class="fp-card" id="fp-cons"><h3>Nhân vật cùng thời</h3><p class="fp-sub">Cùng thời kỳ: ' + esc(p ? p.title : '') + '</p><div class="fp-cons">' + cons.map((c) =>
          '<button class="fp-con" data-open-fig="' + esc(c.id) + '"><img src="' + esc(imgOf(c)) + '" alt=""><span><b>' + esc(c.name) + '</b><small>' + esc(c.years || subtitleOf(c)) + '</small></span></button>').join('') + '</div></section>' : '') +
        (arts.length ? '<section class="fp-card"><h3>Tư liệu lịch sử liên quan</h3><div class="fp-arts">' + arts.map((a) => '<a class="fp-art" href="#/more/documents/' + esc(a.periodId) + '/' + esc(a.id) + '" data-go><b>' + esc(a.title) + '</b><small>' + esc(a.summary) + '</small></a>').join('') + '</div></section>' : '') +
        '<section class="fp-card fp-source" id="fp-src"><h3>Nguồn và ghi chú</h3><p><b>Nguồn:</b> ' + esc(fig.source || (fig.kind === 'Nhân vật truyền thuyết' ? 'Lĩnh Nam chích quái, Đại Việt sử ký toàn thư; Sách giáo khoa Lịch sử THPT.' : 'Đại Việt sử ký toàn thư, Việt sử thông giám cương mục, Sách giáo khoa Lịch sử THPT.')) + '</p>' +
        '<p class="fp-note">' + (fig.imageUrl ? 'Hình ảnh do giáo viên tải lên.' : 'Hình ảnh là minh họa cách điệu, không phải chân dung lịch sử.') + ' Niên đại các nhân vật truyền thuyết chỉ mang tính ước lệ.</p></section>' +
        '<div class="fp-actions"><button class="btn btn-primary" data-tab="mindmap">Xem sơ đồ liên kết</button><button class="btn" data-tab="story">Câu chuyện bên lề</button><button class="btn" data-tab="video">Video</button>' +
        (canManage ? '<span class="fp-admin"><button class="btn btn-sm" data-fp-edit>Sửa hồ sơ</button> <button class="btn btn-sm btn-danger-o" data-fp-del>Xóa hồ sơ</button></span>' : '') + '</div>';
    }

    /* ---- Mindmap ---- */
    function tabMindmap() {
      const p = M.figurePeriods.find((q) => q.id === fig.periodId);
      const cons = S.contemporaries(fig, 6), evs = S.eventsOfFigure(fig).slice(0, 6), lessons = S.lessonsOfFigure(fig).filter((l) => P.canViewLesson(user, l)).slice(0, 5);
      const same = S.allFigures().filter((x) => x.id !== fig.id && fig.dynasty && x.dynasty === fig.dynasty).slice(0, 5);
      const group = (title, ic, items, cls) => '<div class="mm-group ' + cls + '"><h4><span>' + ic + '</span>' + title + '</h4>' + (items.length ? items.join('') : '<p class="mm-none">Chưa có dữ liệu.</p>') + '</div>';
      const figBtn = (c) => '<button class="mm-item" data-open-fig="' + esc(c.id) + '"><b>' + esc(String(c.name).split(' – ')[0]) + '</b><small>' + esc(c.years || '') + '</small></button>';
      return '<section class="fp-card"><h3>Sơ đồ liên kết</h3>' + bioOf(fig).slice(0, 1).map((t) => '<p>' + esc(t) + '</p>').join('') +
        '<div class="mm-board"><div class="mm-col mm-left">' +
        group('Cùng thời', SV.icon('users'), cons.map(figBtn), 'g1') +
        group('Triều đại · chính thể', SV.icon('landmark'), (fig.dynasty ? ['<div class="mm-pill">' + esc(fig.dynasty) + '</div>'] : []).concat(same.map(figBtn)), 'g2') +
        '</div><div class="mm-center"><div class="mm-photo"><img src="' + esc(imgOf(fig)) + '" alt=""></div><div class="mm-node">' + esc(String(fig.name).split(' – ')[0]) + '</div><small>' + esc(fig.years || (p ? p.sub : '')) + '</small></div>' +
        '<div class="mm-col mm-right">' +
        group('Sự kiện, trận chiến', SV.icon('swords'), evs.map((e) => '<a class="mm-item" href="#/timeline/' + e.year + '" data-go><b>' + esc(e.title) + '</b><small>' + esc(yearLabel(e)) + '</small></a>'), 'g3') +
        group('Bài học liên quan', SV.icon('book-open'), lessons.map((l) => '<a class="mm-item" href="#/library/' + l.grade + '/' + esc(l.id) + '" data-go><b>' + esc(l.t) + '</b><small>Lịch sử ' + l.grade + ' · Bài ' + esc(l.n) + '</small></a>'), 'g4') +
        '</div></div></section>';
    }

    /* ---- Câu chuyện ---- */
    function tabStory() {
      const st = fig.stories || [], arts = S.articlesOfFigure(fig, user);
      return '<section class="fp-card"><h3>Câu chuyện bên lề</h3>' +
        (st.length ? st.map((x) => '<article class="fp-story"><h4>' + esc(x.title) + '</h4><p>' + esc(x.text) + '</p></article>').join('') :
          '<p class="muted">Chưa có câu chuyện bên lề cho nhân vật này.' + (canManage ? ' Bấm “Sửa hồ sơ” để thêm câu chuyện.' : '') + '</p>') + '</section>' +
        (arts.length ? '<section class="fp-card"><h3>Tư liệu liên quan</h3><div class="fp-arts">' + arts.map((a) => '<a class="fp-art" href="#/more/documents/' + esc(a.periodId) + '/' + esc(a.id) + '" data-go><b>' + esc(a.title) + '</b><small>' + esc(a.summary) + '</small></a>').join('') + '</div></section>' : '') +
        ('<div class="fp-actions"><button class="btn" data-tab="overview">'+SV.icon('arrow-left')+' Về tổng quan</button></div>');
    }

    /* ---- Video ---- */
    function tabVideo() {
      const own = (fig.videos || []);
      const lessonIds = S.lessonsOfFigure(fig).map((l) => l.id);
      const mats = (S.state.materials || []).filter((m) => (!m.status || m.status === 'approved') && m.type === 'video' && m.url && (lessonIds.indexOf(m.eventId) >= 0 || norm(m.title).indexOf(norm(String(fig.name).split(' – ')[0])) >= 0));
      const embeds = own.map((u) => { const id = youtubeId(u); return id ? '<div class="fp-video"><iframe src="https://www.youtube.com/embed/' + id + '" title="Video về ' + esc(fig.name) + '" loading="lazy" allowfullscreen></iframe></div>' : '<div class="fp-art"><b>Video chưa phát được trong trang</b><small>Chỉ hỗ trợ video YouTube. Hãy sửa hồ sơ và dán lại đường dẫn YouTube.</small></div>'; });
      return '<section class="fp-card"><h3>Video</h3>' + (embeds.length ? embeds.join('') : '<p class="muted">Giáo viên chưa gắn video riêng cho nhân vật này.' + (canManage ? ' Bấm “Sửa hồ sơ” để thêm đường dẫn YouTube.' : '') + '</p>') +
        (mats.length ? '<h4 class="fp-h4">Video tư liệu trong thư viện</h4><div class="fp-arts">' + mats.map((m) => { const vid = youtubeId(m.url); return vid ? '<div class="fp-video"><iframe src="https://www.youtube.com/embed/' + vid + '" title="' + esc(m.title) + '" loading="lazy" allowfullscreen></iframe></div>' : '<a class="fp-art" href="#/videos" data-go><b>' + esc(m.title) + '</b><small>Xem trong mục Video tư liệu</small></a>'; }).join('') + '</div>' : '') +
        '<p class="fp-note mt-16">Muốn xem thêm? Mở mục <a href="#/videos" data-go>Video tư liệu</a> của thư viện.</p></section>' +
        ('<div class="fp-actions"><button class="btn" data-tab="overview">'+SV.icon('arrow-left')+' Về tổng quan</button></div>');
    }

    function draw() {
      const tabs = [['overview', 'Tổng quan'], ['mindmap', 'Mindmap'], ['story', 'Câu chuyện'], ['video', 'Video']];
      root.innerHTML = '<div class="modal-backdrop fp-backdrop"><div class="fp fp-' + size + '" role="dialog" aria-modal="true" aria-label="Hồ sơ nhân vật ' + esc(fig.name) + '">' +
        '<div class="fp-head"><div class="fp-title"><small class="fp-kicker">HỒ SƠ NHÂN VẬT</small><h2>' + esc(String(fig.name).split(' – ')[0]) + '</h2><div class="fp-tag">' + esc(subtitleOf(fig)) + '</div>' + expBar() + '</div>' +
        '<div class="fp-ctrls">' + (stack.length ? ('<button class="fp-btn" data-fp-back>'+SV.icon('arrow-left')+' Quay lại</button>') : '') +
        '<span class="fp-seg" role="group" aria-label="Kích thước">' + [['m', 'Vừa'], ['l', 'Rộng'], ['f', 'Full']].map((s) => '<button class="' + (size === s[0] ? 'on' : '') + '" data-size="' + s[0] + '">' + s[1] + '</button>').join('') + '</span>' +
        ('<button class="fp-btn fp-x" data-fp-close aria-label="Đóng">'+SV.icon('x')+'</button></div></div>') +
        '<div class="fp-bar"><div class="fp-tabs" role="tablist">' + tabs.map((t) => '<button role="tab" class="' + (tab === t[0] ? 'on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>').join('') + ('</div><button class="fp-btn" data-fp-share>'+SV.icon('arrow-up-right')+' Chia sẻ</button></div>') +
        '<div class="fp-scroll" id="fp-scroll"><div class="fp-content">' + (tab === 'mindmap' ? tabMindmap() : tab === 'story' ? tabStory() : tab === 'video' ? tabVideo() : tabOverview()) + '</div></div></div></div>';
      root.classList.add('open'); document.body.style.overflow = 'hidden';
      bind();
    }

    function setBar(pct) {
      const fill = root.querySelector('#fp-exp-fill'); if (fill) fill.style.width = Math.round(pct * 100) + '%';
    }
    function finishRead() {
      if (!isStudent || awarded || alreadyRead()) return;
      awarded = true;
      if (S.markFigureRead(user.id, fig.id)) U.toast('Đã đọc hết hồ sơ “' + String(fig.name).split(' – ')[0] + '” · +' + SV.game.EXP_FIGURE + ' EXP');
      const bar = root.querySelector('#fp-exp');
      if (bar) { bar.classList.add('done'); bar.querySelector('.fp-exp-t').textContent = 'Đã nhận +' + SV.game.EXP_FIGURE + ' EXP'; bar.querySelector('.fp-exp-ic').innerHTML = SV.icon('check'); }
      setBar(1);
    }
    function onScroll() {
      if (!isStudent || tab !== 'overview' || alreadyRead()) return;
      const sc = root.querySelector('#fp-scroll'); if (!sc) return;
      const max = sc.scrollHeight - sc.clientHeight;
      const pct = max <= 4 ? 0 : Math.min(1, sc.scrollTop / max);
      setBar(pct);
      if (pct >= 0.985) finishRead();
    }

    function go(newFig, push) {
      if (push) stack.push(fig0);
      fig0 = newFig; fig = S.figureFull(newFig); tab = 'overview'; awarded = false; clearTimeout(timer);
      draw();
    }

    function bind() {
      const q = (s) => root.querySelector(s);
      root.querySelectorAll('[data-fp-close]').forEach((b) => b.addEventListener('click', close));
      q('.fp-backdrop').addEventListener('mousedown', (e) => { if (e.target.classList.contains('fp-backdrop')) close(); });
      const back = q('[data-fp-back]');
      if (back) back.addEventListener('click', () => { const prev = stack.pop(); if (prev) go(prev, false); });
      root.querySelectorAll('[data-size]').forEach((b) => b.addEventListener('click', () => { size = b.dataset.size; setSize(size); const d = q('.fp'); d.className = 'fp fp-' + size; root.querySelectorAll('[data-size]').forEach((x) => x.classList.toggle('on', x === b)); onScroll(); }));
      root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); const sc = q('#fp-scroll'); if (sc) sc.scrollTop = 0; if (tab === 'overview') schedule(); }));
      root.querySelectorAll('[data-open-fig]').forEach((b) => b.addEventListener('click', () => { const nf = S.allFigures().find((x) => x.id === b.dataset.openFig); if (nf) go(nf, true); }));
      root.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', () => close()));
      root.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
      const sh = q('[data-fp-share]');
      if (sh) sh.addEventListener('click', () => {
        const url = location.href.split('#')[0] + '#/more/figures/' + encodeURIComponent(fig.id);
        const ok = () => U.toast('Đã sao chép liên kết hồ sơ.');
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, () => window.prompt('Sao chép liên kết:', url));
        else window.prompt('Sao chép liên kết:', url);
      });
      const ed = q('[data-fp-edit]'); if (ed) ed.addEventListener('click', () => { close(); openFigureEditor(user, fig0); });
      const del = q('[data-fp-del]');
      if (del) del.addEventListener('click', async () => {
        const x = fig0; close();
        if (!(await U.confirm({ title: 'Xóa hồ sơ', message: 'Xóa nhân vật "' + x.name + '"?', detail: 'Hồ sơ sẽ biến mất khỏi mục Nhân vật lịch sử của mọi người.' }))) return;
        S.deleteFigure(x.id, user); U.toast('Đã xóa hồ sơ.'); SV.render();
      });
      const sc = q('#fp-scroll'); if (sc) sc.addEventListener('scroll', onScroll, { passive: true });
      if (tab === 'overview') schedule();
    }
    /* Nội dung quá ngắn, không cần cuộn: tính là đã đọc sau một lúc dừng lại */
    function schedule() {
      clearTimeout(timer);
      if (!isStudent || alreadyRead()) return;
      timer = setTimeout(() => { const sc = root.querySelector('#fp-scroll'); if (sc && tab === 'overview' && sc.scrollHeight - sc.clientHeight <= 4) finishRead(); }, 1500);
    }

    if (figKeyHandler) document.removeEventListener('keydown', figKeyHandler);
    figKeyHandler = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', figKeyHandler);
    draw();
  }

  function openFigureEditor(user, fig) {
    const full = fig ? S.figureFull(fig) : {};
    const f = full;
    const v = (k) => esc(f[k] == null ? '' : f[k]);
    let imageUrl = fig ? (fig.imageUrl || '') : '';
    const story = (f.stories && f.stories[0]) || {};
    const body = '<label class="label">Tên nhân vật</label><input class="input" id="fe-name" value="' + v('name') + '">' +
      '<label class="label">Thời kỳ</label><select class="select" id="fe-period">' + M.figurePeriods.map((p, i) => '<option value="' + p.id + '"' + (f.periodId === p.id ? ' selected' : '') + '>' + String(i + 1).padStart(2, '0') + ' · ' + esc(p.title) + '</option>').join('') + '</select>' +
      '<label class="label">Vai trò</label><select class="select" id="fe-role">' + ROLE_ORDER.map((r) => '<option' + (f.role === r ? ' selected' : '') + '>' + esc(r) + '</option>').join('') + '</select>' +
      '<div class="form-row"><div><label class="label">Niên đại (vd 1380 – 1442)</label><input class="input" id="fe-years" value="' + v('years') + '"></div><div><label class="label">Năm gắn timeline (tùy chọn)</label><input class="input" id="fe-year" placeholder="vd 1427" value="' + v('year') + '"></div></div>' +
      '<label class="label">Triều đại / chính thể</label><input class="input" id="fe-dyn" value="' + v('dynasty') + '">' +
      '<label class="label">Tóm tắt (hiện ở thẻ nhân vật)</label><textarea class="u-89ac00 textarea" id="fe-sum">' + v('summary') + '</textarea>' +
      '<label class="label">Tiểu sử (mỗi đoạn một dòng)</label><textarea class="u-ac202d textarea" id="fe-bio" placeholder="Để trống để hệ thống tự dựng tiểu sử ngắn từ tóm tắt và dòng thời gian.">' + esc(((fig && fig.bio) || f.bio || []).join('\n\n')) + '</textarea>' +
      '<label class="label">Ảnh nhân vật</label><div class="fe-img"><img id="fe-img-prev" src="' + esc(imageUrl || (fig ? SV.art.portrait(full) : '')) + '" alt="" data-css="' + (imageUrl || fig ? '' : 'display:none') + '"><div><input type="file" accept="image/*" id="fe-img-file"> <button type="button" class="btn btn-sm" id="fe-img-clear">Dùng hình minh họa mặc định</button><p class="small muted mt-8">Chỉ tải ảnh bạn có quyền sử dụng (ảnh tự chụp, tư liệu công cộng hoặc đã được cho phép).</p></div></div>' +
      '<label class="label">Nguồn tham khảo</label><input class="input" id="fe-src" value="' + v('source') + '" placeholder="Tên sách, bài viết hoặc đường dẫn">' +
      '<label class="label">Video (mỗi dòng một đường dẫn, ưu tiên YouTube)</label><textarea class="u-68dd93 textarea" id="fe-vid">' + esc((f.videos || []).join('\n')) + '</textarea>' +
      '<label class="label">Câu chuyện bên lề — tiêu đề</label><input class="input" id="fe-st-t" value="' + esc(story.title || '') + '">' +
      '<label class="label">Câu chuyện bên lề — nội dung</label><textarea class="u-3f36b3 textarea" id="fe-st-x">' + esc(story.text || '') + '</textarea>' +
      '<button class="btn btn-primary btn-block mt-16" id="fe-save">' + (fig ? 'Lưu thay đổi' : 'Thêm nhân vật') + '</button>';
    U.openModal(fig ? 'Sửa nhân vật lịch sử' : 'Thêm nhân vật lịch sử', body, (root, close) => {
      const prev = root.querySelector('#fe-img-prev');
      root.querySelector('#fe-img-file').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        readImage(file, (data, err) => { if (err) { U.toast(err, 'danger'); return; } imageUrl = data; prev.src = data; prev.style.display = ''; });
      });
      root.querySelector('#fe-img-clear').addEventListener('click', () => { imageUrl = ''; prev.src = fig ? SV.art.portrait(full) : ''; prev.style.display = fig ? '' : 'none'; });
      root.querySelector('#fe-save').addEventListener('click', () => {
        const g = (id) => root.querySelector(id).value;
        const data = { name: g('#fe-name'), periodId: g('#fe-period'), role: g('#fe-role'), years: g('#fe-years'), year: g('#fe-year'), dynasty: g('#fe-dyn'), summary: g('#fe-sum'),
          bio: g('#fe-bio'), imageUrl, source: g('#fe-src'), videos: g('#fe-vid'), storyTitle: g('#fe-st-t'), storyText: g('#fe-st-x'), keepImage: false };
        const r = fig ? S.updateFigure(fig.id, user, data) : S.addFigure(user, data);
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(fig ? 'Đã lưu nhân vật.' : (user.role === 'student' ? 'Đã gửi nhân vật cho giáo viên duyệt.' : 'Đã thêm nhân vật.')); close(); SV.render();
      });
    });
  }

  /* ============================ DÒNG THỜI GIAN ============================ */
  function relatedArticlesOfEvent(e, user) {
    const al = [].concat.apply([], (e.figs || []).map((n) => S.aliasesOf(n))).filter((a) => a.length > 4);
    const tok = norm(e.title).replace(/[()\d\-–]/g, ' ').split(/\s+/).filter((w) => w.length > 3);
    return S.listArticles({ status: 'approved' }).filter((a) => {
      if (!user && !a.demo) return false;
      const hay = norm(a.title + ' ' + a.summary);
      return al.some((x) => hay.indexOf(x) >= 0) || tok.filter((w) => hay.indexOf(w) >= 0).length >= 2;
    }).slice(0, 3);
  }

  function openTlEditor(user, ev, preset) {
    const e = ev || preset || { scope: 'vn', year: '', label: '', title: '', desc: '', figs: [], lessonId: '' };
    const lessons = S.allLessons();
    const opts = '<option value="">— Không gắn bài học —</option>' + [10, 11, 12].map((g) => '<optgroup label="Lịch sử ' + g + '">' +
      lessons.filter((l) => Number(l.grade) === g).map((l) => '<option value="' + esc(l.id) + '"' + (e.lessonId === l.id ? ' selected' : '') + '>Bài ' + esc(l.n) + ' · ' + esc(l.t) + '</option>').join('') + '</optgroup>').join('');
    const body = '<div class="form-row"><div><label class="label">Phạm vi</label><select class="select" id="te-scope"><option value="vn"' + (e.scope === 'vn' ? ' selected' : '') + ('>'+SV.icon('flag')+' Việt Nam</option><option value="tw"') + (e.scope === 'tw' ? ' selected' : '') + ('>'+SV.icon('globe')+' Thế giới</option></select></div>') +
      '<div><label class="label">Năm (TCN: nhập số âm, vd -179)</label><input class="input" id="te-year" inputmode="numeric" value="' + esc(e.year) + '"></div></div>' +
      '<label class="label">Nhãn thay cho năm (tùy chọn, vd “Thế kỷ I”)</label><input class="input" id="te-label" value="' + esc(e.label || '') + '">' +
      '<label class="label">Tên sự kiện</label><input class="input" id="te-title" value="' + esc(e.title) + '">' +
      '<label class="label">Mô tả ngắn</label><textarea class="u-278063 textarea" id="te-desc">' + esc(e.desc) + '</textarea>' +
      '<label class="label">Nhân vật liên quan (cách nhau bằng dấu phẩy)</label><input class="input" id="te-figs" value="' + esc((e.figs || []).join(', ')) + '" placeholder="vd Trần Hưng Đạo, Trần Quang Khải">' +
      '<label class="label">Bài học liên quan (bấm vào mốc sẽ mở bài này)</label><select class="select" id="te-lesson">' + opts + '</select>' +
      '<button class="btn btn-primary btn-block mt-16" id="te-save">' + (ev ? 'Lưu thay đổi' : 'Thêm sự kiện') + '</button>';
    U.openModal(ev ? 'Sửa sự kiện' : 'Thêm sự kiện lên dòng thời gian', body, (root, close) => {
      root.querySelector('#te-save').addEventListener('click', () => {
        const g = (id) => root.querySelector(id).value;
        const data = { scope: g('#te-scope'), year: g('#te-year'), label: g('#te-label'), title: g('#te-title'), desc: g('#te-desc'), figs: g('#te-figs'), lessonId: g('#te-lesson') };
        const r = ev ? S.updateTlEvent(ev.id, user, data) : S.addTlEvent(user, data);
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(ev ? 'Đã lưu sự kiện.' : 'Đã thêm sự kiện.'); close(); SV.render();
        const y = r.event.year; setTimeout(() => { const t = document.getElementById('tl-y' + String(y).replace('-', 'm')); if (t) t.scrollIntoView({ block: 'center' }); }, 120);
      });
    });
  }

  /* Học sinh xin giáo viên cấp quyền xem bài khối khác ngay trên dòng thời gian */
  function askBlock(user, lesson) {
    if (!user || user.role !== 'student' || !SV.grants) return '';
    const st = SV.grants.statusOf(user.id, lesson.id);
    if (st === 'pending') return '<p class="mt-8">' + U.badge('Đã gửi · chờ giáo viên duyệt', 'warning') + '</p>';
    return (st === 'rejected' ? '<p class="u-e09362 small mt-8">Lần trước giáo viên chưa duyệt; bạn có thể xin lại.</p>' : '') +
      ('<button class="btn btn-primary mt-8" id="tv-ask">'+SV.icon('lock-open')+' Xin giáo viên cấp quyền xem (+') + SV.grants.POINTS + ' điểm tích cực)</button>';
  }
  function openTlEvent(e, user) {
    const lesson = e.lessonId ? S.lessonById(e.lessonId) : null;
    const figs = S.figuresByNames(e.figs), arts = relatedArticlesOfEvent(e, user);
    const canManage = P.canManageFigures(user);
    const lessonOk = lesson && P.canViewLesson(user, lesson);
    const body = '<div class="fig-meta"><span class="meta-pill">' + (e.scope === 'tw' ? (SV.icon('globe')+' Thế giới') : (SV.icon('flag')+' Việt Nam')) + ('</span><span class="meta-pill">'+SV.icon('calendar')+' ') + esc(yearLabel(e)) + '</span></div>' +
      (e.desc ? '<p class="u-307d18">' + esc(e.desc) + '</p>' : '') +
      (lesson ? '<div class="tl-lessonbox">' + (lessonOk ? '<a class="btn btn-primary" data-close href="#/library/' + lesson.grade + '/' + esc(lesson.id) + ('">'+SV.icon('book-open')+' Mở bài học: ') + esc(lesson.t) + '</a>' :
        '<p class="small muted">Sự kiện này thuộc <b>Lịch sử ' + lesson.grade + ' · ' + esc(lesson.t) + '</b>. Bạn chỉ xem được sách đúng khối lớp của mình.</p>' +
          askBlock(user, lesson)) + '</div>' : '<p class="small muted mt-16">Sự kiện này chưa gắn với bài học nào.' + (canManage ? ' Bấm “Sửa” để gắn bài học.' : '') + '</p>') +
      (figs.length ? '<h4 class="fp-h4">Nhân vật liên quan</h4><div class="tl-figs big">' + figs.map((f) => '<a data-close href="#/more/figures/' + esc(f.id) + '">' + esc(String(f.name).split(' – ')[0]) + '</a>').join('') + '</div>' : '') +
      (arts.length ? '<h4 class="fp-h4">Tư liệu lịch sử liên quan</h4><div class="fp-arts">' + arts.map((a) => '<a class="fp-art" data-close href="#/more/documents/' + esc(a.periodId) + '/' + esc(a.id) + '"><b>' + esc(a.title) + '</b><small>' + esc(a.summary) + '</small></a>').join('') + '</div>' : '') +
      (canManage ? '<div class="row-between mt-24"><span><button class="btn btn-sm" id="tv-edit">Sửa</button> <button class="btn btn-sm btn-danger-o" id="tv-del">Xóa</button></span></div>' : '');
    U.openModal(e.title, body, (root, close) => {
      root.querySelectorAll('[data-close]').forEach((a) => a.addEventListener('click', () => close()));
      const ask = root.querySelector('#tv-ask'); if (ask && lesson) ask.addEventListener('click', () => { close(); SV.grants.askModal(user, lesson, () => SV.render()); });
      const ed = root.querySelector('#tv-edit'); if (ed) ed.addEventListener('click', () => { close(); openTlEditor(user, e); });
      const del = root.querySelector('#tv-del');
      if (del) del.addEventListener('click', async () => { close(); if (await confirmDelTl(e, user)) { SV.render(); } });
    });
  }
  async function confirmDelTl(e, user) {
    if (!(await U.confirm({ title: 'Xóa sự kiện', message: 'Xóa “' + e.title + '” khỏi dòng thời gian?', detail: 'Sự kiện sẽ biến mất với mọi học sinh. Bạn có thể khôi phục dữ liệu mẫu ở nút “Khôi phục mẫu”.' }))) return false;
    S.deleteTlEvent(e.id, user); U.toast('Đã xóa sự kiện.'); return true;
  }

  function viewTimeline(params, user) {
    const target = params[0] != null && params[0] !== '' && !isNaN(Number(params[0])) ? Number(params[0]) : null;
    const st = { scope: 'all', q: '' };
    const canManage = P.canManageFigures(user);
    const guest = !user;

    const html = '<div class="wrap tl-page"><div class="tl-hero"><span class="kicker">Từ thời dựng nước đến hiện đại</span><h1>Dòng thời gian lịch sử</h1>' +
      '<p>Sự kiện Việt Nam (bên trái) đặt cạnh sự kiện thế giới (bên phải) trên cùng một trục năm. Bấm vào một mốc để mở bài học tương ứng.</p>' +
      '<form class="tl-search" id="tl-form"><input class="input" id="tl-q" placeholder="Tìm triều đại, nhân vật, sự kiện, địa danh…"><button class="btn btn-primary" type="submit">Tìm kiếm</button></form></div>' +
      '<div class="tl-chips" id="tl-chips"></div>' +
      '<div class="tl-toolbar"><div class="tl-modes" id="tl-modes">' + [['all', 'Việt Nam & Thế giới'], ['vn', 'Chỉ Việt Nam'], ['tw', 'Chỉ Thế giới']].map((m) => '<button class="tl-mode' + (m[0] === 'all' ? ' on' : '') + '" data-mode="' + m[0] + '">' + m[1] + '</button>').join('') + '</div>' +
      (canManage ? '<div class="tl-admin"><button class="btn btn-sm btn-primary" id="tl-add">+ Thêm sự kiện</button> <button class="btn btn-sm" id="tl-reset">Khôi phục mẫu</button></div>' : '') + '</div>' +
      (canManage ? ('<p class="tl-hint">Giáo viên: bấm '+SV.icon('pencil')+' trên thẻ để sửa, '+SV.icon('trash-2')+' để xóa. Dữ liệu thay đổi áp dụng cho tất cả học sinh.</p>') : '') +
      (user && user.role === 'student' && SV.grants ? SV.grants.timelinePanel(user) : '') + '<div id="tl-body"></div></div>';

    return { html, mount(el) {
      const $ = (s) => el.querySelector(s);
      if (user && user.role === 'student' && SV.grants) SV.grants.mountStudentPanel(el, user);
      const match = (e) => !st.q || norm([e.title, e.desc, (e.figs || []).join(' '), yearLabel(e), fmtYearNum(e.year)].join(' ')).includes(norm(st.q));
      const rowsAll = () => {
        const map = new Map();
        S.timelineList().forEach((e) => { if (!map.has(e.year)) map.set(e.year, { year: e.year, vn: [], tw: [] }); map.get(e.year)[e.scope].push(e); });
        return [...map.values()].sort((a, b) => a.year - b.year);
      };

      const card = (e) => baseCard(e).replace(/<\/div>$/, () => (guest ? '' : SV.causalDiagram(e)) + '</div>');
      const baseCard = (e) => {
        const lesson = e.lessonId ? S.lessonById(e.lessonId) : null;
        const ok = lesson && P.canViewLesson(user, lesson);
        const cls = e.scope === 'tw' ? 'tw' : 'vn';
        const figs = !guest ? S.figuresByNames(e.figs) : [];
        return '<div class="tl-card ' + cls + (!guest ? ' click' : '') + (e.custom ? ' mine' : '') + '"' + (!guest ? ' data-ev="' + esc(e.id) + '" tabindex="0" role="button"' : '') + '>' +
          '<small>' + (e.scope === 'tw' ? 'THẾ GIỚI' : 'VIỆT NAM') + (e.label ? ' · ' + esc(e.label.toUpperCase()) : '') + '</small>' +
          (canManage ? '<span class="tl-tools"><button data-edit-ev="' + esc(e.id) + ('" title="Sửa" aria-label="Sửa sự kiện">'+SV.icon('pencil')+'</button><button data-del-ev="') + esc(e.id) + ('" title="Xóa" aria-label="Xóa sự kiện">'+SV.icon('trash-2')+'</button></span>') : '') +
          '<b>' + esc(e.title) + '</b>' + (guest ? '' : '<p>' + esc(e.desc) + '</p>') +
          (!guest && lesson ? '<div class="tl-links"><span class="tl-lesson' + (ok ? '' : ' off') + '">' + (ok ? (SV.icon('book-open')+' Bài ') + esc(lesson.id) + (' — mở bài học '+SV.icon('arrow-right')) : (SV.icon('lock')+' Bài ') + esc(lesson.id) + ' (khối ' + lesson.grade + ')') + '</span></div>' : '') +
          (figs.length ? '<div class="tl-figs"><span>Nhân vật</span>' + figs.slice(0, 4).map((f) => '<a href="#/more/figures/' + esc(f.id) + '" data-stop>' + esc(String(f.name).split(' – ')[0]) + '</a>').join('') + '</div>' : '') + '</div>';
      };

      function drawChips() {
        const years = [...new Set(S.timelineList('vn').filter(match).map((e) => e.year))];
        $('#tl-chips').innerHTML = '<span class="tl-chips-label">Mốc Việt Nam</span>' + years.map((y) => '<button class="tl-chip" data-y="' + y + '">' + fmtYearNum(y) + '</button>').join('');
        $('#tl-chips').querySelectorAll('[data-y]').forEach((b) => b.addEventListener('click', () => goYear(Number(b.dataset.y))));
      }
      function drawBody() {
        let rows = rowsAll().map((r) => ({ year: r.year, vn: st.scope === 'tw' ? [] : r.vn.filter(match), tw: st.scope === 'vn' ? [] : r.tw.filter(match) })).filter((r) => r.vn.length || r.tw.length);
        const GUEST_ROWS = 10;
        const hidden = guest && rows.length > GUEST_ROWS ? rows.length - GUEST_ROWS : 0;
        if (hidden) rows = rows.slice(0, GUEST_ROWS);
        const labelOf = (r) => { const all = r.vn.concat(r.tw); const l = all.find((e) => e.label); return l ? l.label : fmtYearNum(r.year); };
        $('#tl-body').innerHTML = rows.length ? ('<div class="tl-head tl-grid cols-2"><span class="h-vn">'+SV.icon('flag')+' VIỆT NAM</span><span class="h-mid">NĂM</span><span class="h-tw">'+SV.icon('globe')+' THẾ GIỚI</span></div>') +
          rows.map((r) => '<div class="tl-row tl-grid cols-2" id="tl-y' + String(r.year).replace('-', 'm') + '" data-year="' + r.year + '"><div class="tl-cell">' + r.vn.map(card).join('') + '</div>' +
            '<div class="tl-spine"><span class="tl-year">' + esc(labelOf(r)) + '</span></div><div class="tl-cell">' + r.tw.map(card).join('') + '</div></div>').join('')
          : U.empty('Không tìm thấy mốc phù hợp', 'Thử từ khóa khác như “Trần”, “Bạch Đằng”, “1945”.');
        if (guest) $('#tl-body').insertAdjacentHTML('beforeend', ('<div class="notice mt-24 tl-lock">'+SV.icon('lock')+' Khách chỉ xem tóm lược ') + GUEST_ROWS + ' mốc đầu (không kèm mô tả, bài học, nhân vật)' + (hidden ? ' — còn ' + hidden + ' mốc nữa' : '') + '. <a href="#/login">Đăng nhập</a> để xem chi tiết đầy đủ.</div>');
        bindCards();
      }
      function bindCards() {
        el.querySelectorAll('[data-ev]').forEach((c) => {
          const act = () => {
            const e = S.tlById(c.dataset.ev); if (!e) return;
            const lesson = e.lessonId ? S.lessonById(e.lessonId) : null;
            if (lesson && P.canViewLesson(user, lesson)) location.hash = '#/library/' + lesson.grade + '/' + lesson.id;
            else openTlEvent(e, user);
          };
          c.addEventListener('click', (ev) => { if (ev.target.closest('[data-stop],[data-edit-ev],[data-del-ev]')) return; act(); });
          c.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === c) { ev.preventDefault(); act(); } });
        });
        el.querySelectorAll('[data-edit-ev]').forEach((b) => b.addEventListener('click', (ev) => { ev.stopPropagation(); const e = S.tlById(b.dataset.editEv); if (e) openTlEditor(user, e); }));
        el.querySelectorAll('[data-del-ev]').forEach((b) => b.addEventListener('click', async (ev) => { ev.stopPropagation(); const e = S.tlById(b.dataset.delEv); if (e && (await confirmDelTl(e, user))) { drawChips(); drawBody(); } }));
      }
      function goYear(y) {
        const rows = [...el.querySelectorAll('.tl-row')]; if (!rows.length) return;
        let pick = rows.find((r) => Number(r.dataset.year) >= y) || rows[rows.length - 1];
        const exact = rows.find((r) => Number(r.dataset.year) === y); if (exact) pick = exact;
        el.querySelectorAll('.tl-row.hit').forEach((r) => r.classList.remove('hit'));
        pick.classList.add('hit');
        pick.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      $('#tl-form').addEventListener('submit', (e) => { e.preventDefault(); st.q = $('#tl-q').value.trim(); drawChips(); drawBody(); });
      $('#tl-q').addEventListener('input', (e) => { if (!e.target.value.trim() && st.q) { st.q = ''; drawChips(); drawBody(); } });
      el.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
        st.scope = b.dataset.mode; el.querySelectorAll('.tl-mode').forEach((x) => x.classList.toggle('on', x === b)); drawBody();
      }));
      const add = $('#tl-add'); if (add) add.addEventListener('click', () => openTlEditor(user));
      const rs = $('#tl-reset');
      if (rs) rs.addEventListener('click', async () => {
        if (!(await U.confirm({ title: 'Khôi phục dòng thời gian mẫu', message: 'Đưa dòng thời gian về dữ liệu mẫu ban đầu?', detail: 'Mọi sự kiện bạn đã thêm hoặc sửa sẽ bị mất.', confirmLabel: 'Khôi phục' }))) return;
        S.resetTimeline(user); U.toast('Đã khôi phục dòng thời gian mẫu.'); SV.render();
      });
      drawChips(); drawBody();
      if (target != null) setTimeout(() => goYear(target), 80);
    } };
  }

  SV.views = SV.views || {};
  SV.views.more = viewMore;
  SV.views.moreDocuments = viewDocuments;
  SV.views.moreFigures = viewFigures;
  SV.views.timeline = viewTimeline;
  SV.moreUI = { openArticleEditor, openFigureEditor, bindReview, periodById, readImage };
})();
