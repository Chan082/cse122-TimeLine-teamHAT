# Sử Việt — TimeLine học Lịch sử THPT

> Học phần **CSE122** — Bài tập lớn nhóm · **Nhóm HAT** · 2026–2027

**Sử Việt** là ứng dụng web hỗ trợ dạy và học Lịch sử THPT Việt Nam: 3 quyển lớp 10–12 gồm **59 bài học**, **trục thời gian tương tác** đối chiếu Việt Nam – thế giới, **sơ đồ nhân quả**, **quiz kèm giải thích**, **sổ tay – mindmap cá nhân**, **tranh tương tác**, **bài tập tự luận có chấm – chữa**, cùng bộ công cụ soạn nội dung cho giáo viên và quản trị hệ thống cho quản trị viên.

| Hạng mục | Thông tin |
| --- | --- |
| Website demo | https://chan082.github.io/cse122-TimeLine-teamHAT/#/ |
| Kho mã nguồn | https://github.com/Chan082/cse122-TimeLine-teamHAT |
| Thiết kế | [design/figma-link.txt](design/figma-link.txt) (bảng màu, font, ghi chú giao diện) |
| Tài liệu dự án | [docs/](docs/) |

## 1. Nhóm thực hiện

| Mã | Họ và tên | MSSV | Vai trò chính | Vai trò chéo |
| --- | --- | --- | --- | --- |
| SV1 | Đặng Phương Trang | 2551261090 | Khách + Học sinh (giao diện, bài học, trục thời gian & nhân quả trong bài, quiz, bài tập) | Review PR của SV2 |
| SV2 | Trần Thanh Huyền | 2551261040 | Giáo viên (lớp, dựng nội dung, giao & chấm bài) | Review PR của SV3 |
| SV3 | Phan Lê Thục Anh | 2551260985 | Quản trị viên + Tích hợp (điều hướng, dữ liệu, Dòng thời gian, mục Khác, hồ sơ hệ thống, QA) | Review PR của SV1 |

Phân công chi tiết theo màn hình, tệp và nhánh Git: [docs/team-assignment.md](docs/team-assignment.md).

## 2. Tính năng chính

### Khách (chưa đăng nhập)
- Trang chủ giới thiệu, thống kê 3 quyển – 59 bài – 4 vai trò, 6 mốc lịch sử nổi bật, 3 thẻ đăng nhập nhanh demo.
- Thư viện 3 quyển: xem trước 6 bài công khai (`10.1.1`, `10.5.1`, `11.1.3`, `11.6.4`, `12.3.3`, `12.4.3`), các bài khác được đánh dấu khoá.
- Dòng thời gian đối chiếu Việt Nam – thế giới, tìm kiếm mốc sự kiện; Tư liệu và Nhân vật lịch sử (bản demo). Video và Trò chơi yêu cầu đăng nhập.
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

## 3. Bốn kỹ thuật truyền đạt kiến thức

| Kỹ thuật | Thể hiện trong Sử Việt |
| --- | --- |
| Trục thời gian tương tác | `#/timeline` (đối chiếu Việt Nam – thế giới, lọc theo khối, tìm kiếm), trục thời gian trong từng bài học, trục thời gian do giáo viên dựng tại `#/teacher/flow/:grade` |
| Sơ đồ nhân quả | Liên kết nguyên nhân → kết quả gắn với từng mốc (quan hệ, độ mạnh, giải thích), mindmap cá nhân của học sinh, sơ đồ nhân quả giáo viên dựng và công bố |
| Quiz kèm giải thích | `#/quiz` (làm trọn bộ câu hỏi ôn tập của khối, chấm thang 10, hiện giải thích từng câu, lưu điểm cao nhất/số lượt), câu hỏi điểm nóng trên tranh tương tác, ngân hàng câu hỏi do quản trị quản lý — mọi câu đều có đáp án và giải thích |
| Gallery / tranh minh họa | `#/paintings` (tranh tương tác), `#/more/figures` (nhân vật lịch sử), `#/more/documents` (tư liệu), `#/videos` (video tư liệu) |

## 4. Công nghệ & kiến trúc

