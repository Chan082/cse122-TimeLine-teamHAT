/* Sử Việt — mục "Khác": trò chơi, tư liệu lịch sử, video */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;
  const isStaff = (u) => u && (u.role === 'teacher' || u.role === 'admin');

  function tabs(active) {
    const items = [['#/games', 'Trò chơi'], ['#/materials', 'Tư liệu lịch sử'], ['#/videos', 'Video']];
    return '<div class="tabs">' + items.map(([h, l]) => '<button class="tab ' + (h === active ? 'active' : '') + '" data-tab-go="' + h + '">' + l + '</button>').join('') + '</div>';
  }
  function bindTabs(el) {
    el.querySelectorAll('[data-tab-go]').forEach((b) => b.addEventListener('click', () => { location.hash = b.dataset.tabGo; }));
  }

  function gradeTabs(grades, grade) {
    if (grades.length === 1) return '';
    return '<div class="tabs">' + [10, 11, 12].map((g) => '<button class="tab ' + (g === grade ? 'active' : '') + '" data-grade="' + g + '">Khối ' + g + '</button>').join('') + '</div>';
  }

  function eventLabel(eventId, grade) {
    const ev = S.timelineEvents(grade).find((e) => e.id === eventId);
    if (ev) return ev.title;
    const l = S.lessonById(eventId);
    return l ? l.t : eventId;
  }

  /* ============================ TRANG "KHÁC" ============================ */
  function viewMore(params, user) {
    const grade = user && user.role === 'student' ? Number(user.grades[0]) : null;
    const games = S.gamesFor(grade).length;
    const persons = S.materialsFor(grade).filter((m) => m.type === 'person').length;
    const videos = S.materialsFor(grade).filter((m) => m.type === 'video').length;
    const cards = [
      ['#/games', '🎲', 'Trò chơi', games + ' trò chơi giúp nhớ nhanh: flashcard và vòng quay may mắn. Không bắt buộc, học sinh chơi khi muốn ôn bài.'],
      ['#/materials', '👤', 'Tư liệu lịch sử', persons + ' tư liệu về nhân vật lịch sử gắn với từng mốc sự kiện trong dòng chảy.'],
      ['#/videos', '🎬', 'Video', videos + ' video tư liệu cho các mốc thời gian, mở trực tiếp từ dòng chảy.']
    ];
    const html = '<div class="wrap">' + U.pageHeader('Khác', 'Trò chơi, tư liệu và video', 'Ba phần bổ trợ nằm ngoài bài học bắt buộc: chơi để nhớ, xem tư liệu để hiểu sâu, xem video để hình dung mốc lịch sử.') +
      '<div class="grid grid-3">' + cards.map(([h, i, t, d]) =>
        U.card('<div class="role-card"><span class="role-icon">' + i + '</span><h3>' + t + '</h3><p class="small muted" style="line-height:1.8">' + d + '</p>' +
          '<a class="btn btn-sm mt-16" href="' + h + '">Mở</a></div>')).join('') + '</div></div>';
    return { html, mount() {} };
  }

  /* ============================== TRÒ CHƠI ============================== */
  function viewGames(params, user) {
    const isStudent = user.role === 'student';
    const grades = isStudent ? [Number(user.grades[0])] : [10, 11, 12];
    const req = Number(params[0]);
    const grade = grades.includes(req) ? req : grades[0];
    const canEdit = isStaff(user);
    const list = S.gamesFor(grade);

    const cards = list.map((g) => U.card(
      '<div class="row-between mb-8"><h3 class="card-title" style="font-size:18px">' + esc(g.title) + '</h3>' +
      U.badge(g.type === 'flashcard' ? 'Flashcard' : 'Vòng quay', g.type === 'flashcard' ? 'info' : 'warning') + '</div>' +
      '<p class="small muted">' + g.items.length + ' ' + (g.type === 'flashcard' ? 'thẻ' : 'ô') + ' · khối ' + g.grade + (canEdit ? '' : ' · không bắt buộc') + '</p>' +
      '<div class="row-between mt-16"><button class="btn btn-sm btn-primary" data-play="' + g.id + '">Chơi</button>' +
      (canEdit ? '<span style="display:flex;gap:6px"><button class="btn btn-sm" data-edit-game="' + g.id + '">Sửa</button>' +
        '<button class="btn btn-sm" data-del-game="' + g.id + '">Xoá</button></span>' : '') + '</div>'
    )).join('');

    const html = '<div class="wrap">' + U.pageHeader('Khác', 'Trò chơi ôn bài',
      'Flashcard lật thẻ và vòng quay may mắn để nhớ mốc, nhân vật. Học sinh chơi tự nguyện, không tính điểm bắt buộc.',
      (canEdit ? '<button class="btn btn-primary" data-new-game>+ Thêm trò chơi</button>' : '')) +
      tabs('#/games') + gradeTabs(grades, grade) +
      (list.length ? '<div class="grid grid-3">' + cards + '</div>' : U.empty('Chưa có trò chơi', canEdit ? 'Thêm trò chơi đầu tiên cho khối ' + grade + '.' : 'Giáo viên chưa thêm trò chơi cho khối này.')) +
      '</div>';

    return {
      html, mount(el) {
        bindTabs(el);
        el.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/games/' + b.dataset.grade; }));
        el.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () => playGame(list.find((g) => g.id === b.dataset.play))));
        el.querySelectorAll('[data-edit-game]').forEach((b) => b.addEventListener('click', () => openGameEditor(list.find((g) => g.id === b.dataset.editGame), grade, user)));
        const nb = el.querySelector('[data-new-game]');
        if (nb) nb.addEventListener('click', () => openGameEditor(null, grade, user));
        el.querySelectorAll('[data-del-game]').forEach((b) => b.addEventListener('click', async () => {
          const g = list.find((x) => x.id === b.dataset.delGame);
          const ok = await U.confirm({ title: 'Xoá trò chơi', message: 'Xoá trò chơi “' + (g ? g.title : '') + '”?', detail: 'Học sinh sẽ không còn thấy trò chơi này.' });
          if (!ok) return;
          S.deleteGame(b.dataset.delGame); U.toast('Đã xoá trò chơi.'); SV.render();
        }));
      }
    };
  }

  function playGame(g) {
    if (!g) return;
    if (g.type === 'flashcard') return playFlashcard(g);
    return playWheel(g);
  }

  function playFlashcard(g) {
    let idx = 0, flipped = false;
    const body = () => '<div class="fc-wrap"><button class="fc-card' + (flipped ? ' flipped' : '') + '" id="fc-card">' +
      '<span class="fc-face">' + esc(flipped ? g.items[idx].back : g.items[idx].front) + '</span>' +
      '<small>' + (flipped ? 'Mặt sau · bấm để lật lại' : 'Mặt trước · bấm để xem đáp án') + '</small></button></div>' +
      '<div class="row-between mt-16"><button class="btn" id="fc-prev" ' + (idx === 0 ? 'disabled' : '') + '>← Thẻ trước</button>' +
      '<span class="small muted">' + (idx + 1) + ' / ' + g.items.length + '</span>' +
      '<button class="btn btn-primary" id="fc-next">' + (idx === g.items.length - 1 ? 'Về đầu' : 'Thẻ tiếp →') + '</button></div>';
    U.openModal(g.title, body(), (root, close) => {
      const bind = () => {
        root.querySelector('#fc-card').addEventListener('click', () => { flipped = !flipped; root.querySelector('.modal-body').innerHTML = body(); bind(); });
        const p = root.querySelector('#fc-prev'); if (p) p.addEventListener('click', () => { if (idx > 0) { idx--; flipped = false; root.querySelector('.modal-body').innerHTML = body(); bind(); } });
        root.querySelector('#fc-next').addEventListener('click', () => { idx = (idx + 1) % g.items.length; flipped = false; root.querySelector('.modal-body').innerHTML = body(); bind(); });
      };
      bind();
    });
  }

  function playWheel(g) {
    const n = g.items.length, seg = 360 / n;
    const colors = ['#8f1f24', '#1f5f5b', '#b8863b', '#344154', '#a8563c', '#4f8f8a', '#75191e', '#5e6470'];
    const arc = (i) => {
      const a0 = (i * seg - 90) * Math.PI / 180, a1 = ((i + 1) * seg - 90) * Math.PI / 180;
      const x0 = 100 + 92 * Math.cos(a0), y0 = 100 + 92 * Math.sin(a0);
      const x1 = 100 + 92 * Math.cos(a1), y1 = 100 + 92 * Math.sin(a1);
      return '<path d="M100,100 L' + x0.toFixed(2) + ',' + y0.toFixed(2) + ' A92,92 0 0,1 ' + x1.toFixed(2) + ',' + y1.toFixed(2) + ' Z" fill="' + colors[i % colors.length] + '" stroke="#fbfaf6" stroke-width="1"/>';
    };
    const labels = g.items.map((it, i) => {
      const a = ((i + 0.5) * seg - 90) * Math.PI / 180;
      const x = 100 + 60 * Math.cos(a), y = 100 + 60 * Math.sin(a);
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-size="' + (n > 6 ? 7 : 8) + '" fill="#fbfaf6" font-weight="700">' + esc(String(it.label).slice(0, 12)) + '</text>';
    }).join('');
    const body = '<div class="wheel-wrap"><svg viewBox="0 0 200 200" class="wheel-svg">' +
      '<g id="wheel-rot" style="transform-origin:100px 100px;transition:transform 2.4s cubic-bezier(.17,.67,.24,1)">' +
      g.items.map((_, i) => arc(i)).join('') + labels + '</g>' +
      '<circle cx="100" cy="100" r="10" fill="#fbfaf6" stroke="#18283d" stroke-width="2"/>' +
      '<polygon points="100,2 93,22 107,22" fill="#18283d"/></svg></div>' +
      '<p class="small muted" id="wheel-res" style="text-align:center;min-height:22px">Bấm quay để chọn ngẫu nhiên một nội dung.</p>' +
      '<button class="btn btn-primary btn-block" id="wheel-spin">Quay</button>';
    U.openModal(g.title, body, (root) => {
      root.querySelector('#wheel-spin').addEventListener('click', () => {
        const idx = Math.floor(Math.random() * n);
        const rot = 360 * 4 + (360 - (idx * seg + seg / 2));
        const el = root.querySelector('#wheel-rot');
        el.style.transform = 'rotate(' + rot + 'deg)';
        root.querySelector('#wheel-res').textContent = 'Đang quay…';
        setTimeout(() => { root.querySelector('#wheel-res').innerHTML = 'Kết quả: <b>' + esc(g.items[idx].label) + '</b>'; }, 2500);
      });
    });
  }

  function openGameEditor(game, grade, user) {
    const isEdit = !!game;
    const type = game ? game.type : 'flashcard';
    const itemsText = game ? game.items.map((it) => (type === 'flashcard' ? (it.front || '') + ' | ' + (it.back || '') : it.label)).join('\n') : '';
    const body = '<label class="label">Tên trò chơi</label><input class="input" id="ge-title" value="' + esc(game ? game.title : '') + '">' +
      '<div class="grid grid-2" style="gap:12px"><div><label class="label">Loại</label><select class="select" id="ge-type">' +
      '<option value="flashcard"' + (type === 'flashcard' ? ' selected' : '') + '>Flashcard (lật thẻ)</option>' +
      '<option value="wheel"' + (type === 'wheel' ? ' selected' : '') + '>Vòng quay may mắn</option></select></div>' +
      '<div><label class="label">Khối</label><select class="select" id="ge-grade">' + [10, 11, 12].map((g) => '<option value="' + g + '"' + (Number(game ? game.grade : grade) === g ? ' selected' : '') + '>Khối ' + g + '</option>').join('') + '</select></div></div>' +
      '<label class="label">Nội dung (mỗi dòng một mục)</label>' +
      '<textarea class="textarea" id="ge-items" style="min-height:140px" placeholder="Flashcard: mặt trước | mặt sau&#10;Vòng quay: tên nhân vật">' + esc(itemsText) + '</textarea>' +
      '<p class="hint">Flashcard: mỗi dòng “mặt trước | mặt sau”. Vòng quay: mỗi dòng một lựa chọn.</p>' +
      '<button class="btn btn-primary btn-block mt-16" id="ge-save">' + (isEdit ? 'Lưu thay đổi' : 'Tạo trò chơi') + '</button>';
    U.openModal(isEdit ? 'Sửa trò chơi' : 'Thêm trò chơi', body, (root, close) => {
      root.querySelector('#ge-save').addEventListener('click', () => {
        const t = root.querySelector('#ge-type').value;
        const lines = root.querySelector('#ge-items').value.split('\n').map((x) => x.trim()).filter(Boolean);
        const items = lines.map((line) => {
          if (t === 'flashcard') { const p = line.split('|'); return { front: (p[0] || '').trim(), back: (p[1] || '').trim() }; }
          return { label: line };
        });
        const r = S.saveGame(user.id, {
          id: game ? game.id : null, type: t, grade: root.querySelector('#ge-grade').value,
          title: root.querySelector('#ge-title').value, items: items
        });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(isEdit ? 'Đã lưu trò chơi.' : 'Đã thêm trò chơi.'); close(); SV.render();
      });
    });
  }

  /* ======================= TƯ LIỆU & VIDEO ============================== */
  function viewMaterials(params, user) { return materialPage(params, user, 'person'); }
  function viewVideos(params, user) { return materialPage(params, user, 'video'); }

  function materialPage(params, user, type) {
    const isStudent = user.role === 'student';
    const grades = isStudent ? [Number(user.grades[0])] : [10, 11, 12];
    const req = Number(params[0]);
    const grade = grades.includes(req) ? req : grades[0];
    const canEdit = isStaff(user);
    const list = S.materialsFor(grade).filter((m) => m.type === type);
    const title = type === 'video' ? 'Video tư liệu' : 'Tư liệu lịch sử';
    const route = type === 'video' ? '#/videos' : '#/materials';

    const rows = list.map((m) => U.card(
      '<div class="row-between mb-8"><h3 class="card-title" style="font-size:17px">' + esc(m.title) + '</h3>' + U.badge('Khối ' + m.grade, 'neutral') + '</div>' +
      '<p class="small muted">Gắn với mốc: <b>' + esc(eventLabel(m.eventId, m.grade)) + '</b></p>' +
      '<p class="small mt-8" style="line-height:1.75">' + esc(m.summary || '') + '</p>' +
      '<div class="row-between mt-16"><a class="btn btn-sm" href="#/flow/' + m.grade + '/' + esc(m.eventId) + '">Xem trên dòng chảy →</a>' +
      '<span style="display:flex;gap:6px">' + (type === 'video' ? '<a class="btn btn-sm btn-primary" href="' + esc(m.url) + '" target="_blank" rel="noopener">Mở video</a>' : '') +
      (canEdit ? '<button class="btn btn-sm" data-edit-mat="' + m.id + '">Sửa</button><button class="btn btn-sm" data-del-mat="' + m.id + '">Xoá</button>' : '') + '</span></div>'
    )).join('');

    const html = '<div class="wrap">' + U.pageHeader('Khác', title,
      type === 'video' ? 'Video gắn với từng mốc trong dòng chảy. Bấm mở để xem, hoặc quay lại mốc tương ứng.' : 'Tư liệu về nhân vật lịch sử gắn với sự kiện cụ thể trong dòng chảy.',
      (canEdit ? '<button class="btn btn-primary" data-new-mat>+ Thêm ' + (type === 'video' ? 'video' : 'tư liệu') + '</button>' : '')) +
      tabs(route) + gradeTabs(grades, grade) +
      (list.length ? '<div class="grid grid-2">' + rows + '</div>' : U.empty('Chưa có nội dung', canEdit ? 'Thêm nội dung đầu tiên cho khối ' + grade + '.' : 'Giáo viên chưa thêm nội dung cho khối này.')) +
      '</div>';

    return {
      html, mount(el) {
        bindTabs(el);
        el.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => { location.hash = route + '/' + b.dataset.grade; }));
        const nb = el.querySelector('[data-new-mat]');
        if (nb) nb.addEventListener('click', () => openMaterialEditor(null, grade, type, user));
        el.querySelectorAll('[data-edit-mat]').forEach((b) => b.addEventListener('click', () => openMaterialEditor(list.find((m) => m.id === b.dataset.editMat), grade, type, user)));
        el.querySelectorAll('[data-del-mat]').forEach((b) => b.addEventListener('click', async () => {
          const m = list.find((x) => x.id === b.dataset.delMat);
          const ok = await U.confirm({ title: 'Xoá ' + (type === 'video' ? 'video' : 'tư liệu'), message: 'Xoá “' + (m ? m.title : '') + '”?', detail: 'Nội dung này sẽ không còn hiển thị với học sinh và trong dòng chảy.' });
          if (!ok) return;
          S.deleteMaterial(b.dataset.delMat); U.toast('Đã xoá nội dung.'); SV.render();
        }));
      }
    };
  }

  function openMaterialEditor(material, grade, type, user, eventId) {
    const isEdit = !!material;
    const t = material ? material.type : type;
    const events = S.timelineEvents(Number(material ? material.grade : grade));
    const body = '<label class="label">Loại</label><select class="select" id="me-type">' +
      '<option value="person"' + (t === 'person' ? ' selected' : '') + '>Tư liệu nhân vật</option>' +
      '<option value="video"' + (t === 'video' ? ' selected' : '') + '>Video</option></select>' +
      '<label class="label">Tiêu đề</label><input class="input" id="me-title" value="' + esc(material ? material.title : '') + '">' +
      '<label class="label">Khối</label><select class="select" id="me-grade">' + [10, 11, 12].map((g) => '<option value="' + g + '"' + (Number(material ? material.grade : grade) === g ? ' selected' : '') + '>Khối ' + g + '</option>').join('') + '</select>' +
      '<label class="label">Gắn với mốc sự kiện</label><select class="select" id="me-event">' +
      events.map((e) => '<option value="' + esc(e.id) + '"' + ((material ? material.eventId === e.id : eventId === e.id) ? ' selected' : '') + '>' + esc(SV.flow.fmtYear(e.date)) + ' · ' + esc(e.title) + '</option>').join('') + '</select>' +
      '<label class="label">Mô tả ngắn</label><textarea class="textarea" id="me-summary" style="min-height:70px">' + esc(material ? material.summary || '' : '') + '</textarea>' +
      '<label class="label">Đường dẫn video (nếu là video)</label><input class="input" id="me-url" value="' + esc(material ? material.url || '' : '') + '" placeholder="https://...">' +
      '<button class="btn btn-primary btn-block mt-16" id="me-save">' + (isEdit ? 'Lưu thay đổi' : 'Thêm nội dung') + '</button>';
    U.openModal(isEdit ? 'Sửa nội dung' : 'Thêm nội dung', body, (root, close) => {
      root.querySelector('#me-save').addEventListener('click', () => {
        const r = S.saveMaterial(user.id, {
          id: material ? material.id : null, type: root.querySelector('#me-type').value,
          grade: root.querySelector('#me-grade').value, eventId: root.querySelector('#me-event').value,
          title: root.querySelector('#me-title').value, summary: root.querySelector('#me-summary').value,
          url: root.querySelector('#me-url').value
        });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(isEdit ? 'Đã lưu nội dung.' : 'Đã thêm nội dung.'); close(); SV.render();
      });
    });
  }

  SV.views = SV.views || {};
  SV.views.more = viewMore;
  SV.views.games = viewGames;
  SV.views.materials = viewMaterials;
  SV.views.videos = viewVideos;
  SV.extra = { openGameEditor: openGameEditor, openMaterialEditor: openMaterialEditor, eventLabel: eventLabel };
})();
