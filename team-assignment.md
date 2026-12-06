# Phân công nhóm
| Họ và tên | MSSV | Vai trò chính |
| --- | --- | --- | --- |
| Đặng Phương Trang  |2551261090 | Khách + Học sinh | 
| Trần Thanh Huyền  | 2551261040 | Giáo viên | 
| Phan Lê Thục Anh  | 2551260985 | Quản trị viên + Tích hợp | 

## 1. Phân công theo màn hình

| Màn hình | Mã | Phụ trách | Nhánh Git |
| --- | --- | --- | --- |
| Trang chủ | `index.html` | Đặng Phương Trang | `feature/visitor-home` |
| Xem thử trục thời gian | `visitor-preview.html` | Đặng Phương Trang | `feature/visitor-preview` |
| Đăng ký | `register.html` | Đặng Phương Trang | `feature/visitor-register` |
| Dashboard học sinh | `student-dashboard.html` | Đặng Phương Trang | `feature/student-dashboard` |
| Trục thời gian học sinh | `student-timeline.html` | Đặng Phương Trang | `feature/student-timeline` |
| Sơ đồ nhân quả học sinh | `student-causality.html` | Đặng Phương Trang | `feature/student-causality` |
| Quiz học sinh | `student-quiz.html` | Đặng Phương Trang | `feature/student-quiz` |
| Nộp bài học sinh | `student-submission.html` | Đặng Phương Trang | `feature/student-submission` |
| Dashboard giáo viên | `teacher-dashboard.html` | Trần Thanh Huyền | `feature/teacher-dashboard` |
| Quản lý sự kiện | `teacher-event-manage.html` | Trần Thanh Huyền | `feature/teacher-events` |
| Dựng trục thời gian | `teacher-timeline-build.html` | Trần Thanh Huyền | `feature/teacher-timeline` |
| Dựng sơ đồ nhân quả | `teacher-causality-build.html` | Trần Thanh Huyền | `feature/teacher-causality` |
| Giao & chấm bài | `teacher-assignment.html` | Trần Thanh Huyền | `feature/teacher-assignment` |
| Dashboard quản trị | `admin-dashboard.html` | Phan Lê Thục Anh | `feature/admin-dashboard` |
| Quản lý người dùng | `admin-user-management.html` | Phan Lê Thục Anh | `feature/admin-users` |
| Cấu hình nội dung | `admin-config.html` | Phan Lê Thục Anh | `feature/admin-config` |

## 2. Màn hình dùng chung

| Màn hình | File | Người dựng | Người review |
| --- | --- | --- | --- |
| Đăng nhập | `login.html` | Đặng Phương Trang | Phan Lê Thục Anh |
| Quên mật khẩu | `forgot-password.html` | Đặng Phương Trang | Phan Lê Thục Anh |
| Hồ sơ cá nhân | `profile.html` | Phan Lê Thục Anh | Đặng Phương Trang |
| Cài đặt | `settings.html` | Phan Lê Thục Anh | Đặng Phương Trang |
| Thông báo | `notifications.html` | Phan Lê Thục Anh | Trần Thanh Huyền |
| Chi tiết sự kiện | `event.html` | Đặng Phương Trang | Trần Thanh Huyền |
| Lỗi 403 | `403.html` | Phan Lê Thục Anh | Trần Thanh Huyền |
| Lỗi 404 | `404.html` | Phan Lê Thục Anh | Trần Thanh Huyền |

## 3. Trách nhiệm chéo

| Thành viên | Sở hữu JS | Review PR | Hồ sơ |
| --- | --- | --- | --- |
| SV1 | `site/js/modules/visitor.js`, `site/js/modules/student.js`, `site/js/modules/account.js` | Màn hình GV | Báo cáo Mốc 1 (đề án, screen-list) |
| SV2 | `site/js/modules/teacher.js`, `shared/api.js` | Màn hình Admin | Báo cáo Mốc 2, `docs/api.md` |
| SV3 | `site/js/modules/admin.js`, `site/js/main.js`, `site/css/*` | Màn hình Khách/HS | Báo cáo Mốc 3, `docs/stack-adaptation.md`, QA |

## 4. Nhánh Git & commit

- Nhánh bền: `main` (bản ổn định), `dev` (tích hợp).
- Nhánh tạm: `feature/<màn-hình>` cho từng màn hình ở bảng trên.
- Commit theo Conventional Commits: `feat(scope): mô tả`, `fix(scope): ...`, `docs: ...`, `style: ...`, `test: ...`, `chore: ...`.
- Mỗi thành viên **bắt buộc** có commit chạm vào file JS thuộc quyền sở hữu (yêu cầu Mốc 3).
- Quy trình hợp nhất: `feature/* → dev` qua Pull Request, review chéo, sau đó `dev → main` ở cuối mốc.