- **SPA HTML/CSS/JS thuần**, không framework, không bước build. Một `index.html` + hash router `#/...` trong `js/main.js`.
- Mỗi màn hình là một hàm `view(params, user)` trả về `{ html, mount }`, đăng ký vào `window.SV.views`; các tệp nạp bằng thẻ `<script>` theo thứ tự cố định (không dùng ES module).
- **Cổng dữ liệu** `js/api.js`: đọc/ghi toàn bộ state vào `localStorage` (khoá `suviet-db-v6`, phiên `suviet-session-v6`). Hỗ trợ 3 chế độ trong `js/config.js`: `local` (mặc định), `server` (Node mock server), `mockapi` (MockAPI REST).
- **Mock server kèm sẵn** `server.js` (mặc định cổng 3000): phục vụ tệp tĩnh + `/api/db`, `/api/health`, `/api/<collection>`, lưu `data/db.json`.
- **Phân quyền** trong `js/main.js` (`GUARD` theo vai trò `guest | student | teacher | admin`) và `js/core/perm.js`; sai vai trò khi đã đăng nhập → trang 403, khách vào route riêng → về `#/login` kèm thông báo.
- **Giao diện**: CSS tách phần theo người phụ trách `css/p01…p23`, gom trong `css/style.css`; token màu trong `:root`, dark mode `[data-theme='dark']`; responsive tại 480 / 720 / 900 / 980 / 1000 / 1100 / 1180 px; tôn trọng `prefers-reduced-motion`.
- **Trạng thái đầy đủ**: đang tải, rỗng, thành công, lỗi, vô hiệu hóa, đang chờ, bị từ chối, hoàn thành, đã hủy/lưu trữ (xem [docs/project-proposal.md](docs/project-proposal.md) mục 9).

### Cấu trúc thư mục

```text
.
├── index.html                  # Vỏ SPA + trang chủ
├── pages/                      # 15 vỏ HTML mỏng cho 16 màn hình bắt buộc (mở trực tiếp được)
├── css/
│   ├── style.css               # @import p01..p23 + responsive.css
│   ├── p01…p23                 # từng phần giao diện theo người phụ trách
│   └── responsive.css          # bổ sung responsive
├── js/
│   ├── config.js, api.js       # cấu hình & cổng dữ liệu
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
├── assets/                     # ảnh, icon, tranh minh họa
├── data/                       # db.json (do server.js tạo khi chạy lần đầu)
├── design/figma-link.txt       # tham chiếu thiết kế
└── docs/                       # hồ sơ dự án, báo cáo theo mốc, bảng công việc
```

### Dữ liệu chính (lưu trong `suviet-db-v6`)

`users`, `classes`, `assignments`, `submissions`, `quizResults`, `progress`, `lessonScores`, `logs`, `games`, `materials` (tư liệu / nhân vật / video), `lessonEdits`, `customLessons`, `lessonQuiz`, `lessonQuizResults`, `timelines`, `causalLinks`, `customEvents`, `hiddenLessons`, `quizDeleted`, `mindmaps`, `notes`, `paintings`, `paintingScores`, `topics`, `topicPosts`, `lessonGrants`, `articles`, `figures`, `tlEvents`, `figureRead`, `settings`.

## 5. Chạy thử

Không cần cài phụ thuộc (không có `node_modules`). Chỉ cần Python 3 hoặc Node.js.

```bash
# Cách 1 — máy chủ tĩnh đơn giản
python -m http.server 8000          # hoặc: npm run start:static
# mở http://localhost:8000/#/

# Cách 2 — Node mock server (có REST /api + data/db.json)
node server.js                      # hoặc: npm start
# mở http://localhost:3000/#/

# Kiểm tra cú pháp toàn bộ js
npm run check                       # node tools/check.js
```

Mở nhanh 16 màn hình bắt buộc: mở trực tiếp `pages/<tên>.html` (ví dụ `pages/student-timeline.html`) hoặc dùng hash tương ứng — xem bảng đối chiếu trong [docs/screen-list.md](docs/screen-list.md).

## 6. Tài khoản demo

Mật khẩu chung: **`123456`**. Đăng nhập bằng email hoặc ID 6 chữ số.

