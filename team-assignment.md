# Phân công nhóm — Sử Việt (team HAT)

> Học phần CSE122 · Nhóm HAT · Cập nhật 25/12/2026
> Tham chiếu: [screen-list.md](screen-list.md) · [task-board.md](task-board.md) · [git-workflow.md](git-workflow.md)

## 1. Thành viên & vai trò

| Mã | Họ và tên | MSSV | Vai trò chính | Trách nhiệm chéo | Tài khoản demo |
| --- | --- | --- | --- | --- | --- |
| **SV1** | Đặng Phương Trang | 2551261090 | Khách + Học sinh: giao diện, bài học, trục thời gian/nhân quả trong bài, quiz, bài tập, sổ tay, tranh tương tác | Sở hữu `ui.js`, `quizgen.js`, CSS học sinh; review PR của SV2; phụ trách đề án, phân công, danh sách màn hình | `minhanh@suviet.edu.vn` (HS 12A1) |
| **SV2** | Trần Thanh Huyền | 2551261040 | Giáo viên: lớp, giao & chấm bài, dựng trục thời gian & nhân quả, quản lý nội dung, soạn bài | Sở hữu `perm.js`, `art.js`, bộ dữ liệu khối 11; review PR của SV3; phụ trách báo cáo AI, khai báo AI | `huong.nguyen@suviet.edu.vn` / `dung.le@suviet.edu.vn` |
| **SV3** | Phan Lê Thục Anh | 2551260985 | Quản trị viên + Tích hợp: bố cục, điều hướng, dữ liệu, Dòng thời gian, mục Khác, trang hệ thống, QA | Sở hữu `index.html`, `server.js`, `api.js`, `store.core/content/api`, CSS nền; review PR của SV1; phụ trách README, link thiết kế, bảng công việc, báo cáo mốc | `admin@suviet.edu.vn` |

**Cách chia khối lượng:** cân đối ~**10 / 11 / 10** màn hình (Khách + Học sinh / Giáo viên / Quản trị + Khám phá nội dung). Vì cụm Quản trị ít màn hình hơn và dùng chung khuôn bảng, SV3 đảm nhận thêm mục Khác – Dòng thời gian – trang hệ thống; SV2 đảm nhận thêm video và minigame. Mọi thành viên đều có phần HTML, CSS, JS, dữ liệu, tài liệu và video OBS.

## 2. 16 màn hình bắt buộc — người phụ trách & nhánh Git

Hạn chung: **UI (HTML/CSS) 20/12/2026** · **JS + dữ liệu 03/01/2027** · **Video OBS 15/01/2027**.

