# Đề án dự án — Sử Việt: TimeLine hỗ trợ dạy và học Lịch sử THPT

> Học phần **CSE122** · Nhóm **HAT** · Cập nhật 25/12/2026
>
> | Hạng mục | Thông tin |
> | --- | --- |
> | Tên sản phẩm | **Sử Việt** — TimeLine (CSE122) |
> | Thành viên | SV1 Đặng Phương Trang (2551261090), SV2 Trần Thanh Huyền (2551261040), SV3 Phan Lê Thục Anh (2551260985) |
> | Website demo | https://chan082.github.io/cse122-TimeLine-teamHAT/#/ |
> | Kho mã | https://github.com/Chan082/cse122-TimeLine-teamHAT |
> | Danh sách màn hình | [screen-list.md](screen-list.md) |
> | Phân công | [team-assignment.md](team-assignment.md) |

## 1. Đặt vấn đề

Lịch sử THPT (Chương trình GDPT 2018) có khối lượng sự kiện lớn, trải dài nhiều thế kỷ và gắn nhiều mối quan hệ nhân quả. Ba vấn đề thường gặp khi dạy và học môn này:

| Mã | Vấn đề | Biểu hiện | Hệ quả |
| --- | --- | --- | --- |
| **P1** | Sự kiện rời rạc, thiếu "sợi chỉ" xuyên suốt | Học sinh nhớ năm nhưng không nối được nguyên nhân – diễn biến – kết quả, không đặt được sự kiện Việt Nam trong bối cảnh thế giới | Học thuộc lòng, chóng quên, khó vận dụng |
| **P2** | Thiếu công cụ tương tác cho cả lớp | Tài liệu dạy – học chủ yếu là văn bản, ảnh tĩnh; giáo viên khó chỉnh nội dung trục thời gian / sơ đồ cho từng lớp | Giờ học thụ động, khó cá nhân hoá |
| **P3** | Thiếu vòng phản hồi nhanh | Học sinh ít được tự kiểm tra – giải thích ngay; bài tự luận nộp – chấm chậm, không biết mình sai ở đâu | Học sinh không tiến bộ đều, giáo viên quá tải chấm chữa |
| **P4** | Quản lý lớp – tài khoản – nội dung phân tán | Mỗi công cụ một nơi: điểm danh, giao bài, quản lý mã lớp, cấu hình bài ẩn/hiện; không có nơi tổng hợp | Mất thời gian vận hành, dễ thất lạc dữ liệu học tập |

## 2. Mục tiêu

| Mã | Mục tiêu | Cách đo |
| --- | --- | --- |
| **O1** | Trực quan hoá lịch sử bằng trục thời gian tương tác đối chiếu Việt Nam – thế giới | `#/timeline`, trục thời gian trong bài học, trục do giáo viên dựng; tìm kiếm mốc sự kiện |
| **O2** | Làm rõ quan hệ nhân quả giữa các sự kiện | Liên kết nhân quả (nguyên nhân → kết quả, độ mạnh, giải thích) và mindmap cá nhân |
| **O3** | Kiểm tra – củng cố kiến thức có phản hồi ngay | Quiz ôn tập theo khối (chấm thang 10), câu hỏi điểm nóng trên tranh tương tác, mọi câu có giải thích |
| **O4** | Học liệu đa dạng, trực quan | Gallery tư liệu, nhân vật lịch sử, tranh tương tác, video, flashcard và minigame |
| **O5** | Giao – nộp – chấm – chữa bài khép kín | Giáo viên tạo bài có hạn nộp, chấm điểm + nhận xét, trả bài; học sinh nộp / nộp lại |
| **O6** | Giáo viên tự dựng và công bố nội dung lớp mình | `#/teacher/flow/:grade` (sự kiện + nhân quả), duyệt nội dung học sinh gửi, mở khoá bài ngoài lớp |
| **O7** | Quản trị tập trung, phân quyền rõ ràng, hiển thị đủ 9 trạng thái giao diện | 4 vai trò, 3 quyển 59 bài, dữ liệu mẫu phong phú, nhật ký thao tác, trang lỗi 403/404 |

## 3. Phạm vi

**Trong phạm vi**

