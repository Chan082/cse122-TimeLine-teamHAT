/* [SV3] Sử Việt — Hướng dẫn sử dụng theo vai trò đang đăng nhập (không kèm bảng phân quyền và nguồn tham khảo). Tách từ views.shared.js */
(function () {
  const S = SV.store, U = SV.ui, esc = U.esc;

  function viewGuide(params, user) {
    const role = user ? user.role : 'guest';
        const items = role === 'teacher'
      ? [
        ['Lớp học', 'Mỗi lớp khoảng 45 học sinh. Bấm “Xem chi tiết lớp” để biết ai đã nộp, ai quá hạn chưa nộp, điểm quiz và điểm tự luận từng em; bấm tên học sinh để xem hồ sơ và huy hiệu.'],
        ['Thư viện 3 khối', 'Đọc SGK Lịch sử 10 – 11 – 12; thêm, sửa, xóa bài học và quản lý tranh tương tác cuối bài (xóa luôn có hộp xác nhận).'],
        ['Bài tập học sinh', 'Giao bài, đặt hạn nộp, chấm điểm, nhận xét; xem mindmap học sinh đã gửi.'],
        ['Quản lý nội dung', 'Đăng / sửa / xóa tư liệu lịch sử và nhân vật lịch sử, duyệt bài đăng của học sinh lớp mình, tạo topic thảo luận cho lớp được giao và theo dõi huy hiệu.'],
        ['Khác', 'Xem tư liệu, nhân vật, video tư liệu và minigame (flashcard, kéo thả mốc thời gian) như học sinh; giáo viên thêm / sửa / xóa video và flashcard ngay tại đây.']
      ]
      : role === 'admin'
      ? [
        ['Tài khoản / Lớp & mã lớp', 'Quản lý người dùng, lớp học, mã lớp và phân quyền.'],
        ['Nội dung', 'Xem tổng quan nội dung, chọn bài học xem thử cho khách và đặt lại dữ liệu mẫu. Quản trị viên không duyệt hay đăng tư liệu, bài học.'],
        ['Bài tập & lớp học', 'Theo dõi bài giao, tình trạng nộp bài của từng lớp ở chế độ chỉ xem.'],
        ['Nhật ký', 'Xem lịch sử thao tác của hệ thống.'],
        ['Thông báo', 'Chỉ báo tài khoản bất thường (bị khóa, chưa có lớp, trùng email, nhập sai mật khẩu nhiều lần) và dấu hiệu bất thường của phần mềm (lớp thiếu giáo viên, dữ liệu mất liên kết, bộ nhớ gần đầy).']
      ]
      : role === 'student'
      ? [
        ['Thư viện bài học', 'Chỉ mở sách đúng khối lớp của bạn (lớp 10 xem sách 10, lớp 11 xem sách 11, lớp 12 xem sách 12). Mỗi bài có tóm tắt ý chính (năm + sự kiện), diễn biến, kết quả, ý nghĩa và nguồn tham khảo.'],
        ['Xin xem bài khối khác', 'Trong Dòng thời gian, bấm một mốc có bài học khối khác rồi chọn “Xin giáo viên cấp quyền xem”; trạng thái các yêu cầu hiện ngay dưới đầu trang. Được duyệt thì đọc được bài đó và nhận +5 điểm tích cực (cộng riêng, hiện trên đầu khung thành tích).'],
        ['Mindmap', 'Mỗi node gồm ô trên là ý chính và ô dưới gắn liền là diễn giải (không bắt buộc). Không cần diễn giải thì node chỉ có 1 ô.'],
        ['Đánh dấu đã học', 'Đọc xong bấm “Đánh dấu đã học” để nhận +25 EXP và tính vào tiến độ.'],
        ['Tranh tương tác', 'Ở cuối mỗi bài có nút mở tranh tương tác: bấm các chấm đỏ để trả lời câu hỏi ôn bài.'],
        ['Bài tập của tôi', 'Xem còn mấy ngày đến hạn, bài đã nộp, nhận xét và điểm của giáo viên. Bài đã chấm chỉ xem, không xóa được.'],
        ['Thảo luận', 'Vào các topic giáo viên giao riêng cho lớp bạn để chuẩn bị bài trước. Thảo luận tích cực giúp nhận huy hiệu.'],
        ['Khác', 'Tư liệu lịch sử, nhân vật lịch sử, video tư liệu và minigame. Bạn cũng có thể thêm nhân vật và video tư liệu; mọi đóng góp chỉ hiện với mọi người sau khi giáo viên duyệt. Bạn có thể gửi tư liệu để giáo viên lớp duyệt.']
      ]
      : [
        ['Thư viện bài học', 'Khách xem được một số bài học xem thử; các bài còn lại cần đăng nhập.'],
        ['Dòng thời gian', 'Xem tóm lược các mốc lịch sử Việt Nam đối chiếu với thế giới; chi tiết dành cho tài khoản đã đăng nhập.'],
        ['Khác', 'Đọc các tư liệu lịch sử và nhân vật lịch sử bản demo. Video và minigame cần đăng nhập.'],
        ['Đăng ký / Đăng nhập', 'Có tài khoản để học đúng sách của lớp, nhận EXP, huy hiệu, nộp bài và thảo luận.']
      ];
    const html = '<div class="wrap">' + U.pageHeader('Hướng dẫn sử dụng', 'Cách dùng Sử Việt',
      'Hướng dẫn nhanh cho vai trò đang đăng nhập (' + (U.roleLabel[role] || 'Khách') + '). Hồ sơ, cài đặt, hướng dẫn và đăng xuất nằm trong menu avatar ở góc phải.') +
      '<div class="grid grid-2">' + items.map((it) => U.card('<p class="kicker">Chức năng</p><h3 class="u-e5e6f8 card-title">' + esc(it[0]) + '</h3><p class="u-d8ebf6 muted mt-8">' + esc(it[1]) + '</p>')).join('') + '</div>' +
      '</div>';
    return { html, mount() {} };
  }

  SV.views = SV.views || {};
  SV.views.guide = viewGuide;
})();
