## Tài khoản demo (mật khẩu chung: `123456`)

| Vai trò | Email | Ghi chú |
| --- | --- | --- |
| Học sinh | `minhanh@suviet.edu.vn` | Lớp 12A1, ID `610001` |
| Giáo viên | `huong.nguyen@suviet.edu.vn` | Lớp 10A2, 11A7, ID `710001` |
| Giáo viên | `dung.le@suviet.edu.vn` | Lớp 12A1, ID `710002` |
| Quản trị viên | `admin@suviet.edu.vn` | ID `900001` |

Đăng nhập được bằng **email hoặc ID 6 số**. Các ID khác: `610002`…`610005` (học sinh 12A1, 11A7, 10A2).

Mã lớp đang mở: `10A2-SV26`, `11A7-SV26`, `12A1-SV26`. Mã kích hoạt giáo viên: `GIAOVIEN-2026`.

## Cấu trúc

```
index.html            khung ứng dụng
css/style.css         toàn bộ giao diện (design token, responsive, dark mode)
js/data10.js          nội dung Lịch sử 10 (6 chương, 19 bài)
js/data11.js          nội dung Lịch sử 11 (6 chương, 22 bài) + ngân hàng quiz
js/data12.js          nội dung Lịch sử 12 (6 chương, 18 bài) + ngân hàng quiz
js/store.js           tầng dữ liệu, xác thực, mã định danh, lớp, bài tập, nhân quả
js/ui.js              thành phần giao diện dùng chung + sơ đồ nhân quả SVG
js/views.shared.js    thư viện, bài học, dòng chảy nhân quả, quiz, bài tập, lớp
js/views.public.js    trang chủ, đăng nhập, đăng ký
js/views.teacher.js   tổng quan, lớp học, dựng trục thời gian, giao & chấm bài
js/views.admin.js     tài khoản, lớp, nội dung, nhật ký
js/app.js             bộ định tuyến, phân quyền, khung trang
assets/               ảnh minh họa
```

## Ghi chú kỹ thuật

- Dữ liệu lưu trong `localStorage` của trình duyệt (`suviet-db-v3`, `suviet-session-v3`), đúng tinh thần bản gốc: không backend, không gửi dữ liệu ra ngoài.
- Đặt lại dữ liệu mẫu: đăng nhập quản trị viên → Nội dung → "Đặt lại dữ liệu mẫu".
- Muốn chạy qua HTTP (khuyến nghị khi chia sẻ trong LAN): `python3 -m http.server 8000` rồi mở `http://localhost:8000`.
- Triển khai tĩnh: đưa cả thư mục lên GitHub Pages, Netlify, Vercel hoặc bất kỳ hosting tĩnh nào.


dòng chảy hiển thị tư liệu & video của mốc đang xem**, kèm nút thêm cho giáo viên và liên kết tới mục Khác.

## Chức năng chính
Khách
Trang chủ giới thiệu chương trình, dải mốc lịch sử nổi bật.
Xem thử trục thời gian công khai, lọc theo giai đoạn/mạch kiến thức, tìm kiếm.
Đăng ký tài khoản học sinh (chọn lớp) và tự đăng nhập sau khi đăng ký.
Học sinh
Dashboard tiến độ: điểm quiz cao nhất, bài đã nộp, bài chờ chấm, trục thời gian cá nhân.
Trục thời gian tương tác + bộ sưu tập của tôi.
Sơ đồ nhân quả: phóng to 80/100/120%, truy vết chuỗi liên kết.
Quiz 10 câu: tiến trình, chọn đáp án, chấm điểm, xem giải thích, giới hạn số lượt.
Nộp bài tự luận: chọn bài, đếm ký tự, trạng thái chờ chấm / đã chấm / bị trả lại, xem nhận xét.
Giáo viên
Dashboard lớp phụ trách: tiến độ nộp bài, điểm quiz trung bình, học sinh cần hỗ trợ.
Quản lý sự kiện: thêm/sửa, lọc theo giai đoạn, tìm kiếm.
Dựng trục thời gian: chọn sự kiện, xem trước, lưu nháp/công bố/lưu trữ.
Dựng sơ đồ nhân quả: tạo/xóa liên kết kèm quan hệ, độ mạnh, giải thích.
Giao & chấm bài: tạo bài, hạn nộp, mở/đóng nhận bài, chấm điểm và trả bài.
Quản trị viên
Dashboard hệ thống: tài khoản, lớp, sự kiện, bài chờ chấm, nhật ký hoạt động.
Quản lý tài khoản: tạo/sửa/khóa/mở khóa/đặt lại mật khẩu/xóa, gán lớp; tổ chức lớp học.
Cấu hình nội dung: giáo trình 3 quyển (ẩn/hiện bài theo phiên), CRUD giai đoạn lịch sử, thiết lập hệ thống, đặt lại dữ liệu mẫu.