- Chương trình Lịch sử THPT 3 quyển: lớp 10 (19 bài), lớp 11 (22 bài), lớp 12 (18 bài) — tổng **59 bài**.
- 4 vai trò: **Khách**, **Học sinh**, **Giáo viên**, **Quản trị viên**; đăng nhập bằng email hoặc **ID 6 chữ số**; đăng ký bằng mã lớp (học sinh) hoặc mã kích hoạt (giáo viên).
- Toàn bộ 16 màn hình bắt buộc theo đề bài và các màn hình dùng chung/bổ sung (xem [screen-list.md](screen-list.md)).
- 4 kỹ thuật truyền đạt: trục thời gian tương tác, sơ đồ nhân quả, quiz kèm giải thích, gallery/tranh minh hoạ.
- Dữ liệu mẫu phong phú (người dùng, lớp, bài học, bài tập, bài nộp, câu hỏi, tư liệu, nhân vật, mốc thời gian, liên kết nhân quả…), lưu LocalStorage / mock server.

**Ngoài phạm vi (bản này)**

- Không có backend thật, không xác thực email/SMS, không thanh toán.
- Không tích hợp dịch vụ AI/LLM trực tuyến (các ý tưởng AI-1…AI-3 ở mục 14 chỉ là đề xuất mở rộng).
- Chưa có đồng bộ nhiều thiết bị (dữ liệu theo trình duyệt; mock server `server.js` chỉ để minh hoạ REST).

## 4. Người dùng & phân quyền

| Vai trò | Quyền chính | Route vào | Khoá dữ liệu |
| --- | --- | --- | --- |
| Khách | Xem trang chủ, thư viện (6 bài công khai), dòng thời gian, tư liệu/nhân vật bản demo (video/trò chơi cần đăng nhập), đăng nhập – đăng ký – quên mật khẩu | `#/`, `#/library`, `#/timeline`, `#/more/*`, `#/login`, `#/register`, `#/forgot` | Chỉ đọc |
| Học sinh | Học bài theo lớp, sổ tay – mindmap cá nhân, quiz, nộp bài tự luận, thảo luận, trò chơi, tranh tương tác, hồ sơ; xin mở khoá bài khác khối | `#/overview`, `#/library`, `#/timeline`, `#/quiz`, `#/tasks`, `#/topics`, `#/games`, `#/paintings`, `#/profile` | Ghi phần của mình; gửi nội dung chờ duyệt |
| Giáo viên | Quản lý lớp, giao – chấm bài, dựng trục thời gian & nhân quả, soạn bài/tranh, quản lý nội dung + duyệt đóng góp, thảo luận, yêu cầu mở khoá | `#/teacher`, `#/teacher/classes`, `#/teacher/class/:id`, `#/teacher/flow/:grade`, `#/teacher/assignments`, `#/teacher/access`, `#/manage`, `#/videos`, `#/games` | Ghi theo lớp phụ trách |
| Quản trị viên | Quản lý tài khoản, lớp & mã lớp, cấu hình nội dung (ẩn/hiện bài, ngân hàng quiz), cấu hình hệ thống, nhật ký, đặt lại dữ liệu | `#/admin`, `#/admin/users`, `#/admin/classes`, `#/admin/content`, `#/admin/logs` | Toàn bộ |

Cơ chế bảo vệ: `GUARD` theo vai trò trong `js/main.js`; khách chưa đăng nhập bị chuyển về `#/login` kèm thông báo, người đã đăng nhập nhưng sai vai trò thấy trang **403**; route không tồn tại hiển thị **404** kèm gợi ý đường dẫn hợp lệ.

## 5. Giải pháp tổng thể

Một **trang đơn (SPA)** gồm 4 khối:

1. **Khám phá** (Khách + Học sinh): trang chủ → thư viện 3 quyển → bài học → quiz/bài tập → tổng quan tiến độ, EXP, huy hiệu.
2. **Học tập tương tác** (Học sinh): trục thời gian, sơ đồ nhân quả, mindmap, sổ tay, tranh tương tác, trò chơi ôn bài.
3. **Dạy học** (Giáo viên): lớp học → giao & chấm bài → dựng trục thời gian / nhân quả → quản lý nội dung & duyệt đóng góp.
4. **Vận hành** (Quản trị viên): tài khoản → lớp & mã lớp → cấu hình nội dung/hệ thống → nhật ký.

Luồng nghiệp vụ tiêu biểu:

- **Học sinh**: Đăng nhập (`minhanh@suviet.edu.vn` / `610001`) → Tổng quan → Thư viện lớp 12A1 → Bài học → ghi sổ tay, vẽ mindmap → làm tranh tương tác/câu hỏi điểm nóng → Ôn tập quiz theo khối → Bài tập nộp tự luận → xem điểm/nhận xét.
- **Giáo viên**: Đăng nhập (`huong.nguyen@suviet.edu.vn` / `710001`) → Lớp 12A1 → giao bài có hạn nộp → dựng trục thời gian khối 12 + liên kết nhân quả → công bố → chấm bài nộp, trả bài kèm nhận xét.
- **Quản trị viên**: Đăng nhập (`admin@suviet.edu.vn` / `900001`) → Tài khoản (tạo/khoá/gán lớp) → Lớp & mã lớp → Cấu hình nội dung (ẩn bài, ngân hàng quiz) → đối chiếu Nhật ký.

## 6. Bốn kỹ thuật truyền đạt kiến thức

| Kỹ thuật | Yêu cầu đề bài | Cài đặt trong Sử Việt | Vai trò |
| --- | --- | --- | --- |
| **Trục thời gian tương tác** | Chuỗi mốc sự kiện, chọn mốc xem chi tiết, lọc theo giai đoạn/khối | `#/timeline` (đối chiếu Việt Nam – thế giới, lọc theo khối, tìm kiếm), trục thời gian trong bài học, `#/teacher/flow/:grade` để giáo viên thêm sự kiện và công bố | Học sinh thấy dòng chảy liên tục và bối cảnh quốc tế |
| **Sơ đồ nhân quả** | Quan hệ nguyên nhân → kết quả, giải thích | Liên kết nhân quả trong `causalLinks` (nguyên nhân, kết quả, quan hệ, độ mạnh, giải thích); mindmap cá nhân kéo thả trong bài; giáo viên dựng và công bố sơ đồ theo khối | Học sinh hiểu vì sao, không chỉ nhớ cái gì |
| **Quiz kèm giải thích** | Câu hỏi có đáp án + giải thích sau khi trả lời | `#/quiz` (làm trọn bộ câu hỏi ôn tập của khối — ngân hàng nền 8 câu/khối, chấm thang 10, hiện giải thích từng câu, lưu điểm cao nhất/số lượt), câu hỏi điểm nóng trên tranh tương tác, ngân hàng câu hỏi do quản trị quản lý | Tự kiểm tra và tự sửa ngay |
| **Gallery / tranh minh hoạ** | Thư viện tư liệu, tranh minh hoạ tương tác | `#/paintings` (tranh tương tác + điểm nóng), `#/more/figures` (nhân vật lịch sử), `#/more/documents` (tư liệu), `#/videos`, flashcard | Trực quan hoá, tăng hứng thú |

## 7. Bản đồ màn hình

Chi tiết từng màn hình (nội dung, route, người phụ trách, đối chiếu 16 màn hình bắt buộc): [screen-list.md](screen-list.md).

| Nhóm | Màn hình chính | Phụ trách |
| --- | --- | --- |
| Khách | Trang chủ, Đăng nhập, Đăng ký, Thư viện (xem trước), Chi tiết bài học, Dòng thời gian, Khác (Tư liệu, Nhân vật lịch sử; Video/Trò chơi cần đăng nhập) | SV1 (khám phá, xác thực) + SV3 (Dòng thời gian, mục Khác) + SV2 (Video, Trò chơi) |
| Học sinh | Tổng quan, Thư viện lớp, Chi tiết bài học (sổ tay, mindmap, tranh tương tác), Dòng thời gian, Ôn tập, Bài tập, Thảo luận, Trò chơi, Tranh tương tác, Hồ sơ | SV1 (học tập) + SV3 (Dòng thời gian) + SV2 (Thảo luận, Trò chơi) |
| Giáo viên | Tổng quan, Lớp học, Chi tiết lớp, Dựng trục thời gian & nhân quả, Giao & chấm bài, Quản lý nội dung, Soạn bài/tranh, Video, Minigame, Mindmap học sinh, Yêu cầu xem bài | SV2 |
| Quản trị viên | Tổng quan, Tài khoản, Lớp & mã lớp, Cấu hình nội dung & hệ thống, Nhật ký | SV3 |
| Dùng chung | Đăng nhập, Đăng ký, Quên mật khẩu, Hồ sơ, Cài đặt, Thông báo, Hướng dẫn, 403, 404 | SV1 (nội dung xác thực) + SV3 (khung) |