| # | Tệp mẫu | Màn hình Sử Việt (mã) | Vỏ mở route (`data-route`) | Màn hình thực tế & route chính | Phụ trách | Nhánh Git | Video OBS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `index.html` | K1 Trang chủ | `#/` (mặc định) | Trang chủ — `#/` | SV1 | `sv1/home` | `SV1-06-trang-chu.mp4` |
| 2 | `visitor-preview.html` | K6 Dòng thời gian (khách) | `#/timeline` | Dòng thời gian VN – thế giới (`viewTimeline` trong `views.more.js`) — `#/timeline` | SV3 | `sv3/timeline` | `SV3-04-timeline-more.mp4` |
| 3 | `register.html` | K3 Đăng ký | `#/register` | Đăng ký — `#/register` | SV1 | `sv1/auth` | `SV1-05-dang-ky.mp4` |
| 4 | `student-dashboard.html` | S1 Tổng quan học sinh | `#/overview` | Tổng quan — `#/overview` | SV1 | `sv1/overview` | `SV1-07-tong-quan.mp4` |
| 5 | `student-timeline.html` | S4 Trục thời gian | `#/timeline` | Dòng thời gian VN – thế giới — `#/timeline`; mốc thời gian gắn với bài học — `#/library/:grade/:lessonId` | SV3 (`#/timeline`); SV1 (mốc thời gian trong bài học) | `sv3/timeline` | `SV3-04-timeline-more.mp4` |
| 6 | `student-causality.html` | S4 Sơ đồ nhân quả / mindmap | `#/more/figures/f-kdv` | Khối "Liên hệ nhân quả" + mindmap cá nhân trong bài học (SV1); mindmap liên kết ở hồ sơ nhân vật (SV3) — `#/library/:grade/:lessonId`, `#/more/figures/:id` | SV1 (mindmap cá nhân); SV3 (hồ sơ nhân vật) | `sv1/causality` | `SV1-02-student-causality.mp4` |
| 7 | `student-quiz.html` | S5 Ôn tập & câu hỏi tương tác | `#/paintings/12/12.1.1` | Ôn tập theo khối — `#/quiz`; câu hỏi điểm nóng trên tranh tương tác — `#/paintings` | SV1 | `sv1/quiz` | `SV1-03-student-quiz.mp4` |
| 8 | `student-submission.html` | S6 Bài tập | `#/tasks` | Bài tập của tôi — `#/tasks` | SV1 | `sv1/tasks` | `SV1-04-student-submission.mp4` |
| 9 | `teacher-dashboard.html` | G1 Tổng quan giáo viên | `#/teacher` | Tổng quan GV — `#/teacher` | SV2 | `sv2/teacher-home` | `SV2-01-teacher-dashboard.mp4` |
| 10 | `teacher-event-manage.html` | G4 Quản lý sự kiện trên trục thời gian | `#/manage` | Thêm mốc/sự kiện GV — `#/teacher/flow/:grade`; quản lý nội dung — `#/manage` | SV2 | `sv2/teacher-flow` | `SV2-02-teacher-event-manage.mp4` |
| 11 | `teacher-timeline-build.html` | G4 Dựng trục thời gian | `#/timeline` | Chọn mốc, lưu nháp, công bố — `#/teacher/flow/:grade` | SV2 | `sv2/teacher-flow` | `SV2-03-teacher-timeline-build.mp4` |
| 12 | `teacher-causality-build.html` | G4 Dựng sơ đồ nhân quả | `#/teacher/mindmaps` | Tạo liên kết nhân quả (quan hệ, độ mạnh, giải thích) — `#/teacher/flow/:grade`; xem mindmap HS — `#/teacher/mindmaps` | SV2 | `sv2/teacher-flow` | `SV2-04-teacher-causality-build.mp4` |
| 13 | `teacher-assignment.html` | G5 Giao & chấm bài | `#/teacher/assignments` | Giao & chấm bài — `#/teacher/assignments` | SV2 | `sv2/teacher-assignments` | `SV2-05-teacher-assignment.mp4` |
| 14 | `admin-dashboard.html` | A1 Tổng quan hệ thống | `#/admin` | Tổng quan hệ thống — `#/admin` | SV3 | `sv3/admin-home` | `SV3-01-admin-dashboard.mp4` |
| 15 | `admin-user-management.html` | A2 Tài khoản & mã định danh | `#/admin/users` | Tài khoản — `#/admin/users` | SV3 | `sv3/admin-users` | `SV3-02-admin-user-management.mp4` |
| 16 | `admin-config.html` | A4 Cấu hình nội dung & hệ thống | `#/admin/content` | Cấu hình nội dung & hệ thống — `#/admin/content` | SV3 | `sv3/admin-content` | `SV3-03-admin-config.mp4` |

Ghi chú:

- Cột **Vỏ mở route** đúng bằng `data-route` hiện có trong từng tệp `pages/*.html`. Một số vỏ đang mở màn lân cận thay vì đúng màn hình mang tên tệp (`student-causality` → hồ sơ nhân vật, `student-quiz` → tranh tương tác, `teacher-event-manage` → quản lý nội dung, `teacher-timeline-build` → dòng thời gian công khai, `teacher-causality-build` → mindmap học sinh). **Việc cần làm trước khi chốt Mốc 3:** rà `data-route` để mỗi vỏ mở đúng màn hình tương ứng (GV: `#/teacher/flow/:grade`; HS: khối nhân quả trong bài học / `#/quiz`).
- Quản lý sự kiện, Dựng trục thời gian và Dựng sơ đồ nhân quả được gộp vào **màn hình G4** nhưng vẫn có 3 tệp vỏ riêng trong `pages/` để đối chiếu đủ 16 màn hình bắt buộc.
- `#/flow` cũ được chuyển thành `#/timeline` (có chuyển hướng tự động); `#/materials` cũ tách thành `#/more/documents` và `#/more/figures`.

