/* [PHAN-CONG SV3] Sử Việt — Tầng dữ liệu · lắp SV.store và tác vụ quản trị.
   Tách từ store.js; các phần nạp theo thứ tự store.core -> student -> teacher -> content -> api và chia sẻ qua SV._store. */
window.SV = window.SV || {};
(function () {
  const ctx = SV._store = SV._store || {};
  const state = new Proxy({}, { get: (_, k) => ctx.state[k], set: (_, k, v) => { ctx.state[k] = v; return true; } });
  const uid = (...a) => ctx.uid(...a);
  const now = (...a) => ctx.now(...a);
  const norm = (...a) => ctx.norm(...a);
  const parseYear = (...a) => ctx.parseYear(...a);
  const load = (...a) => ctx.load(...a);
  const save = (...a) => ctx.save(...a);
  const reset = (...a) => ctx.reset(...a);
  const allLessonsRaw = (...a) => ctx.allLessonsRaw(...a);
  const allLessons = (...a) => ctx.allLessons(...a);
  const bookOf = (...a) => ctx.bookOf(...a);
  const lessonById = (...a) => ctx.lessonById(...a);
  const lessonsOf = (...a) => ctx.lessonsOf(...a);
  const userById = (...a) => ctx.userById(...a);
  const classById = (...a) => ctx.classById(...a);
  const classesOfTeacher = (...a) => ctx.classesOfTeacher(...a);
  const studentsOfClass = (...a) => ctx.studentsOfClass(...a);
  const log = (...a) => ctx.log(...a);
  const currentUser = (...a) => ctx.currentUser(...a);
  const login = (...a) => ctx.login(...a);
  const logout = (...a) => ctx.logout(...a);
  const nextId6 = (...a) => ctx.nextId6(...a);
  const register = (...a) => ctx.register(...a);
  const joinClass = (...a) => ctx.joinClass(...a);
  const progressOf = (...a) => ctx.progressOf(...a);
  const markLesson = (...a) => ctx.markLesson(...a);
  const unmarkLesson = (...a) => ctx.unmarkLesson(...a);
  const progressStats = (...a) => ctx.progressStats(...a);
  const quizBank = (...a) => ctx.quizBank(...a);
  const deleteQuizQuestion = (...a) => ctx.deleteQuizQuestion(...a);
  const restoreQuizQuestion = (...a) => ctx.restoreQuizQuestion(...a);
  const quizBest = (...a) => ctx.quizBest(...a);
  const saveQuiz = (...a) => ctx.saveQuiz(...a);
  const quizAttempts = (...a) => ctx.quizAttempts(...a);
  const lessonQuestions = (...a) => ctx.lessonQuestions(...a);
  const addLessonQuestion = (...a) => ctx.addLessonQuestion(...a);
  const deleteLessonQuestion = (...a) => ctx.deleteLessonQuestion(...a);
  const saveLessonScore = (...a) => ctx.saveLessonScore(...a);
  const lessonScore = (...a) => ctx.lessonScore(...a);
  const lessonQuizResults = (...a) => ctx.lessonQuizResults(...a);
  const lessonQuizResultsForClass = (...a) => ctx.lessonQuizResultsForClass(...a);
  const classQuizDoneStatus = (...a) => ctx.classQuizDoneStatus(...a);
  const lessonDone = (...a) => ctx.lessonDone(...a);
  const noteOf = (...a) => ctx.noteOf(...a);
  const saveNote = (...a) => ctx.saveNote(...a);
  const mindmapOf = (...a) => ctx.mindmapOf(...a);
  const saveMindmap = (...a) => ctx.saveMindmap(...a);
  const submittedMindmaps = (...a) => ctx.submittedMindmaps(...a);
  const paintingsFor = (...a) => ctx.paintingsFor(...a);
  const savePainting = (...a) => ctx.savePainting(...a);
  const deletePainting = (...a) => ctx.deletePainting(...a);
  const addHotspot = (...a) => ctx.addHotspot(...a);
  const deleteHotspot = (...a) => ctx.deleteHotspot(...a);
  const savePaintingScore = (...a) => ctx.savePaintingScore(...a);
  const guestLessonIds = (...a) => ctx.guestLessonIds(...a);
  const isGuestLesson = (...a) => ctx.isGuestLesson(...a);
  const setGuestLessons = (...a) => ctx.setGuestLessons(...a);
  const paintingScoreOf = (...a) => ctx.paintingScoreOf(...a);
  const createClass = (...a) => ctx.createClass(...a);
  const createAssignment = (...a) => ctx.createAssignment(...a);
  const deleteAssignment = (...a) => ctx.deleteAssignment(...a);
  const submitAssignment = (...a) => ctx.submitAssignment(...a);
  const deleteSubmission = (...a) => ctx.deleteSubmission(...a);
  const gradeSubmission = (...a) => ctx.gradeSubmission(...a);
  const getPublishedTimeline = (...a) => ctx.getPublishedTimeline(...a);
  const saveTimeline = (...a) => ctx.saveTimeline(...a);
  const hideLesson = (...a) => ctx.hideLesson(...a);
  const restoreLesson = (...a) => ctx.restoreLesson(...a);
  const saveLesson = (...a) => ctx.saveLesson(...a);
  const isLessonCustom = (...a) => ctx.isLessonCustom(...a);
  const gamesFor = (...a) => ctx.gamesFor(...a);
  const saveGame = (...a) => ctx.saveGame(...a);
  const deleteGame = (...a) => ctx.deleteGame(...a);
  const topicById = (...a) => ctx.topicById(...a);
  const topicsFor = (...a) => ctx.topicsFor(...a);
  const canSeeTopic = (...a) => ctx.canSeeTopic(...a);
  const postsOf = (...a) => ctx.postsOf(...a);
  const saveTopic = (...a) => ctx.saveTopic(...a);
  const setTopicStatus = (...a) => ctx.setTopicStatus(...a);
  const deleteTopic = (...a) => ctx.deleteTopic(...a);
  const addPost = (...a) => ctx.addPost(...a);
  const deletePost = (...a) => ctx.deletePost(...a);
  const timelineEvents = (...a) => ctx.timelineEvents(...a);
  const addCustomEvent = (...a) => ctx.addCustomEvent(...a);
  const removeCustomEvent = (...a) => ctx.removeCustomEvent(...a);
  const causalLinks = (...a) => ctx.causalLinks(...a);
  const addCausal = (...a) => ctx.addCausal(...a);
  const removeCausal = (...a) => ctx.removeCausal(...a);
  const materialsFor = (...a) => ctx.materialsFor(...a);
  const saveMaterial = (...a) => ctx.saveMaterial(...a);
  const deleteMaterial = (...a) => ctx.deleteMaterial(...a);
  const listArticles = (...a) => ctx.listArticles(...a);
  const articleById = (...a) => ctx.articleById(...a);
  const submitArticle = (...a) => ctx.submitArticle(...a);
  const updateArticle = (...a) => ctx.updateArticle(...a);
  const reviewArticle = (...a) => ctx.reviewArticle(...a);
  const deleteArticle = (...a) => ctx.deleteArticle(...a);
  const bumpArticleView = (...a) => ctx.bumpArticleView(...a);
  const allFigures = (...a) => ctx.allFigures(...a);
  const addFigure = (...a) => ctx.addFigure(...a);
  const updateFigure = (...a) => ctx.updateFigure(...a);
  const deleteFigure = (...a) => ctx.deleteFigure(...a);
  const timelineList = (...a) => ctx.timelineList(...a);
  const tlById = (...a) => ctx.tlById(...a);
  const addTlEvent = (...a) => ctx.addTlEvent(...a);
  const updateTlEvent = (...a) => ctx.updateTlEvent(...a);
  const deleteTlEvent = (...a) => ctx.deleteTlEvent(...a);
  const resetTimeline = (...a) => ctx.resetTimeline(...a);
  const aliasesOf = (...a) => ctx.aliasesOf(...a);
  const figureFull = (...a) => ctx.figureFull(...a);
  const findFigure = (...a) => ctx.findFigure(...a);
  const figuresByNames = (...a) => ctx.figuresByNames(...a);
  const eventsOfLesson = (...a) => ctx.eventsOfLesson(...a);
  const relatedFigures = (...a) => ctx.relatedFigures(...a);
  const relatedArticles = (...a) => ctx.relatedArticles(...a);
  const lessonsOfFigure = (...a) => ctx.lessonsOfFigure(...a);
  const eventsOfFigure = (...a) => ctx.eventsOfFigure(...a);
  const articlesOfFigure = (...a) => ctx.articlesOfFigure(...a);
  const contemporaries = (...a) => ctx.contemporaries(...a);
  const figureReadOf = (...a) => ctx.figureReadOf(...a);
  const markFigureRead = (...a) => ctx.markFigureRead(...a);

  /* -------------------------------- API --------------------------------- */
  SV.store = {
    load, save, reset, get state() { return ctx.state; },
    allLessons, allLessonsRaw, bookOf, lessonById, lessonsOf, parseYear,
    currentUser, login, logout, register, joinClass,
    userById, classById, classesOfTeacher, studentsOfClass, createClass,
    progressOf, markLesson, unmarkLesson, progressStats,
    createAssignment, deleteAssignment, submitAssignment, deleteSubmission, gradeSubmission,
    timelineEvents, addCustomEvent, removeCustomEvent, causalLinks, addCausal, removeCausal,
    quizBank, deleteQuizQuestion, restoreQuizQuestion,
    saveLesson, isLessonCustom, lessonQuestions, addLessonQuestion, deleteLessonQuestion,
    saveLessonScore, lessonScore, lessonQuizResults, lessonQuizResultsForClass, classQuizDoneStatus, lessonDone,
    noteOf, saveNote, mindmapOf, saveMindmap, submittedMindmaps,
    paintingsFor, savePainting, deletePainting, addHotspot, deleteHotspot, savePaintingScore,
    gamesFor, saveGame, deleteGame, materialsFor, saveMaterial, deleteMaterial,
    listArticles, articleById, submitArticle, updateArticle, reviewArticle, deleteArticle, bumpArticleView, allFigures, addFigure, updateFigure, deleteFigure,
    timelineList, tlById, addTlEvent, updateTlEvent, deleteTlEvent, resetTimeline, figureFull, findFigure, figuresByNames, eventsOfLesson, relatedFigures, relatedArticles,
    lessonsOfFigure, eventsOfFigure, articlesOfFigure, contemporaries, figureReadOf, markFigureRead, aliasesOf,
    topicById, topicsFor, canSeeTopic, postsOf, saveTopic, setTopicStatus, deleteTopic, addPost, deletePost,
    guestLessonIds, isGuestLesson, setGuestLessons, paintingScoreOf,
    quizBest, saveQuiz, quizAttempts, getPublishedTimeline, saveTimeline,
    hideLesson, restoreLesson, nextId6, log,
    /* admin */
    setUserStatus(id, status) { const u = userById(id); if (u) { u.status = status; save(); } },
    setUserClass(id, classId) { const u = userById(id); if (u) { u.classId = classId; const c = classById(classId); u.grades = c ? [c.grade] : []; save(); } },
    resetPassword(id, pass) { const u = userById(id); if (u) { u.password = pass; save(); } },
    deleteUser(id) {
      const u = userById(id);
      if (!u) return { error: 'Không tìm thấy tài khoản.' };
      state.users = state.users.filter((x) => x.id !== id);
      state.submissions = state.submissions.filter((s) => s.studentId !== id);
      state.quizResults = state.quizResults.filter((r) => r.studentId !== id);
      delete state.progress[id];
      log('AD', 'Xoá tài khoản', u.code + ' · ' + u.name);
      save();
      return { ok: true };
    },
    createUser(data) {
      const role = data.role || 'student';
      const cls = classById(data.classId);
      const u = { id: uid('u'), code: nextId6(), name: data.name, email: norm(data.email), password: data.password || '123456', role, classId: data.classId || null, grades: cls ? [cls.grade] : [], status: 'active', createdAt: now() };
      state.users.push(u); log('AD', 'Tạo tài khoản', u.code + ' · ' + u.name); save(); return u;
    },
    addClassAsAdmin(data) {
      const cls = { id: uid('c'), name: String(data.name).toUpperCase(), grade: Number(data.grade), code: (data.code || String(data.name).toUpperCase() + '-SV26'), teacherId: data.teacherId || null, room: data.room || '', createdAt: now() };
      state.classes.push(cls); save(); return cls;
    },
    deleteClass(id) {
      const c = classById(id);
      if (!c) return { error: 'Không tìm thấy lớp.' };
      state.classes = state.classes.filter((x) => x.id !== id);
      state.users.forEach((u) => { if (u.classId === id) { u.classId = null; u.grades = []; } });
      log('AD', 'Xoá lớp', c.name);
      save();
      return { ok: true };
    },
    setClassTerm(id, term) { const c = classById(id); if (c) { c.term = term === 'past' ? 'past' : 'current'; save(); } },
    updateSettings(patch) { Object.assign(state.settings, patch); save(); }
  };
  ctx.load();
})();