## 8. Mô hình dữ liệu

Dữ liệu lưu dạng JSON trong LocalStorage (khoá `suviet-db-v6`; phiên `suviet-session-v6`), hoặc qua `server.js` (`data/db.json`).

| Thực thể | Trường tiêu biểu | Quan hệ |
| --- | --- | --- |
| `users` | id (6 số), name, email, password, role (`student/teacher/admin`), classId, exp, badges, locked | thuộc `classes` |
| `classes` | id, name (12A1), code (12A1-SV26), teacherId, year, archived | có nhiều học sinh, bài tập |
| `assignments` | id, classId, title, desc, due, createdBy, closed | thuộc lớp; có nhiều `submissions` |
| `submissions` | id, assignmentId, studentId, text, submittedAt, score, feedback, status (pending/graded/returned) | của học sinh cho bài tập |
| `quizResults` | id, studentId, grade, score, total, at | điểm quiz ôn tập theo khối (lưu điểm cao nhất, số lượt) |
| `lessonScores`, `progress`, `notes`, `mindmaps` | id học sinh, bài học, điểm/tiến độ/ghi chú/sơ đồ | theo từng học sinh – bài |
| `timelines`, `tlEvents`, `customEvents`, `causalLinks`, `lessonEdits`, `customLessons` | sự kiện (ngày, tiêu đề, mô tả, khối), liên kết (from, to, relation, strength, note), phiên bản bài chỉnh sửa | giáo viên dựng, công bố cho lớp |
| `materials`, `articles`, `figures`, `paintings`, `paintingScores` | tư liệu, nhân vật, tranh + điểm nóng, video; trạng thái duyệt (pending/approved/rejected) | gallery; nội dung học sinh gửi chờ duyệt |
| `topics`, `topicPosts` | chủ đề, bài viết, phản hồi | thảo luận lớp |
| `lessonQuiz`, `quizDeleted`, `hiddenLessons` | câu hỏi tùy chỉnh theo bài (khung dữ liệu sẵn sàng), câu bị xoá khỏi ngân hàng ôn tập, bài bị ẩn theo khối | quản trị nội dung |
| `lessonGrants` | yêu cầu mở khoá bài ngoài chương trình (studentId, lessonId, status) | học sinh xin – giáo viên duyệt |
| `games`, `logs`, `settings` | cấu hình trò chơi, nhật ký thao tác, thiết lập trường/năm học/mã kích hoạt giáo viên/điểm đạt (mặc định 5) | hệ thống |

**Dữ liệu mẫu** (có sẵn trong `js/data/*.js` và `store.core.js`): 8+ tài khoản, 4 lớp có mã, 6+ bài tập, bài nộp ở 3 trạng thái, kết quả quiz, 59 bài học có ngày tháng nhân quả, 6 bài công khai cho khách, tư liệu/nhân vật/video/tranh minh hoạ; các bản ghi nghiệp vụ đều có `id` và mốc thời gian.

## 9. Chín trạng thái giao diện bắt buộc

| # | Trạng thái | Ví dụ trong Sử Việt |
| --- | --- | --- |
| 1 | Đang tải | Nút "Đang lưu…" khi lưu bài/dựng trục; khối chờ khi mở dữ liệu lớn |
| 2 | Rỗng | Lọc nhật ký không có kết quả; lớp chưa có bài nộp; chưa có ghi chú sổ tay |
| 3 | Thành công | Toast "Đã lưu", "Đã gửi bài", "Đã chấm điểm"; thông báo sau khi công bố |
| 4 | Lỗi | Đăng nhập sai, trùng email, điểm vượt thang, giới hạn lưu ảnh LocalStorage |
| 5 | Vô hiệu hóa | Bài khóa với khách 🔒; nút nộp khi quá hạn; nút đã gửi bài |
| 6 | Đang chờ | Bài nộp "Chờ chấm"; nội dung học sinh gửi "Chờ duyệt"; yêu cầu mở khóa "Chờ duyệt" |
| 7 | Bị từ chối | Bài bị trả lại kèm nhận xét; nội dung gửi bị từ chối; vào route sai vai trò (403) |
| 8 | Hoàn thành | Bài đã chấm điểm; bài học đánh dấu đã học ✓; lớp "đã dạy" |
| 9 | Đã hủy / Lưu trữ | Bài tập đã đóng nhận bài; lớp chuyển "đã dạy"; xóa mềm câu hỏi khỏi ngân hàng |

