# Sử Việt — TimeLine học Lịch sử THPT

> Học phần **CSE122** — Bài tập lớn nhóm · **Nhóm HAT** · 2026–2027 · **Mốc 3 (Chức năng & dữ liệu)**

**Sử Việt** là ứng dụng web hỗ trợ dạy và học Lịch sử THPT Việt Nam: 3 quyển lớp 10–12 gồm **59 bài học**, **trục thời gian tương tác** đối chiếu Việt Nam – thế giới, **sơ đồ nhân quả**, **quiz kèm giải thích**, **sổ tay – mindmap cá nhân**, **tranh tương tác**, **bài tập tự luận có chấm – chữa**, cùng bộ công cụ soạn nội dung cho giáo viên và quản trị hệ thống cho quản trị viên.

| Hạng mục | Thông tin |
| --- | --- |
| Website demo | https://chan082.github.io/cse122-TimeLine-teamHAT/#/ |
| Kho mã nguồn | https://github.com/Chan082/cse122-TimeLine-teamHAT |
| Thiết kế | [design/figma-link.txt](design/figma-link.txt) (bảng màu, font, ghi chú giao diện) |
| Tài liệu dự án | [docs/ai-usage-report.md](docs/ai-usage-report.md) · [docs/project-proposal.md](docs/project-proposal.md) |

## 1. Nhóm thực hiện

| Mã | Họ và tên | MSSV | Vai trò chính | Vai trò chéo |
| --- | --- | --- | --- | --- |
| SV1 | Đặng Phương Trang | 2551261090 | Khách + Học sinh (giao diện, bài học, trục thời gian & nhân quả trong bài, quiz, bài tập) | Review PR của SV2 |
| SV2 | Trần Thanh Huyền | 2551261040 | Giáo viên (lớp, dựng nội dung, giao & chấm bài) | Review PR của SV3 |
| SV3 | Phan Lê Thục Anh | 2551260985 | Quản trị viên + Tích hợp (điều hướng, dữ liệu, Dòng thời gian, mục Khác, hồ sơ hệ thống, QA) | Review PR của SV1 |

Phân công chi tiết theo màn hình, tệp và nhánh Git: [docs/team-assignment.md](docs/team-assignment.md).

## 2. Ảnh giao diện thực tế (Demo)

Ảnh chụp từ ứng dụng đang chạy, trong thư mục `screenshots/` (14 ảnh). 

### Khách & đăng nhập

| Trang chủ / xem thử | Đăng nhập (nút đăng nhập nhanh 3 vai trò) |
| --- | --- |
| ![Trang chủ](screenshots/01-trang-chu-khach.jpg) | ![Đăng nhập](screenshots/02-dang-nhap.jpg) |

### Học sinh

| Tổng quan học sinh | Thư viện bài học (đúng khối lớp 12) |
| --- | --- |
| ![Tổng quan học sinh](screenshots/03-tong-quan-hoc-sinh.jpg) | ![Thư viện bài học](screenshots/04-thu-vien-bai-hoc.jpg) |

| Chi tiết bài học (tóm tắt, ghi chú, mindmap) | Dòng thời gian & nhân quả |
| --- | --- |
| ![Chi tiết bài học](screenshots/12-chi-tiet-bai-hoc.jpg) | ![Dòng thời gian](screenshots/05-dong-thoi-gian.jpg) |

| Tranh tương tác cuối bài (quiz + giải thích) | Mục "Khác": tư liệu, nhân vật, video, minigame |
| --- | --- |
| ![Tranh tương tác](screenshots/13-tranh-tuong-tac-quiz.jpg) | ![Mục Khác](screenshots/06-muc-khac.jpg) |

| Bài tập, hạn nộp, nhận xét giáo viên | Dòng thời gian ở chế độ nền tối |
| --- | --- |
| ![Bài tập](screenshots/07-bai-tap.jpg) | ![Nền tối](screenshots/14-dong-thoi-gian-nen-toi.jpg) |

### Giáo viên & Quản trị viên

| Tổng quan giáo viên | Lớp học & mã lớp |
| --- | --- |
| ![Tổng quan giáo viên](screenshots/08-tong-quan-giao-vien.jpg) | ![Lớp học](screenshots/09-lop-hoc-giao-vien.jpg) |

