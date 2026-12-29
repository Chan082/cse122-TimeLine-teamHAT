# Báo cáo sử dụng công cụ AI trong dự án TimeLine

> Đề tài **BTL-09 — TimeLine: Hệ thống hỗ trợ giảng dạy và học tập môn Lịch sử** (nhóm `cse122-timeline-teamHAT`). Báo cáo kết hợp giữa **bảng tổng hợp prompt của nhóm (`Prompt.docx`)** và **đối chiếu thực tế mã nguồn Mốc 1, Mốc 2, Mốc 3**, nhằm vừa giữ nguyên prompt gốc, vừa phản ánh đúng mức độ sử dụng AI và trách nhiệm của nhóm.

## 1. Giới thiệu

TimeLine là website hỗ trợ học tập môn Lịch sử, tập trung vào nội dung lịch sử Việt Nam và thế giới dành cho học sinh trung học phổ thông. Trong quá trình xây dựng dự án, nhóm sử dụng bốn công cụ AI để hỗ trợ lên ý tưởng giao diện, bổ sung chức năng, xác định quyền của từng nhóm người dùng và định hướng triển khai theo mốc tiến độ.

AI được sử dụng như **công cụ hỗ trợ**. Nhóm vẫn cần xem xét, chọn lọc, chỉnh sửa, kiểm thử và chịu trách nhiệm với kết quả cuối cùng để phù hợp với yêu cầu môn học và phạm vi dự án. Tài liệu prompt ghi lại những gì nhóm đã **yêu cầu** AI, không phải nhật ký đầy đủ từng dòng mã do AI tạo ra; vì vậy báo cáo phân biệt rõ giữa *đề xuất của AI*, *phần đã triển khai trong sản phẩm* và *phần nhóm tự điều chỉnh/chưa hoàn thiện*.

## 2. Các công cụ AI đã sử dụng

| Công cụ | Vai trò hỗ trợ | Phạm vi / giai đoạn |
|---|---|---|
| **1/ Figma AI (Figma Make)** | Tạo và chỉnh sửa các frame giao diện ban đầu theo từng vai trò; điều chỉnh màu sắc, hình minh họa, nút sáng/tối | 13 frame: 3 Khách + 5 Học sinh + 5 Giáo viên; Mốc 1 → Mốc 2 |
| **2/ Claude** | Đề xuất/điều chỉnh cách tổ chức nội dung, phân quyền 4 vai trò, header menu, dữ liệu bài/lớp, tương phản sáng–tối và liên kết dòng thời gian – bài học – nhân quả | Mốc 2 → Mốc 3 |
| **3/ Bolt** | Làm rõ cấu trúc thư viện 3 sách, chức năng học tập, tương tác và mã lớp/định danh | Mốc 2 → Mốc 3 |
| **4/ Qoder** | Định hướng triển khai theo yêu cầu tổng quan, mốc tiến độ và giữ nguyên giao diện Figma | Mốc 1 → Mốc 3 |

- **Mức độ**: AI hỗ trợ gợi ý ý tưởng, khung giao diện, bản nháp mã nguồn và cấu trúc tài liệu; mọi quyết định cuối thuộc nhóm.
- **Nội dung lịch sử**: dữ liệu mẫu do nhóm biên soạn/đối chiếu với SGK Lịch sử 10, 11, 12 và nguồn công khai; AI không được xem là nguồn học thuật cuối cùng.

---

## 3. Prompt chính

Dưới đây là nguyên văn bốn prompt được lưu trong tài liệu tổng hợp của nhóm (chỉ tách đoạn cho dễ đọc, không sửa chữ); phần này giữ nguyên văn để làm căn cứ kiểm chứng.

### 3.1. Prompt 1 — Figma (Figma Make)

