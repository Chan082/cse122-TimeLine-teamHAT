/* Sử Việt — dữ liệu mục "Khác": thời kỳ tư liệu, bài viết mẫu, nhân vật, dòng lịch sử song song */
window.SV = window.SV || {};
SV.MORE = (function () {
  /* ===================== Thời kỳ (Tư liệu lịch sử) ===================== */
  const periods = [
    { id: 'hong-bang', icon: '', name: 'Hồng Bàng & Văn Lang – Âu Lạc', range: '2879 TCN – 179 TCN',
      desc: 'Thời kỳ dựng nước đầu tiên của dân tộc Việt Nam, từ truyền thuyết Lạc Long Quân – Âu Cơ đến nhà nước Âu Lạc của An Dương Vương.' },
    { id: 'bac-thuoc', icon: '', name: 'Bắc thuộc & các cuộc khởi nghĩa', range: '179 TCN – 938',
      desc: 'Hơn một nghìn năm các triều đại phương Bắc đô hộ và những cuộc khởi nghĩa giành lại độc lập của Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng…' },
    { id: 'ngo-dinh-le', icon: '', name: 'Ngô – Đinh – Tiền Lê', range: '939 – 1009',
      desc: 'Buổi đầu nền tự chủ với Ngô Quyền, Đinh Bộ Lĩnh thống nhất 12 sứ quân và Lê Hoàn đánh bại quân Tống xâm lược lần thứ nhất.' },
    { id: 'ly', icon: '', name: 'Triều Lý', range: '1009 – 1225',
      desc: 'Triều đại định đô Thăng Long, mở mang văn hiến, dựng Văn Miếu – Quốc Tử Giám, đánh tan quân Tống lần thứ hai trên sông Như Nguyệt.' },
    { id: 'tran', icon: '', name: 'Triều Trần', range: '1225 – 1400',
      desc: 'Hào khí Đông A và ba lần đánh thắng quân Nguyên – Mông, sản sinh ra Trần Hưng Đạo, Trần Quốc Toản, Trần Nhân Tông.' },
    { id: 'ho-hau-tran', icon: '', name: 'Hồ & Hậu Trần', range: '1400 – 1427',
      desc: 'Cải cách của Hồ Quý Ly, ách đô hộ của nhà Minh và các cuộc kháng chiến của hậu duệ nhà Trần.' },
    { id: 'le', icon: '', name: 'Lê sơ – Lê trung hưng', range: '1428 – 1788',
      desc: 'Lê Lợi khởi nghĩa Lam Sơn, mười năm chống Minh, lập nên triều Lê. Giai đoạn Lê trung hưng kéo dài với cục diện Trịnh – Nguyễn phân tranh.' },
    { id: 'tay-son', icon: '', name: 'Triều Tây Sơn', range: '1771 – 1802',
      desc: 'Phong trào Tây Sơn của ba anh em Nguyễn Nhạc – Nguyễn Huệ – Nguyễn Lữ, đại phá quân Xiêm ở Rạch Gầm – Xoài Mút và quân Thanh ở Ngọc Hồi – Đống Đa.' },
    { id: 'nguyen', icon: '', name: 'Triều Nguyễn & cận đại', range: '1802 – 1945',
      desc: 'Triều đại phong kiến cuối cùng, thực dân Pháp xâm lược, các phong trào yêu nước và Cách mạng tháng Tám 1945.' },
    { id: 'nhan-vat', icon: '', name: 'Nhân vật lịch sử', range: 'Mọi thời kỳ', desc: 'Tư liệu, câu chuyện và bài viết về các nhân vật lịch sử.' },
    { id: 'tuc-le', icon: '', name: 'Tục lệ người Việt cổ', range: 'Mọi thời kỳ', desc: 'Phong tục, tập quán, đời sống văn hóa của người Việt xưa.' }
  ];

  /* ============================ Bài viết mẫu ============================ */
  const articles = [
    { id: 'a-tayson-ngochoi', periodId: 'tay-son', authorId: 'u-gv2', createdAt: '2026-04-15T16:00:00.000Z', readMin: 8, views: 7563,
      title: 'Hoàng đế Quang Trung và chiến thắng Ngọc Hồi – Đống Đa',
      summary: 'Mùa xuân năm Kỷ Dậu 1789, vua Quang Trung – Nguyễn Huệ chỉ huy đại quân thần tốc tiến ra Bắc, đại phá 29 vạn quân Thanh xâm lược.',
      body: [
        'Cuối năm 1788, lấy cớ giúp nhà Lê khôi phục ngôi vua, nhà Thanh cử Tôn Sĩ Nghị đem khoảng 29 vạn quân sang xâm lược nước ta và nhanh chóng chiếm đóng Thăng Long. Trước tình thế đó, ngày 25/12/1788 Nguyễn Huệ lên ngôi hoàng đế tại Phú Xuân, lấy niên hiệu Quang Trung, rồi lập tức đem quân ra Bắc.',
        'Đại quân hành quân thần tốc. Đến Nghệ An, Quang Trung cho tuyển thêm quân, duyệt binh và chia quân làm năm đạo. Quân Tây Sơn ăn Tết Nguyên đán sớm tại Tam Điệp, hẹn “mồng bảy mở tiệc ăn mừng ở Thăng Long”.',
        'Rạng sáng mồng 5 Tết Kỷ Dậu (30/1/1789), quân Tây Sơn tiến công đồn Hà Hồi rồi đồn Ngọc Hồi – cứ điểm kiên cố nhất của địch. Cùng lúc, đạo quân do Đô đốc Long đánh vào Đống Đa. Quân Thanh hoảng loạn, Tôn Sĩ Nghị bỏ chạy, quân Thanh tan rã chỉ trong vài ngày.',
        'Chiến thắng Ngọc Hồi – Đống Đa chấm dứt cuộc xâm lược của nhà Thanh, bảo vệ nền độc lập dân tộc và thể hiện tài thao lược của người anh hùng áo vải Quang Trung.'] },
    { id: 'a-bachdang-938', periodId: 'ngo-dinh-le', authorId: 'u-gv1', createdAt: '2026-05-20T10:55:57.000Z', readMin: 3, views: 5996,
      title: 'Chiến thắng Bạch Đằng năm 938 và sự nghiệp của Ngô Quyền',
      summary: 'Sau khi Khúc Thừa Dụ giành quyền tự chủ năm 905, các họ Khúc, họ Dương kế tiếp nhau gây dựng nền tự chủ ngày một vững. Năm 938 Ngô Quyền đánh bại quân Nam Hán.',
      body: [
        'Năm 937, Kiều Công Tiễn giết Dương Đình Nghệ để đoạt quyền, rồi cầu cứu nhà Nam Hán. Ngô Quyền – con rể của Dương Đình Nghệ – từ Ái Châu đem quân ra Bắc, giết Kiều Công Tiễn và chuẩn bị đón đánh quân Nam Hán.',
        'Ngô Quyền cho quân đóng cọc gỗ đầu bịt sắt nhọn xuống lòng sông Bạch Đằng, lợi dụng thủy triều lên xuống. Khi nước triều lên, ông cho thuyền nhẹ ra nhử địch vào trận địa cọc; khi triều rút, thuyền giặc mắc cạn và bị đánh tan. Thái tử Hoằng Tháo của Nam Hán tử trận.',
        'Năm 939, Ngô Quyền xưng vương, đóng đô ở Cổ Loa, mở đầu thời kỳ độc lập lâu dài của dân tộc sau hơn một nghìn năm Bắc thuộc.'] },
    { id: 'a-diennhong-1284', periodId: 'tran', authorId: 'u-gv1', createdAt: '2026-05-20T10:08:59.000Z', readMin: 3, views: 4317,
      title: 'Hội nghị Diên Hồng và hào khí Đông A',
      summary: 'Đại Việt trước cơn bão Nguyên – Mông. Sau khi quân Nguyên lần thứ nhất bị đánh bại năm 1258, đế quốc Nguyên tiếp tục chuẩn bị xâm lược lần hai vào năm 1284.',
      body: [
        'Năm 1284, trước nguy cơ quân Nguyên tràn sang, vua Trần Nhân Tông mời các bô lão trong cả nước về điện Diên Hồng để hỏi ý kiến: nên hòa hay nên đánh.',
        'Các bô lão đồng thanh hô “Đánh!”. Quyết tâm ấy thể hiện ý chí đoàn kết toàn dân, tạo nên sức mạnh để Đại Việt ba lần đánh thắng quân Nguyên – Mông trong các năm 1258, 1285 và 1288.',
        'Hội nghị Diên Hồng là biểu tượng của tinh thần dân chủ, đoàn kết giữa triều đình và nhân dân trong lịch sử dân tộc.'] },
    { id: 'a-1285-hungdao', periodId: 'tran', authorId: 'u-gv1', createdAt: '2026-05-26T22:44:14.000Z', readMin: 12, views: 253,
      title: 'Năm 1285: Khi Hưng Đạo Vương mất Thăng Long nhưng không mất cuộc chiến',
      summary: 'Năm 1285, khi Hưng Đạo Vương trấn giữ biên cương, quân Nguyên tràn vào Đại Việt với khí thế tưởng chừng không gì ngăn nổi.',
      body: [
        'Đầu năm 1285, quân Nguyên do Thoát Hoan chỉ huy ồ ạt tiến vào Đại Việt. Trước thế giặc mạnh, Trần Hưng Đạo (Trần Quốc Tuấn) chủ trương rút lui chiến lược, tạm bỏ kinh thành Thăng Long để bảo toàn lực lượng.',
        'Khi quân Nguyên kéo dài chiến tuyến, thiếu lương thực và mệt mỏi vì khí hậu, quân dân nhà Trần chuyển sang phản công, giành thắng lợi ở Tây Kết, Hàm Tử, Chương Dương rồi giải phóng Thăng Long vào tháng 6/1285.',
        'Bài học lớn của cuộc kháng chiến là biết “lấy yếu chống mạnh”, lấy ngắn đánh dài, kết hợp sức mạnh quân đội với lòng dân.'] },
    { id: 'a-hautran', periodId: 'ho-hau-tran', authorId: 'u-gv2', createdAt: '2026-05-25T10:09:41.000Z', readMin: 10, views: 446,
      title: 'Nhà Hậu Trần thất bại vì đâu?',
      summary: 'Chiến thắng lẫy lừng nhưng lại bị chôn vùi bởi một quyết định sai lầm của nhà vua: nhìn lại nguyên nhân thất bại của phong trào Hậu Trần.',
      body: [
        'Sau khi nhà Hồ sụp đổ năm 1407, các hậu duệ nhà Trần như Giản Định Đế và Trùng Quang Đế (Trần Quý Khoáng) tiếp tục dựng cờ chống quân Minh (1407 – 1413).',
        'Giản Định Đế từng giành thắng lợi ở Bồ Cô (1408), nhưng nội bộ chia rẽ khi nhà vua giết hai tướng tài Đặng Tất và Nguyễn Cảnh Chân. Lực lượng vì thế tan rã, Trần Quý Khoáng phải lập chính quyền riêng.',
        'Dù chiến đấu bền bỉ, phong trào thiếu sự thống nhất, thiếu hậu phương vững chắc và bị quân Minh bao vây; năm 1413, Trùng Quang Đế bị bắt. Bài học lớn: đoàn kết nội bộ và dựa vào dân là điều kiện sống còn của một cuộc khởi nghĩa.'] },
    { id: 'a-nungtricao', periodId: 'ly', authorId: 'u-gv2', createdAt: '2026-05-26T22:35:16.000Z', readMin: 13, views: 217,
      title: 'Nùng Trí Cao – vị thủ lĩnh vùng biên cương khiến nhà Tống phải dè chừng',
      summary: 'Nùng Trí Cao là thủ lĩnh dân tộc Nùng ở vùng Cao Bằng, một nhân vật lớn của vùng biên giới Việt – Trung giữa thế kỷ XI.',
      body: [
        'Nùng Trí Cao xuất thân từ thủ lĩnh người Nùng ở châu Quảng Nguyên (nay thuộc Cao Bằng), từng nhiều lần chống lại sự kiểm soát của nhà Lý và nhà Tống ở vùng biên giới.',
        'Năm 1052, ông xưng hoàng đế, lập nước Đại Nam rồi tiến đánh Ung Châu cùng nhiều châu thành của nhà Tống, làm rung chuyển cả vùng Lưỡng Quảng. Đến năm 1053, quân Tống do Địch Thanh chỉ huy mới đánh bại được lực lượng của ông.',
        'Câu chuyện về Nùng Trí Cao cho thấy vùng miền núi phía Bắc luôn là địa bàn quan trọng, phức tạp trong quan hệ Đại Việt – Trung Hoa thời Lý.'] },
    { id: 'a-nhunguyet-1077', periodId: 'ly', authorId: 'u-gv1', createdAt: '2026-06-02T09:30:00.000Z', readMin: 6, views: 1892,
      title: 'Kháng chiến chống Tống (1075 – 1077) và bài thơ “Nam quốc sơn hà”',
      summary: 'Lý Thường Kiệt chủ động tiến công để phòng vệ, sau đó lập phòng tuyến sông Như Nguyệt đánh bại quân Tống.',
      body: [
        'Cuối năm 1075, biết nhà Tống chuẩn bị xâm lược, Lý Thường Kiệt chủ động đem quân đánh vào Ung Châu, Khâm Châu, Liêm Châu để phá tan căn cứ chuẩn bị của địch, rồi rút về nước.',
        'Năm 1077, quân Tống kéo sang, bị chặn lại ở phòng tuyến sông Như Nguyệt. Trên chiến tuyến vang lên bài thơ “Nam quốc sơn hà Nam đế cư”, được coi là bản tuyên ngôn độc lập đầu tiên của dân tộc.',
        'Cuối cùng Lý Thường Kiệt chủ động đề nghị giảng hòa, vừa giữ vững độc lập vừa bảo toàn quan hệ lâu dài với nhà Tống.'] },
    { id: 'a-haibatrung', periodId: 'bac-thuoc', authorId: 'u-gv1', createdAt: '2026-06-05T08:00:00.000Z', readMin: 5, views: 3120,
      title: 'Khởi nghĩa Hai Bà Trưng (năm 40)',
      summary: 'Cuộc khởi nghĩa đầu tiên trong thời Bắc thuộc, mở đầu cho truyền thống đấu tranh giành độc lập của dân tộc.',
      body: [
        'Chính sách cai trị hà khắc của Thái thú Tô Định khiến nhân dân Giao Chỉ vô cùng căm phẫn. Mùa xuân năm 40, Trưng Trắc cùng em là Trưng Nhị dựng cờ khởi nghĩa ở Hát Môn.',
        'Nghĩa quân nhanh chóng đánh chiếm Mê Linh, Cổ Loa, Luy Lâu; Tô Định bỏ chạy. Trưng Trắc lên làm vua, đóng đô ở Mê Linh.',
        'Năm 42 – 43, nhà Hán cử Mã Viện đem quân sang đàn áp. Cuộc kháng chiến thất bại, Hai Bà Trưng hy sinh ở Cẩm Khê, nhưng ý chí độc lập được nối tiếp qua nhiều thế kỷ.'] },
    { id: 'a-vanlang', periodId: 'hong-bang', authorId: 'u-gv1', createdAt: '2026-06-08T14:20:00.000Z', readMin: 5, views: 2480,
      title: 'Nhà nước Văn Lang và các vua Hùng',
      summary: 'Nhà nước đầu tiên của người Việt, đóng đô ở Phong Châu, gắn với nền văn hóa Đông Sơn rực rỡ.',
      body: [
        'Khoảng thế kỷ VII TCN, trên cơ sở liên minh các bộ lạc, thủ lĩnh bộ Văn Lang xưng là Hùng Vương, lập nên nhà nước Văn Lang, đóng đô ở Phong Châu (nay thuộc Phú Thọ).',
        'Cư dân Văn Lang sống chủ yếu bằng nghề trồng lúa nước, có trình độ luyện kim cao với những chiếc trống đồng nổi tiếng của văn hóa Đông Sơn.',
        'Đến thế kỷ III TCN, Thục Phán hợp nhất hai bộ lạc Âu Việt và Lạc Việt, lập nên nhà nước Âu Lạc, đóng đô ở Cổ Loa.'] },
    { id: 'a-cmt8', periodId: 'nguyen', authorId: 'u-gv2', createdAt: '2026-06-12T07:45:00.000Z', readMin: 7, views: 4210,
      title: 'Cách mạng tháng Tám 1945 và Tuyên ngôn Độc lập',
      summary: 'Chỉ trong vòng nửa tháng, Tổng khởi nghĩa đã giành chính quyền trong cả nước; ngày 2/9/1945 nước Việt Nam Dân chủ Cộng hòa ra đời.',
      body: [
        'Cuối tháng 8/1945, khi phát xít Nhật đầu hàng Đồng minh, Đảng Cộng sản Đông Dương và Mặt trận Việt Minh phát động Tổng khởi nghĩa. Ngày 19/8 giành chính quyền ở Hà Nội, 23/8 ở Huế, 25/8 ở Sài Gòn.',
        'Ngày 2/9/1945, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, tuyên bố khai sinh nước Việt Nam Dân chủ Cộng hòa.',
        'Cách mạng tháng Tám là thắng lợi đầu tiên của một dân tộc thuộc địa tự giải phóng, mở ra kỷ nguyên độc lập, tự do cho dân tộc.'] }
  ];

  /* ====================== Nhân vật lịch sử ====================== */
  const R1 = 'Vua, chúa và người lập chính quyền';
  const R2 = 'Lãnh đạo khởi nghĩa, phong trào và anh hùng';
  const R3 = 'Tướng lĩnh, quan lại, nhà ngoại giao và hoạt động chính trị';
  const R4 = 'Nhà tư tưởng, văn hóa, giáo dục và khoa học';
  const R5 = 'Nhân vật nước ngoài liên quan trực tiếp';
  const R6 = 'Lãnh đạo thế giới và nhân vật đối chiếu';
  const VN = 'Việt Nam', QH = 'Quan hệ Việt Nam – nước ngoài', TG = 'Thế giới';
  const NV = 'Nhân vật lịch sử', TT = 'Nhân vật truyền thuyết';

  const figurePeriods = [
    { id: 'f1', title: 'Thời dựng nước: Hồng Bàng – Âu Lạc', sub: 'Truyền thuyết – thế kỷ II TCN', note: 'Thời Hồng Bàng – Văn Lang: niên đại ước lệ, theo truyền thuyết.' },
    { id: 'f2', title: 'Bắc thuộc và đấu tranh giành quyền tự chủ', sub: 'Thế kỷ II TCN – 938', note: 'Các chính quyền tự chủ (Trưng Nữ Vương, Vạn Xuân, Khúc – Dương) xen giữa những thời thuộc Hán, Ngô, Tùy, Đường.' },
    { id: 'f3', title: 'Ngô – Đinh – Tiền Lê', sub: '939 – 1009', note: 'Giai đoạn xác lập nền độc lập, tự chủ lâu dài sau Bắc thuộc.' },
    { id: 'f4', title: 'Nhà Lý', sub: '1009 – 1225', note: 'Dời đô ra Thăng Long, xây dựng nhà nước quân chủ tập quyền.' },
    { id: 'f5', title: 'Nhà Trần – nhà Hồ', sub: '1225 – 1407', note: 'Ba lần kháng chiến chống Mông – Nguyên và cải cách của Hồ Quý Ly.' },
    { id: 'f6', title: 'Minh thuộc và khởi nghĩa Lam Sơn', sub: '1407 – 1428', note: 'Nhà Minh đô hộ và cuộc khởi nghĩa Lam Sơn do Lê Lợi lãnh đạo.' },
    { id: 'f7', title: 'Lê sơ', sub: '1428 – 1527', note: 'Thời kỳ cực thịnh của chế độ quân chủ, tiêu biểu là triều vua Lê Thánh Tông.' },
    { id: 'f8', title: 'Nhà Mạc, Lê trung hưng và thời Trịnh – Nguyễn phân tranh', sub: '1527 – 1771', note: 'Đất nước chia cắt: Nam – Bắc triều, Đàng Trong – Đàng Ngoài.' },
    { id: 'f9', title: 'Tây Sơn', sub: '1771 – 1802', note: 'Phong trào nông dân lớn nhất thế kỷ XVIII, thống nhất đất nước và đánh bại ngoại xâm.' },
    { id: 'f10', title: 'Nhà Nguyễn và quá trình Pháp xâm lược', sub: '1802 – 1884', note: 'Nhà Nguyễn lập nước, thực dân Pháp xâm lược và nhân dân kháng chiến.' },
    { id: 'f11', title: 'Phong trào yêu nước và cách mạng đến năm 1945', sub: '1885 – 1945', note: 'Từ Cần Vương, Đông Du đến sự ra đời của Đảng Cộng sản và Cách mạng tháng Tám.' },
    { id: 'f12', title: 'Việt Nam từ năm 1945 đến nay', sub: '1945 – nay', note: 'Kháng chiến chống Pháp, chống Mỹ, thống nhất đất nước và Đổi mới.' },
    { id: 'f13', title: 'Nhân vật thế giới và đối chiếu lịch sử', sub: 'Cổ đại – hiện đại', note: 'Những nhân vật thế giới thường gặp trong chương trình Lịch sử 10 – 11 – 12.' }
  ];

  /* [id, tên, kỳ, vai trò, niên đại, năm gắn timeline, tóm tắt, chính thể, phạm vi, loại] */
  const F = (id, name, p, role, years, year, summary, dyn, scope, kind) =>
    ({ id: 'f-' + id, name, periodId: p, role, years: years || '', year: year == null ? null : year, summary, dynasty: dyn || '', scope: scope || VN, kind: kind || NV });
  const figures = [
    F('kdv', 'Kinh Dương Vương', 'f1', R1, '', -2879, 'Theo truyền thuyết, là thủy tổ của người Việt và là vua đầu tiên của họ Hồng Bàng, lập nước Xích Quỷ.', 'Hồng Bàng', VN, TT),
    F('llq', 'Lạc Long Quân', 'f1', R1, '', -2879, 'Theo truyền thuyết, là cha của các vua Hùng, kết duyên với Âu Cơ và sinh ra bọc trăm trứng.', 'Hồng Bàng', VN, TT),
    F('au-co', 'Âu Cơ', 'f1', R1, '', -2879, 'Mẹ Tiên trong truyền thuyết, cùng Lạc Long Quân sinh trăm con, là tổ mẫu của người Việt.', 'Hồng Bàng', VN, TT),
    F('hung', 'Hùng Vương', 'f1', R1, '', -700, 'Các vua Hùng đứng đầu nhà nước Văn Lang, đóng đô ở Phong Châu (Phú Thọ), gắn với văn hóa Đông Sơn.', 'Văn Lang', VN, TT),
    F('adv', 'An Dương Vương – Thục Phán', 'f1', R1, '257 – 179 TCN', -257, 'Hợp nhất Âu Việt và Lạc Việt, lập nước Âu Lạc, xây thành Cổ Loa; bị Triệu Đà thôn tính năm 179 TCN.', 'Âu Lạc'),
    F('gióng', 'Thánh Gióng', 'f1', R2, '', -700, 'Người anh hùng trong truyền thuyết, biểu tượng cho tinh thần đánh giặc giữ nước của thời Hùng Vương.', 'Văn Lang', VN, TT),

    F('trieu-da', 'Triệu Đà', 'f2', R5, '207 – 137 TCN', -179, 'Người lập nước Nam Việt; năm 179 TCN đánh chiếm Âu Lạc, mở đầu thời kỳ Bắc thuộc lần thứ nhất.', 'Nam Việt', QH),
    F('trung-trac', 'Trưng Trắc – Trưng Vương', 'f2', R2, '? – 43', 40, 'Cùng em là Trưng Nhị lãnh đạo khởi nghĩa năm 40, xưng vương, đóng đô ở Mê Linh.', 'Trưng Nữ Vương'),
    F('trung-nhi', 'Trưng Nhị', 'f2', R2, '? – 43', 40, 'Em gái Trưng Trắc, cùng chị lãnh đạo cuộc khởi nghĩa chống Đông Hán và hy sinh năm 43.', 'Trưng Nữ Vương'),
    F('ma-vien', 'Mã Viện', 'f2', R5, '14 TCN – 49', 43, 'Tướng nhà Đông Hán, đem quân sang đàn áp khởi nghĩa Hai Bà Trưng năm 42 – 43.', 'Đông Hán', QH),
    F('ba-trieu', 'Triệu Thị Trinh – Bà Triệu', 'f2', R2, '226 – 248', 248, 'Lãnh đạo cuộc khởi nghĩa chống nhà Ngô ở Cửu Chân năm 248.', 'Thuộc Ngô'),
    F('ly-bi', 'Lý Bí – Lý Nam Đế', 'f2', R1, '503 – 548', 544, 'Khởi nghĩa chống nhà Lương, năm 544 lên ngôi, lập nước Vạn Xuân.', 'Vạn Xuân – Tiền Lý'),
    F('trieu-quang-phuc', 'Triệu Quang Phục – Triệu Việt Vương', 'f2', R1, '? – 571', 548, 'Kế tục Lý Nam Đế, dùng lối đánh du kích ở đầm Dạ Trạch chống quân Lương.', 'Vạn Xuân – Tiền Lý'),
    F('mai-thuc-loan', 'Mai Thúc Loan – Mai Hắc Đế', 'f2', R2, '? – 723', 722, 'Lãnh đạo khởi nghĩa năm 722 chống nhà Đường, xưng đế, đóng đô ở Vạn An (Nghệ An).', 'Thuộc Đường'),
    F('phung-hung', 'Phùng Hưng – Bố Cái Đại Vương', 'f2', R2, '? – 791', 791, 'Khởi nghĩa chống nhà Đường, chiếm phủ Tống Bình; được nhân dân suy tôn Bố Cái Đại Vương.', 'Thuộc Đường'),
    F('khuc-thua-du', 'Khúc Thừa Dụ', 'f2', R1, '? – 907', 905, 'Năm 905 giành quyền tự chủ cho người Việt, đặt nền móng cho họ Khúc.', 'Họ Khúc'),
    F('duong-dinh-nghe', 'Dương Đình Nghệ', 'f2', R3, '? – 937', 931, 'Đánh đuổi quân Nam Hán, giành lại quyền tự chủ năm 931; bị Kiều Công Tiễn sát hại năm 937.', 'Họ Dương'),

    F('ngo-quyen', 'Ngô Quyền', 'f3', R1, '897 – 944', 938, 'Chỉ huy chiến thắng Bạch Đằng năm 938; xưng vương năm 939, đóng đô ở Cổ Loa.', 'Nhà Ngô'),
    F('dinh-bo-linh', 'Đinh Tiên Hoàng – Đinh Bộ Lĩnh', 'f3', R1, '924 – 979', 968, 'Dẹp loạn 12 sứ quân, lên ngôi hoàng đế năm 968, đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư.', 'Nhà Đinh'),
    F('le-hoan', 'Lê Đại Hành – Lê Hoàn', 'f3', R1, '941 – 1005', 981, 'Lên ngôi năm 980, chỉ huy cuộc kháng chiến chống Tống lần thứ nhất (981).', 'Tiền Lê'),

    F('ly-thai-to', 'Lý Thái Tổ – Lý Công Uẩn', 'f4', R1, '974 – 1028', 1010, 'Lập nhà Lý năm 1009, năm 1010 dời đô từ Hoa Lư ra Thăng Long.', 'Nhà Lý'),
    F('ly-nhan-tong', 'Lý Nhân Tông', 'f4', R1, '1066 – 1128', 1075, 'Vua thời kháng chiến chống Tống (1075 – 1077); trong thời trị vì dựng Văn Miếu, mở khoa thi.', 'Nhà Lý'),
    F('ly-thuong-kiet', 'Lý Thường Kiệt', 'f4', R3, '1019 – 1105', 1077, 'Danh tướng, chỉ huy kháng chiến chống Tống (1075 – 1077); tác giả của bài thơ “Nam quốc sơn hà”.', 'Nhà Lý'),
    F('y-lan', 'Nguyên phi Ỷ Lan', 'f4', R3, '? – 1117', 1072, 'Hoàng thái hậu có công trong việc điều hành triều chính khi Lý Nhân Tông còn nhỏ.', 'Nhà Lý'),
    F('nung-tri-cao', 'Nùng Trí Cao', 'f4', R2, '1025 – 1055', 1052, 'Thủ lĩnh người Nùng ở Quảng Nguyên, nổi dậy chống nhà Tống năm 1052.', 'Vùng biên giới', QH),

    F('tran-thu-do', 'Trần Thủ Độ', 'f5', R3, '1194 – 1264', 1225, 'Người đứng sau việc chuyển giao quyền lực từ nhà Lý sang nhà Trần năm 1225.', 'Nhà Trần'),
    F('tran-thai-tong', 'Trần Thái Tông', 'f5', R1, '1218 – 1277', 1225, 'Vị vua đầu tiên của nhà Trần (1225), lãnh đạo cuộc kháng chiến chống Mông Cổ năm 1258.', 'Nhà Trần'),
    F('tran-nhan-tong', 'Trần Nhân Tông', 'f5', R1, '1258 – 1308', 1284, 'Vua anh minh, triệu tập Hội nghị Diên Hồng, lãnh đạo kháng chiến chống Nguyên; sau xuất gia lập thiền phái Trúc Lâm.', 'Nhà Trần'),
    F('tran-hung-dao', 'Trần Hưng Đạo – Trần Quốc Tuấn', 'f5', R3, '? – 1300', 1288, 'Quốc công Tiết chế, chỉ huy ba lần kháng chiến chống Mông – Nguyên; tác giả “Hịch tướng sĩ”.', 'Nhà Trần'),
    F('tran-quang-khai', 'Trần Quang Khải', 'f5', R3, '1241 – 1294', 1285, 'Danh tướng, tham gia chỉ huy chiến thắng Chương Dương (1285).', 'Nhà Trần'),
    F('tran-quoc-toan', 'Trần Quốc Toản', 'f5', R2, '1267 – 1285', 1285, 'Thiếu niên anh hùng, giương cờ “Phá cường địch, báo hoàng ân”, hy sinh trong kháng chiến chống Nguyên.', 'Nhà Trần'),
    F('chu-van-an', 'Chu Văn An', 'f5', R4, '1292 – 1370', null, 'Nhà giáo mẫu mực, hiệu trưởng Quốc Tử Giám, nổi tiếng với “Thất trảm sớ”.', 'Nhà Trần'),
    F('thoat-hoan', 'Thoát Hoan', 'f5', R5, '1256 – 1292', 1285, 'Hoàng tử nhà Nguyên, chỉ huy quân Nguyên xâm lược Đại Việt lần hai và lần ba.', 'Nhà Nguyên', QH),
    F('ho-quy-ly', 'Hồ Quý Ly', 'f5', R1, '1336 – 1407', 1400, 'Lập nhà Hồ năm 1400, thực hiện hàng loạt cải cách về chính trị, kinh tế, văn hóa, giáo dục.', 'Nhà Hồ'),

    F('tran-quy-khoang', 'Trùng Quang Đế – Trần Quý Khoáng', 'f6', R2, '? – 1413', 1409, 'Thủ lĩnh Hậu Trần, tiếp tục chống quân Minh (1409 – 1413).', 'Hậu Trần'),
    F('le-loi', 'Lê Thái Tổ – Lê Lợi', 'f6', R1, '1385 – 1433', 1428, 'Lãnh tụ khởi nghĩa Lam Sơn (1418 – 1427); năm 1428 lên ngôi, lập nhà Hậu Lê.', 'Khởi nghĩa Lam Sơn'),
    F('nguyen-trai', 'Nguyễn Trãi', 'f6', R4, '1380 – 1442', 1427, 'Quân sư của Lê Lợi, tác giả “Bình Ngô đại cáo”, danh nhân văn hóa thế giới.', 'Khởi nghĩa Lam Sơn'),
    F('le-lai', 'Lê Lai', 'f6', R2, '? – 1418', 1418, 'Tướng Lam Sơn, hy sinh thay Lê Lợi trong cuộc vây hãm năm 1418.', 'Khởi nghĩa Lam Sơn'),
    F('lieu-thang', 'Liễu Thăng', 'f6', R5, '? – 1427', 1427, 'Tướng nhà Minh, bị giết ở ải Chi Lăng năm 1427.', 'Nhà Minh', QH),

    F('le-thanh-tong', 'Lê Thánh Tông', 'f7', R1, '1442 – 1497', 1483, 'Vị vua anh minh, thời niên hiệu Hồng Đức; ban hành bộ Quốc triều hình luật (Luật Hồng Đức).', 'Hậu Lê'),
    F('ngo-si-lien', 'Ngô Sĩ Liên', 'f7', R4, 'Thế kỷ XV', null, 'Sử gia biên soạn bộ “Đại Việt sử ký toàn thư”.', 'Hậu Lê'),

    F('mac-dang-dung', 'Mạc Đăng Dung', 'f8', R1, '1483 – 1541', 1527, 'Phế truất nhà Lê sơ, lập nhà Mạc năm 1527.', 'Nhà Mạc'),
    F('nguyen-hoang', 'Nguyễn Hoàng', 'f8', R3, '1525 – 1613', 1558, 'Năm 1558 vào trấn thủ Thuận Hóa, đặt nền móng cho chính quyền Đàng Trong.', 'Chúa Nguyễn'),
    F('trinh-kiem', 'Trịnh Kiểm', 'f8', R3, '1503 – 1570', null, 'Người đặt nền móng cho quyền lực họ Trịnh ở Đàng Ngoài.', 'Chúa Trịnh'),
    F('nguyen-binh-khiem', 'Nguyễn Bỉnh Khiêm', 'f8', R4, '1491 – 1585', null, 'Nhà thơ, nhà tư tưởng nổi tiếng, được dân gian gọi là Trạng Trình.', 'Nhà Mạc'),
    F('de-rhodes', 'Alexandre de Rhodes', 'f8', R5, '1593 – 1660', null, 'Giáo sĩ người Pháp có vai trò lớn trong việc hình thành chữ Quốc ngữ.', 'Đàng Ngoài – Đàng Trong', QH),

    F('nguyen-nhac', 'Nguyễn Nhạc', 'f9', R1, '1753 – 1793', 1778, 'Anh cả của phong trào Tây Sơn, xưng hoàng đế năm 1778.', 'Tây Sơn'),
    F('quang-trung', 'Quang Trung – Nguyễn Huệ', 'f9', R1, '1753 – 1792', 1789, 'Người anh hùng áo vải, đại phá quân Xiêm (1785), quân Thanh (1789), thống nhất đất nước.', 'Tây Sơn'),
    F('nguyen-lu', 'Nguyễn Lữ', 'f9', R3, '? – 1787', 1771, 'Em thứ hai của anh em Tây Sơn, tham gia điều hành phong trào ở phía Nam.', 'Tây Sơn'),
    F('bui-thi-xuan', 'Bùi Thị Xuân', 'f9', R3, '1757 – 1802', null, 'Nữ tướng nổi tiếng của quân Tây Sơn.', 'Tây Sơn'),
    F('ton-si-nghi', 'Tôn Sĩ Nghị', 'f9', R5, '1720 – 1796', 1789, 'Tổng đốc nhà Thanh, chỉ huy quân Thanh xâm lược Đại Việt và bị đánh bại năm 1789.', 'Nhà Thanh', QH),

    F('gia-long', 'Gia Long – Nguyễn Ánh', 'f10', R1, '1762 – 1820', 1802, 'Lập nhà Nguyễn năm 1802, thống nhất đất nước, đóng đô ở Phú Xuân (Huế).', 'Nhà Nguyễn'),
    F('minh-mang', 'Minh Mạng', 'f10', R1, '1791 – 1841', null, 'Hoàng đế thứ hai nhà Nguyễn, đẩy mạnh cải cách hành chính, tập trung quyền lực.', 'Nhà Nguyễn'),
    F('tu-duc', 'Tự Đức', 'f10', R1, '1829 – 1883', 1884, 'Vua thứ tư nhà Nguyễn, thời kỳ thực dân Pháp từng bước xâm lược.', 'Nhà Nguyễn'),
    F('nguyen-tri-phuong', 'Nguyễn Tri Phương', 'f10', R3, '1800 – 1873', 1858, 'Danh tướng chỉ huy chống Pháp ở Đà Nẵng, Gia Định và Hà Nội.', 'Nhà Nguyễn'),
    F('truong-dinh', 'Trương Định', 'f10', R2, '1820 – 1864', null, 'Lãnh tụ phong trào kháng Pháp ở Nam Kỳ, được suy tôn “Bình Tây Đại nguyên soái”.', 'Phong trào kháng Pháp'),
    F('nguyen-trung-truc', 'Nguyễn Trung Trực', 'f10', R2, '1838 – 1868', null, 'Thủ lĩnh nghĩa quân, đốt cháy tàu Ét-pê-răng của Pháp năm 1861 trên sông Nhật Tảo.', 'Phong trào kháng Pháp'),

    F('ham-nghi', 'Hàm Nghi', 'f11', R1, '1871 – 1944', 1885, 'Vua yêu nước, xuống chiếu Cần Vương năm 1885 kêu gọi nhân dân kháng Pháp.', 'Cần Vương'),
    F('phan-dinh-phung', 'Phan Đình Phùng', 'f11', R2, '1847 – 1895', 1885, 'Thủ lĩnh khởi nghĩa Hương Khê, một trong những cuộc khởi nghĩa lớn nhất của phong trào Cần Vương.', 'Cần Vương'),
    F('hoang-hoa-tham', 'Hoàng Hoa Thám', 'f11', R2, '1858 – 1913', null, 'Thủ lĩnh khởi nghĩa Yên Thế, cuộc khởi nghĩa nông dân kéo dài nhiều năm chống Pháp.', 'Yên Thế'),
    F('phan-boi-chau', 'Phan Bội Châu', 'f11', R2, '1867 – 1940', 1905, 'Khởi xướng phong trào Đông Du, chủ trương dựa vào bên ngoài để đánh Pháp.', 'Phong trào Đông Du'),
    F('phan-chau-trinh', 'Phan Châu Trinh', 'f11', R2, '1872 – 1926', 1906, 'Chủ trương duy tân, cải cách; đề cao “khai dân trí, chấn dân khí, hậu dân sinh”.', 'Duy tân'),
    F('nguyen-thai-hoc', 'Nguyễn Thái Học', 'f11', R2, '1902 – 1930', null, 'Lãnh tụ Việt Nam Quốc dân đảng, lãnh đạo khởi nghĩa Yên Bái năm 1930.', 'Khởi nghĩa Yên Bái'),
    F('tran-phu', 'Trần Phú', 'f11', R3, '1904 – 1931', 1930, 'Tổng Bí thư đầu tiên của Đảng Cộng sản Đông Dương, tác giả Luận cương chính trị 10/1930.', 'Đảng Cộng sản'),
    F('nguyen-thi-minh-khai', 'Nguyễn Thị Minh Khai', 'f11', R3, '1910 – 1941', null, 'Nhà hoạt động cách mạng, nữ chiến sĩ cộng sản tiêu biểu.', 'Đảng Cộng sản'),

    F('ho-chi-minh', 'Hồ Chí Minh', 'f12', R1, '1890 – 1969', 1945, 'Người sáng lập Đảng Cộng sản Việt Nam, đọc Tuyên ngôn Độc lập ngày 2/9/1945, Chủ tịch nước Việt Nam Dân chủ Cộng hòa.', 'Việt Nam Dân chủ Cộng hòa'),
    F('vo-nguyen-giap', 'Võ Nguyên Giáp', 'f12', R3, '1911 – 2013', 1954, 'Đại tướng, Tổng tư lệnh Quân đội nhân dân Việt Nam, chỉ huy chiến dịch Điện Biên Phủ 1954.', 'Việt Nam Dân chủ Cộng hòa'),
    F('le-duan', 'Lê Duẩn', 'f12', R3, '1907 – 1986', 1975, 'Tổng Bí thư Đảng Cộng sản Việt Nam, lãnh đạo cuộc kháng chiến chống Mỹ, cứu nước.', 'Cộng hòa XHCN Việt Nam'),
    F('truong-chinh', 'Trường Chinh', 'f12', R3, '1907 – 1988', 1986, 'Nhà lãnh đạo của Đảng, có vai trò quan trọng trong khởi xướng công cuộc Đổi mới.', 'Cộng hòa XHCN Việt Nam'),
    F('pham-van-dong', 'Phạm Văn Đồng', 'f12', R3, '1906 – 2000', 1954, 'Trưởng đoàn đại biểu Chính phủ Việt Nam tại Hội nghị Genève 1954; Thủ tướng Chính phủ.', 'Việt Nam Dân chủ Cộng hòa'),
    F('nguyen-van-linh', 'Nguyễn Văn Linh', 'f12', R3, '1915 – 1998', 1986, 'Tổng Bí thư Đảng tại Đại hội VI (1986), mở đầu công cuộc Đổi mới.', 'Cộng hòa XHCN Việt Nam'),

    F('roosevelt', 'Franklin D. Roosevelt', 'f13', R6, '1882 – 1945', 1945, 'Tổng thống Mỹ, một trong “Ba cường quốc” dự Hội nghị Ianta (2/1945).', 'Hoa Kỳ', TG),
    F('stalin', 'Iosif Stalin', 'f13', R6, '1878 – 1953', 1945, 'Lãnh đạo Liên Xô trong Chiến tranh thế giới thứ hai và Hội nghị Ianta.', 'Liên Xô', TG),
    F('churchill', 'Winston Churchill', 'f13', R6, '1874 – 1965', 1945, 'Thủ tướng Anh trong Chiến tranh thế giới thứ hai, dự Hội nghị Ianta.', 'Vương quốc Anh', TG),
    F('kennedy', 'John F. Kennedy', 'f13', R6, '1917 – 1963', 1962, 'Tổng thống Mỹ trong cuộc khủng hoảng tên lửa Cuba (1962).', 'Hoa Kỳ', TG),
    F('gorbachev', 'Mikhail Gorbachev', 'f13', R6, '1931 – 2022', 1991, 'Nhà lãnh đạo cuối cùng của Liên Xô, khởi xướng cải tổ; Liên Xô tan rã năm 1991.', 'Liên Xô', TG),
    F('mao', 'Mao Trạch Đông', 'f13', R6, '1893 – 1976', 1949, 'Lãnh đạo Đảng Cộng sản Trung Quốc, tuyên bố thành lập nước Cộng hòa Nhân dân Trung Hoa năm 1949.', 'Trung Quốc', TG),
    F('gandhi', 'Mahatma Gandhi', 'f13', R6, '1869 – 1948', 1947, 'Lãnh tụ phong trào đấu tranh bất bạo động giành độc lập cho Ấn Độ.', 'Ấn Độ', TG),
    F('mandela', 'Nelson Mandela', 'f13', R6, '1918 – 2013', 1994, 'Lãnh tụ chống chế độ Apartheid, Tổng thống da màu đầu tiên của Nam Phi (1994).', 'Nam Phi', TG)
  ];

  /* =========================== Dòng lịch sử =========================== */
  /* [năm, tiêu đề, mô tả ngắn, (nhân vật)] */
  const E = (y, t, d, f) => ({ year: y, title: t, desc: d, figs: f || [] });
  const tlVN = [
    E(-2879, 'Kinh Dương Vương – nước Xích Quỷ', 'Theo truyền thuyết, nhà nước đầu tiên của người Việt (niên đại ước lệ).', ['Kinh Dương Vương']),
    E(-700, 'Văn Lang – thời Hùng Vương', 'Nhà nước Văn Lang hình thành, đóng đô ở Phong Châu, gắn với văn hóa Đông Sơn.', ['Hùng Vương']),
    E(-257, 'Âu Lạc – An Dương Vương', 'Thục Phán lập nước Âu Lạc, xây thành Cổ Loa.', ['An Dương Vương – Thục Phán']),
    E(-179, 'Âu Lạc bị Nam Việt thôn tính', 'Triệu Đà chiếm Âu Lạc, mở đầu thời Bắc thuộc.', ['Triệu Đà']),
    E(40, 'Khởi nghĩa Hai Bà Trưng', 'Trưng Trắc, Trưng Nhị khởi nghĩa, xưng vương, đóng đô Mê Linh.', ['Trưng Trắc – Trưng Vương', 'Trưng Nhị']),
    E(248, 'Khởi nghĩa Bà Triệu', 'Triệu Thị Trinh nổi dậy chống nhà Ngô ở Cửu Chân.', ['Triệu Thị Trinh – Bà Triệu']),
    E(544, 'Lý Bí lập nước Vạn Xuân', 'Lý Nam Đế lên ngôi, đặt quốc hiệu Vạn Xuân.', ['Lý Bí – Lý Nam Đế']),
    E(722, 'Khởi nghĩa Mai Thúc Loan', 'Mai Hắc Đế dựng cờ khởi nghĩa chống nhà Đường.', ['Mai Thúc Loan – Mai Hắc Đế']),
    E(791, 'Khởi nghĩa Phùng Hưng', 'Phùng Hưng chiếm phủ Tống Bình, được tôn Bố Cái Đại Vương.', ['Phùng Hưng – Bố Cái Đại Vương']),
    E(905, 'Khúc Thừa Dụ giành quyền tự chủ', 'Mở đầu thời kỳ tự chủ của họ Khúc.', ['Khúc Thừa Dụ']),
    E(938, 'Chiến thắng Bạch Đằng', 'Ngô Quyền đánh tan quân Nam Hán, chấm dứt thời Bắc thuộc.', ['Ngô Quyền']),
    E(939, 'Ngô Quyền xưng vương', 'Đóng đô ở Cổ Loa, mở đầu thời kỳ độc lập.', ['Ngô Quyền']),
    E(968, 'Đinh Bộ Lĩnh lên ngôi', 'Thống nhất đất nước, đặt quốc hiệu Đại Cồ Việt, đóng đô Hoa Lư.', ['Đinh Tiên Hoàng – Đinh Bộ Lĩnh']),
    E(981, 'Kháng chiến chống Tống lần thứ nhất', 'Lê Hoàn chỉ huy đại phá quân Tống.', ['Lê Đại Hành – Lê Hoàn']),
    E(1009, 'Nhà Lý thành lập', 'Lý Công Uẩn lên ngôi sau khi nhà Tiền Lê suy yếu.', ['Lý Thái Tổ – Lý Công Uẩn']),
    E(1010, 'Dời đô ra Thăng Long', 'Lý Thái Tổ ban Chiếu dời đô, đổi tên Đại La thành Thăng Long.', ['Lý Thái Tổ – Lý Công Uẩn']),
    E(1070, 'Dựng Văn Miếu', 'Văn Miếu được xây dựng ở Thăng Long, thờ Khổng Tử và các bậc tiên nho.'),
    E(1077, 'Chiến thắng sông Như Nguyệt', 'Lý Thường Kiệt đánh bại quân Tống, “Nam quốc sơn hà” vang lên.', ['Lý Thường Kiệt']),
    E(1225, 'Nhà Trần thành lập', 'Trần Thái Tông lên ngôi, thay nhà Lý.', ['Trần Thủ Độ', 'Trần Thái Tông']),
    E(1258, 'Kháng chiến chống Mông Cổ lần thứ nhất', 'Quân Mông Cổ bị đánh bại sau trận Đông Bộ Đầu.', ['Trần Thái Tông']),
    E(1284, 'Hội nghị Diên Hồng', 'Các bô lão đồng thanh quyết “Đánh!” trước nguy cơ quân Nguyên xâm lược.', ['Trần Nhân Tông']),
    E(1288, 'Chiến thắng Bạch Đằng lần ba', 'Trần Hưng Đạo đánh tan thủy quân Nguyên trên sông Bạch Đằng.', ['Trần Hưng Đạo – Trần Quốc Tuấn']),
    E(1400, 'Hồ Quý Ly lập nhà Hồ', 'Hồ Quý Ly phế truất nhà Trần và thực hiện cải cách.', ['Hồ Quý Ly']),
    E(1407, 'Nhà Minh xâm lược, nhà Hồ sụp đổ', 'Mở đầu thời kỳ thuộc Minh (1407 – 1427).'),
    E(1418, 'Khởi nghĩa Lam Sơn bùng nổ', 'Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn (Thanh Hóa).', ['Lê Thái Tổ – Lê Lợi', 'Nguyễn Trãi']),
    E(1427, 'Chiến thắng Chi Lăng – Xương Giang', 'Quân Lam Sơn tiêu diệt viện binh Liễu Thăng, buộc quân Minh rút về nước.', ['Nguyễn Trãi']),
    E(1428, 'Lê Lợi lên ngôi', 'Nhà Hậu Lê được thành lập, đặt quốc hiệu Đại Việt.', ['Lê Thái Tổ – Lê Lợi']),
    E(1483, 'Luật Hồng Đức', 'Lê Thánh Tông ban hành Quốc triều hình luật.', ['Lê Thánh Tông']),
    E(1527, 'Mạc Đăng Dung lập nhà Mạc', 'Mở đầu thời kỳ Nam – Bắc triều.', ['Mạc Đăng Dung']),
    E(1558, 'Nguyễn Hoàng vào Thuận Hóa', 'Đặt nền móng cho Đàng Trong.', ['Nguyễn Hoàng']),
    E(1771, 'Khởi nghĩa Tây Sơn', 'Ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ ở Tây Sơn (Bình Định).', ['Nguyễn Nhạc', 'Quang Trung – Nguyễn Huệ']),
    E(1785, 'Chiến thắng Rạch Gầm – Xoài Mút', 'Nguyễn Huệ đánh tan quân Xiêm.', ['Quang Trung – Nguyễn Huệ']),
    E(1789, 'Chiến thắng Ngọc Hồi – Đống Đa', 'Quang Trung đại phá 29 vạn quân Thanh.', ['Quang Trung – Nguyễn Huệ']),
    E(1802, 'Nhà Nguyễn thành lập', 'Nguyễn Ánh lên ngôi, niên hiệu Gia Long, đóng đô Phú Xuân.', ['Gia Long – Nguyễn Ánh']),
    E(1858, 'Pháp tấn công Đà Nẵng', 'Mở đầu cuộc xâm lược Việt Nam của thực dân Pháp.', ['Nguyễn Tri Phương']),
    E(1884, 'Hiệp ước Patơnốt', 'Triều Nguyễn công nhận quyền bảo hộ của Pháp, Việt Nam mất độc lập.'),
    E(1885, 'Phong trào Cần Vương', 'Vua Hàm Nghi ban chiếu Cần Vương kêu gọi kháng Pháp.', ['Hàm Nghi', 'Phan Đình Phùng']),
    E(1905, 'Phong trào Đông Du', 'Phan Bội Châu đưa thanh niên sang Nhật học tập.', ['Phan Bội Châu']),
    E(1930, 'Thành lập Đảng Cộng sản Việt Nam', 'Hội nghị hợp nhất các tổ chức cộng sản, ngày 3/2/1930.', ['Hồ Chí Minh', 'Trần Phú']),
    E(1945, 'Cách mạng tháng Tám và Tuyên ngôn Độc lập', 'Tổng khởi nghĩa thành công; ngày 2/9/1945 nước Việt Nam Dân chủ Cộng hòa ra đời.', ['Hồ Chí Minh']),
    E(1954, 'Chiến thắng Điện Biên Phủ và Hiệp định Genève', 'Kết thúc cuộc kháng chiến chống Pháp.', ['Võ Nguyên Giáp', 'Phạm Văn Đồng']),
    E(1975, 'Giải phóng miền Nam, thống nhất đất nước', 'Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975.', ['Lê Duẩn']),
    E(1986, 'Đại hội VI – công cuộc Đổi mới', 'Đảng quyết định đổi mới toàn diện đất nước.', ['Nguyễn Văn Linh', 'Trường Chinh']),
    E(1995, 'Gia nhập ASEAN, bình thường hóa quan hệ với Mỹ', 'Việt Nam trở thành thành viên thứ 7 của ASEAN (28/7/1995).'),
    E(2007, 'Gia nhập WTO', 'Việt Nam trở thành thành viên thứ 150 của Tổ chức Thương mại thế giới.')
  ];
  const tlCN = [
    E(-770, 'Đông Chu – Xuân Thu', 'Nhà Chu dời đô sang phía đông, mở đầu thời Xuân Thu.'),
    E(-475, 'Thời Chiến Quốc', 'Các nước chư hầu tranh giành, cải cách mạnh mẽ.'),
    E(-221, 'Tần thống nhất Trung Quốc', 'Tần Thủy Hoàng lập chế độ quân chủ chuyên chế đầu tiên.'),
    E(-202, 'Nhà Hán thành lập', 'Lưu Bang lập nhà Hán, mở đầu thời kỳ cường thịnh.'),
    E(-111, 'Hán Vũ Đế diệt Nam Việt', 'Nhà Hán chia đất Nam Việt thành các quận.'),
    E(220, 'Tam Quốc', 'Đông Hán sụp đổ, hình thành Ngụy – Thục – Ngô.'),
    E(589, 'Nhà Tùy thống nhất', 'Chấm dứt thời kỳ Nam – Bắc triều.'),
    E(618, 'Nhà Đường thành lập', 'Thời kỳ cường thịnh nhất của chế độ phong kiến Trung Quốc.'),
    E(960, 'Nhà Tống thành lập', 'Kết thúc thời Ngũ đại thập quốc.'),
    E(1271, 'Nhà Nguyên thành lập', 'Hốt Tất Liệt đặt quốc hiệu Nguyên, đóng đô ở Đại Đô.'),
    E(1368, 'Nhà Minh thành lập', 'Chu Nguyên Chương lật đổ nhà Nguyên.'),
    E(1644, 'Nhà Thanh vào Bắc Kinh', 'Triều đại phong kiến cuối cùng của Trung Quốc.'),
    E(1840, 'Chiến tranh Nha phiến', 'Trung Quốc từng bước trở thành nước nửa thuộc địa, nửa phong kiến.'),
    E(1911, 'Cách mạng Tân Hợi', 'Lật đổ nhà Thanh, chấm dứt chế độ quân chủ.'),
    E(1949, 'Thành lập nước CHND Trung Hoa', 'Mao Trạch Đông tuyên bố thành lập nước ngày 1/10/1949.'),
    E(1978, 'Cải cách – mở cửa', 'Trung Quốc bắt đầu công cuộc hiện đại hóa đất nước.')
  ];
  const tlTW = [
    E(-776, 'Thế vận hội Olympic đầu tiên', 'Thế vận hội cổ đại ở Hy Lạp.'),
    E(-509, 'Cộng hòa La Mã', 'La Mã chuyển từ quân chủ sang cộng hòa.'),
    E(-27, 'Đế quốc La Mã', 'Ốctavianút lên ngôi, thiết lập đế chế.'),
    E(476, 'Tây La Mã sụp đổ', 'Mở đầu thời trung đại ở Tây Âu.'),
    E(800, 'Đế quốc Frăng', 'Sác-lơ-ma-nhơ được phong hoàng đế.'),
    E(1096, 'Thập tự chinh', 'Cuộc viễn chinh đầu tiên của các hiệp sĩ Tây Âu.'),
    E(1453, 'Constantinople thất thủ', 'Đế quốc Byzantine diệt vong.'),
    E(1492, 'Côlômbô tìm ra châu Mỹ', 'Mở đầu thời đại phát kiến địa lý.'),
    E(1517, 'Phong trào Cải cách tôn giáo', 'Mác-tin Lu-thơ khởi xướng ở Đức.'),
    E(1642, 'Cách mạng tư sản Anh', 'Mở đầu thời kỳ cách mạng tư sản.'),
    E(1776, 'Tuyên ngôn Độc lập Hoa Kỳ', '13 thuộc địa Anh tuyên bố độc lập.'),
    E(1789, 'Cách mạng tư sản Pháp', 'Tuyên ngôn Nhân quyền và Dân quyền.'),
    E(1848, 'Tuyên ngôn của Đảng Cộng sản', 'C. Mác và Ph. Ăngghen công bố.'),
    E(1914, 'Chiến tranh thế giới thứ nhất', 'Bùng nổ cuộc chiến tranh đế quốc quy mô toàn cầu.'),
    E(1917, 'Cách mạng tháng Mười Nga', 'Nhà nước xã hội chủ nghĩa đầu tiên trên thế giới.'),
    E(1939, 'Chiến tranh thế giới thứ hai', 'Phát xít Đức tấn công Ba Lan.'),
    E(1945, 'Hội nghị Ianta, Liên hợp quốc ra đời', 'Hình thành trật tự thế giới hai cực.'),
    E(1947, 'Chiến tranh lạnh bắt đầu', 'Học thuyết Truman và Kế hoạch Marshall.'),
    E(1991, 'Liên Xô tan rã', 'Chấm dứt Chiến tranh lạnh và trật tự hai cực.')
  ];

  return { periods, articles, figurePeriods, figures, timeline: { vn: tlVN, cn: tlCN, tw: tlTW } };
})();
