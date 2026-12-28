/* Sử Việt — mục "Khác": Video tư liệu và Minigame (flashcard, kéo thả mốc thời gian) */
(function () {
  const S = SV.store, U = SV.ui, P = SV.perm, esc = U.esc;
  const isTeacher = (u) => !!u && u.role === 'teacher';
  const gradesFor = (u) => P.gradesOf(u);
  function pickGrade(user, req) { const gs = gradesFor(user); return gs.includes(Number(req)) ? Number(req) : gs[0]; }
  function gradeTabs(base, user, grade) {
    const gs = gradesFor(user);
    if (gs.length <= 1) return '<p class="small muted mb-16">Khối của bạn: <b>Lịch sử ' + gs[0] + '</b></p>';
    return '<div class="tabs">' + gs.map((g) => '<a class="tab ' + (g === grade ? 'active' : '') + '" href="' + base + '/' + g + '">Khối ' + g + '</a>').join('') + '</div>';
  }
  const back = ('<div class="tabs more-tabs"><a class="tab" href="#/more">'+SV.icon('arrow-left')+' Khác</a></div>');

  /* ======================= VIDEO TƯ LIỆU ======================= */
  function viewVideos(params, user) {
    const grade = pickGrade(user, params[0]);
    const canAdd = P.canContribute(user), isStu = user.role === 'student';
    const canEdit = isTeacher(user);
    const mine = isStu ? SV.contrib.myMaterials(user.id).filter((m) => Number(m.grade) === grade) : [];
    const list = S.materialsFor(grade).filter((m) => m.type === 'video').concat(mine);
    const eventLabel = (id) => { const l = S.lessonById(id); return l ? l.t : 'Bài ' + id; };
    const cards = list.map((m) => '<article class="mat-card">' +
      (m.imageUrl ? '<img class="mat-thumb" src="' + esc(m.imageUrl) + '" alt="' + esc(m.title) + '" loading="lazy">' : ('<div class="mat-thumb mat-thumb-fallback">'+SV.icon('clapperboard')+'</div>')) +
      '<div class="mat-body"><div class="mat-meta"><span class="pill">Video</span>' + (m.status && m.status !== 'approved' ? U.badge(m.status === 'pending' ? 'Chờ giáo viên duyệt' : 'Bị từ chối', m.status === 'pending' ? 'warning' : 'danger') : '') + '<span class="pill">' + esc(eventLabel(m.eventId)) + '</span></div>' +
      '<h3 class="mat-title">' + esc(m.title) + '</h3><p class="u-f9a7cf muted">' + esc(m.summary || '') + '</p>' +
      '<div class="u-af49a3 row-between mt-16"><div data-css="display:flex;gap:8px;flex-wrap:wrap">' +
      (m.url ? '<a class="btn btn-sm btn-primary" href="' + esc(m.url) + '" target="_blank" rel="noopener">Xem video</a>' : '') +
      '<a class="btn btn-sm" href="#/library/' + m.grade + '/' + esc(m.eventId) + '">Mở bài học</a></div>' +
      ((canEdit || (m.authorId === user.id && m.status !== 'approved')) ? '<div data-css="display:flex;gap:6px"><button class="btn btn-sm" data-edit-mat="' + m.id + '">Sửa</button><button class="btn btn-sm btn-danger-o" data-del-mat="' + m.id + '">Xóa</button></div>' : '') +
      '</div></div></article>').join('');
    const html = '<div class="wrap">' + U.pageHeader('Khác · Video tư liệu', 'Video tư liệu', 'Video chọn lọc theo mốc lịch sử của từng khối.' + (isStu ? ' Em có thể thêm video; video chỉ hiện với mọi người sau khi giáo viên duyệt.' : ''), canAdd ? '<button class="btn btn-primary" data-new-mat>+ Thêm video</button>' : '') +
      back + gradeTabs('#/videos', user, grade) +
      (list.length ? '<div class="grid grid-2">' + cards + '</div>' : U.empty('Chưa có video', canEdit ? 'Thêm video đầu tiên cho khối ' + grade + '.' : 'Giáo viên chưa thêm video cho khối này.')) + '</div>';
    return { html, mount(el) {
      const nb = el.querySelector('[data-new-mat]'); if (nb) nb.addEventListener('click', () => openVideoEditor(null, grade, user));
      el.querySelectorAll('[data-edit-mat]').forEach((b) => b.addEventListener('click', () => { const m = S.state.materials.find((x) => x.id === b.dataset.editMat); if (m && (canEdit || (m.authorId === user.id && m.status !== 'approved'))) openVideoEditor(m, m.grade, user); }));
      el.querySelectorAll('[data-del-mat]').forEach((b) => b.addEventListener('click', async () => {
        const m = S.state.materials.find((x) => x.id === b.dataset.delMat);
        if (!(await U.confirm({ title: 'Xóa video', message: 'Xóa video "' + (m ? m.title : '') + '"?', detail: 'Học sinh sẽ không còn thấy video này.' }))) return;
        S.deleteMaterial(b.dataset.delMat); U.toast('Đã xóa video.'); SV.render();
      }));
    } };
  }
  function openVideoEditor(m, grade, user) {
    const g = Number(m ? m.grade : grade);
    const evs = S.lessonsOf(g);
    const body = '<label class="label">Tiêu đề</label><input class="input" id="me-title" value="' + esc(m ? m.title : '') + '">' +
      '<label class="label">Khối</label><select class="select" id="me-grade">' + [10, 11, 12].map((x) => '<option value="' + x + '"' + (x === g ? ' selected' : '') + '>Khối ' + x + '</option>').join('') + '</select>' +
      '<label class="label">Gắn với bài học</label><select class="select" id="me-event">' + evs.map((l) => '<option value="' + esc(l.id) + '"' + (m && m.eventId === l.id ? ' selected' : '') + '>' + esc(l.n + ' · ' + l.t) + '</option>').join('') + '</select>' +
      '<label class="label">Mô tả ngắn</label><textarea class="u-89ac00 textarea" id="me-summary">' + esc(m ? m.summary || '' : '') + '</textarea>' +
      '<label class="label">Đường dẫn video</label><input class="input" id="me-url" value="' + esc(m ? m.url || '' : '') + '" placeholder="https://...">' +
      '<label class="label">Ảnh bìa (URL, tùy chọn)</label><input class="input" id="me-img" value="' + esc(m ? m.imageUrl || '' : '') + '" placeholder="https://...">' +
      '<button class="btn btn-primary btn-block mt-16" id="me-save">' + (m ? 'Lưu thay đổi' : 'Thêm video') + '</button>';
    U.openModal(m ? 'Sửa video' : 'Thêm video', body, (root, close) => {
      root.querySelector('#me-grade').addEventListener('change', (e) => { const gg = Number(e.target.value); root.querySelector('#me-event').innerHTML = S.lessonsOf(gg).map((l) => '<option value="' + esc(l.id) + '">' + esc(l.n + ' · ' + l.t) + '</option>').join(''); });
      root.querySelector('#me-save').addEventListener('click', () => {
        const r = S.saveMaterial(user.id, { id: m ? m.id : null, type: 'video', grade: root.querySelector('#me-grade').value, eventId: root.querySelector('#me-event').value,
          title: root.querySelector('#me-title').value, summary: root.querySelector('#me-summary').value, url: root.querySelector('#me-url').value, imageUrl: root.querySelector('#me-img').value });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(user.role === 'student' ? 'Đã gửi video cho giáo viên duyệt.' : 'Đã lưu video.'); close(); SV.render();
      });
    });
  }

  /* ======================= MINIGAME ======================= */
  function autoSets(grade) {
    const book = S.bookOf(grade); if (!book) return [];
    return book.chapters.map((ch) => {
      const ls = S.lessonsOf(grade).filter((l) => (l.chapterId || l.ch) === ch.id && l.date);
      return { id: 'auto-' + ch.id, auto: true, type: 'flashcard', grade, title: 'Mốc thời gian · ' + ch.title.replace(/^Chương \d+ · /, ''),
        items: ls.map((l) => ({ front: l.t, back: SV.views.fmtYear(l.date) + (l.pl ? ' · ' + l.pl : '') })) };
    }).filter((x) => x.items.length >= 2);
  }

  function viewGames(params, user) {
    if (params[0] === 'flashcard') return viewFlashcards(params.slice(1), user);
    const html = '<div class="wrap">' + U.pageHeader('Khác · Minigame', 'Minigame ôn tập', 'Hai trò chơi nhỏ để ôn lại mốc thời gian và sự kiện.') + back +
      '<div class="grid grid-2">' +
      U.card(('<div class="u-ebaef1">'+SV.icon('layers')+'</div><h3 class="card-title mt-8">Flashcard</h3><p class="small muted">Lật thẻ để ôn mốc, sự kiện và nhân vật. Có bộ thẻ tự động theo từng chương và bộ do giáo viên tạo.</p><a class="btn btn-primary mt-16" href="#/games/flashcard">Chơi flashcard</a>')) +
      U.card(('<div class="u-ebaef1">'+SV.icon('puzzle')+'</div><h3 class="card-title mt-8">Kéo thả mốc thời gian</h3><p class="small muted">Kéo thả các sự kiện đã xáo trộn về đúng thứ tự thời gian.</p><a class="btn btn-primary mt-16" href="#/timeline-game">Chơi kéo thả</a>')) +
      '</div></div>';
    return { html, mount() {} };
  }

  function viewFlashcards(params, user) {
    const grade = pickGrade(user, params[0]);
    const canEdit = isTeacher(user);
    const sets = S.gamesFor(grade).filter((g) => g.type === 'flashcard').concat(autoSets(grade));
    const cur = sets.find((x) => x.id === params[1]) || null;
    const html = '<div class="wrap">' + U.pageHeader('Khác · Minigame', 'Flashcard Lịch sử ' + grade, 'Bấm vào thẻ để lật. Đánh dấu “đã thuộc” để loại thẻ khỏi vòng ôn.', canEdit ? '<button class="btn btn-primary" data-new-set>+ Bộ flashcard mới</button>' : '') +
      ('<div class="tabs more-tabs"><a class="tab" href="#/games">'+SV.icon('arrow-left')+' Minigame</a></div>') + gradeTabs('#/games/flashcard', user, grade) +
      (cur ? '<div id="fc-stage"></div>' :
        (sets.length ? '<div class="grid grid-3">' + sets.map((g) => U.card(('<div class="u-4e34d9">'+SV.icon('layers')+'</div><h3 class="card-title mt-8">') + esc(g.title) + '</h3><p class="small muted">' + g.items.length + ' thẻ' + (g.auto ? ' · tự động theo chương' : '') + '</p>' +
          '<div class="row-between mt-16"><a class="btn btn-sm btn-primary" href="#/games/flashcard/' + grade + '/' + esc(g.id) + '">Chơi</a>' +
          (canEdit && !g.auto ? '<span data-css="display:flex;gap:6px"><button class="btn btn-sm" data-edit-set="' + g.id + '">Sửa</button><button class="btn btn-sm btn-danger-o" data-del-set="' + g.id + '">Xóa</button></span>' : '') + '</div>')).join('') + '</div>'
          : U.empty('Chưa có bộ flashcard', 'Giáo viên chưa tạo bộ thẻ cho khối này.'))) + '</div>';
    return { html, mount(el) {
      if (cur) {
        const stage = el.querySelector('#fc-stage');
        let deck = cur.items.slice(), i = 0, flipped = false, known = 0;
        const shuffle = () => { deck = deck.slice().sort(() => Math.random() - 0.5); i = 0; flipped = false; draw(); };
        function draw() {
          if (!deck.length) { stage.innerHTML = U.card(('<h3 class="card-title">'+SV.icon('party-popper')+' Bạn đã thuộc cả ') + cur.items.length + ' thẻ!</h3><div class="row-between mt-16"><a class="btn" href="#/games/flashcard/' + grade + '">Chọn bộ khác</a><button class="btn btn-primary" id="fc-again">Ôn lại từ đầu</button></div>'); stage.querySelector('#fc-again').addEventListener('click', () => { deck = cur.items.slice(); known = 0; i = 0; flipped = false; draw(); }); return; }
          const c = deck[i];
          stage.innerHTML = '<div class="row-between mb-8"><b>' + esc(cur.title) + '</b><span class="small muted">Thẻ ' + (i + 1) + '/' + deck.length + ' · đã thuộc ' + known + '</span></div>' +
            '<button class="fc-card' + (flipped ? ' flipped' : '') + '" id="fc-card"><span class="fc-side">' + esc(flipped ? c.back : c.front) + '</span><small>' + (flipped ? 'Đáp án' : 'Bấm để lật') + '</small></button>' +
            ('<div class="u-af49a3 row-between mt-16"><div data-css="display:flex;gap:8px"><button class="btn" id="fc-prev">'+SV.icon('arrow-left')+' Trước</button><button class="btn" id="fc-next">Sau '+SV.icon('arrow-right')+'</button></div>') +
            ('<div data-css="display:flex;gap:8px"><button class="btn" id="fc-shuf">'+SV.icon('shuffle')+' Xáo thẻ</button><button class="btn btn-primary" id="fc-known">'+SV.icon('check')+' Đã thuộc</button></div></div>');
          stage.querySelector('#fc-card').addEventListener('click', () => { flipped = !flipped; draw(); });
          stage.querySelector('#fc-prev').addEventListener('click', () => { i = (i - 1 + deck.length) % deck.length; flipped = false; draw(); });
          stage.querySelector('#fc-next').addEventListener('click', () => { i = (i + 1) % deck.length; flipped = false; draw(); });
          stage.querySelector('#fc-shuf').addEventListener('click', shuffle);
          stage.querySelector('#fc-known').addEventListener('click', () => { deck.splice(i, 1); known++; if (i >= deck.length) i = 0; flipped = false; draw(); });
        }
        draw();
      }
      const nb = el.querySelector('[data-new-set]'); if (nb) nb.addEventListener('click', () => openSetEditor(null, grade, user));
      el.querySelectorAll('[data-edit-set]').forEach((b) => b.addEventListener('click', () => openSetEditor(S.state.games.find((x) => x.id === b.dataset.editSet), grade, user)));
      el.querySelectorAll('[data-del-set]').forEach((b) => b.addEventListener('click', async () => {
        const g = S.state.games.find((x) => x.id === b.dataset.delSet);
        if (!(await U.confirm({ title: 'Xóa bộ flashcard', message: 'Xóa bộ "' + (g ? g.title : '') + '"?', detail: 'Học sinh sẽ không còn thấy bộ thẻ này.' }))) return;
        S.deleteGame(b.dataset.delSet); U.toast('Đã xóa bộ flashcard.'); SV.render();
      }));
    } };
  }
  function openSetEditor(g, grade, user) {
    const body = '<label class="label">Tên bộ thẻ</label><input class="input" id="sg-title" value="' + esc(g ? g.title : '') + '">' +
      '<label class="label">Khối</label><select class="select" id="sg-grade">' + [10, 11, 12].map((x) => '<option value="' + x + '"' + (Number(g ? g.grade : grade) === x ? ' selected' : '') + '>Khối ' + x + '</option>').join('') + '</select>' +
      '<label class="label">Các thẻ — mỗi dòng một thẻ, dạng: mặt trước | mặt sau</label><textarea class="u-4e1638 textarea" id="sg-items" placeholder="7/5/1954 | Chiến thắng Điện Biên Phủ">' + esc(g ? g.items.map((i) => i.front + ' | ' + i.back).join('\n') : '') + '</textarea>' +
      '<button class="btn btn-primary btn-block mt-16" id="sg-save">' + (g ? 'Lưu thay đổi' : 'Tạo bộ thẻ') + '</button>';
    U.openModal(g ? 'Sửa bộ flashcard' : 'Bộ flashcard mới', body, (root, close) => {
      root.querySelector('#sg-save').addEventListener('click', () => {
        const items = root.querySelector('#sg-items').value.split('\n').map((l) => l.split('|')).filter((p) => p.length >= 2 && p[0].trim() && p.slice(1).join('|').trim()).map((p) => ({ front: p[0].trim(), back: p.slice(1).join('|').trim() }));
        const r = S.saveGame(user.id, { id: g ? g.id : null, type: 'flashcard', title: root.querySelector('#sg-title').value, grade: root.querySelector('#sg-grade').value, items });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast('Đã lưu bộ flashcard.'); close(); SV.render();
      });
    });
  }

  SV.views = SV.views || {};
  SV.views.games = viewGames;
  SV.views.videos = viewVideos;
})();
