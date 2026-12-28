/* Dữ liệu mẫu theo đề (giai đoạn, trục thời gian, nhân quả) và quản lý giai đoạn */
(function () {
  const S = SV.store, U = SV.ui, st = S.state, esc = U.esc;
  if (!st.periods) {
    st.periods = [['Cách mạng tư sản và chủ nghĩa tư bản', 1566, 1917], ['Việt Nam trước năm 1858', 938, 1857], ['Việt Nam 1858–1945', 1858, 1945], ['Việt Nam 1945–1954', 1945, 1954], ['Việt Nam 1954–1975', 1954, 1975], ['Việt Nam từ 1975 đến nay', 1975, 2026]]
      .map((p, i) => ({ id: 'p' + (i + 1), name: p[0], startYear: p[1], endYear: p[2], status: 'active', createdAt: new Date().toISOString() }));
    const teacher = st.users.find((u) => u.role === 'teacher');
    if (teacher && !st.causalLinks.length) {
      let n = 0;
      [10, 11, 12].forEach((g) => S.lessonsOf(g).forEach((l) => (l.e || []).forEach((to) => {
        if (n < 8 && S.lessonById(to)) { S.addCausal(teacher.id, { grade: l.grade, from: l.id, to: to, note: l.s || '' }); n++; }
      })));
    }
    if (teacher && !st.timelines.length) {
      st.classes.slice(0, 5).forEach((c) => S.saveTimeline(teacher.id, { name: 'Trục thời gian lớp ' + c.name, classId: c.id, grade: c.grade, eventIds: S.lessonsOf(c.grade).slice(0, 8).map((l) => l.id), status: 'published' }));
    }
    S.save();
  }
  const base = SV.views.adminContent;
  SV.views.adminContent = function (params, user) {
    const view = base(params, user);
    const rows = st.periods.map((p) => '<tr><td>' + esc(p.name) + '</td><td>' + p.startYear + '–' + p.endYear + '</td><td>' + (p.status === 'active' ? 'Đang dùng' : 'Lưu trữ') +
      '</td><td><button class="btn btn-sm" data-pe="' + p.id + '">Sửa</button> <button class="btn btn-sm" data-pa="' + p.id + '">' + (p.status === 'active' ? 'Lưu trữ' : 'Khôi phục') + '</button></td></tr>').join('');
    return {
      html: view.html + '<div class="wrap periods"><section class="card"><h2 class="card-title">Giai đoạn, chủ đề lịch sử</h2>' +
        '<p><input id="pe-name" placeholder="Tên giai đoạn" aria-label="Tên giai đoạn"> <input id="pe-from" type="number" placeholder="Từ năm" aria-label="Từ năm"> <input id="pe-to" type="number" placeholder="Đến năm" aria-label="Đến năm"> <button class="btn" id="pe-save">Lưu giai đoạn</button></p>' +
        '<div class="periods-scroll"><table class="table"><tbody>' + rows + '</tbody></table></div></section></div>',
      mount(el) {
        if (view.mount) view.mount(el);
        const q = (s) => el.querySelector(s);
        let editing = null;
        const done = (msg) => { S.save(); U.toast(msg); SV.render(); };
        el.querySelectorAll('[data-pe]').forEach((b) => b.addEventListener('click', () => {
          editing = st.periods.find((p) => p.id === b.dataset.pe);
          q('#pe-name').value = editing.name; q('#pe-from').value = editing.startYear; q('#pe-to').value = editing.endYear; q('#pe-name').focus();
        }));
        el.querySelectorAll('[data-pa]').forEach((b) => b.addEventListener('click', () => {
          const p = st.periods.find((x) => x.id === b.dataset.pa);
          p.status = p.status === 'active' ? 'archived' : 'active'; done('Đã cập nhật.');
        }));
        q('#pe-save').addEventListener('click', () => {
          const name = q('#pe-name').value.trim(), a = Number(q('#pe-from').value), b = Number(q('#pe-to').value);
          if (!name || !a || !b || a > b) { U.toast('Nhập tên và khoảng năm hợp lệ.', 'danger'); return; }
          const data = { name: name, startYear: a, endYear: b };
          if (editing) Object.assign(editing, data); else st.periods.push(Object.assign({ id: 'p' + Date.now(), status: 'active', createdAt: new Date().toISOString() }, data));
          done('Đã lưu giai đoạn.');
        });
      }
    };
  };
})();