| Quản lý nội dung (bài học, mốc, tư liệu) | Tổng quan quản trị viên |
| --- | --- |
| ![Quản lý nội dung](screenshots/10-quan-ly-noi-dung.jpg) | ![Tổng quan quản trị viên](screenshots/11-tong-quan-quan-tri.jpg) |

## 3. Tính năng chính

### Khách (chưa đăng nhập)
- Trang chủ giới thiệu, thống kê 3 quyển – 59 bài – 4 vai trò, 6 mốc lịch sử nổi bật, 3 thẻ đăng nhập nhanh demo.
- Thư viện 3 quyển: xem trước 6 bài công khai (`10.1.1`, `10.5.1`, `11.1.3`, `11.6.4`, `12.3.3`, `12.4.3`), các bài khác được đánh dấu khoá.
- Dòng thời gian đối chiếu Việt Nam – thế giới, tìm kiếm mốc sự kiện; Tư liệu và Nhân vật lịch sử (bản demo đã duyệt). Video và Trò chơi yêu cầu đăng nhập.
- Đăng nhập bằng email **hoặc ID 6 chữ số**, đăng ký bằng mã lớp hoặc mã kích hoạt giáo viên.

### Học sinh
- **Tổng quan**: tiến độ học, EXP – cấp độ – huy hiệu, bài cần nộp, điểm quiz cao nhất, tiến độ từng chương.
- **Bài học**: nội dung 5 khối (bối cảnh, diễn biến, kết quả, ý nghĩa, liên hệ nhân quả), mốc thời gian, sổ tay ghi chú, mindmap cá nhân kéo thả, tranh tương tác kèm câu hỏi điểm nóng (phần ôn tập cuối bài), tài nguyên liên quan và nguồn tham khảo.
- **Ôn tập**: bộ câu hỏi theo khối lớp (ngân hàng nền 8 câu/khối, quản trị có thể ẩn/xoá), làm trọn bộ, chấm thang 10, xem giải thích từng câu, lưu điểm cao nhất và số lượt làm.
- **Bài tập**: nộp bài tự luận, theo dõi trạng thái chờ chấm / đã chấm / bị trả lại, nộp lại, xem điểm và nhận xét.
- **Thảo luận** theo chủ đề, **Trò chơi ôn bài** (flashcard 1945–1975, vòng quay may mắn, xếp trục thời gian), **Tranh tương tác**, **Video**, **Hồ sơ** và **Thông báo**.

### Giáo viên
- **Tổng quan** lớp đang dạy – mã lớp, bài chờ chấm, lối tắt nghiệp vụ.
- **Lớp học**: danh sách lớp, chi tiết lớp (học sinh, bài nộp, điểm quiz), tạo lớp, chuyển lớp sang "đã dạy".
- **Giao & chấm bài**: tạo bài tập theo lớp, hạn nộp, chấm điểm – nhận xét, đóng nhận bài, xoá bài; xem mindmap của học sinh.
- **Dựng trục thời gian & sơ đồ nhân quả** theo khối: thêm sự kiện, tạo liên kết nhân quả (quan hệ, độ mạnh, giải thích), lưu nháp, công bố cho lớp.
- **Quản lý nội dung**: tư liệu, nhân vật, duyệt nội dung học sinh gửi, chủ đề thảo luận, huy hiệu; trình soạn bài, trình soạn tranh tương tác, quản lý video và minigame.
- **Yêu cầu xem bài khác khối**: duyệt yêu cầu mở khoá bài học ngoài chương trình của lớp.

### Quản trị viên
- **Tổng quan hệ thống**: thống kê học sinh, giáo viên, lớp, bài chờ chấm, nhật ký gần đây.
- **Tài khoản & mã định danh**: lọc theo vai trò, tạo tài khoản, khoá/mở, đặt lại mật khẩu, gán lớp, xoá.
- **Lớp học & mã lớp**: tạo lớp, mã lớp, phân công giáo viên, học kỳ, xoá lớp.
- **Cấu hình nội dung & hệ thống**: ẩn/hiện bài theo 3 quyển, ẩn/xoá câu trong ngân hàng quiz từng khối, thiết lập tên trường / năm học / mã kích hoạt giáo viên, đặt lại dữ liệu mẫu.
- **Nhật ký hoạt động**: lịch sử thao tác toàn hệ thống.

## 4. Bốn kỹ thuật truyền đạt kiến thức

