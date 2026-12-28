/* Danh sách events và quizQuestions: thêm, sửa, lưu trữ */
(function () {
  const S = SV.store, U = SV.ui, st = S.state, esc = U.esc;
  if (!st.quizQuestions) {
    st.quizQuestions = [];
    S.lessonsOf(12).slice(0, 3).forEach((l) => ((SV.paintingForLesson(l) || {}).hotspots || []).forEach((h) => {
      st.quizQuestions.push({ id: l.id + ':' + h.id, lessonId: l.id, hotspotId: h.id, question: h.question, options: h.options, correct: h.correct, explain: h.explain || '', status: 'active' });
    }));
    S.save();
  }
  /* Câu hỏi đã sửa ở danh sách được dùng ngay trong tranh */
  const paintingFor = SV.paintingForLesson;
  SV.paintingForLesson = function (lesson) {
    const p = paintingFor(lesson);
    return p && Object.assign({}, p, { hotspots: (p.hotspots || []).map((h) => Object.assign({}, h, st.quizQuestions.find((q) => q.status === 'active' && q.lessonId === lesson.id && q.hotspotId === h.id), { id: h.id })) });
  };
  const base = SV.views.manage;
  SV.views.manage = function (params, user) {
    const view = base(params, user);
    if (user.role !== 'teacher') return view;
    const row = (id, text, kind, off) => '<tr><td>' + esc(text) + (off ? ' (lưu trữ)' : '') + '</td><td><button class="btn btn-sm" data-edit="' + kind + '|' + esc(id) + '">Sửa</button> <button class="btn btn-sm" data-arc="' + kind + '|' + esc(id) + '">' + (kind === 'ev' ? 'Xóa' : off ? 'Khôi phục' : 'Lưu trữ') + '</button></td></tr>';
    const block = (title, extra, body) => '<section class="card data-card"><h2 class="card-title">' + title + '</h2>' + extra + '<div class="data-scroll"><table class="table"><tbody>' + body + '</tbody></table></div></section>';
    return {
      html: view.html + '<div class="wrap">' +
        block('Sự kiện (events)', '<p><input id="ev-t" placeholder="Tên sự kiện" aria-label="Tên sự kiện"> <input id="ev-y" type="number" placeholder="Năm" aria-label="Năm"> <button class="btn" id="ev-save">Lưu sự kiện</button></p>',
          st.tlEvents.slice().sort((a, b) => a.year - b.year).map((e) => row(e.id, e.year + ' · ' + e.title, 'ev')).join('')) +
        block('Câu hỏi quiz (quizQuestions)', '<p><input id="qz-q" placeholder="Chọn Sửa ở một câu" aria-label="Câu hỏi"> <input id="qz-x" placeholder="Giải thích" aria-label="Giải thích"> <button class="btn" id="qz-save">Lưu câu hỏi</button></p>',
          st.quizQuestions.map((q) => row(q.id, q.question, 'qz', q.status !== 'active')).join('')) + '</div>',
      mount(el) {
        if (view.mount) view.mount(el);
        const $ = (s) => el.querySelector(s);
        let ev = null, qz = null;
        const done = (r) => { if (r && r.error) { U.toast(r.error, 'danger'); return; } S.save(); U.toast('Đã lưu.'); SV.render(); };
        el.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
          const [kind, id] = b.dataset.edit.split('|');
          if (kind === 'ev') { ev = st.tlEvents.find((e) => e.id === id); $('#ev-t').value = ev.title; $('#ev-y').value = ev.year; $('#ev-t').focus(); }
          else { qz = st.quizQuestions.find((q) => q.id === id); $('#qz-q').value = qz.question; $('#qz-x').value = qz.explain; $('#qz-q').focus(); }
        }));
        el.querySelectorAll('[data-arc]').forEach((b) => b.addEventListener('click', async () => {
          const [kind, id] = b.dataset.arc.split('|');
          if (kind === 'ev') { if (await U.confirm({ title: 'Xóa sự kiện', message: 'Xóa sự kiện này?' })) done(S.deleteTlEvent(id, user)); return; }
          const q = st.quizQuestions.find((x) => x.id === id);
          q.status = q.status === 'active' ? 'archived' : 'active'; done();
        }));
        $('#ev-save').addEventListener('click', () => {
          const data = Object.assign({ scope: 'vn' }, ev, { title: $('#ev-t').value, year: $('#ev-y').value });
          done(ev ? S.updateTlEvent(ev.id, user, data) : S.addTlEvent(user, data));
        });
        $('#qz-save').addEventListener('click', () => {
          if (!qz || !$('#qz-q').value.trim()) { U.toast('Chọn câu cần sửa và nhập nội dung.', 'danger'); return; }
          qz.question = $('#qz-q').value.trim(); qz.explain = $('#qz-x').value.trim(); done();
        });
      }
    };
  };
})();