## 3. Màn hình bổ sung & dùng chung

| Mã | Màn hình | Route / vị trí | Phụ trách | Nhánh Git |
| --- | --- | --- | --- | --- |
| K2 | Đăng nhập | `#/login` | SV1 | `sv1/auth` |
| K4 | Thư viện bài học (khách) | `#/library`, `#/library/:grade` | SV1 | `sv1/library` |
| K5 | Chi tiết bài học (xem trước) | `#/library/:grade/:lessonId` | SV1 | `sv1/library` |
| S2 | Thư viện lớp tôi | `#/library` | SV1 | `sv1/library` |
| S3 | Chi tiết bài học + sổ tay + mindmap + tranh tương tác | `#/library/:grade/:lessonId` | SV1 | `sv1/library` |
| S7 | Sổ tay học tập & mindmap cá nhân | trong bài học (`notes`, `mindmaps`) | SV1 | `sv1/library` |
| S8 | Tranh tương tác | `#/paintings` | SV1 | `sv1/paintings` |
| G2 | Lớp học | `#/teacher/classes` | SV2 | `sv2/teacher-classes` |
| G3 | Thư viện 3 quyển (soạn bài) | `#/library` + mở trình soạn bài | SV2 | `sv2/lesson-editor` |
| G6 | Quản lý nội dung | `#/manage/{docs,figures,review,topics,badges}` | SV2 | `sv2/manage` |
| G7 | Thảo luận | `#/topics`, `#/topics/:id` | SV2 | `sv2/topics` |
| G8 | Trình soạn bài & trình soạn tranh | modal `openLessonEditor`, `openPaintingEditor` | SV2 | `sv2/lesson-editor`, `sv2/painting-editor` |
| G9 | Video tư liệu | `#/videos` | SV2 | `sv2/videos` |
| G10 | Trò chơi ôn bài & xếp trục thời gian | `#/games`, `#/timeline-game` | SV2 | `sv2/games` |
| G11 | Chi tiết lớp (học sinh, bài nộp, điểm quiz) | `#/teacher/class/:id` | SV2 | `sv2/teacher-classes` |
| G12 | Mindmap học sinh | `#/teacher/mindmaps` | SV2 | `sv2/teacher-classes` |
| G13 | Yêu cầu xem bài khác khối | `#/teacher/access` | SV2 | `sv2/teacher-classes` |
| A3 | Lớp học & mã lớp | `#/admin/classes` | SV3 | `sv3/admin-classes` |
| A5 | Nhật ký hoạt động | `#/admin/logs` | SV3 | `sv3/admin-logs` |
| C1 | Hồ sơ cá nhân | `#/profile` (`#/myclass`) | SV1 (`views.shared.js`; review: SV3) | `sv1/overview` |
| C2 | Khác (hub) | `#/more` | SV3 | `sv3/more` |
| C4 | Tư liệu lịch sử | `#/more/documents` | SV3 | `sv3/more` |
| C4b | Nhân vật lịch sử | `#/more/figures` | SV3 | `sv3/more` |
| C4c | Dòng thời gian Việt Nam – thế giới | `#/timeline` | SV3 (khung dữ liệu) | `sv3/timeline` |
| C7 | Hướng dẫn sử dụng | `#/guide` | SV3 | `sv3/guide` |
| C8 | Quên mật khẩu | `#/forgot` | SV3 (review SV1) | `sv3/system` |
| C9 | Cài đặt | `#/settings` | SV3 | `sv3/system` |
| C10 | Thông báo | `#/notifications` | SV3 | `sv3/system` |
| C11 | Lỗi 403 / 404 riêng | `#/403`, `#/404` (và `SV.system.forbidden/notFound`) | SV3 | `sv3/system` |

> **Thay đổi so với khảo sát 06/12:** Dòng thời gian `#/timeline` (`viewTimeline` trong `views.more.js`) do SV3 phụ trách (trước đây xếp cho SV1; SV1 vẫn phụ trách mốc thời gian trong bài học, sơ đồ nhân quả và mindmap ở `views.shared.js`); Trò chơi (`#/games`) và Video (`#/videos`) do SV2 phụ trách (trước đây là SV3); Tư liệu/Nhân vật do SV3 phụ trách; Hồ sơ cá nhân do SV1 phụ trách (theo `views.shared.js`, trước đây xếp vào nhóm dùng chung của SV3). Các màn Quên mật khẩu, Cài đặt, Thông báo, 403/404 đã có route riêng ở `js/modules/system/views.system.js` (SV3).