| Kỹ thuật | Thể hiện trong Sử Việt |
| --- | --- |
| Trục thời gian tương tác | `#/timeline` (đối chiếu Việt Nam – thế giới, lọc theo khối, tìm kiếm), trục thời gian trong từng bài học, trục thời gian do giáo viên dựng tại `#/teacher/flow/:grade` |
| Sơ đồ nhân quả | Liên kết nguyên nhân → kết quả gắn với từng mốc (quan hệ, độ mạnh, giải thích), mindmap cá nhân của học sinh, sơ đồ nhân quả giáo viên dựng và công bố |
| Quiz kèm giải thích | `#/quiz` (làm trọn bộ câu hỏi ôn tập của khối, chấm thang 10, hiện giải thích từng câu, lưu điểm cao nhất/số lượt), câu hỏi điểm nóng trên tranh tương tác, ngân hàng câu hỏi do quản trị quản lý — mọi câu đều có đáp án và giải thích |
| Gallery / tranh minh họa | `#/paintings` (tranh tương tác), `#/more/figures` (nhân vật lịch sử), `#/more/documents` (tư liệu), `#/videos` (video tư liệu) |

## 5. Công nghệ & kiến trúc

- **SPA HTML/CSS/JS thuần**, không framework, không bước build. Một `index.html` + hash router `#/...` trong `js/main.js`.
- Mỗi màn hình là một hàm `view(params, user)` trả về `{ html, mount }`, đăng ký vào `window.SV.views`; các tệp nạp bằng thẻ `<script defer>` theo thứ tự cố định (không dùng ES module).
- **Cổng dữ liệu** `js/api.js` + `js/api.supabase.js`: ưu tiên **Supabase** khi có mạng (`js/config.supabase.js` đã cấu hình publishable key) → `/api/db` của `node server.js` hoặc **MockAPI** → `localStorage` dự phòng (khoá `suviet-db-v6`, phiên `suviet-session-v6`). Mọi đọc/ghi đều đi qua `SV.api`.
- **Mock server kèm sẵn** `server.js` (mặc định cổng 3000): phục vụ tệp tĩnh + `/api/db`, `/api/health`, `/api/<collection>`, lưu `data/db.json`.
- **Phân quyền** tập trung tại `js/core/perm.js` (ma trận 4 vai trò `guest | student | teacher | admin`) và `GUARD` trong `js/main.js`; sai vai trò khi đã đăng nhập → trang 403, khách vào route riêng → `#/login` kèm thông báo.
- **Giao diện**: CSS tách phần theo người phụ trách `css/p01…p24, utilities.css, icons.css, responsive.css`, gom trong `css/style.css` (26 tệp `@import`); token màu trong `:root`, dark mode `[data-theme='dark']` có điều chỉnh tương phản chữ/hình; responsive tại 480 / 720 / 900 / 980 / 1000 / 1100 / 1180 px; tôn trọng `prefers-reduced-motion`.
- **Trạng thái đầy đủ**: đang tải, rỗng, thành công, lỗi (`css/p23-sv1-trang-thai.css`), vô hiệu hóa, đang chờ, bị từ chối, hoàn thành, đã hủy/lưu trữ (xem [docs/project-proposal.md](docs/project-proposal.md) mục 9).

### Cấu trúc thư mục

```text
.
├── index.html                 
├── pages/                      # 15 vỏ HTML mỏng cho 16 màn hình bắt buộc (mở trực tiếp được)
├── css/
│   ├── style.css               # @import p01..p24 + responsive.css
│   ├── p01…p24                 # từng phần giao diện theo người phụ trách
│   └── responsive.css          # bổ sung responsive
├── js/
│   ├── config.js, api.js       # cấu hình MockAPI & cổng dữ liệu
│   ├── config.supabase.js, api.supabase.js   # cấu hình & cổng Supabase
│   ├── main.js                 # router, menu theo vai trò, GUARD, header/footer, theme
│   ├── core/                   # ui.js, perm.js, art.js, quizgen.js
│   ├── data/                   # data10.js (19 bài), data11.js (22), data12.js (18), data.more.js, data.extra.js
│   └── modules/
│       ├── core/               # store.core.js, store.content.js, store.api.js
│       ├── auth/               # views.public.js (trang chủ, đăng nhập, đăng ký)
│       ├── student/            # views.shared.js, views.paintings.js, store.student.js, gamify.js
│       ├── teacher/            # views.teacher.js, views.lesson-editor.js, views.painting-editor.js,
│       │                       # views.manage.js, views.topics.js, views.extra.js, views.timelinegame.js,
│       │                       # store.teacher.js, grants.js, contrib.js
│       ├── admin/              # views.admin.js
│       ├── content/            # views.more.js (Khác, Tư liệu, Nhân vật, Dòng thời gian), views.guide.js
│       └── system/             # system.core.js, views.system.js (quên mật khẩu, cài đặt, thông báo, 403/404)
├── server.js                   # Node mock server + REST /api
├── tools/check.js              # kiểm tra cú pháp toàn bộ js
├── assets/dien-bien-phu.png    # ảnh minh họa chiến dịch Điện Biên Phủ (trang chủ & nền đăng nhập)
├── data/                       # db.json (dữ liệu mẫu có sẵn)
├── design/figma-link.txt       # tham chiếu thiết kế
├── docs/                       # hồ sơ dự án, báo cáo theo mốc, bảng công việc
├── supabase/                   # setup.sql, seed.sql
└── screenshots/                # 14 ảnh giao diện thực tế, đặt cạnh README.md
```