## 10. Kiến trúc kỹ thuật & công nghệ

- **Frontend**: HTML5, CSS3 (biến `:root`, dark mode, responsive, `prefers-reduced-motion`), JavaScript thuần (ES5+ chạy trực tiếp trình duyệt). Không framework, không cần biên dịch → dễ chạy tại máy trường, dễ chấm.
- **SPA hash router**: `js/main.js` ánh xạ `#/...` → `window.SV.views[name](params, user)`; mỗi view trả về `{ html, mount }`.
- **Hạ tầng dữ liệu**: `js/api.js` (cổng duy nhất, chọn chế độ `local | server | mockapi`), `js/modules/core/store.core.js` (state, seed, phiên), `store.student.js`, `store.teacher.js`, `store.content.js`, `store.api.js`. Mỗi lần ghi được lưu ngay; các thao tác quan trọng (đăng nhập, tạo/sửa/xoá, chấm bài…) được ghi vào `logs`.
- **Bảo mật & phân quyền**: `GUARD` theo vai trò + `js/core/perm.js`. Đây là môi trường học tập chạy cục bộ: mật khẩu demo (`123456`) nằm trong dữ liệu mẫu, không dùng mật khẩu thật; mọi thao tác ghi đều được ghi nhật ký.
- **Kiểm thử**: `tools/check.js` (`npm run check`) kiểm tra cú pháp toàn bộ tệp JS; checklist thủ công theo vai trò, thiết bị, trạng thái.
- **Phiên bản**: LocalStorage `suviet-db-v6`, `suviet-session-v6`; khi đổi cấu trúc dữ liệu thì tăng hậu tố khóa để tránh lỗi dữ liệu cũ.

## 11. Kế hoạch thực hiện

| Mốc | Hạn | Mục tiêu | Đầu ra |
| --- | --- | --- | --- |
| **Mốc 1** | 06/12/2026 | Khởi tạo dự án | README, đề án, phân công, danh sách màn hình, link thiết kế, bảng công việc, khai báo AI, kho Git + `main`/`dev` |
| **Mốc 2** | 20/12/2026 | Giao diện ≥ 70% màn hình | Vỏ HTML/CSS các màn hình theo vai trò, layout/responsive/dark mode, nạp dữ liệu mẫu, 9 trạng thái |
| **Mốc 3** | 03/01/2027 | Chức năng & dữ liệu | CRUD đầy đủ, phân quyền, trục thời gian/sơ đồ nhân quả, quiz + giải thích, giao – nộp – chấm, quản trị; mỗi thành viên commit JS; `npm run check` |
| **Mốc 4** | 15/01/2027 | Hoàn thiện & bảo vệ | Video OBS từng thành viên (kèm đoạn làm lại), báo cáo AI chốt, merge `dev → main`, tag phát hành, demo |

Nguyên tắc: làm **lát cắt dọc** — mỗi thành viên hoàn thiện trọn một màn hình then chốt (SV1: Bài tập của tôi; SV2: Giao & chấm bài; SV3: Quản lý tài khoản) trước khi mở rộng.

## 12. Phân công & quản lý công việc

- Khối lượng ~10/11/10 màn hình; chi tiết màn hình, tệp CSS/JS và nhánh Git trong [team-assignment.md](team-assignment.md).
- Nhánh: `main`, `dev`, `feature/sv1-khach-hocsinh`, `feature/sv2-giaovien`, `feature/sv3-quantri-khampha` + nhánh con theo màn hình; PR vào `dev`, review chéo vòng SV1 → SV2 → SV3 → SV1.
- Bảng công việc (thay LMS board) tại [task-board.md](task-board.md): mã việc, tệp/giao diện, phụ trách, deadline, nhánh, PR/commit, video OBS.

## 13. Tiêu chí đánh giá & kiểm thử

| Nhóm tiêu chí | Trọng số (đề bài) | Cách nhóm tự kiểm |
| --- | --- | --- |
| Nghiệp vụ | 30% | 4 vai trò chạy đúng luồng, 16 màn hình bắt buộc, CRUD thật, phân quyền |
| Truyền đạt kiến thức | 25% | 4 kỹ thuật trực quan hoạt động, giải thích rõ ràng |
| Video OBS + làm lại | 30% | Mỗi SV tự quay, có đoạn làm lại từ đầu, thao tác thật trên bản chạy |
| Git / board / AI | 15% | Commit Conventional, PR + review, bảng việc cập nhật, khai báo AI đầy đủ |