## 4. Tệp dùng chung theo thành viên

| Nhóm tệp | SV1 | SV2 | SV3 |
| --- | --- | --- | --- |
| Khung & tiện ích | `js/core/ui.js` (modal, toast, thẻ, nhãn), `js/core/quizgen.js` | `js/main.js` (router, menu, GUARD, header/footer, theme), `js/core/perm.js`, `js/core/art.js` | `index.html`, `pages/*.html`, `server.js`, `tools/check.js`, `package.json` |
| Store | `js/modules/student/store.student.js`, `gamify.js` (xác thực, tiến độ, quiz, ghi chú, mindmap, tranh, EXP/huy hiệu) | `js/modules/teacher/store.teacher.js`, `grants.js`, `contrib.js` (lớp, bài tập, công bố, nội dung, duyệt, yêu cầu mở khoá) | `js/modules/core/store.core.js`, `store.content.js`, `store.api.js`, `js/api.js`, `js/config.js`, `js/modules/system/system.core.js` |
| Dữ liệu mẫu | `js/data/data10.js` (19 bài), `data12.js` (18 bài) | `js/data/data11.js` (22 bài) | `js/data/data.more.js`, `js/data/data.extra.js` (tư liệu, nhân vật, dòng thời gian) |
| Views | `js/modules/auth/views.public.js`, `js/modules/student/views.shared.js`, `views.paintings.js` | `js/modules/teacher/views.teacher.js`, `views.lesson-editor.js`, `views.painting-editor.js`, `views.manage.js`, `views.topics.js`, `views.extra.js`, `views.timelinegame.js` | `js/modules/admin/views.admin.js`, `js/modules/content/views.more.js`, `views.guide.js`, `js/modules/system/views.system.js` |
| CSS (`css/pXX`) | `p02` hero/thư viện, `p04` quiz, `p07` xác thực, `p09` đăng nhập/tổng quan/hồ sơ, `p13` quiz bài học, `p15` sổ tay/tranh, `p18`+`p20` bài học & EXP, `p23` trạng thái dữ liệu & trợ năng | `p03` dòng chảy, `p05` thống kê, `p10` trục & nhân quả, `p12` danh sách lớp, `p14` flashcard/vòng quay, `p16` kệ sách/trò chơi | `p01` nền & token, `p06` trục thời gian mini, `p08` tiện ích & responsive, `p11` quản trị, `p17` Khác/nhân vật/dòng thời gian, `p19` nhân vật & dòng thời gian VN, `p21` tương phản tối, `p22` trang hệ thống |
| Cấu hình CSS | — | — | `css/style.css` (`@import p01..p23` + `responsive.css`), `css/responsive.css` |
| Hồ sơ | `project-proposal.md`, `team-assignment.md`, `screen-list.md` | `ai-usage-report.md`, review nội dung lịch sử | `README.md`, `design/figma-link.txt`, `task-board.md`, `git-workflow.md`, `reports/*` |

Nguyên tắc: tệp không thuộc phần mình thì **không sửa trực tiếp** — báo người sở hữu hoặc gửi PR nhỏ kèm lý do. Mọi thay đổi cấu trúc dữ liệu (`store.*`) phải tăng hậu tố khóa `suviet-db-vN` và ghi chú trong PR.

## 5. Bảy luồng dữ liệu giao nhau giữa các thành viên

