/* [SV1] Sử Việt — Tranh lịch sử & quiz chèn vào tranh */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;
  /* Trình soạn tranh nằm ở views.painting-editor.js (SV2) */
  const openPaintingEditor = (...a) => SV.extra.openPaintingEditor(...a);

  /* Giải thích: đáp án, lý do, bối cảnh bài và vị trí trên dòng thời gian */
  function explainHtml(painting, hs) {
    const l = S.lessonById(painting.lessonId) || {};
    const y = l.date ? S.parseYear(l.date) : null;
    return '<p><b>Đáp án:</b> ' + esc(hs.options[hs.correct]) + '</p>' +
      (hs.explain ? '<p>' + esc(hs.explain) + '</p>' : '') +
      (l.f ? '<p><b>Bối cảnh:</b> ' + esc(l.f) + '</p>' : '') +
      (l.s ? '<p><b>Ý nghĩa:</b> ' + esc(l.s) + '</p>' : '') +
      (y != null ? '<p><a href="#/timeline/' + y + '" data-tl>Xem mốc ' + y + (' trên dòng thời gian '+SV.icon('arrow-right')+'</a></p>') : '');
  }

  /* Quiz tại một điểm trên tranh: mở modal từng câu theo điểm bấm */
  function openHotspotQuiz(painting, hs, user, onDone) {
    const body = '<div class="hs-quiz"><p class="small muted mb-8">Câu hỏi tại điểm đỏ trên tranh “' + esc(painting.title) + '”</p>' +
      '<h3 class="u-7eccd1">' + esc(hs.question) + '</h3>' +
      hs.options.map((o, i) => '<button class="option" data-opt="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>').join('') +
      '<div id="hs-result"></div></div>';
    U.openModal('Quiz trên tranh', body, (root, close) => {
      root.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
        const picked = Number(b.dataset.opt);
        const ok = picked === hs.correct;
        root.querySelectorAll('[data-opt]').forEach((x, i) => {
          x.disabled = true;
          if (i === hs.correct) x.classList.add('right');
          else if (i === picked) x.classList.add('wrong');
        });
        root.querySelector('#hs-result').innerHTML =
          '<div class="notice mt-16" data-css="border-color:' + (ok ? 'var(--teal)' : 'var(--red)') + '">' +
          (ok ? ('<b>'+SV.icon('check')+' Chính xác!</b>') : ('<b>'+SV.icon('x')+' Chưa đúng.</b>')) +
          explainHtml(painting, hs) + '</div>' +
          '<button class="btn btn-primary btn-block mt-16" id="hs-done">Tiếp tục khám phá tranh</button>';
        root.querySelectorAll('[data-tl]').forEach((a) => a.addEventListener('click', close));
        root.querySelector('#hs-done').addEventListener('click', () => { close(); if (onDone) onDone(ok, picked); });
      }));
    });
  }

  /* Tranh tự sinh cho mọi bài: cảnh minh họa SVG + chấm đỏ lấy từ câu hỏi tự sinh của bài.
     Giáo viên có thể thay bằng tranh riêng (ảnh + câu hỏi tự đặt) cho từng bài. */
  const SPOTS = [[22, 40], [52, 62], [76, 34], [38, 76]];
  const HUES = { 10: [28, 38], 11: [205, 215], 12: [352, 8] };
  function autoImage(lesson) {
    const h = HUES[Number(lesson.grade)] || [200, 210];
    const t = String(lesson.t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const words = t.split(' '); const lines = []; let cur = '';
    words.forEach((w) => { if ((cur + ' ' + w).trim().length > 34) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
    if (cur) lines.push(cur);
    const yr = lesson.date ? SV.views.fmtYear(lesson.date) : (lesson.p || '');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="hsl(' + h[0] + ',55%,28%)"/><stop offset="1" stop-color="hsl(' + h[1] + ',60%,14%)"/></linearGradient></defs>' +
      '<rect width="1200" height="700" fill="url(#g)"/><circle cx="960" cy="160" r="70" fill="#f3d58a" opacity=".85"/>' +
      '<path d="M0 520 Q200 400 420 500 T840 480 T1200 470 V700 H0Z" fill="#000" opacity=".28"/><path d="M0 590 Q300 500 600 580 T1200 560 V700 H0Z" fill="#000" opacity=".4"/>' +
      '<rect x="560" y="360" width="6" height="170" fill="#e9dcc3"/><path d="M566 362 h120 l-24 28 l24 28 h-120z" fill="#c9302c"/>' +
      '<text x="600" y="150" text-anchor="middle" font-family="Georgia,serif" font-size="46" fill="#fff6e0">' + lines.slice(0, 3).map((l, i) => '<tspan x="600" dy="' + (i ? 56 : 0) + '">' + l + '</tspan>').join('') + '</text>' +
      '<text x="600" y="650" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#f3d58a">' + String(yr).replace(/&/g, '&amp;') + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  SV.paintingForLesson = function (lesson) {
    const S = SV.store;
    const custom = (S.state.paintings || []).find((p) => p.lessonId === lesson.id);
    if (custom) return Object.assign({ custom: true }, custom);
    const qs = SV.lessonQuizFor(lesson, []).slice(0, 4);
    return { id: 'auto-' + lesson.id, auto: true, title: 'Tranh tương tác: ' + lesson.t, imageUrl: autoImage(lesson), grade: Number(lesson.grade), lessonId: lesson.id,
      desc: 'Bấm vào từng chấm đỏ để trả lời câu hỏi về bài “' + lesson.t + '”.',
      hotspots: qs.map((q, i) => ({ id: 'hs-auto-' + i, x: SPOTS[i][0], y: SPOTS[i][1], question: q.q, options: q.o, correct: q.a, explain: q.e })) };
  };

  function viewPaintings(params, user) {
    const P = SV.perm;
    const lesson = S.lessonById(params[1]);
    const back = (msg) => { setTimeout(() => { if (msg) U.toast(msg, 'danger'); location.replace('#/library'); }, 0); return { html: '<div class="wrap"></div>', mount() {} }; };
    if (!lesson) return back('Tranh tương tác mở từ nút ở cuối mỗi bài học.');
    if (!user) return back('Đăng nhập để mở tranh tương tác.');
    if (!P.canViewLesson(user, lesson)) return back('Bạn chỉ xem được sách đúng khối lớp của mình.');
    const grade = Number(lesson.grade);
    const isStudent = user.role === 'student';
    const canEdit = user.role === 'teacher';
    const painting = SV.paintingForLesson(lesson);
    const hs = painting.hotspots || [];
    const prev = isStudent ? S.paintingScoreOf(user.id, lesson.id) : null;

    const html = '<div class="wrap">' +
      U.pageHeader('Tranh tương tác · Lịch sử ' + grade, painting.title, 'Ôn tập cuối bài “' + lesson.t + '”.', '<a class="btn btn-ghost" href="#/library/' + grade + '/' + esc(lesson.id) + ('">'+SV.icon('arrow-left')+' Về bài học</a>')) +
      U.card('<div class="notice">Bấm vào từng <b>chấm đỏ</b> trên tranh để trả lời câu hỏi. Trả lời hết ' + hs.length + ' điểm để ghi nhận kết quả.' +
        (isStudent ? ' <span id="pt-progress"></span>' : '') + '</div>' +
        (painting.desc ? '<p class="u-f8d486 muted mt-16">' + esc(painting.desc) + '</p>' : '') +
        '<div class="painting-stage mt-16" id="painting-stage"><img src="' + esc(painting.imageUrl) + '" alt="' + esc(painting.title) + '">' +
        hs.map((h) => '<button class="hotspot" data-hs="' + esc(h.id) + '" data-css="left:' + h.x + '%;top:' + h.y + '%" title="Câu hỏi tại điểm này">?</button>').join('') + '</div>' +
        '<div id="pt-result">' + (prev ? '<div class="u-244e0a notice mt-16">Điểm cao nhất của bạn: <b>' + prev.best + '/10</b>. Bạn có thể làm lại để cải thiện.</div>' : '') + '</div>' +
        (canEdit ? '<div class="row-between mt-24"><button class="btn" id="p-edit">' + (painting.custom ? 'Sửa tranh & câu hỏi' : 'Tạo tranh riêng cho bài') + '</button>' +
          (painting.custom ? '<button class="btn btn-danger-o" id="p-del">Xóa tranh riêng</button>' : '') + '</div>' : '')) + '</div>';

    return { html, mount(el) {
      const answered = {}, chosen = {}; let correct = 0;
      const stage = el.querySelector('#painting-stage');
      el.querySelectorAll('[data-hs]').forEach((btn) => btn.addEventListener('click', () => {
        const h = hs.find((x) => x.id === btn.dataset.hs);
        if (!h || answered[h.id]) { if (answered[h.id]) U.toast('Bạn đã trả lời điểm này rồi.'); return; }
        openHotspotQuiz(painting, h, user, (ok, picked) => {
          chosen[h.id] = picked;
          answered[h.id] = true; if (ok) correct++;
          btn.classList.add('cleared');
          const n = Object.keys(answered).length;
          const pg = el.querySelector('#pt-progress'); if (pg) pg.textContent = n + '/' + hs.length + ' điểm';
          if (n === hs.length) {
            const score = Math.round((correct / hs.length) * 100) / 10;
            if (isStudent) S.savePaintingScore(user.id, painting.id, correct, hs.length);
            el.querySelector('#pt-result').innerHTML = '<div class="u-244e0a notice mt-16"><b>Hoàn thành!</b> ' + correct + '/' + hs.length + ' câu đúng · ' + score + '/10' + (isStudent ? ' · +15 EXP lần đầu' : '') + '</div>' +
              '<h3 class="card-title mt-16">Xem lại và giải thích</h3>' + hs.map((q, i) => '<details class="notice mt-16"><summary>' + (chosen[q.id] === q.correct ? (SV.icon('check')+' ') : (SV.icon('x')+' ')) + 'Câu ' + (i + 1) + ': ' + esc(q.question) + '</summary>' +
                '<p>Bạn chọn: ' + esc(q.options[chosen[q.id]]) + '</p>' + explainHtml(painting, q) + '</details>').join('');
          }
        });
      }));
      const eb = el.querySelector('#p-edit');
      if (eb) eb.addEventListener('click', () => openPaintingEditor(painting.custom ? painting : { lessonId: lesson.id, grade, title: 'Tranh tương tác: ' + lesson.t, imageUrl: '', desc: '', hotspots: [], isNew: true }, grade, user));
      const db = el.querySelector('#p-del');
      if (db) db.addEventListener('click', async () => {
        const ok = await U.confirm({ title: 'Xóa tranh riêng', message: 'Xóa tranh “' + painting.title + '” cùng toàn bộ câu hỏi gắn trên đó?', detail: 'Bài sẽ quay lại dùng tranh tự động.' });
        if (!ok) return;
        S.deletePainting(painting.id); U.toast('Đã xóa tranh.'); SV.render();
      });
    } };
  }

  SV.views = SV.views || {};
  SV.views.paintings = viewPaintings;
})();