### Dữ liệu chính (lưu trong `suviet-db-v6` / đồng bộ Supabase)

`users`, `classes`, `assignments`, `submissions`, `quizResults`, `progress`, `lessonScores`, `logs`, `games`, `materials` (tư liệu / nhân vật / video), `lessonEdits`, `customLessons`, `lessonQuiz`, `lessonQuizResults`, `timelines`, `causalLinks`, `customEvents`, `hiddenLessons`, `quizDeleted`, `mindmaps`, `notes`, `paintings`, `paintingScores`, `topics`, `topicPosts`, `lessonGrants`, `articles`, `figures`, `tlEvents`, `figureRead`, `settings`.

## 6. Chạy thử

> **Điểm quan trọng:** chạy terminal **tại đúng thư mục chứa `index.html`** (`.../cse122-TimeLine-teamHAT/`), không phải thư mục nén `TimeLine-Moc3/`. Không cần `npm install`, không cần build. Mở qua HTTP server, **không mở trực tiếp `file:///.../index.html`** (dễ lệch tài nguyên tương đối và không gọi được `/api/db`).

Không cần cài phụ thuộc (không có `node_modules`). Chỉ cần Python 3 hoặc Node.js.

```bash
# Cách 1 — máy chủ tĩnh đơn giản (khuyến nghị để xem demo)
python -m http.server 8000          # hoặc: py -m http.server 8000 / npm run start:static
# mở http://localhost:8000/index.html#/  (hoặc http://localhost:8000/#/)

# Cách 2 — Node mock server (có REST /api + data/db.json)
node server.js                      # hoặc: npm start
# mở http://localhost:3000/index.html#/
# đổi cổng trên PowerShell: $env:PORT=8080; npm start

# Kiểm tra cú pháp toàn bộ js (cần Node.js)
npm run check                       # node tools/check.js
```

- **`js/config.supabase.js` đã cấu hình sẵn một dự án Supabase demo bằng publishable key**: khi có mạng ứng dụng tự đồng bộ dữ liệu (Console hiện `Supabase: đã kết nối`); mất mạng hoặc Supabase không phản hồi thì tự dùng `localStorage` (`suviet-db-v6`). Vì vậy **không cần chạy Node.js** để dùng đầy đủ tính năng.
- **Chạy hoàn toàn cục bộ, không đụng tới Supabase**: để trống `supabaseUrl` / `supabaseKey` trong `js/config.supabase.js` rồi tải lại trang; dữ liệu chỉ nằm trong `localStorage` (hoặc `data/db.json` nếu chạy `node server.js`). **Không dán `secret key` vào file này.** Lưu ý Supabase được ưu tiên đọc khi đang bật, nên nếu chạy Cách 2 mà muốn dùng chung `data/db.json` thì cần để trống 2 khoá trên; không chạy đồng thời Cách 1 (8000) và Cách 2 (3000) rồi mong dùng chung dữ liệu cục bộ.
- **Cách 3 — MockAPI (tùy chọn)**: điền `mockApiUrl` trong `js/config.js` (ví dụ `https://xxxx.mockapi.io/api/v1`) và tạo resource tên `suviet` có 1 bản ghi `id = 1` với trường `data` kiểu Text; lần mở đầu tự nạp dữ liệu mẫu. Để trống nếu không dùng.

