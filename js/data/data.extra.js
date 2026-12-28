/* Sử Việt — dữ liệu bổ sung: tiểu sử nhân vật, câu chuyện bên lề, liên kết tham khảo,
   mốc thời gian mới và ánh xạ mốc -> bài học. Nạp sau data.more.js. */
window.SV = window.SV || {};
SV.EXTRA = (function () {
  const HLS = 'https://hoclichsu.com/nhan-vat-lich-su/';

  /* Đường dẫn bài tương ứng trên hoclichsu.com (id nhân vật không có tiền tố "f-") */
  const slugs = {
    kdv: 'kinh-duong-vuong', llq: 'lac-long-quan', 'au-co': 'au-co', hung: 'hung-vuong', adv: 'an-duong-vuong-thuc-phan',
    'gióng': 'thanh-giong-phu-dong-thien-vuong', 'trieu-da': 'trieu-da', 'trung-trac': 'trung-trac', 'trung-nhi': 'trung-nhi',
    'ma-vien': 'ma-vien', 'ba-trieu': 'ba-trieu-trieu-thi-trinh', 'ly-bi': 'ly-bi-ly-nam-de',
    'trieu-quang-phuc': 'trieu-quang-phuc-trieu-viet-vuong', 'mai-thuc-loan': 'mai-thuc-loan-mai-hac-de',
    'phung-hung': 'phung-hung-bo-cai-dai-vuong', 'khuc-thua-du': 'khuc-thua-du', 'duong-dinh-nghe': 'duong-dinh-nghe',
    'ngo-quyen': 'ngo-quyen', 'dinh-bo-linh': 'dinh-bo-linh-dinh-tien-hoang', 'le-hoan': 'le-hoan-le-dai-hanh',
    'ly-thai-to': 'ly-cong-uan-ly-thai-to', 'ly-nhan-tong': 'ly-nhan-tong', 'ly-thuong-kiet': 'ly-thuong-kiet', 'y-lan': 'y-lan',
    'tran-thu-do': 'tran-thu-do', 'tran-thai-tong': 'tran-thai-tong', 'tran-nhan-tong': 'tran-nhan-tong', 'tran-hung-dao': 'tran-hung-dao',
    'tran-quang-khai': 'tran-quang-khai', 'tran-quoc-toan': 'tran-quoc-toan', 'chu-van-an': 'chu-van-an', 'ho-quy-ly': 'ho-quy-ly',
    'tran-quy-khoang': 'tran-quy-khoang-trung-quang-de', 'le-loi': 'le-loi-le-thai-to', 'nguyen-trai': 'nguyen-trai', 'le-lai': 'le-lai',
    'le-thanh-tong': 'le-thanh-tong', 'ngo-si-lien': 'ngo-si-lien', 'mac-dang-dung': 'mac-dang-dung', 'nguyen-hoang': 'nguyen-hoang',
    'trinh-kiem': 'trinh-kiem', 'nguyen-binh-khiem': 'nguyen-binh-khiem', 'nguyen-nhac': 'thai-duc-hoang-de-nguyen-nhac',
    'quang-trung': 'quang-trung-nguyen-hue', 'bui-thi-xuan': 'bui-thi-xuan', 'gia-long': 'nguyen-anh-gia-long', 'minh-mang': 'minh-mang',
    'tu-duc': 'tu-duc-nguyen-phuc-hong-nham', 'nguyen-tri-phuong': 'nguyen-tri-phuong', 'truong-dinh': 'truong-dinh',
    'nguyen-trung-truc': 'nguyen-trung-truc', 'ham-nghi': 'ham-nghi-nguyen-phuc-ung-lich', 'phan-dinh-phung': 'phan-dinh-phung',
    'hoang-hoa-tham': 'hoang-hoa-tham-de-tham', 'phan-boi-chau': 'phan-boi-chau', 'phan-chau-trinh': 'phan-chau-trinh',
    'nguyen-thai-hoc': 'nguyen-thai-hoc', 'tran-phu': 'tran-phu', 'nguyen-thi-minh-khai': 'nguyen-thi-minh-khai',
    'ho-chi-minh': 'ho-chi-minh', 'vo-nguyen-giap': 'vo-nguyen-giap', 'le-duan': 'le-duan', 'truong-chinh': 'truong-chinh',
    'pham-van-dong': 'pham-van-dong', 'nguyen-van-linh': 'nguyen-van-linh'
  };
  const refs = {};
  /* Không dẫn ra trang ngoài: hồ sơ nhân vật đọc ngay trong trang (tiểu sử, câu chuyện, mindmap) */
  Object.keys(slugs).forEach((k) => { refs[k] = []; });

  /* Nhân vật nữ (để vẽ hình minh họa) */
  const female = ['au-co', 'trung-trac', 'trung-nhi', 'ba-trieu', 'y-lan', 'bui-thi-xuan', 'nguyen-thi-minh-khai'];

  /* ============================== Tiểu sử ============================== */
  const bios = {
    kdv: [
      `Kinh Dương Vương (tên huý Lộc Tục) là vị vua đầu tiên của họ Hồng Bàng theo truyền thuyết, được người Việt tôn là thủy tổ của dân tộc. Sách Lĩnh Nam chích quái chép ông là cháu ba đời của vua Thần Nông, được phong làm vua phương Nam và lập nước Xích Quỷ (niên đại ước lệ năm 2879 TCN).`,
      `Ông kết duyên với con gái Động Đình Quân, sinh ra Lạc Long Quân – người sau này cùng Âu Cơ sinh ra các vua Hùng. Vì vậy Kinh Dương Vương đứng ở đầu phả hệ truyền thuyết của người Việt.`,
      `Đây là nhân vật truyền thuyết, chưa có bằng chứng khảo cổ học xác nhận niên đại cụ thể. Giá trị lớn nhất của câu chuyện là phản ánh ý thức về cội nguồn chung và tinh thần đoàn kết dân tộc trong tâm thức người Việt.`],
    llq: [
      `Lạc Long Quân (tên huý Sùng Lãm) là con của Kinh Dương Vương và Long nữ, được truyền thuyết kể là vị thần mang dòng giống Rồng. Ông sống dưới nước nhưng thường lên cạn giúp dân diệt trừ yêu quái như Ngư Tinh, Hồ Tinh, Mộc Tinh và dạy dân trồng trọt, chăn nuôi, ăn ở có lễ nghĩa.`,
      `Ông gặp và kết duyên với Âu Cơ, sinh ra một bọc trăm trứng nở thành một trăm người con. Vì khác loài, ông đưa năm mươi con xuống biển, để năm mươi con theo mẹ lên núi, hẹn khi có việc thì báo cho nhau cùng lo. Người con trưởng được tôn làm vua, hiệu Hùng Vương, lập nước Văn Lang.`,
      `Truyền thuyết Lạc Long Quân – Âu Cơ là nguồn gốc của khái niệm "đồng bào" (cùng một bọc) trong tiếng Việt và của tinh thần "uống nước nhớ nguồn".`],
    'au-co': [
      `Âu Cơ là người mẹ huyền thoại của dân tộc Việt Nam trong truyền thuyết Con Rồng cháu Tiên. Theo Lĩnh Nam chích quái và Đại Việt sử ký toàn thư, Âu Cơ là con gái của Đế Lai, thuộc dòng dõi Thần Nông, có nhan sắc tuyệt trần và mang giống Tiên. Bà kết duyên với Lạc Long Quân, vị quân trưởng dòng Rồng, và sinh ra một bọc trăm trứng, nở thành trăm người con trai.`,
      `Sau khi sinh trăm người con, Lạc Long Quân vì quen sống ở thủy phủ nên phải ra đi. Âu Cơ ở lại một mình nuôi con, mong chồng trở về. Khi gặp lại, Lạc Long Quân nói rằng hai người khác giống, khó sống chung lâu dài, nên chia con: năm mươi người theo cha xuống biển, năm mươi người theo mẹ lên núi. Âu Cơ đưa các con lên vùng núi, người con trưởng được lập làm vua Hùng, đóng đô ở Phong Châu.`,
      `Hình tượng Âu Cơ thể hiện vai trò quan trọng của người phụ nữ trong xã hội Việt cổ. Nhiều nhà nghiên cứu cho rằng việc người con theo mẹ và làm vua cũng là dấu vết của thời kỳ mẫu hệ, khi dòng họ tính theo người mẹ. Truyền thuyết về Âu Cơ cũng gắn với nghề nông, nuôi tằm, dệt vải của dân Việt.`,
      `Đền thờ Âu Cơ quan trọng nhất là Đền Mẫu Âu Cơ ở xã Hiền Lương, huyện Hạ Hòa, tỉnh Phú Thọ. Đây là di tích lịch sử cấp quốc gia, lễ hội chính diễn ra vào ngày mùng 7 tháng Giêng âm lịch, trong khu di tích Đền Hùng ở Việt Trì, Đền Tổ Mẫu Âu Cơ cũng được xây dựng thêm trong những năm gần đây để du khách về Giỗ Tổ có nơi tưởng nhớ người mẹ của dân tộc.`],
    hung: [
      `Các vua Hùng là những vị vua đứng đầu nhà nước Văn Lang, nhà nước đầu tiên của người Việt, đóng đô ở Phong Châu (nay thuộc Phú Thọ). Truyền thuyết kể có mười tám đời vua Hùng nối nhau trị vì; "Hùng Vương" là danh xưng chung chứ không phải tên một người.`,
      `Theo sách sử cũ, nước Văn Lang chia làm 15 bộ, đứng đầu mỗi bộ là lạc tướng; giúp việc vua có lạc hầu, và ở các làng có bồ chính. Kinh tế chủ yếu là nông nghiệp trồng lúa nước, thủ công nghiệp đúc đồng phát triển với kỹ thuật cao – tiêu biểu là trống đồng, thuộc nền văn hóa Đông Sơn.`,
      `Tín ngưỡng thờ cúng Hùng Vương gắn với ngày Giỗ Tổ mùng 10 tháng 3 âm lịch tại Đền Hùng (Phú Thọ), được UNESCO ghi danh là di sản văn hóa phi vật thể đại diện của nhân loại năm 2012.`],
    adv: [
      `An Dương Vương, tên thật là Thục Phán, là người đứng đầu bộ tộc Tây Âu (Âu Việt). Ông hợp nhất hai nhóm cư dân Âu Việt và Lạc Việt, lập nên nước Âu Lạc vào khoảng năm 257 TCN, đóng đô ở Phong Khê (nay thuộc Đông Anh, Hà Nội).`,
      `Ông cho xây thành Cổ Loa có ba vòng thành đất uốn khúc như hình ốc, vừa là kinh đô vừa là một công trình quân sự độc đáo. Quân đội Âu Lạc được trang bị vũ khí đồng tốt, đặc biệt là nỏ có thể bắn nhiều mũi tên một lúc (nỏ liên châu), nhờ đó đã đánh bại nhiều đợt tiến công của quân Tần.`,
      `Năm 179 TCN, Triệu Đà đem quân đánh Âu Lạc. Vì mất cảnh giác và chủ quan, An Dương Vương thất bại; truyền thuyết gắn sự kiện này với mối tình Mỵ Châu – Trọng Thủy. Việc nước Âu Lạc rơi vào tay Nam Việt mở đầu thời kỳ Bắc thuộc.`],
    'gióng': [
      `Thánh Gióng (còn gọi là Phù Đổng Thiên Vương) là người anh hùng trong truyền thuyết thời Hùng Vương thứ sáu. Cậu bé sinh ra ở làng Phù Đổng, ba tuổi vẫn chưa biết nói, chưa biết cười, cho đến khi nghe sứ giả của nhà vua đi tìm người tài đánh giặc Ân.`,
      `Gióng xin nhà vua cho ngựa sắt, roi sắt và áo giáp sắt. Từ đó cậu bé lớn nhanh như thổi nhờ dân làng góp cơm, cà nuôi cậu. Khi giặc đến, Gióng vươn vai thành tráng sĩ, cưỡi ngựa sắt xông trận. Roi sắt gãy, Gióng nhổ tre ngà đánh giặc.`,
      `Thắng giặc xong, Gióng cởi áo giáp để lại và cưỡi ngựa bay về trời trên núi Sóc. Hình tượng Thánh Gióng là biểu tượng của tinh thần đoàn kết, sức mạnh toàn dân đánh giặc giữ nước.`],
    'trung-trac': [
      `Trưng Trắc cùng em gái là Trưng Nhị là con gái của lạc tướng huyện Mê Linh. Bà lấy chồng là Thi Sách, con trai lạc tướng ở Chu Diên. Dưới ách đô hộ của nhà Đông Hán, thái thú Tô Định tàn bạo, giết hại Thi Sách và áp bức nhân dân.`,
      `Mùa xuân năm 40, hai bà dựng cờ khởi nghĩa ở cửa sông Hát. Nghĩa quân nhanh chóng giành được 65 thành trì, đuổi Tô Định chạy về nước. Trưng Trắc được suy tôn làm vua (Trưng Vương), đóng đô ở Mê Linh.`,
      `Năm 42, nhà Hán sai Mã Viện đem quân sang đàn áp. Cuộc kháng chiến kéo dài đến năm 43 thì thất bại, hai bà hy sinh. Khởi nghĩa Hai Bà Trưng mở đầu cho truyền thống đấu tranh giành độc lập suốt thời Bắc thuộc và khẳng định vai trò của phụ nữ Việt Nam trong lịch sử.`],
    'trung-nhi': [
      `Trưng Nhị là em gái của Trưng Trắc, cùng chị lãnh đạo cuộc khởi nghĩa chống ách đô hộ của nhà Đông Hán năm 40. Hai chị em được nhân dân Mê Linh và nhiều vùng khác hưởng ứng nhiệt liệt.`,
      `Sau khi giành thắng lợi, hai bà lên ngôi vua, miễn thuế cho dân hai năm. Khi Mã Viện kéo quân sang xâm lược, Trưng Nhị cùng chị chỉ huy nghĩa quân chống cự quyết liệt cho đến năm 43.`],
    'ba-trieu': [
      `Triệu Thị Trinh (Bà Triệu) sinh năm 226 ở vùng núi Quan Yên, quận Cửu Chân (nay thuộc Thanh Hóa). Mồ côi sớm, bà ở với anh là Triệu Quốc Đạt. Lớn lên, bà là người có sức khỏe, có chí lớn và không chịu cảnh áp bức của chính quyền nhà Ngô.`,
      `Năm 248, bà cùng anh dựng cờ khởi nghĩa ở núi Nưa. Nghĩa quân nhanh chóng lớn mạnh, làm rung chuyển cả vùng Giao Châu. Nhân dân tôn bà là Nhụy Kiều tướng quân; bà thường cưỡi voi trắng ra trận.`,
      `Nhà Ngô phải điều Lục Dận đem quân sang đàn áp. Cuộc khởi nghĩa bị dập tắt sau khoảng sáu tháng, Bà Triệu hy sinh ở tuổi ngoài hai mươi. Hình ảnh người nữ anh hùng cưỡi voi trắng trở thành biểu tượng lòng yêu nước bất khuất.`],
    'ly-bi': [
      `Lý Bí (Lý Nam Đế) sinh ở vùng Thái Bình (Hưng Yên – Hà Nam), vốn là người có tài văn võ nhưng không được trọng dụng dưới thời nhà Lương nên bỏ quan về quê. Năm 542, ông liên kết các hào kiệt nổi dậy khởi nghĩa chống ách đô hộ.`,
      `Năm 544, sau khi đánh bại quân Lương, ông lên ngôi hoàng đế (Nam Việt Đế), đặt quốc hiệu là Vạn Xuân, đóng đô ở vùng cửa sông Tô Lịch và cho dựng chùa Khai Quốc. Việc đặt quốc hiệu, niên hiệu (Thiên Đức) và xưng đế khẳng định ý thức độc lập của dân tộc.`,
      `Nhà Lương tấn công trở lại, Lý Nam Đế phải lui về Tân Xương rồi mất năm 548. Triệu Quang Phục sau đó kế tục cuộc kháng chiến, giữ vững nền độc lập thêm một thời gian.`],
    'mai-thuc-loan': [
      `Mai Thúc Loan (Mai Hắc Đế) quê ở Nam Đàn, Nghệ An, xuất thân nghèo khó. Dưới thời nhà Đường, quan lại đô hộ bóc lột nặng nề, đặc biệt bắt dân Hoan Châu phải cống nộp vải và quả vải tươi đưa về Trường An.`,
      `Năm 722, ông kêu gọi nhân dân khởi nghĩa, nhanh chóng chiếm Hoan Châu và nhiều nơi khác, tự xưng hoàng đế (Mai Hắc Đế), đóng đô ở Vạn An. Nghĩa quân còn liên kết với Lâm Ấp và Chân Lạp.`,
      `Nhà Đường cử Dương Tư Húc cùng Nguyên Sở Khách đem quân sang đàn áp. Mai Hắc Đế mất năm 723 và cuộc khởi nghĩa thất bại, nhưng đã thể hiện sức mạnh liên kết đấu tranh của nhân dân châu Hoan.`],
    'phung-hung': [
      `Phùng Hưng quê ở Đường Lâm (Sơn Tây, Hà Nội), thuộc dòng hào trưởng có thế lực, nổi tiếng khỏe mạnh. Khoảng năm 776 – 791, ông cùng em là Phùng Hải lãnh đạo nhân dân nổi dậy chống ách đô hộ của nhà Đường.`,
      `Nghĩa quân đánh chiếm phủ Tống Bình (nay là Hà Nội), buộc quan đô hộ Cao Chính Bình phải chết. Phùng Hưng làm chủ thành, đảm nhận việc cai quản đất nước một thời gian ngắn rồi mất. Nhân dân tôn ông là Bố Cái Đại Vương, nghĩa là "cha mẹ của dân".`,
      `Ông mất năm 791, con là Phùng An nối nghiệp nhưng sau đó đầu hàng. Dù thành công ngắn ngủi, khởi nghĩa Phùng Hưng cho thấy ý chí độc lập, tự chủ của dân tộc.`],
    'khuc-thua-du': [
      `Khúc Thừa Dụ là một hào trưởng lớn ở Hồng Châu (Hải Dương), có uy tín và thế lực trong vùng. Năm 905, lợi dụng nhà Đường suy yếu, ông chiếm phủ thành Tống Bình và được triều đình Đường phong chức Tĩnh Hải quân Tiết độ sứ.`,
      `Ông nắm quyền thực tế nhưng danh nghĩa vẫn xưng thần với Đường. Ông thực hiện nhiều chính sách tiến bộ, tha bớt tô thuế, giảm lao dịch, "cho dân sống yên ổn". Sự kiện này đánh dấu bước đầu giành quyền tự chủ của dân tộc.`],
    'ngo-quyen': [
      `Ngô Quyền (897 – 944) quê ở Đường Lâm (Hà Nội), là con rể và là tướng giỏi của Dương Đình Nghệ. Khi Kiều Công Tiễn giết Dương Đình Nghệ để cướp quyền rồi cầu cứu nhà Nam Hán, ông đem quân từ Ái Châu ra Bắc, trừ khử Kiều Công Tiễn.`,
      `Năm 938, ông chỉ huy trận thủy chiến trên sông Bạch Đằng, dùng bãi cọc ngầm đầu bịt sắt kết hợp thủy triều để tiêu diệt đoàn thuyền của quân Nam Hán do Lưu Hoằng Tháo chỉ huy. Chiến thắng này kết thúc hoàn toàn thời Bắc thuộc kéo dài hơn một nghìn năm.`,
      `Năm 939, Ngô Quyền xưng vương, đóng đô ở Cổ Loa, xây dựng bộ máy nhà nước riêng, mở ra kỷ nguyên độc lập lâu dài của dân tộc. Ông mất năm 944.`],
    'dinh-bo-linh': [
      `Đinh Bộ Lĩnh sinh ra ở Hoa Lư (Ninh Bình). Sau khi Ngô Quyền mất, đất nước rơi vào loạn mười hai sứ quân. Ông từ nhỏ đã có chí lớn, cùng con trai là Đinh Liễn đem quân dẹp loạn trong khoảng hai năm (967 – 968).`,
      `Năm 968, ông lên ngôi hoàng đế (Đinh Tiên Hoàng), đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư, dựng cung điện, đặt niên hiệu Thái Bình, tổ chức quân đội và quy định phép tắc triều đình. Đây là nhà nước phong kiến trung ương tập quyền đầu tiên sau thời Bắc thuộc.`,
      `Năm 979, Đinh Tiên Hoàng và con là Đinh Liễn bị Đỗ Thích sát hại. Con nhỏ là Đinh Toàn lên ngôi, quyền hành về tay Lê Hoàn.`],
    'le-hoan': [
      `Lê Hoàn (941 – 1005) giữ chức Thập đạo tướng quân dưới thời Đinh. Năm 979, khi vua Đinh mất, con còn nhỏ, trong khi nhà Tống chuẩn bị xâm lược, triều thần và quân sĩ suy tôn ông lên làm vua (980), lập nên nhà Tiền Lê.`,
      `Ông trực tiếp chỉ huy cuộc kháng chiến chống Tống năm 981, đánh bại quân Tống ở Bạch Đằng và Chi Lăng, giữ vững nền độc lập. Năm 982, ông đem quân đánh Chăm-pa để chặn mối đe dọa ở phía Nam.`,
      `Lê Hoàn mất năm 1005, sau đó nhà Tiền Lê suy yếu và nhà Lý lên thay vào năm 1009.`],
    'ly-thai-to': [
      `Lý Công Uẩn (974 – 1028) quê ở Cổ Pháp (Bắc Ninh), được nhà sư Lý Khánh Văn nuôi dạy ở chùa Cổ Pháp. Ông làm quan đến chức Tả thân vệ điện tiền chỉ huy sứ dưới thời Tiền Lê. Khi Lê Long Đĩnh mất, ông được triều thần và các nhà sư suy tôn lên ngôi, lập ra nhà Lý (1009).`,
      `Năm 1010, ông ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư về thành Đại La, đổi tên là Thăng Long. Ông chủ trương xây dựng một nhà nước quân chủ tập quyền, khuyến khích nông nghiệp, xây dựng chùa chiền và củng cố đất nước.`,
      `Ông mất năm 1028, được tôn là Lý Thái Tổ. Việc định đô ở Thăng Long có ý nghĩa lâu dài với lịch sử dân tộc.`],
    'ly-thuong-kiet': [
      `Lý Thường Kiệt (1019 – 1105) tên thật là Ngô Tuấn, quê ở Thăng Long. Ông là hoạn quan nhưng có tài thao lược, giữ chức Thái úy, là cánh tay đắc lực của vua Lý Nhân Tông và Ỷ Lan.`,
      `Năm 1075, ông chủ trương "ngồi yên đợi giặc không bằng đem quân đánh trước để chặn thế mạnh của giặc": đem quân tiến vào Ung Châu, Khâm Châu, Liêm Châu phá các căn cứ chuẩn bị xâm lược của nhà Tống. Năm 1077, ông xây dựng phòng tuyến sông Như Nguyệt (sông Cầu) đánh bại quân Tống.`,
      `Sau chiến thắng, ông chủ động đề nghị giảng hòa để giữ hòa hiếu. Bài thơ "Nam quốc sơn hà" được xem là bản tuyên ngôn độc lập đầu tiên của dân tộc, gắn với tên tuổi ông.`],
    'y-lan': [
      `Nguyên phi Ỷ Lan (? – 1117), tên là Lê Thị Yến Loan, là phi của vua Lý Thánh Tông và mẹ của vua Lý Nhân Tông. Bà nổi tiếng thông minh, giỏi chính sự, được dân yêu mến.`,
      `Năm 1069, khi Lý Thánh Tông đem quân đánh Chăm-pa, bà ở lại giữ việc nước và làm tốt, dân yên ổn. Khi Lý Nhân Tông lên ngôi năm 1072 lúc mới bảy tuổi, bà được tôn làm Linh Nhân Hoàng thái hậu, nhiếp chính trong triều.`,
      `Bà góp phần quan trọng vào chính sự thời Lý, khuyến khích nông nghiệp, lo việc giáo dục và sùng đạo Phật. Bà mất năm 1117.`],
    'tran-thu-do': [
      `Trần Thủ Độ (1194 – 1264) là người có công lớn trong việc sáng lập nhà Trần. Năm 1225, ông sắp xếp cho Lý Chiêu Hoàng nhường ngôi cho chồng là Trần Cảnh (Trần Thái Tông), chấm dứt triều Lý.`,
      `Với cương vị Thái sư, ông trực tiếp điều hành việc nước, củng cố chính quyền nhà Trần, thực hiện chính sách ổn định xã hội và chuẩn bị lực lượng cho cuộc kháng chiến chống Mông Cổ.`,
      `Ông nổi tiếng là người cương trực, quyết đoán, trung thành với dòng họ Trần. Ông mất năm 1264.`],
    'tran-nhan-tong': [
      `Trần Nhân Tông (1258 – 1308) là vua thứ ba của nhà Trần, lên ngôi năm 1278. Ông đã cùng Thượng hoàng Trần Thánh Tông lãnh đạo nhân dân hai lần kháng chiến chống quân Nguyên (1285, 1287 – 1288).`,
      `Ông triệu tập Hội nghị Bình Than (1282) bàn kế đánh giặc với các vương hầu, quan lại và Hội nghị Diên Hồng (1284) hỏi ý kiến các bô lão. Tinh thần "Đánh!" của các bô lão thể hiện ý chí đoàn kết toàn dân.`,
      `Sau chiến thắng, ông nhường ngôi cho con, xuất gia tu hành ở núi Yên Tử và sáng lập Thiền phái Trúc Lâm – dòng thiền mang bản sắc Việt Nam. Ông mất năm 1308, được tôn là Phật hoàng Trần Nhân Tông.`],
    'tran-hung-dao': [
      `Trần Hưng Đạo (Trần Quốc Tuấn), mất năm 1300, là con của An Sinh Vương Trần Liễu, tông thất nhà Trần. Ông được vua Trần giao làm Quốc công Tiết chế, thống lĩnh toàn quân trong cuộc kháng chiến chống Mông – Nguyên lần thứ hai và ba.`,
      `Ông soạn sách Binh thư yếu lược và viết Hịch tướng sĩ để khích lệ tinh thần chiến đấu của quân đội. Dưới sự chỉ huy của ông, quân dân Đại Việt thực hiện kế sách "vườn không nhà trống", rút lui chiến lược rồi phản công; đỉnh cao là trận Bạch Đằng năm 1288, tiêu diệt đoàn thuyền Nguyên do Ô Mã Nhi chỉ huy.`,
      `Sau khi mất, ông được nhân dân thờ phụng với tên Đức Thánh Trần, được xem là một trong những danh tướng kiệt xuất nhất của lịch sử Việt Nam.`],
    'tran-quoc-toan': [
      `Trần Quốc Toản (1267 – 1285) là tông thất nhà Trần, được phong tước Hoài Văn hầu. Khi mới 16 tuổi, ông đã nung nấu ý chí chống quân Nguyên xâm lược.`,
      `Năm 1282, ông đến dự Hội nghị Bình Than bàn kế đánh giặc nhưng vì còn nhỏ tuổi nên không được dự họp. Ông xấu hổ đến nỗi bóp nát quả cam lúc nào không hay. Về nhà, ông chiêu mộ hơn nghìn người, tự làm lá cờ thêu sáu chữ vàng "Phá cường địch, báo hoàng ân".`,
      `Ông lập nhiều chiến công trong cuộc kháng chiến lần hai và anh dũng hy sinh năm 1285 khi mới 18 tuổi. Hình ảnh người thiếu niên anh hùng trở thành biểu tượng của tuổi trẻ yêu nước.`],
    'ho-quy-ly': [
      `Hồ Quý Ly (1336 – 1407) là quý tộc có thế lực cuối thời Trần. Ông nắm quyền thực tế trong triều, thực hiện nhiều cải cách. Năm 1400, ông phế truất vua Trần lập nhà Hồ, đổi quốc hiệu là Đại Ngu và dời kinh đô về Tây Đô (Thanh Hóa).`,
      `Ông tiến hành cải cách toàn diện: hạn chế sở hữu ruộng đất và nô tì của quý tộc (hạn điền, hạn nô), phát hành tiền giấy (Thông bảo hội sao), đổi mới giáo dục, thi cử, dùng chữ Nôm, xây dựng quân đội mạnh. Thành nhà Hồ là công trình đá độc đáo được UNESCO công nhận là di sản văn hóa thế giới.`,
      `Do chưa đủ sức huy động lòng dân và gặp thế mạnh của nhà Minh, năm 1407 cuộc kháng chiến thất bại, cha con Hồ Quý Ly bị bắt. Dù vậy, những cải cách của ông được đánh giá cao trong lịch sử.`],
    'le-loi': [
      `Lê Lợi (1385 – 1433) sinh ra ở Lam Sơn (Thanh Hóa), là một hào trưởng có uy tín, giàu lòng yêu nước. Ông không ra làm quan cho nhà Minh mà chiêu tập hào kiệt, chuẩn bị khởi nghĩa.`,
      `Năm 1418, ông dựng cờ khởi nghĩa Lam Sơn, xưng Bình Định vương. Qua nhiều năm gian khổ, với chiến lược "lấy dân làm gốc" và sự giúp sức của Nguyễn Trãi, nghĩa quân chuyển vùng hoạt động vào Nghệ An, rồi tiến ra Bắc, đại thắng ở Tốt Động – Chúc Động, Chi Lăng – Xương Giang năm 1426 – 1427.`,
      `Năm 1428, ông lên ngôi hoàng đế (Lê Thái Tổ), quốc hiệu Đại Việt, lập nên nhà Hậu Lê. Ông mất năm 1433.`],
    'nguyen-trai': [
      `Nguyễn Trãi (1380 – 1442), hiệu Ức Trai, quê ở Chi Ngại (Hải Dương), con của Nguyễn Phi Khanh. Ông đỗ Thái học sinh năm 1400 và ra làm quan cho nhà Hồ; khi nhà Minh xâm lược, ông tìm đến Lam Sơn giúp Lê Lợi.`,
      `Ông là người vạch chiến lược "đánh vào lòng người", soạn thảo thư từ ngoại giao (Quân trung từ mệnh tập) và viết Bình Ngô đại cáo (1428) – bản tuyên ngôn độc lập thứ hai của dân tộc. Ông còn để lại Ức Trai thi tập, Quốc âm thi tập, Dư địa chí.`,
      `Năm 1442, vụ án Lệ Chi Viên khiến ông bị khép tội oan và bị giết cả ba họ. Năm 1464, vua Lê Thánh Tông giải oan cho ông. Năm 1980, UNESCO ghi nhận ông là Danh nhân văn hóa thế giới.`],
    'le-thanh-tong': [
      `Lê Thánh Tông (1442 – 1497) lên ngôi năm 1460, trị vì đến năm 1497. Ông là vị vua có tài về văn lẫn võ và đưa chế độ quân chủ tập quyền Đại Việt đến thời cực thịnh.`,
      `Ông tiến hành cải cách hành chính lớn, chia cả nước thành 13 đạo thừa tuyên, hoàn chỉnh bộ máy quan lại, đẩy mạnh khoa cử, ban hành bộ Quốc triều hình luật (Luật Hồng Đức) bảo vệ quyền lợi nhà nước và có một số quy định tiến bộ về phụ nữ.`,
      `Ông đẩy mạnh sản xuất nông nghiệp, mở rộng lãnh thổ về phía Nam sau chiến thắng Chăm-pa năm 1471, đồng thời thành lập hội Tao Đàn tập hợp văn nhân.`],
    'quang-trung': [
      `Nguyễn Huệ (1753 – 1792), sau xưng hoàng đế Quang Trung, là người anh hùng áo vải lỗi lạc của phong trào Tây Sơn. Cùng hai anh là Nguyễn Nhạc, Nguyễn Lữ, ông dựng cờ khởi nghĩa từ năm 1771 ở ấp Tây Sơn (Bình Định).`,
      `Năm 1785, ông đánh tan 5 vạn quân Xiêm trong trận Rạch Gầm – Xoài Mút. Năm 1788, ông lên ngôi hoàng đế, lấy niên hiệu Quang Trung, rồi thần tốc ra Bắc, đại phá 29 vạn quân Thanh ở Ngọc Hồi – Đống Đa mùa xuân năm 1789.`,
      `Ông đề ra nhiều chính sách xây dựng đất nước: chiếu khuyến nông, đề cao chữ Nôm, lập Sùng chính thư viện. Ông mất đột ngột năm 1792, khi mới 39 tuổi, để lại nhiều dự định còn dang dở.`],
    'nguyen-nhac': [
      `Nguyễn Nhạc (1753 – 1793), người cùng ba anh em lãnh đạo phong trào Tây Sơn, vốn là biện lý (người thu thuế) ở vùng Tây Sơn thượng. Năm 1771, ba anh em dựng cờ khởi nghĩa.`,
      `Năm 1778, ông xưng Hoàng đế, niên hiệu Thái Đức, đóng đô ở thành Chà Bàn (Quy Nhơn). Sau thắng lợi trước quân Xiêm (1785), mâu thuẫn trong nội bộ khiến Tây Sơn suy yếu. Ông mất năm 1793.`],
    'gia-long': [
      `Nguyễn Ánh (1762 – 1820) là cháu của chúa Nguyễn Phúc Thuần. Khi Tây Sơn tiến vào Gia Định, ông chạy trốn, nhiều lần phục hồi lực lượng và cầu viện nước ngoài, trong đó có việc nhờ giám mục Pháp Pigneau de Béhaine (Bá Đa Lộc) và ký Hiệp ước Véc-xai năm 1787.`,
      `Năm 1802, sau khi đánh bại Tây Sơn, ông lên ngôi hoàng đế, niên hiệu Gia Long, đóng đô ở Phú Xuân (Huế), lập ra nhà Nguyễn. Năm 1804, ông đặt tên nước là Việt Nam.`,
      `Ông xây dựng bộ máy nhà nước, ban hành Hoàng Việt luật lệ (Luật Gia Long), chú trọng quân sự. Ông mất năm 1820.`],
    'ham-nghi': [
      `Hàm Nghi (1871 – 1944) lên ngôi năm 1884, khi mới 13 tuổi, trong bối cảnh Pháp đã đặt ách bảo hộ lên Việt Nam. Ông chịu ảnh hưởng của phái chủ chiến do Tôn Thất Thuyết đứng đầu.`,
      `Đêm 4 rạng ngày 5 tháng 7 năm 1885, phái chủ chiến tổ chức cuộc phản công quân Pháp ở kinh thành Huế nhưng thất bại. Vua Hàm Nghi phải rời kinh thành ra Tân Sở (Quảng Trị) và ban Chiếu Cần Vương, kêu gọi nhân dân giúp vua cứu nước.`,
      `Năm 1888, ông bị bắt do kẻ phản bội và bị đưa sang Angiêri (Algérie), sống đến năm 1944. Ông trở thành lá cờ tinh thần của phong trào Cần Vương.`],
    'phan-boi-chau': [
      `Phan Bội Châu (1867 – 1940) quê ở Nghệ An, là nhà yêu nước và nhà cách mạng tiêu biểu đầu thế kỷ XX. Ông chủ trương dùng bạo động đánh Pháp, giành độc lập.`,
      `Năm 1904, ông thành lập Duy Tân hội, đề xướng phong trào Đông Du (1905 – 1908) đưa thanh niên sang Nhật Bản học tập. Năm 1912, ông thành lập Việt Nam Quang phục hội ở Quảng Châu (Trung Quốc) theo xu hướng dân chủ tư sản.`,
      `Năm 1925, ông bị mật thám Pháp bắt ở Thượng Hải, đưa về nước và bị quản thúc ở Huế đến khi mất. Ông để lại nhiều tác phẩm như Việt Nam vong quốc sử, Ngục trung thư, Tự phán.`],
    'phan-chau-trinh': [
      `Phan Châu Trinh (1872 – 1926) quê ở Quảng Nam, đỗ Phó bảng nhưng không theo con đường làm quan. Ông chủ trương cải cách, "khai dân trí, chấn dân khí, hậu dân sinh", đấu tranh bằng phương pháp ôn hòa, dựa vào dân và cải cách xã hội.`,
      `Ông cùng các sĩ phu khởi xướng phong trào Duy Tân ở Trung Kỳ, mở trường học, vận động bỏ búi tóc, mặc áo ngắn, chống mê tín, và ủng hộ Đông Kinh nghĩa thục. Năm 1908, phong trào chống thuế ở Trung Kỳ bùng nổ, ông bị bắt và đày ra Côn Đảo.`,
      `Sau đó, ông sang Pháp hoạt động, về nước năm 1925 và mất tại Sài Gòn năm 1926. Đám tang ông trở thành một cuộc biểu dương lòng yêu nước.`],
    'tran-phu': [
      `Trần Phú (1904 – 1931) quê ở Hà Tĩnh (sinh ở Quảng Nam), học ở Huế rồi sang Liên Xô học tại Trường Đại học Phương Đông. Về nước, ông hoạt động trong tổ chức cộng sản.`,
      `Tháng 10/1930, Hội nghị Ban Chấp hành Trung ương lâm thời họp ở Hương Cảng (Trung Quốc), đổi tên Đảng thành Đảng Cộng sản Đông Dương, thông qua Luận cương chính trị do ông soạn thảo, và bầu ông làm Tổng bí thư đầu tiên.`,
      `Tháng 4/1931, ông bị thực dân Pháp bắt ở Sài Gòn. Ông chịu nhiều cực hình nhưng vẫn giữ vững khí tiết, mất ngày 6/9/1931 khi mới 27 tuổi.`],
    'ho-chi-minh': [
      `Hồ Chí Minh (1890 – 1969), tên khai sinh là Nguyễn Sinh Cung, sinh ở Nam Đàn, Nghệ An. Năm 1911, từ bến cảng Nhà Rồng (Sài Gòn), Nguyễn Tất Thành ra đi tìm đường cứu nước. Năm 1920, Nguyễn Ái Quốc tham gia sáng lập Đảng Cộng sản Pháp và tìm thấy con đường cứu nước theo chủ nghĩa Mác – Lênin.`,
      `Năm 1925, ông thành lập Hội Việt Nam Cách mạng Thanh niên ở Quảng Châu. Đầu năm 1930, ông chủ trì Hội nghị hợp nhất các tổ chức cộng sản, thành lập Đảng Cộng sản Việt Nam. Tháng 1/1941, ông về nước trực tiếp lãnh đạo cách mạng, thành lập Mặt trận Việt Minh.`,
      `Ngày 2/9/1945, ông đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Ông giữ cương vị Chủ tịch nước và lãnh đạo cuộc kháng chiến chống Pháp, chống Mỹ. Ông mất ngày 2/9/1969. UNESCO tôn vinh ông là Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất (1987).`],
    'vo-nguyen-giap': [
      `Võ Nguyên Giáp (1911 – 2013) sinh ở Quảng Bình. Ông tham gia hoạt động cách mạng từ thời học sinh, sau đó là giáo viên dạy lịch sử và là một trong những cộng sự gần gũi của Chủ tịch Hồ Chí Minh.`,
      `Ông được giao nhiều trọng trách: Tổng tư lệnh Quân đội nhân dân Việt Nam, Bộ trưởng Quốc phòng. Ông chỉ huy chiến dịch Điện Biên Phủ năm 1954 với phương châm "đánh chắc, tiến chắc", góp phần kết thúc cuộc kháng chiến chống Pháp.`,
      `Ông là Đại tướng đầu tiên của Quân đội nhân dân Việt Nam, mất năm 2013, được nhân dân cả nước kính trọng như một vị tướng tài ba và nhân hậu.`],
    'le-duan': [
      `Lê Duẩn (1907 – 1986) quê ở Quảng Trị, tham gia cách mạng từ sớm, bị thực dân Pháp bắt giam ở nhà tù Hỏa Lò và Côn Đảo. Sau Cách mạng tháng Tám, ông giữ nhiều trọng trách ở Nam Bộ.`,
      `Tại Đại hội III của Đảng (1960), ông được bầu làm Bí thư thứ nhất (sau là Tổng bí thư), giữ chức vụ này cho đến khi qua đời năm 1986. Ông cùng Bộ Chính trị đề ra đường lối đồng thời tiến hành hai nhiệm vụ chiến lược ở hai miền, lãnh đạo cuộc kháng chiến chống Mỹ đến thắng lợi 1975.`],
    'truong-chinh': [
      `Trường Chinh (1907 – 1988), tên thật là Đặng Xuân Khu, quê ở Nam Định. Ông là một trong những người lãnh đạo chủ chốt của Đảng, giữ chức Tổng bí thư từ năm 1941 đến 1956 và một thời gian ngắn năm 1986.`,
      `Ông là tác giả của Đề cương về văn hóa Việt Nam (1943) và nhiều tác phẩm lý luận về kháng chiến. Tại Đại hội VI năm 1986, ông có vai trò quan trọng trong việc đề ra đường lối Đổi mới.`],
    'pham-van-dong': [
      `Phạm Văn Đồng (1906 – 2000) quê ở Quảng Ngãi, là một trong những học trò và cộng sự thân cận của Chủ tịch Hồ Chí Minh. Ông bị thực dân Pháp bắt đày ra Côn Đảo, sau Cách mạng tháng Tám giữ nhiều chức vụ quan trọng.`,
      `Ông làm Trưởng đoàn đại biểu Chính phủ Việt Nam Dân chủ Cộng hòa tại Hội nghị Genève 1954. Ông giữ chức Thủ tướng Chính phủ từ năm 1955 đến năm 1987.`],
    'nguyen-van-linh': [
      `Nguyễn Văn Linh (1915 – 1998) quê ở Hưng Yên, hoạt động cách mạng từ khi còn trẻ, từng bị bắt tù ở Côn Đảo. Ông có nhiều năm lãnh đạo phong trào cách mạng ở miền Nam.`,
      `Tại Đại hội VI (12/1986), ông được bầu làm Tổng bí thư và là người lãnh đạo khởi xướng công cuộc Đổi mới. Ông nhấn mạnh tinh thần "nói đi đôi với làm", mở đầu cho công cuộc Đổi mới đất nước.`]
  };

  /* ========================== Câu chuyện bên lề ========================== */
  const stories = {
    'au-co': [{ title: 'Bọc trăm trứng và lời hẹn chia tay', text: `Truyền thuyết kể Âu Cơ sinh ra một bọc trăm trứng, qua bảy ngày nở thành một trăm người con hồng hào, đẹp đẽ. Khi Lạc Long Quân phải trở về biển, hai người chia đôi đàn con, hẹn khi có việc thì báo cho nhau biết để cùng giúp đỡ. Câu chuyện giải thích vì sao người Việt gọi nhau là "đồng bào" và vì sao dân tộc ta tự nhận là "con Rồng cháu Tiên".` }],
    'gióng': [{ title: 'Cậu bé ba tuổi và bát cơm cà', text: `Theo truyền thuyết, cậu bé làng Phù Đổng đến ba tuổi vẫn nằm im không nói. Khi nghe sứ giả loan tin vua tìm người đánh giặc Ân, cậu bỗng cất tiếng xin mẹ gọi sứ giả vào. Từ đó, cậu ăn khỏe như thổi, bà con trong làng đem cơm cà góp nuôi. Câu chuyện nhắc rằng sức mạnh đánh giặc là sức mạnh của cả cộng đồng.` }],
    'ba-trieu': [{ title: 'Lời tuyên thệ của người nữ tướng', text: `Dân gian lưu truyền rằng khi có người khuyên Triệu Thị Trinh nên lấy chồng, bà đáp rằng bà chỉ muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ, chém cá kình ở biển Đông, đánh đuổi quân xâm lược, cứu dân khỏi cảnh chìm đắm, chứ không chịu khom lưng làm tì thiếp người ta. Dù là lời truyền miệng, câu nói thể hiện khí phách mà nhân dân gửi gắm vào người nữ anh hùng.` }],
    'ngo-quyen': [{ title: 'Bãi cọc ngầm trên sông Bạch Đằng', text: `Biết quân Nam Hán mạnh về thủy chiến, Ngô Quyền cho đóng hàng loạt cọc gỗ lớn, đầu bịt sắt nhọn, cắm ngầm ở lòng sông Bạch Đằng. Khi nước triều lên, ông cho thuyền nhẹ ra nhử địch tiến vào, đến lúc nước rút thì thuyền địch mắc vào bãi cọc, bị đánh tan tác. Đây là một đòn đánh thông minh, biết lợi dụng địa hình và quy luật thủy triều.` }],
    'dinh-bo-linh': [{ title: 'Cờ lau tập trận', text: `Truyền thuyết kể rằng Đinh Bộ Lĩnh thuở nhỏ mồ côi cha, đi chăn trâu cho chú. Cậu thường rủ lũ trẻ chăn trâu lấy bông lau làm cờ, chia nhau tập trận, đứa nào cũng nể phục. Từ trò chơi tuổi nhỏ ấy, ông lớn lên thành vị tướng thống nhất đất nước sau loạn mười hai sứ quân.` }],
    'ly-thai-to': [{ title: 'Rồng vàng hiện trên thuyền', text: `Sử sách chép rằng khi thuyền vua cập thành Đại La năm 1010, có rồng vàng hiện lên ở thuyền ngự. Nhà vua vui mừng cho đổi tên kinh thành là Thăng Long, nghĩa là "rồng bay lên", với hy vọng đất nước hưng thịnh lâu dài.` }],
    'ly-thuong-kiet': [{ title: 'Tiếng thơ thần bên sông Như Nguyệt', text: `Theo truyền thuyết, khi quân Tống áp sát phòng tuyến sông Như Nguyệt, đêm nọ quân sĩ nghe có tiếng ngâm bốn câu thơ vang lên từ đền thờ trên sông, khẳng định sông núi nước Nam là của vua Nam. Quân ta phấn chấn, giặc hoang mang. Bài thơ ấy về sau được gọi là bản tuyên ngôn độc lập đầu tiên của dân tộc.` }],
    'tran-thu-do': [{ title: '"Đầu thần chưa rơi xuống đất"', text: `Năm 1258, khi quân Mông Cổ tràn vào, vua Trần Thái Tông hỏi ý kiến Thái sư Trần Thủ Độ. Ông đáp, theo sử cũ, rằng nếu đầu thần chưa rơi xuống đất thì xin bệ hạ đừng lo. Câu nói thể hiện quyết tâm bảo vệ đất nước và niềm tin giữ vững tinh thần quân dân.` }],
    'tran-hung-dao': [{ title: '"Xin hãy chém đầu thần trước"', text: `Khi quân Nguyên đang mạnh, có người trong hoàng tộc lo sợ, bàn chuyện hàng giặc. Theo Đại Việt sử ký toàn thư, Trần Hưng Đạo tâu với vua rằng nếu bệ hạ muốn hàng, xin hãy chém đầu thần trước đã. Lời nói chắc nịch của vị Quốc công Tiết chế đã củng cố quyết tâm kháng chiến.` }],
    'tran-quoc-toan': [{ title: 'Quả cam bị bóp nát', text: `Quốc Toản đến bến Bình Than xin gặp vua bàn việc đánh giặc nhưng bị chặn ngoài thuyền vì còn nhỏ tuổi. Uất ức, cậu nắm chặt quả cam vua ban mà không hay đã bóp nát. Từ đó, câu chuyện "bóp nát quả cam" trở thành hình ảnh quen thuộc về lòng yêu nước của tuổi trẻ.` }],
    'le-lai': [{ title: 'Mặc áo bào đánh lạc hướng giặc', text: `Năm 1418, nghĩa quân Lam Sơn bị quân Minh vây ở núi Chí Linh. Lê Lai xin mặc áo bào của Lê Lợi, cầm quân xông ra giả làm chủ tướng để thu hút giặc, cứu Lê Lợi thoát hiểm. Ông bị bắt và hy sinh. Ngày giỗ ông (21 tháng 8 âm lịch) được nhân dân nhớ đến với câu "hai mốt Lê Lai, hai hai Lê Lợi".` }],
    'le-loi': [{ title: 'Sự tích Hồ Hoàn Kiếm', text: `Theo truyền thuyết, trong thời kỳ khởi nghĩa Lam Sơn, Lê Lợi nhận được thanh gươm thần. Sau khi chiến thắng, một lần ngự thuyền trên hồ Tả Vọng, rùa vàng nổi lên đòi lại gươm. Vua trả gươm, từ đó hồ mang tên Hồ Hoàn Kiếm (hồ Gươm), nhắc nhở việc giữ hòa bình.` }],
    'nguyen-trai': [{ title: 'Vụ án Lệ Chi Viên', text: `Năm 1442, vua Lê Thái Tông đi duyệt binh ở miền Đông và ghé thăm Nguyễn Trãi, rồi đột ngột mất tại Lệ Chi Viên (Bắc Ninh). Triều đình quy tội cho Nguyễn Trãi và Nguyễn Thị Lộ, ông bị xử tru di tam tộc. Phải đến năm 1464, vua Lê Thánh Tông mới giải oan và cho tìm lại con cháu còn sống sót.` }],
    'quang-trung': [{ title: 'Ăn Tết trước ở Tam Điệp', text: `Cuối năm 1788, trên đường ra Bắc, Quang Trung cho quân ăn Tết Nguyên đán sớm ở Tam Điệp và nói sẽ vào Thăng Long mở tiệc ăn mừng ngày mồng bảy Tết. Lời hẹn ấy đã thành sự thật: quân Tây Sơn tiến công thần tốc và đại thắng quân Thanh trong những ngày đầu xuân Kỷ Dậu 1789.` }],
    'ho-chi-minh': [{ title: 'Người phụ bếp trên tàu Đô đốc Latouche-Tréville', text: `Ngày 5/6/1911, anh thanh niên Nguyễn Tất Thành lấy tên Văn Ba, xin làm phụ bếp trên tàu Đô đốc Latouche-Tréville rời bến Nhà Rồng (Sài Gòn) sang phương Tây. Anh nói với bạn bè rằng muốn xem nước Pháp và các nước khác làm ăn thế nào để về giúp đồng bào. Chuyến đi ấy mở đầu hành trình tìm đường cứu nước kéo dài ba thập kỷ.` }]
  };

  /* ========================== Mốc thời gian mới ========================== */
  /* [năm, tiêu đề, mô tả, nhân vật, bài học, nhãn hiển thị tùy chọn] */
  const E = (year, title, desc, figs, lessonId, label) => ({ year, title, desc, figs: figs || [], lessonId: lessonId || '', label: label || '' });
  const moreVN = [
    E(1, 'Vương quốc Phù Nam hình thành', 'Quốc gia cổ ở Nam Bộ, thương mại biển phát triển, giao lưu với Ấn Độ và Trung Hoa (thế kỷ I – VII).', [], '10.5.3', 'Thế kỷ I'),
    E(192, 'Khu Liên lập nước Lâm Ấp (Chăm-pa)', 'Khu Liên nổi dậy ở Tượng Lâm, mở đầu lịch sử vương quốc Chăm-pa.', ['Khu Liên'], '10.5.2'),
    E(1075, 'Lý Thường Kiệt tiến công Ung Châu', 'Chủ động đánh vào các căn cứ chuẩn bị xâm lược của nhà Tống (1075 – 1076).', ['Lý Thường Kiệt'], '11.4.1'),
    E(1285, 'Chiến thắng Hàm Tử, Chương Dương', 'Quân dân Đại Việt phản công, giải phóng Thăng Long trong kháng chiến chống Nguyên lần hai.', ['Trần Quang Khải', 'Trần Hưng Đạo – Trần Quốc Tuấn'], '11.4.2'),
    E(1862, 'Hiệp ước Nhâm Tuất', 'Triều Nguyễn nhượng ba tỉnh miền Đông Nam Kỳ cho Pháp, bước đầu mất chủ quyền.', [], '11.5.1'),
    E(1884, 'Khởi nghĩa Yên Thế bùng nổ', 'Phong trào nông dân bảo vệ quê hương trước cuộc xâm lược của Pháp, kéo dài đến năm 1913.', ['Hoàng Hoa Thám'], '11.5.3'),
    E(1911, 'Nguyễn Tất Thành ra đi tìm đường cứu nước', 'Ngày 5/6/1911, từ bến Nhà Rồng, Nguyễn Tất Thành xuống tàu sang phương Tây.', ['Hồ Chí Minh'], '11.5.4'),
    E(1930, 'Xô viết Nghệ – Tĩnh', 'Đỉnh cao của phong trào cách mạng 1930 – 1931 do Đảng lãnh đạo.', ['Trần Phú'], '11.6.3'),
    E(1941, 'Thành lập Mặt trận Việt Minh', 'Ngày 19/5/1941, Mặt trận Việt Minh ra đời ở Pác Bó (Cao Bằng).', ['Hồ Chí Minh'], '11.6.3'),
    E(1946, 'Toàn quốc kháng chiến', 'Ngày 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến.', ['Hồ Chí Minh'], '12.3.1'),
    E(1947, 'Chiến dịch Việt Bắc thu – đông', 'Quân dân ta đánh bại cuộc tiến công lên căn cứ địa Việt Bắc của Pháp.', ['Võ Nguyên Giáp'], '12.3.2'),
    E(1950, 'Chiến dịch Biên giới thu – đông', 'Giải phóng một phần biên giới Việt – Trung, phá vỡ vòng vây của Pháp.', ['Võ Nguyên Giáp'], '12.3.2'),
    E(1960, 'Thành lập Mặt trận Dân tộc giải phóng miền Nam', 'Ngày 20/12/1960, Mặt trận ra đời sau phong trào Đồng khởi.', [], '12.4.1'),
    E(1968, 'Tổng tiến công và nổi dậy Tết Mậu Thân', 'Đòn tiến công đồng loạt vào các đô thị miền Nam, làm lung lay ý chí xâm lược của Mỹ.', [], '12.4.2'),
    E(1973, 'Hiệp định Paris', 'Ngày 27/1/1973, Mỹ cam kết rút quân, tôn trọng độc lập, chủ quyền của Việt Nam.', ['Lê Duẩn'], '12.4.3'),
    E(1976, 'Nước Cộng hòa xã hội chủ nghĩa Việt Nam', 'Quốc hội khóa VI quyết định tên nước và thống nhất đất nước về mặt nhà nước.', [], '12.5.1'),
    E(1979, 'Chiến tranh bảo vệ biên giới phía Bắc', 'Quân dân ta chiến đấu bảo vệ biên giới phía Bắc từ ngày 17/2/1979.', [], '12.5.2')
  ];
  const moreTW = [
    E(-3200, 'Nhà nước Ai Cập cổ đại hình thành', 'Menes thống nhất Thượng và Hạ Ai Cập, mở đầu văn minh sông Nin.', ['Menes (Nacmer)'], '10.2.1'),
    E(-1792, 'Bộ luật Hammurabi', 'Vua Hammurabi của Babylon ban hành bộ luật thành văn nổi tiếng của Lưỡng Hà.', ['Hammurabi'], '10.2.2'),
    E(-2500, 'Văn minh sông Ấn phát triển', 'Các đô thị cổ ở lưu vực sông Ấn như Mohenjo-daro, Harappa.', [], '10.2.3'),
    E(-268, 'Asoka lên ngôi (Ấn Độ)', 'Vua Asoka của đế quốc Maurya mở rộng lãnh thổ và truyền bá Phật giáo.', ['Asoka'], '10.2.3'),
    E(802, 'Vương quốc Angkor thành lập', 'Jayavarman II lập vương quốc Khmer thống nhất ở Campuchia.', [], '10.4.2'),
    E(1400, 'Văn minh Phục hưng lan rộng từ Italia', 'Nghệ thuật, văn học, khoa học phát triển rực rỡ với Leonardo da Vinci, Michelangelo…', ['Leonardo da Vinci', 'Michelangelo'], '10.2.6', 'Thế kỷ XIV – XVII'),
    E(1760, 'Cách mạng công nghiệp lần thứ nhất', 'Máy hơi nước của James Watt mở ra thời đại sản xuất bằng máy móc.', ['James Watt'], '10.3.1'),
    E(1870, 'Cách mạng công nghiệp lần thứ hai', 'Điện, động cơ đốt trong, dây chuyền sản xuất hàng loạt.', ['Thomas Edison', 'Henry Ford'], '10.3.2'),
    E(1922, 'Liên bang Xô viết thành lập', 'Ngày 30/12/1922, Liên bang Cộng hòa xã hội chủ nghĩa Xô viết (Liên Xô) ra đời.', ['Lenin'], '11.2.2'),
    E(1945, 'Indonesia tuyên bố độc lập', 'Ngày 17/8/1945, Sukarno đọc Tuyên ngôn độc lập của Indonesia.', ['Sukarno'], '11.3.1'),
    E(1947, 'Ấn Độ giành độc lập', 'Ngày 15/8/1947, Ấn Độ thoát khỏi ách thực dân Anh.', ['Mahatma Gandhi', 'Jawaharlal Nehru'], '11.3.1'),
    E(1949, 'Thành lập NATO', 'Tổ chức Hiệp ước Bắc Đại Tây Dương ra đời ngày 4/4/1949 trong Chiến tranh lạnh.', [], '12.1.1'),
    E(1957, 'Liên Xô phóng vệ tinh nhân tạo đầu tiên', 'Sputnik 1 mở đầu kỷ nguyên chinh phục vũ trụ.', [], '12.1.3'),
    E(1959, 'Cách mạng Cuba thắng lợi', 'Phong trào do Fidel Castro lãnh đạo lật đổ chế độ độc tài.', ['Fidel Castro'], '11.3.2'),
    E(1960, 'Năm châu Phi', 'Mười bảy nước châu Phi giành độc lập trong năm 1960.', ['Kwame Nkrumah'], '11.3.2'),
    E(1967, 'Thành lập ASEAN', 'Ngày 8/8/1967, năm nước ký Tuyên bố Băng Cốc thành lập ASEAN.', ['Adam Malik', 'Thanat Khoman'], '12.2.1'),
    E(1989, 'Bức tường Berlin sụp đổ', 'Ngày 9/11/1989, mở đầu quá trình thống nhất nước Đức và sự thay đổi ở châu Âu.', [], '12.1.2'),
    E(1994, 'Nelson Mandela làm Tổng thống Nam Phi', 'Chế độ phân biệt chủng tộc apartheid chấm dứt sau cuộc bầu cử đa chủng tộc.', ['Nelson Mandela'], '11.3.2'),
    E(1995, 'Tổ chức Thương mại thế giới (WTO) thành lập', 'Ngày 1/1/1995, WTO thay thế GATT, thúc đẩy toàn cầu hóa kinh tế.', [], '12.1.3')
  ];

  /* Ánh xạ mốc có sẵn (data.more.js) -> bài học, theo năm */
  const lessonByYear = {
    vn: { '-700': '10.5.1', '-257': '10.5.1', '-179': '10.5.1', 968: '10.5.4', 981: '11.4.1', 1009: '10.5.4', 1010: '10.5.4', 1070: '10.5.4', 1077: '11.4.1', 1225: '10.5.4',
      1258: '11.4.2', 1284: '11.4.2', 1288: '11.4.2', 1400: '10.5.4', 1407: '11.4.3', 1418: '11.4.3', 1427: '11.4.3', 1428: '11.4.3', 1483: '10.5.4', 1527: '10.5.4', 1558: '10.5.4',
      1771: '11.4.4', 1785: '11.4.4', 1789: '11.4.4', 1802: '10.5.4', 1858: '11.5.1', 1884: '11.5.1', 1885: '11.5.2', 1905: '11.5.4', 1930: '11.6.2', 1945: '11.6.4', 1954: '12.3.3',
      1975: '12.4.3', 1986: '12.6.1', 1995: '12.2.3', 2007: '12.6.3' },
    tw: { '-776': '10.2.5', '-509': '10.2.5', '-27': '10.2.5', 476: '10.2.5', 1517: '10.2.6', 1642: '11.1.1', 1776: '11.1.2', 1789: '11.1.3', 1917: '11.2.1', 1945: '12.1.1', 1947: '12.1.1', 1991: '12.1.2' }
  };

  /* Tư liệu (bài viết) -> bài học liên quan */
  const articleLessons = {
    'a-tayson-ngochoi': ['11.4.4'], 'a-bachdang-938': ['10.5.4'], 'a-diennhong-1284': ['11.4.2'], 'a-1285-hungdao': ['11.4.2'],
    'a-hautran': ['10.5.4'], 'a-nungtricao': ['11.4.1'], 'a-nhunguyet-1077': ['11.4.1'], 'a-haibatrung': ['10.5.4'],
    'a-vanlang': ['10.5.1'], 'a-cmt8': ['11.6.4']
  };

  /* Tham khảo chung cho từng thời kỳ */
  const periodRefs = [];

  return { refs, female, bios, stories, moreVN, moreTW, lessonByYear, articleLessons, periodRefs };
})();
