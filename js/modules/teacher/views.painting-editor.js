/* [SV2] Sử Việt — trình soạn tranh tương tác của giáo viên/quản trị. Tách từ views.paintings.js */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  /* Giáo viên / quản trị: thêm tranh, bấm lên ảnh để đặt câu hỏi */
  function openPaintingEditor(painting, grade, user) {
    const isEdit = !!(painting && painting.id);
    const body =
      '<label class="label">Tên tranh</label><input class="input" id="pe-t" value="' + esc(painting ? painting.title : '') + '">' +
      '<label class="label">Đường dẫn hình ảnh</label><input class="input" id="pe-img" value="' + esc(painting ? painting.imageUrl : '') + '" placeholder="https://...">' +
      '<div class="u-a39f5d grid grid-2">' +
      '<div><label class="label">Khối lớp</label><select class="select" id="pe-g">' + [10, 11, 12].map((g) => '<option value="' + g + '"' + ((painting ? painting.grade : grade) === g ? ' selected' : '') + '>Lịch sử ' + g + '</option>').join('') + '</select></div>' +
      '<div><label class="label">Gắn bài học (tuỳ chọn)</label><select class="select" id="pe-l"><option value="">— Không gắn —</option>' +
      S.lessonsOf(painting ? painting.grade : grade).map((l) => '<option value="' + esc(l.id) + '"' + (painting && painting.lessonId === l.id ? ' selected' : '') + '>' + esc(l.n + ' · ' + l.t) + '</option>').join('') + '</select></div></div>' +
      '<label class="label">Mô tả</label><textarea class="u-68dd93 textarea" id="pe-d">' + esc(painting ? painting.desc : '') + '</textarea>' +
      (isEdit ? '<div class="divider"></div><p class="kicker">Câu hỏi gắn trên tranh (' + (painting.hotspots || []).length + ')</p>' +
        '<div class="admin-quiz-list">' + (painting.hotspots || []).map((h) => '<div class="admin-lesson"><div><b>' + esc(h.question) + '</b><small>tại ' + Math.round(h.x) + '% · ' + Math.round(h.y) + '%</small></div>' +
        '<button class="btn btn-sm" data-del-hs="' + h.id + '">Xoá</button></div>').join('') + '</div>' +
        '<div class="notice mt-8">Bấm trực tiếp lên khung ảnh phía dưới để chọn vị trí đặt câu hỏi mới.</div>' +
        '<div class="u-cfa0e2 painting-stage mt-8" id="pe-stage"><img src="' + esc(painting.imageUrl) + '"></div>' +
        '<div id="pe-hs-form" hidden><label class="label mt-8">Câu hỏi tại điểm <span id="pe-pos"></span></label>' +
        '<input class="input" id="pe-q" placeholder="Nội dung câu hỏi">' +
        '<div class="u-072b35 grid grid-2">' + [0, 1, 2, 3].map((i) => '<input class="input" id="pe-o' + i + '" placeholder="Đáp án ' + 'ABCD'[i] + '">').join('') + '</div>' +
        '<div class="u-072b35 grid grid-2"><select class="select" id="pe-a"><option value="0">Đáp án đúng: A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select>' +
        '<input class="input" id="pe-e" placeholder="Giải thích (tuỳ chọn)"></div>' +
        '<button class="btn btn-sm btn-primary mt-8" id="pe-hs-add">Gắn câu hỏi lên tranh</button></div>' : '') +
      '<div class="row-between mt-24"><button class="btn" id="pe-cancel">Huỷ</button><button class="btn btn-primary" id="pe-save">' + (isEdit ? 'Lưu thay đổi' : 'Tạo tranh') + '</button></div>';

    U.openModal(isEdit ? 'Sửa tranh & quiz' : 'Thêm tranh & quiz', body, (root, close) => {
      root.querySelector('#pe-cancel').addEventListener('click', close);
      let pos = null;
      const stage = root.querySelector('#pe-stage');
      if (stage) {
        stage.addEventListener('click', (e) => {
          const r = stage.getBoundingClientRect();
          pos = { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
          root.querySelector('#pe-hs-form').hidden = false;
          root.querySelector('#pe-pos').textContent = Math.round(pos.x) + '% · ' + Math.round(pos.y) + '%';
        });
        root.querySelectorAll('[data-del-hs]').forEach((b) => b.addEventListener('click', async () => {
          if (!(await U.confirm({ title: 'Xóa câu hỏi', message: 'Xóa câu hỏi này khỏi tranh tương tác?' }))) return;
          S.deleteHotspot(painting.id, b.dataset.delHs); U.toast('Đã xoá câu hỏi.'); close(); openPaintingEditor(S.paintingsFor(grade).find((p) => p.id === painting.id), grade, user);
        }));
        root.querySelector('#pe-hs-add').addEventListener('click', () => {
          if (!pos) { U.toast('Bấm lên ảnh để chọn vị trí trước.', 'danger'); return; }
          const r = S.addHotspot(painting.id, {
            x: pos.x, y: pos.y,
            q: undefined, question: root.querySelector('#pe-q').value,
            options: [0, 1, 2, 3].map((i) => root.querySelector('#pe-o' + i).value),
            correct: root.querySelector('#pe-a').value,
            explain: root.querySelector('#pe-e').value
          });
          if (r.error) { U.toast(r.error, 'danger'); return; }
          U.toast('Đã gắn câu hỏi lên tranh.'); close();
          openPaintingEditor(S.paintingsFor(grade).find((p) => p.id === painting.id), grade, user);
        });
      }
      root.querySelector('#pe-save').addEventListener('click', () => {
        const r = S.savePainting(user.id, {
          id: painting ? painting.id : null,
          title: root.querySelector('#pe-t').value,
          imageUrl: root.querySelector('#pe-img').value.trim(),
          grade: root.querySelector('#pe-g').value,
          lessonId: root.querySelector('#pe-l').value || null,
          desc: root.querySelector('#pe-d').value
        });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(isEdit ? 'Đã lưu tranh.' : 'Đã thêm tranh. Bấm “Sửa tranh & câu hỏi” để gắn câu hỏi lên ảnh.');
        close(); SV.render();
      });
    });
  }

  SV.extra = SV.extra || {};
  SV.extra.openPaintingEditor = openPaintingEditor;
})();