| # | Luồng | Người ghi → Người đọc | Tệp/hàm trung gian |
| --- | --- | --- | --- |
| 1 | Đăng nhập – đăng ký – mã lớp/mã kích hoạt → phiên, vai trò, menu | SV1 ghi (store.student) → SV2/SV3 đọc (`user` trong mọi view, `NAV`) | `store.student.js` `register/login/joinClass`, `main.js` `GUARD` |
| 2 | Lớp phụ trách & thành viên lớp → nội dung hiển thị cho học sinh | SV3 (admin classes) & SV2 (teacher classes) → SV1 (`overview`, `library`) | `state.classes`, `user.classId` |
| 3 | Bài tập & hạn nộp → bài cần làm / bài quá hạn | SV2 (assignments) → SV1 (`#/tasks`, `#/overview`) | `state.assignments` |
| 4 | Bài nộp → chấm điểm & nhận xét → hiển thị bài đã chấm / bị trả lại | SV1 nộp → SV2 chấm → SV1 đọc kết quả | `state.submissions`, `views.teacher.js` `openGrade`, `views.shared.js` `viewTasks` |
| 5 | Ngân hàng quiz (ẩn/xoá câu) + bài ẩn → đề ôn tập theo khối & giải thích | SV3/SV2 ghi (`quizDeleted`, `hiddenLessons`, `lessonQuiz`) → SV1 (`#/quiz`, `#/library`) | `store.student.js` `quizBank`, `quizgen.js` |
| 6 | Trục thời gian, sự kiện, liên kết nhân quả, bài chỉnh sửa → hiển thị | SV2/SV3 ghi (`timelines`, `causalLinks`, `lessonEdits`, `customEvents`) → SV1 hiển thị (`#/timeline`, bài học) + SV3 (`views.more.js`) | `state.timelines/causalLinks`, `store.content.js` |
| 7 | Ghi chú, mindmap, tranh, nội dung học sinh gửi, yêu cầu mở khoá → giáo viên duyệt | SV1 ghi → SV2 duyệt/đọc (`#/teacher/mindmaps`, `#/manage`, `#/teacher/access`) | `state.mindmaps/notes/figures/materials/lessonGrants` |

## 6. Git, commit & review

- Nhánh bền: `main` (bản ổn định), `dev` (tích hợp). Nhánh gộp của từng người: `feature/sv1-khach-hocsinh`, `feature/sv2-giaovien`, `feature/sv3-quantri-khampha`; nhánh con theo bảng ở mục 2–3 (tạo từ `dev`, gộp vào nhánh gộp sau khi được review).
- Commit theo Conventional Commits, scope ghi người phụ trách, ví dụ mẫu: `feat(sv2): giao bài có hạn nộp`, `fix(sv1): lưu điểm cao nhất khi làm quiz`, `style(sv3): căn header tại 720px`, `docs: hoàn thiện hồ sơ Mốc 1`. Mỗi commit một việc.
- **Vòng review chéo:** SV1 review PR của SV2 → SV2 review PR của SV3 → SV3 review PR của SV1. Người review chạy `npm run check` và thử luồng chính trên tài khoản demo; PR phải điền [.github/pull_request_template.md](../.github/pull_request_template.md).
- Cuối mỗi mốc: PR `dev → main`, gắn tag `moc-1`, `moc-2`, `moc-3`, `moc-4`.
- Chi tiết quy trình: [git-workflow.md](git-workflow.md).

## 7. Định nghĩa hoàn thành (DoD) & 9 trạng thái

Một màn hình được coi là **hoàn thành** khi đạt đủ:

1. Có vỏ HTML trong `pages/` (nếu là màn bắt buộc) và route hoạt động đúng khi mở trực tiếp / tải lại.
2. CSS nằm trong `css/pXX` thuộc người phụ trách; không phá layout các màn khác.
3. Responsive tốt tại 1440 / 768 / 375 px; sáng và tối đều đọc được.
4. Có đủ trạng thái áp dụng được trong 9 trạng thái: đang tải, rỗng, thành công, lỗi, vô hiệu hoá, đang chờ, bị từ chối, hoàn thành, đã huỷ/lưu trữ.
5. CRUD chạy thật trên dữ liệu (lưu sau khi tải lại trang), có xác nhận cho thao tác xoá.
6. Phân quyền đúng: khách / sai vai trò không thao tác được (chuyển hướng hoặc 403).
7. Dữ liệu thay đổi ghi nhật ký (`logs`) khi phù hợp; không làm hỏng dữ liệu người khác.
8. Có thông báo (toast/inline) rõ ràng cho thành công và lỗi.
9. Bàn phím dùng được ở thao tác chính (nhãn `label`, `aria-*`, skip-link, focus thấy được).
10. `npm run check` không lỗi; không có lỗi console ở luồng chính.
11. Đã mở PR, được 1 thành viên review, cập nhật bảng công việc và có video OBS (Mốc 4).

