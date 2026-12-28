/* Nút xóa tài khoản ở cuối mọi hồ sơ */
(function () {
  const S = SV.store, U = SV.ui, profile = SV.views.profile;
  SV.views.profile = function (params, user) {
    const view = profile(params, user);
    return {
      html: view.html + '<div class="wrap account-danger"><button class="btn btn-danger-o" id="acc-del">Xóa tài khoản</button></div>',
      mount(el) {
        if (view.mount) view.mount(el);
        el.querySelector('#acc-del').addEventListener('click', async () => {
          if (user.role === 'admin' && !S.state.users.some((u) => u.role === 'admin' && u.id !== user.id && u.status === 'active')) {
            U.toast('Đây là quản trị viên duy nhất. Hãy tạo quản trị viên khác trước khi xóa.', 'danger'); return;
          }
          const ok = await U.confirm({ title: 'Xóa tài khoản', message: 'Bạn chắc chắn muốn xóa tài khoản “' + user.name + '”?', detail: 'Không thể hoàn tác.' });
          if (!ok) return;
          S.state.classes.forEach((c) => { if (c.teacherId === user.id) c.teacherId = null; });
          delete S.state.paintingScores[user.id];
          const r = S.deleteUser(user.id);
          if (r.error) { U.toast(r.error, 'danger'); return; }
          S.logout(); U.toast('Đã xóa tài khoản.'); location.hash = '#/login';
        });
      }
    };
  };
})();
