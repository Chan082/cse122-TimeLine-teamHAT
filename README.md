## Chạy dự án

Site tĩnh thuần HTML/CSS/JS, **không cần build, không cần Node/npm**. Router dùng hash (`#/`) nên chạy được trên mọi server tĩnh.

```
python -m http.server 8000      # rồi mở http://localhost:8000
```

Hoặc dùng Live Server (VS Code), hoặc mở thẳng `index.html` (`file://`) — dữ liệu vẫn chạy; nếu trình duyệt chặn `localStorage` thì dữ liệu chỉ giữ trong phiên.

- Trận 3D cần Three.js: tải từ CDN, nếu offline hãy đặt `three.min.js` vào `js/vendor/` (xem `js/vendor/README.txt`).
- Kiểm tra cú pháp toàn bộ JS: `npm run check`.

## Thay đổi chính (phiên bản này)

- **Học sinh chỉ xem sách đúng khối lớp của mình** (10A1 → sách 10, 11 → sách 11, 12 → sách 12). Truy cập khối khác sẽ bị chuyển về khối của lớp.
- **Bài học** theo mẫu: tóm tắt ý chính (năm + sự kiện), bối cảnh, diễn biến, kết quả, ý nghĩa, tìm hiểu thêm, nguồn tham khảo, dòng chữ nhỏ “Học sinh mở SGK để xem tư liệu, hình và hoạt động.”. Nút **Đánh dấu đã học +25 EXP**. Cuối bài là nút mở **tranh tương tác** (thay quiz cuối bài; chỉ vào được từ nút này; giáo viên có thể thay bằng tranh riêng).
- **EXP, cấp độ, 11 huy hiệu** (đọc nhiều, thảo luận tích cực, nộp bài đầy đủ…), tính tự động; giáo viên xem huy hiệu khi bấm vào hồ sơ học sinh.
- **Bài tập của học sinh**: còn mấy ngày / quá hạn / nộp muộn, chờ chấm, đã chấm, nhận xét giáo viên. Bài đã chấm hoặc trả lại **chỉ xem nhận xét, không xóa được**.
- **Giáo viên**: “Lớp học → Xem chi tiết lớp” (45 học sinh/lớp): ai đã nộp, chưa nộp, quá hạn, điểm quiz toàn quyển, tranh tương tác và tự luận. Menu **Quản lý nội dung**: đăng/sửa/xóa tư liệu và nhân vật lịch sử, duyệt bài học sinh, tạo **topic thảo luận** (chỉ lớp được giao mới thấy), xem huy hiệu.
- **Khác** chỉ còn: Tư liệu lịch sử, Nhân vật lịch sử, Video tư liệu, Minigame (flashcard, kéo thả mốc thời gian). Trong các trang con chỉ có nút “← Khác”.
- **Dòng thời gian** trên menu nay là *Dòng lịch sử* đối chiếu Việt Nam – Trung Quốc – phương Tây (đường dẫn cũ `#/flow` tự chuyển sang `#/timeline`).
- **Quản trị viên** không duyệt/đăng tư liệu, bài học (chỉ xem); vẫn quản lý tài khoản, lớp, nhật ký và chọn **bài học xem thử cho khách**.
- **Khách** chỉ xem vài bài học xem thử, tư liệu/nhân vật bản demo và tóm lược dòng thời gian; video, minigame cần đăng nhập.
- Mọi thao tác xóa đều có hộp thoại xác nhận. Nền sáng/tối đổi bằng nút 🌙/☀ ở góc phải.
- Dữ liệu mẫu mới (khóa `suviet-db-v6`): ngày hạn nộp tính theo hôm nay nên luôn có bài sắp hết hạn, quá hạn, đã chấm…

## Tài khoản demo (mật khẩu chung: `123456`)

