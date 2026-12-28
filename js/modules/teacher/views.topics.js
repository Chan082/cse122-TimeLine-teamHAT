/* Sử Việt — topic thảo luận chuẩn bị bài (chỉ lớp được giao mới thấy) */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;
  const nameOf = (id) => { const u = S.userById(id); return u ? u.name : 'Thành viên'; };
  const classNames = (t) => t.classIds.map((id) => (S.classById(id) || {}).name || '?').join(', ');

  function openTopicEditor(user, topic) {
    const mine = S.classesOfTeacher(user.id).filter((c) => (c.term || 'current') === 'current');
    const lessons = [10, 11, 12].flatMap((g) => S.lessonsOf(g));
    const body = '<label class="label">Tiêu đề topic</label><input class="input" id="tp-title" value="' + esc(topic ? topic.title : '') + '" placeholder="Chuẩn bị bài: ...">' +
      '<label class="label">Nội dung / câu hỏi chuẩn bị</label><textarea class="u-22bddb textarea" id="tp-desc">' + esc(topic ? topic.desc : '') + '</textarea>' +
      '<label class="label">Bài học liên quan (tùy chọn)</label><select class="select" id="tp-lesson"><option value="">— Không gắn —</option>' +
      lessons.map((l) => '<option value="' + esc(l.id) + '"' + (topic && topic.lessonId === l.id ? ' selected' : '') + '>Lớp ' + l.grade + ' · ' + esc(l.n + ' ' + l.t) + '</option>').join('') + '</select>' +
      '<label class="label">Lớp được giao (chỉ các lớp này nhìn thấy topic)</label><div class="check-list">' +
      mine.map((c) => '<label class="check-row"><input type="checkbox" value="' + c.id + '"' + (topic && topic.classIds.indexOf(c.id) >= 0 ? ' checked' : '') + '> Lớp ' + esc(c.name) + ' · ' + S.studentsOfClass(c.id).length + ' học sinh</label>').join('') + '</div>' +
      '<button class="btn btn-primary btn-block mt-16" id="tp-save">' + (topic ? 'Lưu thay đổi' : 'Tạo topic') + '</button>';
    U.openModal(topic ? 'Sửa topic' : 'Tạo topic thảo luận', body, (root, close) => {
      root.querySelector('#tp-save').addEventListener('click', () => {
        const r = S.saveTopic(user, { id: topic ? topic.id : null, title: root.querySelector('#tp-title').value, desc: root.querySelector('#tp-desc').value,
          lessonId: root.querySelector('#tp-lesson').value, classIds: Array.from(root.querySelectorAll('input[type=checkbox]:checked')).map((x) => x.value) });
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(topic ? 'Đã lưu topic.' : 'Đã tạo topic. Chỉ các lớp được giao mới nhìn thấy.'); close(); SV.render();
      });
    });
  }

  function viewTopics(params, user) {
    if (params[0]) return thread(params[0], user);
    const list = S.topicsFor(user);
    const canMake = user.role === 'teacher';
    const html = '<div class="wrap">' + U.pageHeader('Thảo luận', 'Topic chuẩn bị bài', user.role === 'student' ? 'Các topic giáo viên giao riêng cho lớp bạn. Đọc đề, để lại ý kiến và xem bạn bè trả lời.' : 'Các topic thảo luận của lớp.',
      canMake ? '<a class="btn btn-primary" href="#/manage/topics">Quản lý topic</a>' : '') +
      (list.length ? '<div class="grid grid-2">' + list.map((t) => {
        const ps = S.postsOf(t.id); const l = t.lessonId ? S.lessonById(t.lessonId) : null;
        return U.card('<div class="row-between"><span class="kicker">' + esc(U.fmtDate(t.createdAt)) + '</span>' + (t.status === 'closed' ? U.badge('Đã đóng', 'neutral') : U.badge('Đang mở', 'success')) + '</div>' +
          '<h3 class="card-title mt-8"><a href="#/topics/' + esc(t.id) + '">' + esc(t.title) + '</a></h3><p class="small muted">' + esc(t.desc.slice(0, 140)) + (t.desc.length > 140 ? '…' : '') + '</p>' +
          ('<div class="lesson-meta"><span class="meta-pill">'+SV.icon('message-circle')+' ') + ps.length + ' ý kiến</span>' + (l ? ('<span class="meta-pill">'+SV.icon('book-open')+' ') + esc(l.t) + '</span>' : '') + '<span class="meta-pill">Lớp ' + esc(classNames(t)) + '</span></div>' +
          '<a class="btn btn-sm btn-primary mt-16" href="#/topics/' + esc(t.id) + ('">Vào thảo luận '+SV.icon('arrow-right')+'</a>'));
      }).join('') + '</div>' : U.empty('Chưa có topic nào', user.role === 'student' ? 'Giáo viên chưa giao topic thảo luận cho lớp bạn.' : 'Chưa có topic.')) + '</div>';
    return { html, mount() {} };
  }

  function thread(id, user) {
    const t = S.topicById(id);
    if (!t || !S.canSeeTopic(user, t)) {
      setTimeout(() => { U.toast('Topic này không được giao cho lớp của bạn.', 'danger'); location.replace('#/topics'); }, 0);
      return { html: '<div class="wrap"></div>', mount() {} };
    }
    const posts = S.postsOf(t.id); const l = t.lessonId ? S.lessonById(t.lessonId) : null;
    const canPost = (user.role === 'student' || user.role === 'teacher') && t.status === 'open';
    const canDel = (p) => p.userId === user.id || (user.role === 'teacher' && t.teacherId === user.id);
    const html = '<div class="wrap">' + U.pageHeader('Topic thảo luận', t.title, 'Giao cho lớp ' + classNames(t) + ' · ' + U.fmtDate(t.createdAt), ('<a class="btn btn-ghost" href="#/topics">'+SV.icon('arrow-left')+' Danh sách topic</a>')) +
      U.card('<p class="u-6a0deb">' + esc(t.desc) + '</p>' + (l ? '<a class="btn btn-sm mt-16" href="#/library/' + l.grade + '/' + esc(l.id) + ('">'+SV.icon('book-open')+' Đọc trước bài: ') + esc(l.t) + '</a>' : '') + (t.status === 'closed' ? '<div class="notice mt-16">Topic đã đóng.</div>' : '')) +
      '<h3 class="section-title mt-24">' + posts.length + ' ý kiến</h3><div class="post-list">' + posts.map((p) => { const a = S.userById(p.userId);
        return '<div class="post"><span class="avatar">' + U.initials(nameOf(p.userId)) + '</span><div class="post-body"><div class="post-head"><b>' + esc(nameOf(p.userId)) + '</b>' + (a && a.role === 'teacher' ? ' ' + U.badge('Giáo viên', 'info') : '') + '<small>' + esc(U.fmtDateTime(p.at)) + '</small></div><p>' + esc(p.text) + '</p>' +
          (canDel(p) ? '<button class="btn btn-sm" data-del-post="' + p.id + '">Xóa</button>' : '') + '</div></div>'; }).join('') + '</div>' +
      (canPost ? '<div class="card mt-16"><label class="label">Ý kiến của bạn</label><textarea class="u-3f36b3 textarea" id="post-text" placeholder="Chia sẻ suy nghĩ của bạn về chủ đề..."></textarea><button class="btn btn-primary mt-8" id="post-send">Gửi ý kiến</button></div>' : '') + '</div>';
    return { html, mount(el) {
      const send = el.querySelector('#post-send');
      if (send) send.addEventListener('click', () => {
        const r = S.addPost(user, t.id, el.querySelector('#post-text').value);
        if (r.error) { U.toast(r.error, 'danger'); return; }
        U.toast(user.role === 'student' ? 'Đã gửi ý kiến · +10 EXP' : 'Đã gửi ý kiến.'); SV.render();
      });
      el.querySelectorAll('[data-del-post]').forEach((b) => b.addEventListener('click', async () => {
        if (!(await U.confirm({ title: 'Xóa ý kiến', message: 'Xóa ý kiến này khỏi topic?', detail: 'Ý kiến bị xóa không khôi phục được và học sinh sẽ mất EXP của ý kiến đó.' }))) return;
        const r = S.deletePost(b.dataset.delPost, user); if (r.error) { U.toast(r.error, 'danger'); return; } U.toast('Đã xóa ý kiến.'); SV.render();
      }));
    } };
  }

  SV.views = SV.views || {};
  SV.views.topics = viewTopics;
  SV.topicsUI = { openTopicEditor, classNames };
})();
