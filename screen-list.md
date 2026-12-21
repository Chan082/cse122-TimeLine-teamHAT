# Danh sách màn hình — Sử Việt (team HAT)

- **Website:** https://chan082.github.io/cse122-TimeLine-teamHAT/#/
- **Kho mã:** https://github.com/Chan082/cse122-TimeLine-teamHAT
- **Kiến trúc:** SPA một trang `index.html`, định tuyến bằng hash (`#/...`), dữ liệu LocalStorage (`suviet-db-v3`), phân quyền theo vai trò trong `js/app.js`.
- **Khảo sát ngày:** 06/12/2026, đăng nhập thử cả 4 vai trò bằng tài khoản demo.

## 0. Nhóm thực hiện

| Mã | Họ và tên | MSSV | Vai trò chính |
| --- | --- | --- | --- |
| SV1 | Đặng Phương Trang | 2551261090 | Khách + Học sinh (giao diện, trục thời gian, quiz, bài tập) |
| SV2 | Trần Thanh Huyền | 2551261040 | Giáo viên (lớp, dựng nội dung, giao & chấm bài) |
| SV3 | Phan Lê Thục Anh | 2551260985 | Quản trị viên + Tích hợp (điều hướng, hồ sơ, mục Khác, QA) |

> Cột **Phụ trách** bên dưới lấy theo `team-assignment.md` của kho, đối chiếu với các tệp `js/views.*.js` đang chạy trên bản triển khai.

## 1. Khách (chưa đăng nhập) — SV1

| Mã | Màn hình | Route | Nội dung chính | Phụ trách |
| --- | --- | --- | --- | --- |
| K1 | Trang chủ | `#/` | Hero giới thiệu, thống kê 3 quyển / 59 bài / 4 vai trò, 6 mốc lịch sử nổi bật, khối giới thiệu tài khoản (đăng nhập bằng email hoặc ID 6 số), 3 thẻ đăng nhập nhanh demo | Đặng Phương Trang |
| K2 | Đăng nhập | `#/login` | Form email/ID 6 số + mật khẩu, đăng nhập nhanh bằng tài khoản demo (HS/GV/QT) | Đặng Phương Trang |
| K3 | Đăng ký | `#/register` | Form họ tên, email, mật khẩu (≥ 6 ký tự), mã lớp `12A1-SV26` hoặc mã kích hoạt GV `GIAOVIEN-2026`; tự đăng nhập sau khi tạo | Đặng Phương Trang |
| K4 | Thư viện bài học | `#/library`, `#/library/:grade` | 3 tab quyển 10/11/12, danh sách chương và bài; khách chỉ mở được bài công khai, bài còn lại gắn khóa 🔒 | Đặng Phương Trang |
| K5 | Chi tiết bài học (xem trước) | `#/library/:grade/:lessonId` | Nội dung bài, mốc thời gian, diễn biến – ý nghĩa, quiz củng cố (nếu bài mở) | Đặng Phương Trang |
| K6 | Dòng chảy & nhân quả | `#/flow` | Trục thời gian + mindmap nhân quả dạng SVG; chọn một mốc để xem nguyên nhân trước, kết quả sau, địa điểm, ý nghĩa | Đặng Phương Trang |

## 2. Học sinh — SV1

| Mã | Màn hình | Route | Nội dung chính | Phụ trách |
| --- | --- | --- | --- | --- |
| S1 | Tổng quan | `#/overview` | Tiến độ học (%), bài cần nộp, điểm quiz cao nhất, ID định danh, tiến độ từng chương, bài đang học / bài gần nhất | Đặng Phương Trang |
| S2 | Thư viện lớp tôi | `#/library` | Sách theo lớp (12A1), chương/bài kèm dấu ✓ đã học; mở bài để học | Đặng Phương Trang |
| S3 | Chi tiết bài học | `#/library/:grade/:lessonId` | Nội dung đầy đủ, mốc thời gian, đánh dấu đã học, quiz cuối bài và điểm bài học | Đặng Phương Trang |
| S4 | Dòng chảy & nhân quả | `#/flow` | Trục thời gian + mindmap của khối đang học, xem tư liệu/video gắn với mốc đang chọn | Đặng Phương Trang |
| S5 | Ôn tập (Quiz) | `#/quiz` | Bộ 10 câu ngẫu nhiên, tiến trình làm bài, chấm điểm, xem giải thích từng câu, lưu điểm cao nhất và số lượt | Đặng Phương Trang |
| S6 | Bài tập | `#/tasks` | Bài tập của lớp, nộp bài tự luận, xem điểm/nhận xét, xoá bài nộp; trạng thái chờ chấm / đã chấm / bị trả lại | Đặng Phương Trang |

## 3. Giáo viên — SV2

| Mã | Màn hình | Route | Nội dung chính | Phụ trách |
| --- | --- | --- | --- | --- |
| G1 | Tổng quan | `#/teacher` | Lớp đang dạy kèm mã lớp (chép nhanh), bài chờ chấm, mã định danh GV, lối tắt nghiệp vụ | Trần Thanh Huyền |
| G2 | Lớp học | `#/teacher/classes` | Danh sách lớp đang dạy/đã dạy, chép mã lớp, tạo lớp & lấy mã, chuyển lớp sang "đã dạy" | Trần Thanh Huyền |
| G3 | Thư viện 3 quyển (soạn bài) | `#/library`, `#/library/:grade/:lessonId` | Xem toàn bộ 3 quyển, thêm bài học, soạn/sửa nội dung bài và câu hỏi | Trần Thanh Huyền |
| G4 | Dựng trục thời gian & sơ đồ nhân quả | `#/teacher/flow/:grade` (10/11/12) | Chọn quyển, thêm sự kiện vào trục thời gian, thêm liên kết nhân quả (quan hệ, độ mạnh, giải thích), lưu nháp, công bố cho lớp | Trần Thanh Huyền |
| G5 | Giao & chấm bài | `#/teacher/assignments` | Tạo bài tập theo lớp, hạn nộp, xem danh sách bài nộp, chấm điểm + nhận xét, đóng nhận bài, xoá bài | Trần Thanh Huyền |