| Vai trò | Email | Ghi chú |
| --- | --- | --- |
| Học sinh | `minhanh@suviet.edu.vn` | Lớp 12A1 — có đủ trạng thái bài: đã chấm, bị trả lại, quá hạn, chờ chấm, còn hạn |
| Giáo viên | `dung.le@suviet.edu.vn` | Lớp 12A1 (45 học sinh) |
| Giáo viên | `huong.nguyen@suviet.edu.vn` | Lớp 10A2, 11A7 (45 học sinh mỗi lớp) |
| Quản trị viên | `admin@suviet.edu.vn` | Chỉ xem nội dung |

Học sinh mẫu khác: `hs610101@suviet.edu.vn`… (đăng nhập bằng email hoặc ID 6 số). Mã lớp: `10A2-SV26`, `11A7-SV26`, `12A1-SV26`. Mã kích hoạt giáo viên: `GIAOVIEN-2026`.

## Cấu trúc

```
index.html            khung ứng dụng
css/style.css         giao diện (design token, responsive, nền sáng/tối)
js/data10|11|12.js    nội dung Lịch sử 10, 11, 12
js/data.more.js       thời kỳ, tư liệu, nhân vật, dòng lịch sử
js/perm.js            phân quyền Khách/Học sinh/Giáo viên/Quản trị
js/store.js           dữ liệu, dữ liệu mẫu, xác thực, bài tập, topic
js/gamify.js          EXP, cấp độ, huy hiệu
js/views.shared.js    tổng quan, thư viện/bài học, bài tập, hồ sơ, hướng dẫn
js/views.paintings.js tranh tương tác (tự sinh cho mọi bài)
js/views.more.js      Khác: tư liệu, nhân vật; dòng thời gian
js/views.extra.js     video tư liệu, minigame flashcard
js/views.timelinegame.js  kéo thả mốc thời gian
js/views.topics.js    topic thảo luận
js/views.manage.js    quản lý nội dung (giáo viên)
js/views.teacher.js   tổng quan, lớp, chi tiết lớp, giao và chấm bài
js/views.admin.js     tài khoản, lớp, nội dung (xem), nhật ký
js/app.js             bộ định tuyến, menu
```

## Chạy dự án

```
python -m http.server 8000      # rồi mở http://localhost:8000
```

Site tĩnh thuần HTML/CSS/JS, không cần build. Dữ liệu lưu trong `localStorage`; đặt lại dữ liệu mẫu: đăng nhập quản trị viên → Nội dung → “Đặt lại dữ liệu mẫu”. Kiểm tra cú pháp: `npm run check`.

## Cập nhật mới
- **Dòng thời gian**: Việt Nam (trái) – Thế giới (phải) trên cùng một trục năm, không có cột Trung Quốc. Giáo viên thêm/sửa/xoá mốc; bấm mốc để mở bài học liên quan.
- **Bài học**: thanh EXP chỉ đầy khi cuộn tới cuối bài và tự cộng điểm; mục "Tìm hiểu thêm" có nhân vật, tư liệu, mốc liên quan; liên hệ nhân quả bấm được sang bài khác.
- **Hồ sơ nhân vật** phóng to (Vừa/Rộng/Full, Tổng quan/Mindmap/Câu chuyện/Video, chia sẻ, EXP khi đọc hết).
- **Ảnh**: tranh minh hoạ SVG tự vẽ; giáo viên có thể tải ảnh thật lên cho bài học/nhân vật. Chế độ sáng/tối đã kiểm tra tương phản.

## Cấu trúc theo phân công 3 người

Xem `PHAN-CONG.md`. `store.js` được tách thành `store.core/student/teacher/content/api.js`; `style.css` tách thành các file `css/pNN-svX-*.css`; `views.shared.js` tách thêm `views.lesson-editor.js` (SV2) và `views.guide.js` (SV3); `views.paintings.js` tách thêm `views.painting-editor.js` (SV2).

dòng chảy hiển thị tư liệu & video của mốc đang xem**, kèm nút thêm cho giáo viên và liên kết tới mục Khác.
