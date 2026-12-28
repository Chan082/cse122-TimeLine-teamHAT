/* Sử Việt — EXP, cấp độ và huy hiệu (tính trực tiếp từ dữ liệu học tập, không lưu riêng) */
window.SV = window.SV || {};
SV.game = (function () {
  const EXP_LESSON = 25, EXP_POST = 10, EXP_SUBMIT = 30, EXP_PAINTING = 15, EXP_ARTICLE = 50, EXP_FIGURE = 10, EXP_PER_LEVEL = 200;

  /* Số liệu thô của một học sinh */
  function stats(userId) {
    const S = SV.store, st = S.state;
    const learned = Object.keys(st.progress[userId] || {}).filter((id) => S.lessonById(id)).length;
    const posts = st.topicPosts.filter((p) => p.userId === userId).length;
    const user = S.userById(userId);
    const assigned = user && user.classId ? st.assignments.filter((a) => a.classId === user.classId) : [];
    const subs = st.submissions.filter((s) => s.studentId === userId);
    const subOf = (aid) => subs.find((s) => s.assignmentId === aid);
    const onTime = subs.filter((s) => !s.late).length;
    const graded = subs.filter((s) => s.status === 'graded');
    const high = graded.filter((s) => Number(s.score) >= 8).length;
    const allDone = assigned.length >= 3 && assigned.filter((a) => new Date(a.due + 'T23:59:59') < new Date()).every((a) => !!subOf(a.id));
    const paintings = Object.keys((st.paintingScores || {})[userId] || {}).length;
    const articles = st.articles.filter((a) => a.authorId === userId && a.status === 'approved').length;
    const figures = Object.keys((st.figureRead || {})[userId] || {}).length;
    return { learned, figures, posts, assigned: assigned.length, submitted: subs.length, onTime, graded: graded.length, high, allDone, paintings, articles };
  }

  const BADGES = [
    { id: 'read1', icon: SV.icon('book-open'), name: 'Người đọc chăm chỉ', group: 'Đọc nhiều', desc: 'Đánh dấu đã học 5 bài', need: 5, get: (s) => s.learned },
    { id: 'read2', icon: SV.icon('library'), name: 'Mọt sử', group: 'Đọc nhiều', desc: 'Đánh dấu đã học 12 bài', need: 12, get: (s) => s.learned },
    { id: 'read3', icon: SV.icon('landmark'), name: 'Bậc thầy sử học', group: 'Đọc nhiều', desc: 'Đánh dấu đã học 20 bài', need: 20, get: (s) => s.learned },
    { id: 'talk1', icon: SV.icon('message-circle'), name: 'Tiếng nói đầu tiên', group: 'Thảo luận', desc: 'Gửi ý kiến đầu tiên trong topic', need: 1, get: (s) => s.posts },
    { id: 'talk2', icon: SV.icon('flame'), name: 'Thảo luận tích cực', group: 'Thảo luận', desc: 'Gửi 4 ý kiến trong các topic', need: 4, get: (s) => s.posts },
    { id: 'talk3', icon: SV.icon('mic'), name: 'Nhà hùng biện', group: 'Thảo luận', desc: 'Gửi 10 ý kiến trong các topic', need: 10, get: (s) => s.posts },
    { id: 'sub1', icon: SV.icon('circle-check'), name: 'Nộp bài đúng hẹn', group: 'Nộp bài', desc: 'Nộp đúng hạn 3 bài tập', need: 3, get: (s) => s.onTime },
    { id: 'sub2', icon: SV.icon('medal'), name: 'Chuyên cần', group: 'Nộp bài', desc: 'Nộp đủ mọi bài tập đã đến hạn', need: 1, get: (s) => (s.allDone ? 1 : 0) },
    { id: 'sub3', icon: SV.icon('star'), name: 'Điểm giỏi', group: 'Nộp bài', desc: 'Có 3 bài tự luận đạt từ 8 điểm', need: 3, get: (s) => s.high },
    { id: 'fig1', icon: SV.icon('user'), name: 'Người tìm hiểu nhân vật', group: 'Đọc nhiều', desc: 'Đọc hết hồ sơ của 5 nhân vật lịch sử', need: 5, get: (s) => s.figures },
    { id: 'doc1', icon: SV.icon('folder-open'), name: 'Người sưu tầm tư liệu', group: 'Đóng góp', desc: 'Có 1 tư liệu được giáo viên duyệt', need: 1, get: (s) => s.articles }
  ];

  function expOf(userId) {
    const s = stats(userId);
    return s.learned * EXP_LESSON + s.posts * EXP_POST + s.submitted * EXP_SUBMIT + s.paintings * EXP_PAINTING + s.articles * EXP_ARTICLE + s.figures * EXP_FIGURE;
  }
  function levelOf(exp) {
    const lv = Math.floor(exp / EXP_PER_LEVEL) + 1;
    return { level: lv, into: exp % EXP_PER_LEVEL, size: EXP_PER_LEVEL, percent: Math.round(((exp % EXP_PER_LEVEL) / EXP_PER_LEVEL) * 100) };
  }
  function badgesOf(userId) {
    const s = stats(userId);
    return BADGES.map((b) => { const v = b.get(s); return Object.assign({}, b, { value: Math.min(v, b.need), earned: v >= b.need }); });
  }
  /* Điểm tích cực: cộng riêng (không nằm trong EXP) khi giáo viên cấp quyền xem bài khác khối */
  const positiveOf = (userId) => (SV.grants ? SV.grants.positiveOf(userId) : 0);
  function positiveBanner(userId) {
    const n = SV.grants ? SV.grants.approvedCount(userId) : 0;
    return ('<div class="pos-banner" title="Cộng riêng, không tính vào EXP"><span class="pos-ic">'+SV.icon('star')+'</span><div><b>Điểm tích cực: ') + positiveOf(userId) + '</b>' +
      '<small>' + (n ? n + ' bài khối khác được giáo viên cấp quyền xem' : 'Xin giáo viên cấp quyền xem bài khối khác để nhận thêm điểm') + '</small></div></div>';
  }
  function earnedCount(userId) { return badgesOf(userId).filter((b) => b.earned).length; }

  /* Khung hiển thị huy hiệu: đã đạt sáng màu, chưa đạt mờ kèm tiến độ */
  function badgeGrid(userId, opts) {
    const esc = SV.ui.esc, list = badgesOf(userId);
    const compact = opts && opts.compact;
    return positiveBanner(userId) + '<div class="badge-grid' + (compact ? ' compact' : '') + '">' + list.map((b) =>
      '<div class="ach' + (b.earned ? ' on' : '') + '" title="' + esc(b.name + ' — ' + b.desc) + '"><span class="ach-ic">' + b.icon + '</span>' +
      '<b>' + esc(b.name) + '</b><small>' + (b.earned ? 'Đã đạt' : b.value + '/' + b.need) + ' · ' + esc(b.desc) + '</small></div>').join('') + '</div>';
  }

  return { EXP_LESSON, EXP_FIGURE, stats, BADGES, expOf, levelOf, badgesOf, positiveOf, earnedCount, badgeGrid };
})();
