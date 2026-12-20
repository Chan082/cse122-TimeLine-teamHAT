Bảng kiểm kê màn hình theo người
Tổng cộng 31 màn hình. Dự án là SPA dùng router hash nên cột “Tệp” của mẫu được thay bằng route và hàm view; CRUD ghi theo dữ liệu mà màn hình đó thực sự thao tác.
SV1 – Khách + Học sinh (10 màn hình)
#	Vai trò	Mục tiêu	Màn hình	Route · hàm view (tệp trong js/)	CRUD
1	Khách	Giới thiệu khóa Lịch sử, giai đoạn nổi bật	Trang chủ Khách	#/ · viewHome (views.public.js)	R
2	Khách, HS	Khách xem vài bài xem thử; HS học sách đúng khối lớp mình, đánh dấu đã học (+25 EXP)	Thư viện và Bài học	#/library/<khối> · viewLibrary, setupReadProgress (views.shared.js)	R/U
3	Khách	Tạo tài khoản học sinh/giáo viên bằng mã lớp	Đăng ký	#/register · viewRegister (views.public.js)	C
4	Khách	Vào hệ thống bằng email hoặc ID 6 số	Đăng nhập	#/login · viewLogin (views.public.js)	R
5	Học sinh	Nắm tiến độ, EXP, cấp độ	Tổng quan học sinh	#/overview · viewOverview (views.shared.js)	R
6	Học sinh	Ghi chú và vẽ mindmap cá nhân khi học	Sổ tay học tập	trong bài học · notebookPanel (views.shared.js)	C/R/U/D
7	Học sinh	Quan sát tranh, trả lời câu hỏi tại điểm nóng	Tranh tương tác	#/paintings/... · viewPaintings (views.paintings.js)	C/R
8	Học sinh	Ôn tập bằng quiz trắc nghiệm	Quiz ôn tập	#/quiz · viewQuiz (views.shared.js), quizgen.js	C/R
9	Học sinh	Làm bài tự luận, nộp, xem điểm và nhận xét	Bài tập của tôi	#/tasks · viewTasks (views.shared.js)	C/R/D (bài đã chấm không xóa được)
10	Học sinh	Xem hồ sơ, huy hiệu, lớp	Hồ sơ và huy hiệu	#/profile · viewProfile (views.shared.js), gamify.js	R/U
SV2 – Giáo viên (11 màn hình)
#	Vai trò	Mục tiêu	Màn hình	Route · hàm view (tệp trong js/)	CRUD
11	Giáo viên	Tổng quan lớp, bài chờ chấm, hoạt động	Tổng quan giáo viên	#/teacher · viewTeacherHome (views.teacher.js)	R
12	Giáo viên	Xem các lớp phụ trách, mã lớp	Lớp học	#/teacher/classes · viewTeacherClasses	R
13	Giáo viên	Xem 45 học sinh: ai nộp, chưa nộp, quá hạn; điểm quiz và tự luận	Chi tiết lớp	#/teacher/class/<id> · viewTeacherClass, openStudentProfile	R
14	Giáo viên	Giao bài, đặt hạn, chấm điểm, nhận xét, trả bài	Giao và chấm bài	#/teacher/assignments · viewTeacherAssignments, openGrade	C/R/U/D
15	Giáo viên	Chọn mốc sự kiện để dựng trục thời gian cho lớp	Dựng trục thời gian	#/teacher/flow/<khối> · viewTeacherFlow	C/R/U/D
16	Giáo viên	Xem mindmap học sinh nộp	Mindmap học sinh	#/teacher/mindmaps · viewTeacherMindmaps	R
17	Giáo viên	Đăng, sửa, xóa tư liệu và nhân vật; duyệt bài học sinh; xem huy hiệu	Quản lý nội dung	#/manage/{docs,figures,review,topics,badges} · viewManage (views.manage.js)	C/R/U/D
18	GV, HS	GV tạo topic cho lớp; HS đọc và gửi ý kiến	Thảo luận	#/topics, #/topics/<id> · viewTopics (views.topics.js)	C/R/U/D
19	Giáo viên	Soạn bài học, tranh tương tác, thay ảnh	Trình soạn bài học và tranh	openLessonEditor (views.lesson-editor.js), openPaintingEditor (views.painting-editor.js)	C/R/U/D
20	HS, GV	Xem video tư liệu; GV thêm/sửa video	Video tư liệu	#/videos · viewVideos, openVideoEditor (views.extra.js)	C/R/U/D
21	HS, GV	Chơi flashcard và kéo thả mốc thời gian; GV tạo bộ thẻ	Minigame	#/games, #/timeline-game · viewGames, openSetEditor (views.extra.js), viewTimelineGame (views.timelinegame.js)	C/R/U/D
SV3 – Quản trị + Khám phá nội dung (10 màn hình)
#	Vai trò	Mục tiêu	Màn hình	Route · hàm view (tệp trong js/)	CRUD
22	Quản trị	Xem số người dùng, nội dung, hoạt động	Dashboard Admin	#/admin · viewAdminHome (views.admin.js)	R
23	Quản trị	Tạo, vô hiệu hóa tài khoản, gán vai trò, lớp	Quản lý tài khoản	#/admin/users · viewAdminUsers	C/R/U/D
24	Quản trị	Tạo lớp, mã lớp, gán giáo viên	Lớp và mã lớp	#/admin/classes · viewAdminClasses	C/R/U/D
25	Quản trị	Xem nội dung (chỉ xem); chọn bài học xem thử cho khách; đặt lại dữ liệu mẫu	Nội dung	#/admin/content · viewAdminContent	R/U
26	Quản trị	Theo dõi nhật ký hệ thống	Nhật ký	#/admin/logs · viewAdminLogs	R
27	Nhiều vai trò	Điểm vào mục “Khác”	Khác (hub)	#/more · viewMore (views.more.js)	R
28	Nhiều vai trò	Xem tư liệu theo thời kỳ; HS gửi bài, GV duyệt	Tư liệu lịch sử	#/more/documents · viewDocuments, openArticleEditor	C/R/U/D
29	Nhiều vai trò	Xem hồ sơ nhân vật (tổng quan, mindmap, câu chuyện, video)	Nhân vật lịch sử	#/more/figures · viewFigures, openFigure	R (GV: C/U/D)
30	Khách, HS, GV	Đối chiếu sự kiện Việt Nam – Thế giới trên một trục năm; GV thêm/sửa mốc	Dòng thời gian	#/timeline/<năm> · viewTimeline, openTlEditor	R (GV: C/U/D)
31	HS, GV, QTV	Xem bảng phân quyền và hướng dẫn sử dụng	Hướng dẫn	#/guide · viewGuide (views.guide.js), perm.js MATRIX	R
Màn hình dùng chung
Trong 9 màn hình dùng chung của mẫu, dự án đã có 4 (trang chủ, đăng nhập, đăng ký, hồ sơ). Khi truy cập sai quyền, router chuyển về trang phù hợp kèm thông báo; đường dẫn lạ thì về trang chủ, nên chưa có trang 403/404 riêng.
Màn hình trong mẫu	Hiện trạng trong dự án	Phụ trách
index	Đã có: Trang chủ #/ (màn 1)	SV1
login	Đã có: #/login (màn 4)	SV1
register	Đã có: #/register (màn 3)	SV1
profile	Đã có: #/profile dùng cho cả 3 vai trò (màn 10); mỗi người tự kiểm tra phần hiển thị của vai trò mình	SV1
forgot-password	Chưa có. Đề xuất #/forgot cùng nhóm xác thực với đăng nhập	SV1
notifications	Chưa có. Đề xuất gom thông báo hạn nộp, bài đã chấm, topic mới	SV2
403, 404	Chưa có trang riêng; logic chặn quyền nằm trong GUARD của app.js	SV2
settings	Chưa có (nút sáng/tối ở góc phải header). Đề xuất gộp năm học, điểm đạt, mã kích hoạt giáo viên trong state.settings	SV3
Nếu giảng viên không bắt buộc 5 màn chưa có, có thể bỏ qua và ghi “ngoài phạm vi” trong README.
Tệp dùng chung chia theo người
Phần dùng chung được giao cho một người giữ, người khác muốn sửa thì sửa trên nhánh của mình và báo chủ tệp trước khi mở PR, để tránh xung đột ở store.js, style.css và app.js.
Nhóm tệp	SV1	SV2	SV3
Khung và tiện ích	ui.js (modal, toast, card, badge)	app.js (router, menu, GUARD), perm.js (phân quyền), art.js (tranh SVG)	index.html, README.md, package.json (npm run check)
store.js theo mục	store.student.js: Xác thực, Tiến độ, Quiz, Quiz theo bài, Sổ tay, Tranh và quiz tranh, Bài xem thử cho khách	store.teacher.js: Lớp học, Bài tập, Công bố, Nội dung ẩn, GV biên soạn bài, Trò chơi, Topic thảo luận	store.core.js (Lưu trữ, Truy vấn), store.content.js (Trục thời gian, Tư liệu nhân vật và video, Tư liệu lịch sử, Dòng thời gian VN–Thế giới, Liên kết bài–nhân vật–tư liệu), store.api.js
Dữ liệu mẫu trong store.js	Chưa tách: nằm trong store.core.js (SV3 giữ)	Chưa tách: sửa assignments, submissions, games trong store.core.js trên nhánh riêng và báo SV3	Toàn bộ seed() trong store.core.js (users, classes, materials, settings và dữ liệu mẫu của hai bạn kia)
Nội dung data*.js	data10.js, data12.js (Bài học khối 10 và 12)	data11.js (Bài học khối 11)	data.more.js (thời kỳ, tư liệu, nhân vật, dòng lịch sử), data.extra.js (tiểu sử, mốc mới)
gamify.js, quizgen.js	Cả hai (EXP, huy hiệu, quiz tự sinh)		
css/style.css theo mục	Hero, Milestones, Library, Quiz, Auth, Tổng quan HS, Hồ sơ, Sổ tay, Tranh tương tác, Bài học và thanh EXP	Tables, Stats, danh sách học sinh trong lớp, Dòng chảy GV, Flashcard, Vòng quay, Kệ sách/Video, Trò chơi mốc thời gian	Token màu, Layout, Header, Buttons, Cards, Forms, Modal, Toast, Responsive, Quản trị, Khác (thời kỳ, thẻ bài viết, nhân vật), Dòng lịch sử, Bảng phân quyền, sửa tương phản nền tối
Quy ước để ít xung đột: khi thêm CSS mới, ghi thêm vào cuối style.css dưới comment /* ==== SVx: tên màn hình ==== */ thay vì chèn giữa tệp.
Điểm giao nhau và nhánh Git
Bảy luồng dữ liệu đi xuyên qua nhiều người; cần thống nhất cấu trúc dữ liệu trong store.js trước khi mỗi người viết tiếp.
Luồng	Bên tạo dữ liệu	Bên dùng	Cần thống nhất
Giao bài, nộp bài, chấm bài	SV2 (màn 14)	SV1 (màn 9)	Trường status (pending, graded, returned), late, score, feedback
Tài khoản, lớp, mã lớp	SV3 (màn 23, 24)	SV1 (màn 3 đăng ký), SV2 (màn 12)	classId, code, grades, trạng thái tài khoản
Mốc dòng thời gian	SV3 (màn 30)	SV2 (màn 15 dựng trục cho lớp), SV1 (màn 2 mở bài liên quan)	eventId gắn với lessonId, năm (parseYear)
Topic thảo luận	SV2 (màn 18)	SV1 (huy hiệu, EXP phản hồi)	topicPosts, classIds được giao
Tư liệu do học sinh gửi	SV3 (màn 28, học sinh gửi)	SV2 (màn 17, duyệt), SV1 (EXP khi được duyệt)	status pending/approved/rejected, authorId
Bài học, tranh, quiz	SV2 (màn 19 soạn)	SV1 (màn 2, 7, 8 hiển thị)	Cấu trúc lesson, paintings, lessonQuiz
EXP và huy hiệu	SV1 (gamify.js)	SV2 (xem trong hồ sơ học sinh), SV3 (xem)	Hàm stats(userId) đọc dữ liệu của cả 3 người
dòng chảy hiển thị tư liệu & video của mốc đang xem**, kèm nút thêm cho giáo viên và liên kết tới mục Khác.