Mở nhanh 16 màn hình bắt buộc: mở trực tiếp `pages/<tên>.html` (ví dụ `pages/student-timeline.html`) hoặc dùng hash tương ứng — xem bảng đối chiếu trong [docs/screen-list.md](docs/screen-list.md).

## 7. Tài khoản demo

Mật khẩu chung: **`123456`**. Đăng nhập bằng email hoặc ID 6 chữ số.

| Vai trò | Email | ID | Ghi chú |
| --- | --- | --- | --- |
| Học sinh | `minhanh@suviet.edu.vn` | `610001` | Nguyễn Minh Anh — lớp 12A1 |
| Giáo viên | `huong.nguyen@suviet.edu.vn` | `710001` | Nguyễn Thu Hương — lớp 10A2, 11A7 |
| Giáo viên | `dung.le@suviet.edu.vn` | `710002` | Lê Quang Dũng — lớp 12A1 |
| Quản trị viên | `admin@suviet.edu.vn` | `900001` | Trần Hoài An |

- Học sinh khác: `giabao@…` (`610002`), `khanhlinh@…` (`610003`), `hoangnam@…` (`610004`), `thanhtruc@…` (`610005`), `baochau@…` (`610006`).
- Mã lớp: `10A2-SV26`, `11A7-SV26`, `12A1-SV26`, `12A1-K1`. Mã kích hoạt giáo viên: `GIAOVIEN-2026`.
- **Đặt lại dữ liệu mẫu**: Quản trị → Cấu hình nội dung & hệ thống → "Đặt lại dữ liệu mẫu" (hoặc xoá `suviet-db-v6`, `suviet-session-v6` trong DevTools → Application → Local Storage rồi reload; nếu Supabase đang bật thì xoá dữ liệu trên Supabase hoặc tạm để trống `supabaseUrl`/`supabaseKey`; với `server.js` gọi `DELETE http://localhost:3000/api/db` hoặc xoá `data/db.json`).

## 8. Quy trình làm việc nhóm

- Nhánh bền `main` (ổn định) và `dev` (tích hợp); mỗi thành viên làm trên nhánh riêng `feature/sv1-khach-hocsinh`, `feature/sv2-giaovien`, `feature/sv3-quantri-khampha` và nhánh con theo màn hình.
- Commit theo **Conventional Commits**: `feat(sv2): giao bài có hạn nộp`, `fix(sv1): ...`, `docs: ...`, `style(sv3): ...`, `chore: ...`.
- Review chéo theo bảng mục 1 (SV2 ← SV1, SV3 ← SV2, SV1 ← SV3); trước khi commit chạy `npm run check`, mở thử bằng HTTP server và đối chiếu README / ảnh chụp.

## 9. Tài liệu

| Tài liệu | Nội dung |
| --- | --- |
| [docs/project-proposal.md](docs/project-proposal.md) | Đề án: vấn đề, mục tiêu, phạm vi, giải pháp, dữ liệu, kế hoạch 4 mốc |
| [docs/team-assignment.md](docs/team-assignment.md) | Phân công 3 thành viên: màn hình, tệp, nhánh Git, review, DoD |
| [docs/screen-list.md](docs/screen-list.md) | Khảo sát 28 mục màn hình trên bản triển khai + đối chiếu 16 màn hình bắt buộc |
| [docs/ai-usage-report.md](docs/ai-usage-report.md) | Khai báo sử dụng AI: 4 công cụ, prompt nguyên văn, phần tự sửa, kiểm chứng |
| [design/figma-link.txt](design/figma-link.txt) | Tham chiếu thiết kế: màu, font, thành phần, trạng thái |

## 10. Ghi chú

- Sản phẩm phục vụ học phần CSE122, không dùng cho mục đích thương mại.
- Nội dung lịch sử biên soạn theo chương trình THPT; hình ảnh/video minh hoạ trích nguồn công khai và ghi nguồn khi hiển thị.
- Dữ liệu demo được lưu trong trình duyệt của người dùng (LocalStorage) hoặc đồng bộ lên dự án Supabase demo; tài khoản/mật khẩu demo chỉ dùng để chạy thử.
- Ràng buộc số từ prompt thiết kế (*quiz ~10 câu, đạt 7/10 mở bài tiếp, tối đa 5 lượt làm; nộp/sửa bài tối đa 3 lần*) hiện chưa khóa cứng ở Mốc 3 — xem chi tiết tại [docs/ai-usage-report.md](docs/ai-usage-report.md) mục 5.
