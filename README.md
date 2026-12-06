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