> G4 gộp hai đầu việc "Quản lý sự kiện" và "Dựng sơ đồ nhân quả" trong bảng phân công gốc vào cùng một màn hình dựng nội dung.

## 4. Quản trị viên — SV3

| Mã | Màn hình | Route | Nội dung chính | Phụ trách |
| --- | --- | --- | --- | --- |
| A1 | Tổng quan hệ thống | `#/admin` | Thống kê học sinh, giáo viên, lớp, bài chờ chấm; bảng lớp kèm mã lớp; nhật ký hoạt động gần đây | Phan Lê Thục Anh |
| A2 | Tài khoản & mã định danh | `#/admin/users` | Lọc theo vai trò, tạo tài khoản, khoá/mở khoá, đặt lại mật khẩu, gán lớp, xoá tài khoản | Phan Lê Thục Anh |
| A3 | Lớp học & mã lớp | `#/admin/classes` | Tạo lớp, chép mã lớp, phân công giáo viên, đặt học kỳ, xoá lớp | Phan Lê Thục Anh |
| A4 | Cấu hình nội dung & hệ thống | `#/admin/content` | Ẩn/hiện và xoá bài theo 3 quyển, quản lý ngân hàng quiz từng khối, thiết lập tên trường / năm học / mã kích hoạt GV, đặt lại dữ liệu mẫu | Phan Lê Thục Anh |
| A5 | Nhật ký hoạt động | `#/admin/logs` | Lịch sử thao tác toàn hệ thống (đăng nhập, tạo/sửa/xoá, chấm bài…) | Phan Lê Thục Anh |

## 5. Màn hình dùng chung — SV3 (riêng nội dung học thuộc SV1/SV2)

| Mã | Màn hình | Route | Nội dung chính | Phụ trách |
| --- | --- | --- | --- | --- |
| C1 | Hồ sơ cá nhân | `#/profile` | Thông tin người dùng, mã định danh, vai trò; học sinh nhập mã lớp để vào lớp; đăng xuất | Phan Lê Thục Anh (review: Đặng Phương Trang) |
| C2 | Khác (hub) | `#/more` | Trang trung chuyển tới 3 mục bổ trợ: Trò chơi, Tư liệu lịch sử, Video | Phan Lê Thục Anh |
| C3 | Trò chơi ôn bài | `#/games` | Danh sách 2 trò chơi; mở modal **Flashcard** (lật thẻ mốc son 1945–1975) và **Vòng quay may mắn** | Phan Lê Thục Anh |
| C4 | Tư liệu lịch sử | `#/materials` | 2 tư liệu về nhân vật lịch sử gắn với mốc sự kiện | Phan Lê Thục Anh |
| C5 | Video tư liệu | `#/videos` | 2 video tư liệu cho các mốc thời gian, mở từ dòng chảy hoặc từ mục này | Phan Lê Thục Anh |
| C6 | Xử lý truy cập / route lạ | không có route riêng | Chưa đăng nhập hoặc sai vai trò → chuyển về `#/login` hoặc trang chủ kèm toast; hash không tồn tại → hiển thị trang chủ | Phan Lê Thục Anh |

## 6. Tổng hợp theo vai trò

| Vai trò | Số màn hình | Đăng nhập demo |
| --- | --- | --- |
| Khách | 6 | — |
| Học sinh | 6 | `minhanh@suviet.edu.vn` · ID `610001` · lớp 12A1 |
| Giáo viên | 5 | `huong.nguyen@suviet.edu.vn` · ID `710001` · lớp 10A2, 11A7 |
| Quản trị viên | 5 | `admin@suviet.edu.vn` · ID `900001` |
| Dùng chung | 6 | mọi vai trò đã đăng nhập |
| **Tổng** | **28 mục** (24 route + 2 game modal + xử lý lỗi) | mật khẩu chung `123456` |

## 7. Ghi chú đối chiếu

- **Khác bảng phân công gốc:**
  - "Quản lý sự kiện" và "Dựng sơ đồ nhân quả" của GV được gộp vào màn hình **G4** (`#/teacher/flow/:grade`).
  - Bản triển khai bổ sung **A3 Lớp học & mã lớp**, **A5 Nhật ký**, và cụm **C2–C5 Khác/Trò chơi/Tư liệu/Video** (do SV3 tích hợp, ngoài danh sách 16 màn hình ban đầu).
  - Các màn hình kế hoạch **Quên mật khẩu, Cài đặt, Thông báo, trang 403/404 riêng** chưa có route trên bản triển khai; quyền truy cập được xử lý bằng chuyển hướng + toast (C6).
- **Điều hướng:** menu đầu trang thay đổi theo vai trò (`guest / student / teacher / admin` trong `js/app.js`); route được bảo vệ bằng `GUARD`, sai quyền tự chuyển về trang chủ của vai trò.
- **Dữ liệu:** mọi thao tác ghi vào LocalStorage; đặt lại mẫu tại **A4 → "Đặt lại dữ liệu mẫu"**.