> **1/Figma**
>
> Là một sinh viên làm bài tập lớn môn Phát triển web, cần xây dựng một hệ thống hỗ trợ và giảng dạy môn Lịch sử. Hãy tạo 3 frame để tôi chỉnh sửa. Đối tượng xem: Khách. 1, Giao diện trang chủ: tương tự như hình ảnh đính kèm. Yêu cầu trực quan: có trục thời gian sự kiện lịch sử tiêu biểu (di chuột lướt qua mốc thời gian, sẽ hiện một hình ảnh, kèm tên sự kiện, có nút xem thêm. Khi bấm vào xem thêm, sẽ chuyển đến trang chi tiết của sự kiện gồm tên sự kiện, thời gian, địa điểm, bối cảnh lịch sử, diễn biến, kết quả). 2, Giao diện Preview trục thời gian: Yêu cầu trực quan: tên sự kiện, thời gian, địa điểm, bối cảnh lịch sử, diễn biến, kết quả, có thể thêm hình ảnh/video về sự kiện lịch sử đó, đề xuất tìm hiểu thêm những sự kiện lịch sử có liên quan đến sự kiện này (có nút để chuyến sang sự kiện đó khi ấn chọn). 3, Giao diện Đăng ký/Đăng nhập: tạo tài khoản học sinh/giáo viên. Yêu cầu trực quan: Khung đăng ký bao gồm Tên tài khoản, Mật khẩu, Mật khẩu đã nhập (xác nhận lại mật khẩu), Email, Nếu có tài khoản? Đăng nhập. Khung đăng nhập bao gồm Tên tài khoản, Mật khẩu, Nếu chưa có tài khoản? Đăng ký, Quên mật khẩu
>
> Chỉnh sửa: Nội dung web là kiến thức lịch sử cấp trung học phổ thông, bao gồm lịch sử thế giới và lịch sử Việt Nam.
>
> Hình ảnh minh họa sự kiện lịch sử chọn lại cho phù hợp với sự kiện đó
>
> Bổ sung thêm nút chọn giao diện sáng/tối
>
> Giữ nguyên những màu sắc, thiết kế như trang giao diện của khách. Hãy tiếp tục tạo 5 frame để tôi chỉnh sửa, tách riêng với 3 frame trên. Đối tượng xem: Học sinh. 1, Giao diện dashboard: theo dõi sự kiện đã học, điểm quiz. Yêu cầu trực quan: Danh sách các bài học, Tiến trình học (tên nội dung đã học, phần trăm đã học, thời gian học, trạng thái làm bài quiz, điểm quiz). 2, Giao diện trục thời gian: duyệt trục thời gian tương tác xem chi tiết sự kiện. Yêu cầu trực quan: trục thời gian nằm ngang, (di chuột lướt qua mốc thời gian, sẽ hiện một hình ảnh, kèm tên sự kiện, có nút xem thêm. Khi bấm vào xem thêm, sẽ chuyển đến trang chi tiết của sự kiện gồm tên sự kiện, thời gian, địa điểm, bối cảnh lịch sử, diễn biến, kết quả). Sắp xếp sự kiện theo trình tự thời gian trực quan, thấy tính tuần tự và bước nhảy giữa các thời kỳ. 3, Giao diện sơ đồ nhân quả: xem sơ đồ nhân quả, phóng to, truy vết chuỗi. Yêu cầu trực quan: Làm rõ mối liên hệ logic thay vì học thuộc mốc rời rạc, giúp hiểu "vì sao" diễn biến xảy ra. 4, Giao diện quiz ôn tập: trả lời trắc nghiệm sự kiện, xem giải thích. Yêu cầu trực quan: nằm cuối các bài học, khoảng 10 câu quiz, đạt 7/10 thì được mở bài học tiếp theo. Giới hạn tối đa được làm bài 5 lần, nếu đạt yêu cầu thì khóa làm bài. 5, Giao diện nộp bài: Làm bài tự luận, nộp, xem điểm/phản hồi. Yêu cầu trực quan: có đề bài, deadline cần hoàn thành, thời gian nộp bài, nút nộp bài, Giới hạn tối đa được nộp bài và chỉnh sửa 3 lần
>
> Giữ nguyên phần đã có, tạo thêm 5 frame cho người dùng có vai trò giáo viên. Yêu cầu
>
> - Dash board:Một giáo viên có nhiều lớp học, nên mỗi lớp sẽ có 1 dashboard riêng tương ứng với tiến trình học của từng học sinh mỗi lớp, phân loại theo từng lớp. Thêm 1 dashboard chung cho tiến trình học của tất cả sinh viên
> - Quản lý sự kiện: Hiện thanh tác vụ để chỉnh sửa, thêm/xóa,... cho mọi phần trong nội dung bài học (quiz, bài giảng,...)

