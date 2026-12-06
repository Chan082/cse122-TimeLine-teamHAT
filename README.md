# Sử Việt — TimeLine học Lịch sử THPT (bản nâng cấp)

Web tĩnh một trang, giữ nguyên giao diện của bản TimeLine gốc (nền kem, đỏ son, chữ serif, thẻ mốc lịch sử, bố cục lưới), bổ sung 7 thay đổi theo yêu cầu.

Mở `index.html` bằng trình duyệt là chạy. Không cần cài đặt, không cần build, không cần internet (trừ font Google, sẽ tự fallback nếu offline).

## 7 thay đổi so với bản gốc

1. **Tách thư viện bài học giữa khách và học sinh.** Khách xem được mục lục cả 3 quyển nhưng mỗi quyển chỉ mở 1 bài học thử (bài 1); phần còn lại hiện khóa 🔒 kèm lời mời đăng nhập. Học sinh đọc trọn nội dung quyển của khối lớp mình.
2. **Phân rõ giới hạn 4 vai trò ngay ở đăng nhập/đăng ký.** Trang đăng nhập có 3 tab vai trò, mỗi tab nêu rõ quyền. Đăng ký học sinh bắt buộc có mã lớp; đăng ký giáo viên bắt buộc có mã kích hoạt do quản trị viên cấp; quản trị viên không có luồng tự đăng ký. Bộ định tuyến còn chặn lại nếu người dùng gõ tay URL không thuộc quyền.
3. **Gộp trục thời gian và sơ đồ nhân quả thành một màn hình** (`Dòng chảy & nhân quả`): trục thời gian ngang ở trên, chọn mốc là hiện ngay sơ đồ nguyên nhân → sự kiện → kết quả (SVG), kèm khung diễn biến / kết quả / địa điểm và chuỗi nhân quả hai chiều. Có zoom 80/100/120%.
4. **Thư viện bài học đầy đủ 3 sách Lịch sử 10, 11, 12**: 59 bài, 6 chương mỗi quyển. Mỗi bài gồm bối cảnh, **diễn biến** (3 mục), **kết quả** (2 mục), **địa điểm**, thời gian, nhân vật và ý nghĩa lịch sử.
5. **Thư viện chỉ theo lớp.** Lớp 10A2 chỉ thấy nội dung sách lớp 10, lớp 11A7 chỉ thấy sách lớp 11, lớp 12A1 chỉ thấy sách lớp 12. Khối được xác định từ mã lớp lúc đăng ký hoặc lúc vào lớp.
6. **Giáo viên dựng được cả 3 quyển.** Giáo viên có tab chọn quyển 10/11/12 trong công cụ dựng: chọn các mốc cho trục thời gian, thêm sự kiện mới, tạo liên kết nhân quả (quan hệ, độ mạnh, giải thích), lưu nháp hoặc công bố cho lớp. Học sinh chỉ thấy bản đã công bố cho lớp mình.
7. **Tạo lớp + mã lớp + mã định danh.** Giáo viên tạo lớp, hệ thống cấp mã lớp (ví dụ `12A1-SV26`) để gửi học sinh; học sinh nhập mã khi đăng ký hoặc ở mục "Lớp của tôi". Mỗi học sinh có mã `HS-<lớp>-<số>`, mỗi giáo viên có mã `GV-<số>`, quản trị viên có mã `AD-<số>`; quản trị viên tra cứu, khóa/mở, gán lớp, đặt lại mật khẩu theo mã định danh.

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


---

# Cập nhật lần 2