## 8. Lát cắt dọc ưu tiên (Mốc 2–3)

| Thành viên | Màn hình lát cắt | Luồng chạy xuyên suốt |
| --- | --- | --- |
| SV1 | **S6 Bài tập** (`#/tasks`) | HS đăng nhập → thấy bài theo lớp → nộp bài → trạng thái chờ chấm → đọc điểm/nhận xét → nộp lại khi bị trả lại |
| SV2 | **G5 Giao & chấm bài** (`#/teacher/assignments`) | GV tạo bài có hạn → HS nộp → GV chấm điểm + nhận xét → trả bài/đóng nhận bài |
| SV3 | **A2 Tài khoản** (`#/admin/users`) | Admin tạo tài khoản → gán lớp → khoá/mở → đặt lại mật khẩu → kiểm tra nhật ký |

## 9. Video OBS (Mốc 4) — quy ước `SVx-NN-<tên-màn-hình>.mp4`

Mỗi video: có mặt + giọng nói người trình bày, chiếu mockup và sản phẩm thật, giải thích bố cục + logic + dữ liệu, thao tác thật, nêu commit/PR liên quan, **có đoạn làm lại từ đầu**.

| STT | Tệp | Nội dung | Phụ trách |
| --- | --- | --- | --- |
| 1 | `SV1-01-student-lesson.mp4` | Bài học: nội dung 5 khối, sổ tay, mindmap, mốc thời gian, tranh tương tác | SV1 |
| 2 | `SV1-02-student-causality.mp4` | Sơ đồ nhân quả + mindmap cá nhân kéo thả (trong bài học và hồ sơ nhân vật) | SV1 |
| 3 | `SV1-03-student-quiz.mp4` | Làm quiz ôn tập theo khối, chấm điểm, xem giải thích | SV1 |
| 4 | `SV1-04-student-submission.mp4` | Nộp bài tự luận, trạng thái, nhận xét | SV1 |
| 5 | `SV1-05-dang-ky.mp4` | Đăng ký bằng mã lớp, đăng nhập bằng ID | SV1 |
| 6 | `SV1-06-trang-chu.mp4` | Trang chủ khách, điều hướng, đăng nhập nhanh demo | SV1 |
| 7 | `SV1-07-tong-quan.mp4` | Tổng quan học sinh, tiến độ, EXP, huy hiệu | SV1 |
| 8 | `SV2-01-teacher-dashboard.mp4` | Tổng quan GV, lớp & mã lớp | SV2 |
| 9 | `SV2-02-teacher-event-manage.mp4` | Thêm/sửa/xoá sự kiện trên trục thời gian | SV2 |
| 10 | `SV2-03-teacher-timeline-build.mp4` | Dựng & công bố trục thời gian theo khối | SV2 |
| 11 | `SV2-04-teacher-causality-build.mp4` | Tạo liên kết nhân quả (quan hệ, độ mạnh, giải thích) | SV2 |
| 12 | `SV2-05-teacher-assignment.mp4` | Giao bài có hạn nộp, chấm điểm, nhận xét, trả bài | SV2 |
| 13 | `SV2-06-manage-content.mp4` | Quản lý nội dung, duyệt nội dung HS gửi | SV2 |
| 14 | `SV3-01-admin-dashboard.mp4` | Tổng quan hệ thống + nhật ký | SV3 |
| 15 | `SV3-02-admin-user-management.mp4` | Tạo/khoá/mở/gán lớp/đặt lại mật khẩu tài khoản | SV3 |
| 16 | `SV3-03-admin-config.mp4` | Cấu hình nội dung: ẩn/hiện bài, ngân hàng quiz, thiết lập hệ thống, đặt lại dữ liệu | SV3 |
| 17 | `SV3-04-timeline-more.mp4` | Dòng thời gian VN – thế giới, Tư liệu, Nhân vật, Nhật ký | SV3 |

## 10. Họp & liên lạc

- Kênh chung: nhóm chat lớp (Zalo/Telegram/Discord) — điền link khi cần.
- Họp định kỳ: thứ 6 hằng tuần; biên bản ngắn lưu trong `docs/reports/`.
- Cập nhật tiến độ tại [task-board.md](task-board.md); mỗi PR gắn mã việc tương ứng.