### 3.2. Prompt 2 — Claude

> **2/ Claude**
>
> Claude Tôi muốn phần (tư liệu lịch sử + Nhân vật lịch sử ) ở trong phần khác, Tư liệu lịch sử khi bấm vào sẽ hiện các thời kỳ lịch sử, khi bấm vào sẽ hiện các sự kiện theo thẻ như ảnh 3 (do giáo viên tải lên, học sinh có nút tải lên nhưng phải qua giáo viên kiểm tra và đồng ý), nhân vật lịch sử và dòng lịch sử, bài học trên phần ghi chú và mindmap có nút dẫn đến năm trong bài đó trên dòng thời gian. Phân rõ quyền giữa học sinh/giáo viên/người xem khi chưa đăng nhập đăng ký/ quản trị viên, Header menu hiển thị tên người dùng + vai trò (ví dụ “Giáo viên”). * Các mục: Hồ sơ cá nhân, Hướng dẫn sử dụng, đường kẻ, Đăng xuất (màu đỏ).    * Bấm avatar/tên để mở/đóng; bấm ngoài để đóng; chọn mục sẽ đóng menu. Học sinh chỉ có thể xem sách lớp của bản thân (VD lớp 10A1 chỉ được xem sách lớp 10 ,lớp 11 chỉ được xem lớp 11, lớp 12 chỉ được xem lớp 12), để dữ liệu của học sinh đa dạng (còn mấy ngày hết hạn, đã hoàn thành, đã nộp, nhận xét giáo viên) ,những bài đã nộp và chấm thì học sinh chỉ được xem nhận xét của giáo viên không được xóa ,dữ liệu của giáo viên ngoài quyền hiện tại để đa dạng nhiều trường hợp còn thêm gồm ( ai đã nộp bài, mỗi lớp có tầm 45 học sinh, ai quá hạn chưa nộp, xem điểm các bài quiz và bài tự luận của học sinh đã làm/chấm), giáo viên thêm phần khác trên menu (phần này sẽ để giáo viên đăng tải và sửa/xóa/thêm các tư liệu lịch sử và nhân vật lịch sử, duyệt các bài đăng của học sinh, tạo các topic thảo luận (chỉ các lớp được giao mới nhìn thấy) để chuẩn bị trước bài, có hệ thống huy hiệu,thành tích khi học sinh đọc nhiều, thảo luận tích cực, nộp bài đầy đủ (giáo viên có thể xem các huy hiệu đó khi bấm vào hồ sơ học sinh đó), mỗi bài trong thư viện lớp học sẽ có nội dung giống trên ảnh và tóm tắt ý chính bài học (năm + sự kiện), có dòng chữ nhỏ ở dưới ghi " Học sinh mở SGK để xem tư liệu, hình và hoạt động.", trò chơi để ở phần khác. Khi muốn xóa cái gì cần hỏi lại ý kiến. Người chưa đăng nhập chỉ có thể xem phần (các các mục tư liệu lịch sử/nhân vật lịch sử đã có bản demo không phải do giáo viên tải lên) , phần dòng thời gian không nằm ở phần khác mà thay thế cho phần dòng thời gian trên mục menu.
>
> Phần khác chỉ có (tư liệu lịch sử, nhân vật lịch sử, video tư liệu, minigame (flashcard, kéo thả mốc thời gian)), tranh tương tác thay cho phần quizz cuối các bài và chỉ có thể vào thông qua nút bấm cuối bài, phần tư liệu lịch sử xóa các nút dẫn (tư liệu lịch sử, nhân vật lịch sử, dòng lịch sử) chỉ để lại nút dẫn (khác), Quản trị viên không có quyền duyệt và đăng tư liệu,bài học như giáo viên mà chỉ có thể xem số ít bài học do quản trị viên đăng tải và trải nghiệm một số trong phần khác và dòng lịch sử chứ không thể xem chi tiết, nhiều ứng dụng và quyền như học sinh và giáo viên
>
> Dòng thời gian giáo viên có quyền sửa/thêm/xóa (có tất cả sự kiện của thế giới và việt nam) đặt cạnh nhau để nhin tổng quan (không có của trung quốc), có thể bấm vào mốc trong dòng thời gian đó để dẫn đến bài học, dưới bài học phần tìm hiểu có thêm nhân vật lịch sử, tư liệu lịch sử liên quan dẫn đến trang nhân vật lịch sử, các tư liệu , phần liên hệ nhân quả nếu có liên quan đến bài khác thì khi bấm vào đó sẽ dẫn đến bài khác, khi thay đổi sáng/tối phải đổi màu các chữ và hình xung quanh để tạo sự tương phản giữa nền và chữ. phần nhân vật lịch sử khi bấm vào sẽ phóng to và có tiểu sử. Làm quiz có giải thích (đã gộp trong tranh)

### 3.3. Prompt 3 — Bolt

> **3/ Bolt**
>
> Hãy tách phần thư viện bài học giữa trang khách và học sinh, phân rõ giới hạn giữa 4 vai trò khi đăng nhập/đăng ký, gộp trục thời gian và sơ đồ nhân quả để học sinh hiểu rõ hơn, thêm thư viện bài học là nội dung 3 sách lịch sử 10 11 12 có đầy đủ diễn biến, kết quả, địa điểm, phần giáo viên có thể dựng cả 3 (thư viện bài học chỉ theo lớp (VD lớp 10A2 chỉ có nội dung sách lớp 10, lớp 11A7 chỉ có nội dung sách lớp 11), trục thời gian, sơ đồ nhân quả, giáo viên thêm phần tạo lớp học và có mã lớp gửi cho bên học sinh ( có phần vào lớp), cả 2 bên giáo viên và học sinh có mã định danh riêng để thuận tiện cho quản trị viên quản lý
>
> Học sinh có thể take note và tự tạo mindmap của bản thân dưới bài học đó, quiz sẽ được cho vào các trận đánh được tạo bằng 3D diễn tả lại bài học hoặc tạo tranh và chèn các câu quiz vào để học sinh nhớ hơn. Phần tư liệu sẽ có những thông tin thú vị về các nhân vật lịch sử gắn với cột mốc và bài học nào, các thẻ sách có hình (và tên bên cạnh) khi bấm vào sẽ có video về các sự kiện đó. Sẽ có thêm 1 phần game trải nghiệm để học sinh chơi và hiểu rõ hơn dòng thời gian. Giáo viên có thể thêm các tư liệu lịch sử (như đường dẫn, sách, quiz, tranh hoặc video 3D và các câu quiz).

### 3.4. Prompt 4 — Qoder

> **4/ Qorder**
>
> - Tài nguyên dự án (gồm folder giao diện web được thiết kế trên figma make mà bạn vừa đọc và thêm 2 file sau): + file yêu cầu tổng quan (đang được đính kèm) + file mốc tiến độ và báo cáo định kỳ (đang được đính kèm) - Đầu ra cuối toàn bộ dự án: 1 website hoạt động hoàn hảo và chuyên nghiệp - Yêu cầu: + Giữ nguyên giao diện trên figma, không thay đổi + Cung cấp đầu ra hợp lý cho từng mốc để có thể nộp bài khoa học + Hiện giờ, cần đạt yêu cầu tới mốc 3 (tức mốc 1,2,3 đều phải hoàn thiện chỉnh chu, mốc 4 sẽ được bổ sung sau).

---

## 4. Những phần AI hỗ trợ tạo hoặc đề xuất (đối chiếu với sản phẩm)

Bảng dưới đây **đối chiếu nội dung các prompt với nơi tương ứng trong mã nguồn hiện có**, nhằm cho thấy yêu cầu nào đã được hiện thực hóa. 

| Công cụ | Nhóm yêu cầu | Nội dung AI hỗ trợ tạo/đề xuất | Vị trí tương ứng trong dự án |
|---|---|---|---|
| **Figma Make** | 13 frame cho 3 vai trò + chỉnh sửa | Ý tưởng bố cục và phong cách màu sắc, trục thời gian ngang, thẻ sự kiện, form đăng ký/đăng nhập, dashboard HS/GV, thanh tác vụ quản lý, nút sáng/tối, ảnh minh họa | `index.html`, `pages/*.html` (15 màn), `css/style.css` + 25 tệp `@import`, `css/p21-sv3-tuongphan-nentoi.css`, `assets/dien-bien-phu.png`, `design/figma-link.txt` |
| **Figma Make** | 4 trạng thái & responsive | Khung Rỗng / Đang tải / Thành công / Lỗi, bố cục desktop–mobile | `css/p23-sv1-trang-thai.css`, `css/responsive.css`, `pages/_sv1-wrapper.css` (bản SV1) |
| **Claude** | Phân quyền & header menu | Ma trận quyền Khách/HS/GV/QTV; sách theo khối lớp; duyệt bài; menu tên + vai trò (Hồ sơ cá nhân, Hướng dẫn, Đăng xuất đỏ, mở/đóng) | `js/core/perm.js`, `js/main.js` (`data-user-menu-toggle`), `pages/*.html`, `js/modules/content/views.guide.js` |
| **Claude** | Mục "Khác" & duyệt đóng góp | Gom tư liệu, nhân vật, video, minigame; bỏ nút dẫn cũ; HS gửi bài chờ GV duyệt; khách chỉ xem bản demo | `js/modules/content/views.more.js`, `js/modules/teacher/contrib.js`, `js/modules/teacher/views.extra.js`, `js/modules/teacher/store.teacher.js`, `js/data/data.more.js` |
| **Claude** | Dữ liệu bài/lớp, thảo luận, huy hiệu | Hạn nộp/đã nộp/nhận xét GV; danh sách nộp & quá hạn, điểm quiz/tự luận; topic theo lớp; huy hiệu; xóa hỏi lại | `js/modules/student/store.student.js`, `js/modules/teacher/store.teacher.js`, `js/modules/teacher/views.teacher.js`, `js/modules/teacher/views.topics.js`, `js/modules/teacher/grants.js`, `js/modules/student/gamify.js`, `data/db.json` |
| **Claude** | Liên kết & tương phản | Mốc timeline → bài học; ghi chú/mindmap → năm; nhân quả → bài khác; nhân vật phóng to có tiểu sử; quiz giải thích trong tranh; đổi màu khi sáng/tối | `js/modules/content/causal.js`, `js/modules/student/views.shared.js`, `js/modules/teacher/views.manage.js`, `js/core/art.js`, `js/core/quizgen.js` |
| **Bolt** | Thư viện 3 sách 10/11/12 | Nội dung 59 bài (diễn biến, kết quả, địa điểm), tóm tắt năm + sự kiện, dòng "Học sinh mở SGK…"; giới hạn khối lớp | `js/data/data10.js`, `js/data/data11.js`, `js/data/data12.js`, `js/modules/student/views.shared.js`, `js/modules/teacher/views.lesson-editor.js` |
| **Bolt** | Gộp timeline + nhân quả, cá nhân hóa | Trục Thế giới/Việt Nam đặt cạnh nhau, liên hệ nhân quả, take note & mindmap, mã lớp & ID 6 số cho HS/GV | `js/modules/content/causal.js`, `js/modules/auth/account.js`, `js/modules/admin/views.admin.js`, `js/modules/core/store.core.js` |
| **Bolt** | Tranh tương tác, game, tư liệu | Tranh hotspot gắn quiz + giải thích (thay trận 3D), game dòng thời gian, thẻ sách/nhân vật gắn mốc, GV thêm tài nguyên | `js/modules/student/views.paintings.js`, `js/modules/teacher/views.painting-editor.js`, `js/modules/teacher/views.timelinegame.js`, `js/modules/teacher/views.extra.js` |
| **Qoder** | Đóng gói mốc & giữ giao diện | Định hướng tổ chức đầu ra Mốc 1/2/3, giữ thiết kế Figma, hoàn thiện tài liệu nộp & tầng dữ liệu | `README.md`, `docs/*.md`, `design/figma-link.txt`, `js/api.js`, `js/api.supabase.js`, `server.js`, `supabase/*.sql`, `tools/check.js`, `screenshots/*.jpg` |

## 5. Những nội dung nhóm tự xem xét, chỉnh sửa và chưa hoàn thiện

Nhóm không dùng nguyên trạng mọi kết quả do AI đề xuất. Khi đưa vào dự án, nhóm đã và cần đối chiếu các nội dung sau:

**Các chỉnh sửa/thông tin đã xác định trong quá trình triển khai:**
- **Chốt phạm vi MVP**: thay trận đánh 3D bằng **tranh tương tác gắn quiz có giải thích** + minigame (flashcard, kéo thả mốc thời gian); dòng thời gian chỉ gồm sự kiện **Thế giới & Việt Nam**, không đưa Trung Quốc; chọn lại ảnh minh họa cho đúng sự kiện.
- **Sửa lỗi kỹ thuật & giao diện**: sửa lỗi cú pháp dư ký tự đóng mảng trong `js/store.js` của bản web tĩnh (từng gây trắng trang); chỉnh popup menu avatar/tên đóng khi bấm ngoài/chọn mục; chỉnh tương phản chế độ sáng/tối; rà responsive và 4 trạng thái.
- **Chuẩn hóa phân quyền**: đối chiếu từng mục `js/core/perm.js` với prompt; chốt "khách chỉ xem bản demo đã duyệt", "QTV không đăng/duyệt", "HS chỉ xem đúng khối lớp", "bài đã chấm chỉ xem nhận xét, không xóa", "xóa đều hỏi xác nhận".
- **Rà nội dung lịch sử & tài liệu**: kiểm tra chính tả tiếng Việt, niên đại, địa điểm, tên sự kiện/nhân vật đối chiếu SGK 10/11/12; kiểm tra README (đường dẫn ảnh chụp, lệnh chạy, tài khoản demo), gom 16 ảnh giao diện thật vào `screenshots/` cạnh `README.md`.
- **Điền thông tin thật & quy ước Git**: bổ sung `teamHAT`, họ tên/MSSV/GitHub SV1–SV3, link Figma mở quyền xem; nhánh `feature/...`, commit Conventional Commits, PR có mô tả/ảnh và review.

**Đối chiếu chung cần duy trì:**
- Giao diện triển khai bám sát thiết kế Figma đã thống nhất; tên chức năng, bố trí menu và luồng thao tác nhất quán giữa các trang.
- Quyền của khách, học sinh, giáo viên, quản trị viên không chồng chéo; nội dung lịch sử đúng chương trình học, niên đại, địa điểm và thuật ngữ.
- Quy tắc làm quiz, mở bài, nộp/sửa bài thống nhất giữa giao diện và xử lý dữ liệu; chức năng nào vượt quá thời gian/năng lực thì cân nhắc đưa vào mốc sau thay vì mô tả như đã hoàn thành.

**Điểm chưa đáp ứng cần ghi nhận trung thực:** prompt Figma yêu cầu *quiz ~10 câu, đạt 7/10 mở bài tiếp, tối đa 5 lượt làm; nộp/sửa bài tối đa 3 lần*. Mốc 3 hiện lưu lượt làm, điểm cao nhất, trạng thái nộp/chấm và mở bài theo tiến độ nhưng **chưa khóa cứng theo đúng ngưỡng 7/10 – 5 lượt – 3 lần**; nhóm ghi nhận đây là định hướng cần xem xét thêm.


## 6. Cách nhóm kiểm tra và đánh giá kết quả

Để hạn chế sai sót, nhóm kiểm tra theo **7 tiêu chí** và **kịch bản lặp lại được** dưới đây. Chỉ ghi nhận một chức năng là "đã kiểm tra" sau khi thực sự chạy thử và có kết quả tương ứng.

### 6.1. Tiêu chí kiểm tra

1. **Đối chiếu yêu cầu**: so sánh giao diện/chức năng với đề bài, file yêu cầu tổng quan và mốc tiến độ.
2. **Đối chiếu thiết kế**: mở trang triển khai, so với frame Figma tương ứng (bố cục, màu sắc, thành phần, responsive); đối chiếu `screenshots/`.
3. **Kiểm tra nội dung lịch sử**: sự kiện, niên đại, nhân vật, địa điểm, diễn biến theo SGK/nguồn đáng tin cậy.
4. **Kiểm tra phân quyền**: thử từng vai trò để xác nhận chỉ thấy/làm được chức năng thuộc quyền.
5. **Kiểm tra chức năng**: đăng ký, đăng nhập, xem bài, làm quiz, nộp bài, xem nhận xét, quản lý nội dung.
6. **Kiểm tra lỗi & trạng thái**: dữ liệu rỗng/không hợp lệ, đang tải, thao tác thất bại, 4 trạng thái Rỗng/Đang tải/Thành công/Lỗi.
7. **Rà soát trước khi nộp**: đối chiếu mức độ hoàn thiện của từng mốc, link ảnh, tài liệu và thông tin nhóm.

### 6.2. Kịch bản kiểm chứng cụ thể

1. **Chạy ứng dụng qua HTTP server (không dùng `file://`; không cần `npm install`/build)**:
   ```powershell
   cd "<đường dẫn tới>\cse122-timeline-teamHAT"   # đúng thư mục chứa index.html
   python -m http.server 8000
   # mở http://localhost:8000/index.html#/
   ```
   Không trắng trang, không `SyntaxError`/404 trong DevTools Console & Network. `js/config.supabase.js` có sẵn publishable key nên có mạng sẽ hiện `Supabase: đã kết nối`; mất mạng dùng `localStorage` (`suviet-db-v6`). Để chạy 100% cục bộ, để trống `supabaseUrl`/`supabaseKey`; hoặc `npm start` (`node server.js`, cổng 3000) lưu chung `data/db.json` (chi tiết 3 cách chạy ở `README.md`). Có Node.js thì chạy `npm run check` (`node tools/check.js`); đã đối chiếu 43 `<script defer>` và 25 `@import` CSS đều tồn tại.
2. **Thử 4 vai trò bằng nút đăng nhập nhanh / tài khoản demo (mật khẩu `123456`, email hoặc ID 6 số)**:
   - `minhanh@suviet.edu.vn` · ID `610001` — Học sinh (12A1)
   - `huong.nguyen@suviet.edu.vn` · ID `710001` — Giáo viên (có thêm `dung.le@suviet.edu.vn`)
   - `admin@suviet.edu.vn` · ID `900001` — Quản trị viên
   - Chưa đăng nhập — Khách
3. **Đối chiếu ma trận quyền** với `js/core/perm.js` và `docs/screen-list.md`:
   - Khách: chỉ bài/tư liệu/nhân vật bản demo đã duyệt; không nộp bài, không vào quiz/game.
   - Học sinh 12A1: mở được `#/library/12`, không mở khối 10/11 (trừ khi GV cấp quyền); bài đã chấm chỉ xem nhận xét, không xóa; gửi tư liệu chờ GV duyệt.
   - Giáo viên: thêm/sửa/xóa bài, mốc timeline, nhân quả, tư liệu/nhân vật; duyệt bài; xem nộp/quá hạn & điểm; xem huy hiệu trong hồ sơ HS; mọi xóa hỏi xác nhận.
   - Quản trị viên: tài khoản, lớp/mã lớp, nhật ký; nội dung chỉ đọc, không đăng/duyệt.
4. **Kiểm tra điều hướng & giao diện**: mốc timeline → bài học; nút năm → timeline; nhân quả → bài liên quan; nút cuối bài → tranh tương tác có quiz + giải thích; nhân vật → phóng to có tiểu sử; mục "Khác" chỉ giữ nút "Khác"; DevTools đổi desktop/tablet/mobile, sáng/tối để xác nhận tương phản; kiểm tra 4 trạng thái.
5. **Kiểm tra dữ liệu & đặt lại**: reload nhiều lần xác nhận lưu; nếu dữ liệu cũ lệch, xóa `suviet-db-v6`, `suviet-session-v6` trong DevTools → Application → Local Storage rồi reload (với `server.js`: `DELETE /api/db` hoặc xóa `data/db.json`).

## 7. Kết luận và cam kết

Figma AI (Figma Make), Claude, Bolt và Qoder giúp nhóm hình thành ý tưởng giao diện, mở rộng chức năng học tập, làm rõ phân quyền và định hướng triển khai theo mốc. Tuy nhiên, AI chỉ đóng vai trò hỗ trợ: nhóm đã đọc, chọn lọc, chỉnh sửa, kiểm thử và **chịu trách nhiệm với toàn bộ sản phẩm nộp**, bao gồm nội dung báo cáo này, với nguyên tắc chỉ khai báo là hoàn thành khi đã đối chiếu và có kết quả kiểm chứng tương ứng.
