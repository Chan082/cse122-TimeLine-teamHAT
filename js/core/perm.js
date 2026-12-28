/* Sử Việt — phân quyền tập trung: Khách · Học sinh · Giáo viên · Quản trị viên */
window.SV = window.SV || {};
SV.perm = (function () {
  const roleOf = (u) => (u ? u.role : 'guest');
  const isTeacher = (u) => !!u && u.role === 'teacher';
  /* Chỉ giáo viên đăng/sửa/xóa/duyệt nội dung. Quản trị viên chỉ xem (và quản lý tài khoản, lớp). */
  const isStaff = (u) => isTeacher(u);
  const canView = (u) => !!u && (u.role === 'teacher' || u.role === 'admin');

  /* Bảng quyền hiển thị ở trang Hướng dẫn. true = có · false = không · chuỗi = có kèm điều kiện */
  const COLUMNS = [['guest', 'Khách'], ['student', 'Học sinh'], ['teacher', 'Giáo viên'], ['admin', 'Quản trị viên']];
  const MATRIX = [
    { group: 'Xem nội dung', rows: [
      ['Trang chủ, Dòng thời gian (khách chỉ xem tóm lược)', 'Tóm lược', true, true, true],
      ['Thư viện bài học', 'Vài bài xem thử', 'Sách đúng khối lớp mình', 'Cả 3 khối', 'Cả 3 khối (chỉ xem)'],
      ['Khác: Tư liệu lịch sử, Nhân vật lịch sử', 'Chỉ bản demo', true, true, true],
      ['Khác: Video tư liệu, Minigame (flashcard, kéo thả mốc thời gian)', false, 'Theo khối của mình', true, true]
    ] },
    { group: 'Học tập', rows: [
      ['Đánh dấu đã học (+25 EXP), tranh tương tác cuối bài, ghi chú, mindmap', false, true, false, false],
      ['Nộp bài tự luận, xem nhận xét của giáo viên', false, 'Không xóa bài đã chấm', false, false],
      ['Thảo luận trong topic của lớp, nhận huy hiệu và thành tích', false, 'Topic được giao cho lớp mình', 'Tạo topic cho lớp mình', 'Xem'],
      ['Gửi tư liệu cho giáo viên duyệt', false, 'Chờ giáo viên duyệt', false, false]
    ] },
    { group: 'Giáo viên', rows: [
      ['Xem ai đã nộp / chưa nộp / quá hạn, điểm quiz và tự luận từng học sinh', false, false, 'Lớp mình phụ trách', 'Xem'],
      ['Giao bài, chấm điểm, nhận xét', false, false, true, false],
      ['Đăng / sửa / xóa tư liệu lịch sử và nhân vật lịch sử', false, false, true, false],
      ['Duyệt hoặc từ chối bài đăng của học sinh', false, false, 'Học sinh lớp mình', false],
      ['Thêm / sửa / xóa bài học, tranh tương tác, flashcard, video', false, false, true, false],
      ['Xem huy hiệu trong hồ sơ học sinh', false, false, 'Lớp mình', 'Xem']
    ] },
    { group: 'Quản trị', rows: [
      ['Quản lý tài khoản, lớp, mã lớp, nhật ký hệ thống', false, false, false, true],
      ['Chọn bài học xem thử cho khách', false, false, false, true]
    ] }
  ];

  const roleName = { guest: 'Khách', student: 'Học sinh', teacher: 'Giáo viên', admin: 'Quản trị viên' };

  function teacherOwnsStudent(teacher, studentId) {
    const S = SV.store;
    const stu = S.userById(studentId);
    if (!stu || !stu.classId) return false;
    return S.classesOfTeacher(teacher.id).some((c) => c.id === stu.classId);
  }
  function teacherOwnsClass(teacher, classId) {
    return !!teacher && SV.store.classesOfTeacher(teacher.id).some((c) => c.id === classId);
  }

  const canSubmitArticle = (u) => !!u && u.role === 'student';
  const publishesDirectly = (u) => isTeacher(u);
  function canReviewArticle(u, a) {
    if (!u || !a || u.role !== 'teacher') return false;
    return teacherOwnsStudent(u, a.authorId);
  }
  /* Giáo viên sửa/xóa được mọi tư liệu; học sinh chỉ sửa bài của mình khi chưa duyệt */
  function canEditArticle(u, a) {
    if (!u || !a) return false;
    if (u.role === 'teacher') return true;
    if (u.role === 'student') return a.authorId === u.id && a.status !== 'approved';
    return false;
  }
  function canViewArticle(u, a) {
    if (!a) return false;
    if (!u) return a.status === 'approved' && !!a.demo;
    return a.status === 'approved' || canEditArticle(u, a) || canReviewArticle(u, a) || u.role === 'admin';
  }
  const canManageFigures = (u) => isTeacher(u);
  /* Học sinh được thêm nhân vật / video tư liệu, nhưng phải qua giáo viên duyệt */
  const canContribute = (u) => !!u && (u.role === 'student' || u.role === 'teacher');

  /* Khối lớp được xem sách: học sinh chỉ khối của lớp mình */
  function gradesOf(u) {
    if (u && u.role === 'student') { const g = Number((u.grades || [])[0]); return g ? [g] : []; }
    return [10, 11, 12];
  }
  function canViewLesson(u, lesson) {
    if (!lesson) return false;
    if (!u) return SV.store.isGuestLesson(lesson.id);
    if (gradesOf(u).indexOf(Number(lesson.grade)) >= 0) return true;
    /* học sinh được giáo viên cấp quyền xem riêng bài khối khác */
    return !!(SV.grants && SV.grants.has(u, lesson.id));
  }

  return { roleOf, roleName, isStaff, isTeacher, canView, COLUMNS, MATRIX, canSubmitArticle, publishesDirectly,
    canReviewArticle, canEditArticle, canViewArticle, canManageFigures, canContribute, teacherOwnsStudent, teacherOwnsClass, gradesOf, canViewLesson };
})();
