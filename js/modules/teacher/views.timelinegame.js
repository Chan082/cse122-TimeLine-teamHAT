/* Sử Việt — Trò chơi trải nghiệm dòng thời gian */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  /* Xáo trộn các mốc, học sinh kéo-thả (hoặc bấm nút) sắp lại đúng thứ tự */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startRound(grade, events, user, onFinish) {
    const target = events.slice(0, 6);
    let order = shuffle(target);
    let tries = 0;

    const row = (ev, i, locked) =>
      '<div class="tg-row" draggable="' + (!locked) + '" data-i="' + i + '">' +
      '<span class="tg-handle">⠿</span>' +
      '<span class="tg-title">' + esc(ev.title) + '</span>' +
      '<span class="tg-year ' + (locked ? '' : 'hidden') + '">' + esc(SV.flow.fmtYear(ev.date)) + '</span></div>';

    function render(root, msg) {
      root.querySelector('.tg-list').innerHTML = order.map((ev, i) => row(ev, i, false)).join('');
      if (msg) root.querySelector('#tg-msg').innerHTML = msg;
      let dragIdx = null;
      root.querySelectorAll('.tg-row').forEach((r) => {
        r.addEventListener('dragstart', () => { dragIdx = Number(r.dataset.i); r.classList.add('dragging'); });
        r.addEventListener('dragend', () => r.classList.remove('dragging'));
        r.addEventListener('dragover', (e) => { e.preventDefault(); r.classList.add('over'); });
        r.addEventListener('dragleave', () => r.classList.remove('over'));
        r.addEventListener('drop', (e) => {
          e.preventDefault();
          const to = Number(r.dataset.i);
          if (dragIdx === null || dragIdx === to) return;
          const [moved] = order.splice(dragIdx, 1);
          order.splice(to, 0, moved);
          dragIdx = null;
          render(root);
        });
        r.addEventListener('click', () => {
          if (r.classList.contains('picked')) { r.classList.remove('picked'); return; }
          r.classList.add('picked');
          const others = root.querySelectorAll('.tg-row.picked');
          if (others.length === 2) {
            const [a, b] = others;
            const ia = Number(a.dataset.i), ib = Number(b.dataset.i);
            [order[ia], order[ib]] = [order[ib], order[ia]];
            render(root);
          }
        });
      });
    }

    U.openModal('Trải nghiệm dòng thời gian · Lịch sử ' + grade,
      '<p class="small muted mb-8">Sắp xếp lại ' + target.length + ' mốc lịch sử theo đúng thứ tự xảy ra. Kéo-thả hoặc bấm hai dòng để đổi chỗ.</p>' +
      '<div class="tg-list"></div><p id="tg-msg" class="u-b200ff small mt-8"></p>' +
      '<button class="btn btn-primary btn-block mt-16" id="tg-check">Kiểm tra</button>',
      (root, close) => {
        render(root);
        root.querySelector('#tg-check').addEventListener('click', () => {
          const allRight = order.every((ev, i) => ev.id === target[i].id);
          tries++;
          if (allRight) {
            const stars = tries === 1 ? 3 : tries === 2 ? 2 : 1;
            root.querySelector('#tg-msg').innerHTML = ('<b class="u-8919ee">'+SV.icon('check')+' Chính xác sau ') + tries + ' lượt!</b> ' + SV.icon('star').repeat(stars) + SV.icon('star').repeat(3 - stars);
            root.querySelectorAll('.tg-year').forEach((y, i) => { y.classList.remove('hidden'); y.textContent = SV.flow.fmtYear(target[i].date); });
            root.querySelector('#tg-check').style.display = 'none';
            const btn = document.createElement('button');
            btn.className = 'btn btn-block mt-8';
            btn.textContent = 'Chơi tiếp (bộ mốc khác)';
            btn.id = 'tg-again';
            root.querySelector('#tg-check').after(btn);
            btn.addEventListener('click', () => { close(); startRound(grade, S.timelineEvents(grade), user, onFinish); });
            if (onFinish) onFinish(stars);
          } else {
            let right = order.filter((ev, i) => ev.id === target[i].id).length;
            root.querySelector('#tg-msg').innerHTML = 'Chưa đúng — ' + right + '/' + target.length + ' mốc đúng vị trí. Thử lại!';
          }
        });
      });
  }

  function viewTimelineGame(params, user) {
    const isStudent = !!user && user.role === 'student';
    const grades = isStudent ? [Number((user.grades || [])[0]) || 10] : [10, 11, 12];
    const req = Number(params[0]);
    const grade = grades.includes(req) ? req : grades[0];
    const events = S.timelineEvents(grade);

    const html = '<div class="wrap">' + U.pageHeader('Trò chơi', 'Trải nghiệm dòng thời gian',
      'Các mốc lịch sử đã bị xáo trộn — hãy kéo-thả (hoặc bấm hai dòng để đổi chỗ) sắp lại đúng trình tự. Xong càng nhanh, càng nhiều sao.',
      (isStudent ? U.badge('Chế độ học · không tính điểm bắt buộc', 'neutral') : '')) +
      '<div class="tabs">' + [10, 11, 12].map((g) => '<button class="tab ' + (g === grade ? 'active' : '') + (grades.includes(g) ? '' : ' locked') + '" data-g="' + g + '">Lịch sử ' + g + (grades.includes(g) ? '' : ' ') + '</button>').join('') + '</div>' +
      (events.length >= 3 ? U.card('<p class="kicker mb-8">Sẵn sàng</p><h3 class="card-title">' + events.length + ' mốc trên trục thời gian khối ' + grade + '</h3>' +
        '<p class="u-d8ebf6 small muted mt-8">Mỗi lượt chơi lấy ngẫu nhiên 6 mốc. Trò chơi giúp bạn ghi nhớ trình tự nguyên nhân — kết quả trong dòng chảy lịch sử.</p>' +
        '<button class="btn btn-primary mt-16" id="tg-start">Bắt đầu chơi</button>')
        : U.empty('Chưa đủ mốc để chơi', 'Cần ít nhất 3 mốc trên trục thời gian. Giáo viên có thể thêm sự kiện.')) +
      '</div>';

    return {
      html, mount(el) {
        el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => {
          if (!grades.includes(Number(b.dataset.g))) { U.toast('Bạn chỉ chơi được khối lớp của mình.', 'danger'); return; }
          location.hash = '#/timeline-game/' + b.dataset.g;
        }));
        const st = el.querySelector('#tg-start');
        if (st) st.addEventListener('click', () => startRound(grade, events, user));
      }
    };
  }

  SV.views = SV.views || {};
  SV.views['timeline-game'] = viewTimelineGame;
})();
