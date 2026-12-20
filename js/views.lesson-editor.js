/* [SV2] Sử Việt — trình soạn bài học của giáo viên (thêm/sửa/xoá bài, ảnh bìa). Tách từ views.shared.js */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  /* Giáo viên: thêm, sửa, xoá bài học */
  function openLessonEditor(lesson, grade, user) {
    const isEdit = !!lesson;
    const book = S.bookOf(lesson ? Number(lesson.grade) : grade);
    const chapters = book.chapters.map((c) => '<option value="' + c.id + '"' + (lesson && lesson.chapterId === c.id ? ' selected' : '') + '>' + esc(c.title) + '</option>').join('');
    const val = (k, d) => esc(lesson && lesson[k] != null ? lesson[k] : (d || ''));
    const body =
      '<label class="label">Tên bài học</label><input class="input" id="le-t" value="' + val('t') + '">' +
      '<label class="label">Chương</label><select class="select" id="le-ch">' + chapters + '</select>' +
      '<div class="grid grid-2" style="gap:12px">' +
      '<div><label class="label">Mốc ngày (yyyy-mm-dd hoặc -3500)</label><input class="input" id="le-date" value="' + val('date') + '" placeholder="1954-05-07"></div>' +
      '<div><label class="label">Thời gian hiển thị</label><input class="input" id="le-p" value="' + val('p') + '" placeholder="1954"></div>' +
      '</div>' +
      '<label class="label">Địa điểm</label><input class="input" id="le-pl" value="' + val('pl') + '">' +
      '<label class="label">Ảnh minh họa bài học (tùy chọn)</label><div class="fe-img"><img id="le-img-prev" src="' + esc(lesson ? (lesson.imageUrl || SV.art.lessonBanner(lesson)) : '') + '" alt="" style="' + (lesson ? '' : 'display:none') + '"><div><input type="file" accept="image/*" id="le-img-file"> <button type="button" class="btn btn-sm" id="le-img-clear">Dùng hình mặc định</button><p class="small muted mt-8">Chỉ tải ảnh bạn có quyền sử dụng.</p></div></div>' +
      '<label class="label">Nhân vật (cách nhau bằng dấu phẩy)</label><input class="input" id="le-fig" value="' + esc(lesson && lesson.fig ? lesson.fig.join(', ') : '') + '">' +
      '<label class="label">Bối cảnh</label><textarea class="textarea" id="le-f" style="min-height:70px">' + val('f') + '</textarea>' +
      '<label class="label">Diễn biến (mỗi dòng một ý)</label><textarea class="textarea" id="le-d" style="min-height:90px">' + esc(lesson && lesson.d ? lesson.d.join('\n') : '') + '</textarea>' +
      '<label class="label">Kết quả (mỗi dòng một ý)</label><textarea class="textarea" id="le-r" style="min-height:70px">' + esc(lesson && lesson.r ? lesson.r.join('\n') : '') + '</textarea>' +
      '<label class="label">Ý nghĩa lịch sử</label><textarea class="textarea" id="le-s" style="min-height:70px">' + val('s') + '</textarea>' +
      '<div class="row-between mt-24"><button class="btn" id="le-cancel">Huỷ</button><button class="btn btn-primary" id="le-save">' + (isEdit ? 'Lưu thay đổi' : 'Tạo bài học') + '</button></div>';

    U.openModal(isEdit ? 'Sửa bài học' : 'Thêm bài học mới', body, (root, close) => {
      root.querySelector('#le-cancel').addEventListener('click', close);
      let leImg = lesson && lesson.imageUrl ? lesson.imageUrl : '';
      const lePrev = root.querySelector('#le-img-prev');
      root.querySelector('#le-img-file').addEventListener('change', (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; SV.moreUI.readImage(f, (d, err) => { if (err) { U.toast(err, 'danger'); return; } leImg = d; lePrev.src = d; lePrev.style.display = ''; }); });
      root.querySelector('#le-img-clear').addEventListener('click', () => { leImg = ''; lePrev.src = lesson ? SV.art.lessonBanner(lesson) : ''; lePrev.style.display = lesson ? '' : 'none'; });
      root.querySelector('#le-save').addEventListener('click', () => {
        const r = S.saveLesson(user.id, {
          id: lesson ? lesson.id : null, grade: lesson ? lesson.grade : grade,
          chapterId: root.querySelector('#le-ch').value,
          t: root.querySelector('#le-t').value, date: root.querySelector('#le-date').value.trim(),
          p: root.querySelector('#le-p').value, pl: root.querySelector('#le-pl').value,
          fig: root.querySelector('#le-fig').value, f: root.querySelector('#le-f').value,
          d: root.querySelector('#le-d').value, r: root.querySelector('#le-r').value, s: root.querySelector('#le-s').value, imageUrl: leImg
        });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(isEdit ? 'Đã lưu bài học.' : 'Đã thêm bài học mới.');
        close(); SV.render();
      });
    });
  }

  SV.views = SV.views || {};
  SV.views.openLessonEditor = openLessonEditor;
})();