**Kịch bản kiểm thử chính**

1. Khách: xem 6 bài công khai, bài khóa hiện 🔒, vào `#/quiz` bị chuyển về đăng nhập.
2. Học sinh: đăng nhập bằng ID `610001`, học bài, ghi sổ tay, làm quiz ôn tập theo khối và thấy giải thích từng câu, nộp bài, xem điểm/nhận xét.
3. Giáo viên: tạo bài có hạn nộp, chấm điểm + nhận xét, dựng 1 sự kiện + 1 liên kết nhân quả, công bố; duyệt 1 nội dung học sinh gửi.
4. Quản trị: tạo tài khoản, khoá/mở, tạo lớp + mã, ẩn 1 bài, sửa ngân hàng quiz, xem nhật ký, đặt lại dữ liệu.
5. Giao diện: 1440 / 768 / 375 px, sáng/tối, `prefers-reduced-motion`, bàn phím (skip-link), không lỗi console ở luồng chính.

## 14. Rủi ro & biện pháp

| Rủi ro | Biện pháp |
| --- | --- |
| Dữ liệu LocalStorage đầy (ảnh base64) | Nén ảnh khi tải lên, thông báo lỗi rõ, đặt lại dữ liệu mẫu; dùng `server.js` khi cần |
| Xung đột CSS khi 3 người cùng sửa | Tách `p01…p23` theo người phụ trách, `@import` cố định trong `style.css`, review chéo |
| Xung đột logic dữ liệu dùng chung | `store.*` phân theo người; thay đổi schema phải tăng khoá `suviet-db-v6` và báo nhóm |
| Lệch tiến độ giữa các màn hình | Lát cắt dọc, cập nhật board hằng tuần, nhánh ngắn, PR nhỏ |
| Sai kiến thức lịch sử | Dữ liệu biên soạn theo SGK, đối chiếu chéo, giáo viên (SV2) rà nội dung |
| AI sinh nội dung sai/ảo giác | Không dùng AI làm nguồn kiến thức lịch sử; mọi kết quả AI được kiểm chứng, ghi vào báo cáo AI |
| Phụ thuộc mạng khi demo | SPA chạy hoàn toàn cục bộ; ảnh/video ngoài có fallback |

## 15. Ý tưởng AI mở rộng (không bắt buộc — chưa cài đặt)

Bản nộp **không tích hợp AI/LLM**. Nếu mở rộng, dự kiến 3 ý tưởng tuân thủ quy trình *Đầu vào → Kiểm tra → Xử lý → Kết quả → Giải thích → Chấp nhận/Sửa/Từ chối → Lưu*:

- **AI-1 — Gợi ý liên kết nhân quả**: chọn 2 mốc → gợi ý quan hệ/độ mạnh kèm căn cứ → giáo viên duyệt/sửa → lưu vào `causalLinks` (trạng thái nháp).
- **AI-2 — Sinh câu hỏi từ bài học**: chọn bài → sinh 3 câu + giải thích → kiểm tra trùng/đáp án → quản trị duyệt → thêm vào `lessonQuiz`.
- **AI-3 — Trợ lý tóm tắt tiến độ lớp**: tổng hợp điểm/bài nộp → giáo viên xem, sửa nhận xét, chấp nhận mới lưu.

Nguyên tắc chung: kết quả AI chỉ là bản nháp cần con người duyệt, luôn hiển thị nguồn/giải thích, không tự động ghi dữ liệu.

## 16. Bàn giao & kết luận

Sản phẩm bàn giao gồm: kho mã (SPA + mock server + dữ liệu mẫu), website demo, hồ sơ Mốc 1–4 (`README.md`, `docs/*`, `design/figma-link.txt`), bảng công việc, báo cáo AI và video OBS của từng thành viên. Với 4 kỹ thuật truyền đạt trực quan, phân quyền 4 vai trò và vòng học – kiểm tra – phản hồi khép kín, **Sử Việt** hướng tới việc biến Lịch sử thành một dòng chảy có thể khám phá, thay vì một danh sách sự kiện cần ghi nhớ.