| Vai trò | Email | ID | Ghi chú |
| --- | --- | --- | --- |
| Học sinh | `minhanh@suviet.edu.vn` | `610001` | Nguyễn Minh Anh — lớp 12A1 |
| Giáo viên | `huong.nguyen@suviet.edu.vn` | `710001` | Nguyễn Thu Hương — lớp 10A2, 11A7 |
| Giáo viên | `dung.le@suviet.edu.vn` | `710002` | Lê Quang Dũng — lớp 12A1 |
| Quản trị viên | `admin@suviet.edu.vn` | `900001` | Trần Hoài An |

- Học sinh khác: `giabao@…` (`610002`), `khanhlinh@…` (`610003`), `hoangnam@…` (`610004`), `thanhtruc@…` (`610005`), `baochau@…` (`610006`).
- Mã lớp: `10A2-SV26`, `11A7-SV26`, `12A1-SV26`, `12A1-K1`. Mã kích hoạt giáo viên: `GIAOVIEN-2026`.
- Đặt lại dữ liệu mẫu: **Quản trị → Cấu hình nội dung & hệ thống → "Đặt lại dữ liệu mẫu"** (hoặc xoá khoá `suviet-db-v6` trong LocalStorage).

## 7. Quy trình làm việc nhóm

- Nhánh bền `main` (ổn định) và `dev` (tích hợp); mỗi thành viên làm trên nhánh riêng `feature/sv1-khach-hocsinh`, `feature/sv2-giaovien`, `feature/sv3-quantri-khampha` và nhánh con theo màn hình.
- Commit theo **Conventional Commits**: `feat(sv2): giao bài có hạn nộp`, `fix(sv1): ...`, `docs: ...`, `style(sv3): ...`, `chore: ...`.
- Quy trình, review chéo và quy ước chi tiết: [docs/git-workflow.md](docs/git-workflow.md).
- Bảng công việc: [docs/task-board.md](docs/task-board.md).

## 8. Tài liệu

| Tài liệu | Nội dung |
| --- | --- |
| [docs/project-proposal.md](docs/project-proposal.md) | Đề án: vấn đề, mục tiêu, phạm vi, giải pháp, dữ liệu, kế hoạch 4 mốc |
| [docs/team-assignment.md](docs/team-assignment.md) | Phân công 3 thành viên: màn hình, tệp, nhánh Git, review, DoD |
| [docs/screen-list.md](docs/screen-list.md) | Khảo sát 28 mục màn hình trên bản triển khai + đối chiếu 16 màn hình bắt buộc + cập nhật bản hiện tại |
| [docs/ai-usage-report.md](docs/ai-usage-report.md) | Khai báo sử dụng AI: công cụ, prompt, phần tự sửa, kiểm chứng, mock/thật |
| [docs/task-board.md](docs/task-board.md) | Bảng công việc theo mốc (thay LMS board) |
| [docs/git-workflow.md](docs/git-workflow.md) | Nhánh, commit, review, kiểm tra trước khi commit |
| [docs/reports/milestone-1.md](docs/reports/milestone-1.md) | Báo cáo Mốc 1 — Khởi tạo dự án |
| [design/figma-link.txt](design/figma-link.txt) | Tham chiếu thiết kế: màu, font, thành phần, trạng thái |

## 9. Trạng thái các mốc

| Mốc | Hạn | Trạng thái |
| --- | --- | --- |
| Mốc 1 — Khởi tạo dự án | 06/12/2026 | ✅ Hoàn thành hồ sơ |
| Mốc 2 — Giao diện (≥ 70% màn hình) | 20/12/2026 | ✅ Hoàn thành |
| Mốc 3 — Chức năng & dữ liệu | 03/01/2027 | 🟡 Tính năng và dữ liệu đã có trên bản chạy; chốt báo cáo và kiểm thử |
| Mốc 4 — Video OBS, hoàn thiện & demo | 15/01/2027 | ⬜ Chưa bắt đầu (quay video OBS, chốt báo cáo AI, merge `dev → main`, gắn tag) |

## 10. Ghi chú

- Sản phẩm phục vụ học phần CSE122, không dùng cho mục đích thương mại.
- Nội dung lịch sử biên soạn theo chương trình THPT; hình ảnh/video minh hoạ trích nguồn công khai và ghi nguồn khi hiển thị.
- Dữ liệu demo được lưu trong trình duyệt của người dùng (LocalStorage) — không gửi lên máy chủ; tài khoản/mật khẩu demo chỉ dùng để chạy thử.
