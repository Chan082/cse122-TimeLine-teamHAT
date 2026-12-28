/* [PHAN-CONG SV2] Sử Việt — Học sinh đóng góp nhân vật lịch sử & video tư liệu (chờ giáo viên duyệt).
   Nhân vật/video do học sinh thêm có status 'pending' -> chỉ tác giả và giáo viên thấy; được duyệt mới hiện với mọi người. Nạp sau grants.js. */
window.SV = window.SV || {};
SV.contrib = (function () {
  const S = SV.store, U = SV.ui, esc = U.esc;
  const mats = () => S.state.materials || [], figs = () => S.state.figures || [];
  const myMaterials = (uid) => mats().filter((m) => m.authorId === uid && m.status && m.status !== 'approved');
  const myFigures = (uid) => figs().filter((f) => f.authorId === uid && f.status && f.status !== 'approved');
  const owns = (teacher, authorId) => teacher.role === 'admin' || SV.perm.teacherOwnsStudent(teacher, authorId);
  const pendingFor = (teacher) => ({
    figures: figs().filter((f) => f.status === 'pending' && owns(teacher, f.authorId)),
    materials: mats().filter((m) => m.status === 'pending' && owns(teacher, m.authorId))
  });
  const countFor = (teacher) => { const p = pendingFor(teacher); return p.figures.length + p.materials.length; };
  function review(kind, id, reviewer, approve, note) {
    const list = kind === 'figure' ? figs() : mats(), it = list.find((x) => x.id === id);
    if (!it || it.status !== 'pending' || !owns(reviewer, it.authorId)) return { error: 'Không thể duyệt mục này.' };
    it.status = approve ? 'approved' : 'rejected'; it.reviewNote = String(note || '').slice(0, 300); it.reviewedBy = reviewer.id;
    S.log(reviewer.code, (approve ? 'Duyệt ' : 'Từ chối ') + (kind === 'figure' ? 'nhân vật' : 'video') + ' của học sinh', it.name || it.title);
    S.save(); return { ok: true };
  }
  function remove(user, kind, id) {
    const list = kind === 'figure' ? figs() : mats(), i = list.findIndex((x) => x.id === id && x.authorId === user.id && x.status !== 'approved');
    if (i < 0) return { error: 'Không thể xóa mục này.' };
    list.splice(i, 1); S.save(); return { ok: true };
  }
  const tone = (st) => U.badge(st === 'pending' ? 'Chờ giáo viên duyệt' : 'Bị từ chối', st === 'pending' ? 'warning' : 'danger');

  function figurePanel(user) {
    const l = myFigures(user.id); if (!l.length) return '';
    return '<div class="card mt-16"><h3 class="card-title">Nhân vật em đã đề xuất</h3>' + l.map((f) =>
      '<div class="mine-row"><div><b>' + esc(f.name) + '</b><div class="small muted">' + esc(f.reviewNote || '') + '</div></div><div data-css="display:flex;gap:8px;align-items:center">' + tone(f.status) +
      '<button class="btn btn-sm btn-danger-o" data-contrib-del="figure:' + esc(f.id) + '">Xóa</button></div></div>').join('') + '</div>';
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest && e.target.closest('[data-contrib-del]'); if (!b) return;
    const [kind, id] = b.dataset.contribDel.split(':'), u = S.currentUser(); if (!u) return;
    const ok = await U.confirm({ title: 'Xóa đề xuất', message: 'Xóa mục em đã gửi?', detail: 'Giáo viên sẽ không còn thấy mục này.' });
    if (!ok) return; remove(u, kind, id); U.toast('Đã xóa.'); SV.render();
  });

  /* Khối "chờ duyệt" trong Quản lý nội dung -> Duyệt bài học sinh */
  function reviewHtml(teacher) {
    const p = pendingFor(teacher); if (!p.figures.length && !p.materials.length) return '';
    const who = (id) => { const u = S.userById(id); return esc(u ? u.name : 'Học sinh'); };
    const row = (kind, title, sub, id, authorId) => U.card('<div class="u-d216bb row-between"><div><span class="kicker">' + (kind === 'figure' ? 'Nhân vật lịch sử' : 'Video tư liệu') + '</span><h3 class="card-title">' + esc(title) + '</h3>' +
      '<p class="small muted">Gửi bởi <b>' + who(authorId) + '</b></p>' + (sub ? '<p class="small">' + esc(sub) + '</p>' : '') + '</div>' + U.badge('Chờ duyệt', 'warning') + '</div>' +
      '<div class="row-between mt-16"><span></span><span data-css="display:flex;gap:8px"><button class="btn" data-c-no="' + kind + ':' + esc(id) + '">Từ chối</button><button class="btn btn-primary" data-c-ok="' + kind + ':' + esc(id) + '">Duyệt & đăng</button></span></div>');
    return '<h3 class="section-title">Nhân vật & video học sinh gửi</h3><div class="review-list">' +
      p.figures.map((f) => row('figure', f.name, f.summary, f.id, f.authorId)).join('') +
      p.materials.map((m) => row('video', m.title, (m.summary || '') + (m.url ? ' · ' + m.url : ''), m.id, m.authorId)).join('') + '</div><div class="divider"></div>';
  }
  function bindReview(el, user) {
    el.querySelectorAll('[data-c-ok]').forEach((b) => b.addEventListener('click', () => { const [k, id] = b.dataset.cOk.split(':'); const r = review(k, id, user, true, ''); U.toast(r.error || 'Đã duyệt và đăng.', r.error ? 'danger' : undefined); SV.render(); }));
    el.querySelectorAll('[data-c-no]').forEach((b) => b.addEventListener('click', () => {
      const [k, id] = b.dataset.cNo.split(':');
      U.openModal('Từ chối', '<label class="label" for="cn-note">Lý do / góp ý (học sinh sẽ thấy)</label><textarea class="textarea" id="cn-note" maxlength="300"></textarea><div class="row-between mt-24"><button class="btn" data-close>Quay lại</button><button class="btn btn-danger-o" id="cn-ok">Từ chối</button></div>',
        (root, close) => root.querySelector('#cn-ok').addEventListener('click', () => { review(k, id, user, false, root.querySelector('#cn-note').value); close(); U.toast('Đã từ chối.'); SV.render(); }));
    }));
  }
  return { myMaterials, myFigures, pendingFor, countFor, review, remove, figurePanel, reviewHtml, bindReview };
})();