1. **Trang đăng nhập / đăng ký tối giản.** Chỉ còn một thẻ ở giữa, phía sau là ảnh lịch sử làm mờ (blur + lớp phủ tối). Trong thẻ chỉ có các ô đăng nhập hoặc đăng ký, không còn 3 tab vai trò để chọn: hệ thống tự nhận diện quản trị viên / giáo viên / học sinh từ tài khoản và từ mã nhập vào. Cuối thẻ đăng ký là dòng “Nếu đã có tài khoản? Đăng nhập”.
2. **ID định danh 6 chữ số** cho mọi tài khoản (ví dụ `610001`, `710001`, `900001`), hiển thị ở góc phải header và trong trang **Thông tin của tôi** cùng tên đăng nhập, ID, lớp của tôi.
3. **Tổng quan học sinh** ngay sau khi đăng nhập: bài đang học (bài tiếp theo + bài gần nhất), tiến độ % toàn quyển và từng chương, “Việc cần làm hôm nay” gồm bài cần nộp kèm hạn nộp (cảnh báo quá hạn), quiz và gợi ý ôn tập.
4. **Thư viện theo lớp**: học sinh chỉ thấy danh sách bài của lớp mình, không còn tab 3 quyển. Bài đã học được đánh dấu ✓ và có nút “Đánh dấu đã học”.
5. **Dòng chảy gắn bài học**: danh sách bài học của lớp nằm bên trái, trục thời gian ở giữa; bấm một bài sẽ nhảy tới đúng mốc, bấm một mốc sẽ đổi sự kiện đang xem.
6. **Mindmap nhân quả**: các mốc nối bằng dấu suy ra **⇒**, chia 5 tầng *do đâu → nguyên nhân → sự kiện → kết quả → kéo theo* để dễ nhớ; có nút phóng to / thu nhỏ 60–200% và nút “Vừa”.
7. **Mọi thao tác xoá đều hỏi lại và phải xác nhận**: nội dung bài học (quản trị viên ẩn/xoá), câu hỏi quiz (quản trị viên), tài khoản (quản trị viên), lớp học, bài tự luận đã giao (giáo viên), bài nộp (giáo viên và học sinh), liên kết nhân quả, sự kiện giáo viên thêm, đặt lại dữ liệu. Hộp thoại nêu rõ đối tượng bị xoá và hậu quả trước khi cho phép xoá.


---

# Cập nhật lần 3

1. **Hết trùng lặp trong chuỗi nhân quả.** Liên kết trùng giữa dữ liệu sách và liên kết giáo viên thêm được gộp làm một; mỗi mốc chỉ hiện một lần ở “Do đâu”, “Kéo theo” và trong mindmap.
2. **Chữ trong mindmap vừa khít ô.** Tên sự kiện được ngắt dòng theo số ký tự vừa chiều rộng ô (tối đa 3 dòng, có dấu … nếu quá dài), chiều cao ô tự giãn theo số dòng nên không còn chữ tràn ra ngoài.
3. **Đăng nhập nhanh demo đủ 3 vai trò**, mỗi vai trò một tài khoản, bấm là vào thẳng.
4. **Quiz bắt buộc theo từng bài.** Học xong mỗi bài phải làm quiz đạt **5/10** mới tính hoàn thành. Ngân hàng câu hỏi tự sinh từ chính nội dung bài (mốc thời gian, địa điểm, nhân vật, chương, diễn biến, kết quả) và giáo viên có thể thêm câu hỏi riêng cho từng bài. Quiz và bài tự luận đều gắn nhãn “Bắt buộc”.
5. **Trang khách bỏ mục phân quyền**, chỉ còn giới thiệu, mốc nổi bật, đăng nhập và tài khoản demo.
6. **Trang lớp của giáo viên**: mỗi lớp liệt kê đầy đủ học sinh, **tên ở trên, ID 6 số ở dưới**, kèm số bài đã học và điểm quiz; chia hai nhóm **Đang dạy (học kỳ này)** và **Đã dạy (kỳ trước)**, chuyển qua lại bằng một nút.
7. **Giáo viên biên soạn thư viện**: thêm bài học mới, sửa nội dung từng bài (bối cảnh, diễn biến, kết quả, địa điểm, nhân vật, mốc ngày, ý nghĩa), xoá bài (có xác nhận).
8. **Mục “Khác” trên menu** gồm ba phần:
   - **Trò chơi**: flashcard lật thẻ và vòng quay may mắn, học sinh chơi tự nguyện.
   - **Tư liệu lịch sử**: nhân vật gắn với từng mốc sự kiện.
   - **Video**: video tư liệu gắn mốc, mở trực tiếp và có đường dẫn quay lại mốc trong dòng chảy.
   Giáo viên thêm/sửa/xoá nội dung; quản trị viên cũng xem, sửa, xoá được ngay trong từng mục.
9. **Dòng chảy hiển thị tư liệu & video của mốc đang xem**, kèm nút thêm cho giáo viên và liên kết tới mục Khác.
