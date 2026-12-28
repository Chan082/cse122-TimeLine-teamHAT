/* [PHAN-CONG SV3] Sử Việt — Tầng dữ liệu · trục thời gian, tư liệu, nhân vật, dòng thời gian VN–Thế giới, liên kết.
   Tách từ store.js; các phần nạp theo thứ tự store.core -> student -> teacher -> content -> api và chia sẻ qua SV._store. */
window.SV = window.SV || {};
(function () {
  const ctx = SV._store = SV._store || {};
  const state = new Proxy({}, { get: (_, k) => ctx.state[k], set: (_, k, v) => { ctx.state[k] = v; return true; } });
  const uid = (...a) => ctx.uid(...a);
  const now = (...a) => ctx.now(...a);
  const parseYear = (...a) => ctx.parseYear(...a);
  const seed = (...a) => ctx.seed(...a);
  const save = (...a) => ctx.save(...a);
  const allLessonsRaw = (...a) => ctx.allLessonsRaw(...a);
  const allLessons = (...a) => ctx.allLessons(...a);
  const lessonsOf = (...a) => ctx.lessonsOf(...a);
  const userById = (...a) => ctx.userById(...a);
  const log = (...a) => ctx.log(...a);

  /* --------------------------- Trục thời gian --------------------------- */
  function timelineEvents(grade) {
    const lessons = lessonsOf(grade).filter((l) => l.date).map((l) => ({
      id: l.id, title: l.t, date: l.date, year: parseYear(l.date), grade: l.grade,
      place: l.pl, summary: (l.d && l.d[0]) || '', type: 'lesson', chapterTitle: l.chapterTitle
    }));
    const custom = state.customEvents.filter((e) => Number(e.grade) === Number(grade)).map((e) => ({
      id: e.id, title: e.title, date: e.date, year: parseYear(e.date), grade: e.grade,
      place: e.place, summary: e.summary, type: 'custom', chapterTitle: 'Sự kiện do giáo viên thêm'
    }));
    return lessons.concat(custom).sort((a, b) => (a.year - b.year) || String(a.date).localeCompare(String(b.date)));
  }
  function addCustomEvent(teacherId, data) {
    if (!data.title || !data.date) return { error: 'Nhập tên sự kiện và ngày.' };
    const e = { id: uid('e'), grade: Number(data.grade), title: data.title.trim(), date: data.date, place: data.place || '', summary: data.summary || '', teacherId, createdAt: now() };
    state.customEvents.push(e);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm sự kiện', e.title);
    save();
    return { event: e };
  }
  function removeCustomEvent(id) {
    const e = state.customEvents.find((x) => x.id === id);
    if (!e) return { error: 'Không tìm thấy sự kiện.' };
    state.customEvents = state.customEvents.filter((x) => x.id !== id);
    state.causalLinks = state.causalLinks.filter((k) => k.from !== id && k.to !== id);
    log('GV', 'Xoá sự kiện', e.title);
    save();
    return { ok: true };
  }
  function causalLinks(grade) { return state.causalLinks.filter((c) => Number(c.grade) === Number(grade)); }
  function addCausal(teacherId, data) {
    if (!data.from || !data.to) return { error: 'Chọn sự kiện nguyên nhân và kết quả.' };
    if (data.from === data.to) return { error: 'Hai đầu liên kết phải khác nhau.' };
    const link = { id: uid('k'), grade: Number(data.grade), from: data.from, to: data.to, relation: data.relation || 'dẫn đến', strength: Number(data.strength) || 3, note: data.note || '', teacherId, createdAt: now() };
    state.causalLinks.push(link);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm liên kết nhân quả', data.from + ' -> ' + data.to);
    save();
    return { link };
  }
  function removeCausal(id) {
    const k = state.causalLinks.find((x) => x.id === id);
    if (!k) return { error: 'Không tìm thấy liên kết.' };
    state.causalLinks = state.causalLinks.filter((c) => c.id !== id);
    log('GV', 'Xoá liên kết nhân quả', k.from + ' -> ' + k.to);
    save();
    return { ok: true };
  }


  /* ------------------ Tư liệu nhân vật & video theo mốc ---------------- */
  function materialsFor(grade, eventId) {
    return state.materials.filter((m) => (!m.status || m.status === 'approved') && (!grade || Number(m.grade) === Number(grade)) && (!eventId || m.eventId === eventId));
  }
  function saveMaterial(teacherId, data) {
    if (!data.title || !data.title.trim()) return { error: 'Nhập tên tư liệu.' };
    if (!data.eventId) return { error: 'Chọn sự kiện/mốc gắn với tư liệu.' };
    const node = timelineEvents(Number(data.grade)).find((e) => e.id === data.eventId) || allLessonsRaw().find((l) => l.id === data.eventId);
    if (!node) return { error: 'Sự kiện không thuộc khối đã chọn.' };
    if (data.type === 'video' && !data.url) return { error: 'Nhập đường dẫn video.' };
    if (data.id) {
      const m = state.materials.find((x) => x.id === data.id);
      if (!m) return { error: 'Không tìm thấy tư liệu.' };
      Object.assign(m, { type: data.type || m.type, title: data.title.trim(), eventId: data.eventId, grade: Number(data.grade) || m.grade, summary: data.summary || '', url: data.url || '', imageUrl: data.imageUrl || m.imageUrl || '', updatedAt: now() });
      log('GV', 'Sửa tư liệu', m.title);
      save();
      return { material: m };
    }
    const actor = userById(teacherId) || {}, byStudent = actor.role === 'student';
    const m = { status: byStudent ? 'pending' : 'approved', authorId: byStudent ? actor.id : undefined, id: uid('m'), type: data.type || 'person', title: data.title.trim(), eventId: data.eventId, grade: Number(data.grade) || 10, summary: data.summary || '', url: data.url || '', imageUrl: data.imageUrl || '', teacherId: teacherId, createdAt: now() };
    state.materials.unshift(m);
    log((userById(teacherId) || {}).code || 'GV', 'Thêm tư liệu', m.title);
    save();
    return { material: m };
  }
  function deleteMaterial(id) {
    const m = state.materials.find((x) => x.id === id);
    if (!m) return { error: 'Không tìm thấy tư liệu.' };
    state.materials = state.materials.filter((x) => x.id !== id);
    log('GV', 'Xoá tư liệu', m.title);
    save();
    return { ok: true };
  }

  /* --------------- Tư liệu lịch sử (bài viết theo thời kỳ) & nhân vật --------------- */
  /* Bài mẫu có sẵn đánh dấu demo: khách chưa đăng nhập chỉ xem được loại này */
  function seedArticles() {
    const list = ((SV.MORE && SV.MORE.articles) || []).map((a) => Object.assign(
      { status: 'approved', imageUrl: '', source: '', reviewNote: '', reviewedBy: a.authorId, updatedAt: a.createdAt, demo: true }, a));
    /* Vài bài do học sinh gửi, đang chờ giáo viên lớp duyệt */
    const mk = (id, author, period, title, body, off) => {
      const at = new Date(Date.now() - off * 86400000).toISOString();
      return { id: id, periodId: period, authorId: author, createdAt: at, updatedAt: at, views: 0, status: 'pending', reviewNote: '', reviewedBy: null, imageUrl: '', source: 'SGK Lịch sử',
        title: title, summary: body[0].slice(0, 160), body: body, readMin: 2 };
    };
    list.push(mk('a-hs-1', 'u-hs2', 'ly', 'Vì sao Lý Thái Tổ dời đô về Thăng Long?', ['Năm 1010, Lý Thái Tổ ban Chiếu dời đô từ Hoa Lư ra Đại La, đổi tên là Thăng Long.', 'Theo em, nơi này có địa thế rộng và bằng phẳng, thuận lợi cho việc phát triển kinh tế, văn hóa lâu dài của đất nước.'], 2));
    list.push(mk('a-hs-2', 'u-hs3', 'tran', 'Hội nghị Diên Hồng - tiếng nói của lòng dân', ['Năm 1284, trước nguy cơ quân Nguyên xâm lược, vua Trần mời các bô lão về điện Diên Hồng hỏi ý kiến nên đánh hay nên hòa.', 'Tất cả đồng thanh hô "Đánh!" thể hiện quyết tâm đoàn kết của toàn dân.'], 1));
    list.push(mk('a-hs-3', 'u-hs4', 'tay-son', 'Chiến thắng Rạch Gầm - Xoài Mút năm 1785', ['Nguyễn Huệ chỉ huy quân Tây Sơn đánh tan 5 vạn quân Xiêm tại khúc sông Tiền, bảo vệ vững chắc vùng đất phương Nam.'], 1));
    return list;
  }
  function seedFigures() {
    return ((SV.MORE && SV.MORE.figures) || []).map((f) => Object.assign({}, f, { demo: true }));
  }
  function trySave() { try { save(); return true; } catch (e) { return false; } }
  const QUOTA_MSG = 'Bộ nhớ trình duyệt đã đầy (thường do ảnh quá lớn). Hãy chọn ảnh nhỏ hơn hoặc bỏ ảnh bìa.';
  function splitParagraphs(text) { return String(text || '').split(/\n+/).map((x) => x.trim()).filter(Boolean); }
  function listArticles(o) {
    o = o || {};
    return state.articles.filter((a) => (!o.periodId || a.periodId === o.periodId) && (!o.status || a.status === o.status) && (!o.authorId || a.authorId === o.authorId))
      .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  }
  function articleById(id) { return state.articles.find((a) => a.id === id) || null; }
  function checkArticle(data) {
    if (!data.periodId) return 'Chọn thời kỳ lịch sử cho tư liệu.';
    if (!data.title || data.title.trim().length < 5) return 'Tiêu đề cần ít nhất 5 ký tự.';
    if (splitParagraphs(data.body).join(' ').length < 30) return 'Nội dung cần ít nhất 30 ký tự.';
    return null;
  }
  function articleFields(data) {
    const paras = splitParagraphs(data.body);
    const words = paras.join(' ').split(/\s+/).length;
    return {
      periodId: data.periodId, title: data.title.trim(),
      summary: (data.summary && data.summary.trim()) || paras[0].slice(0, 180),
      body: paras, source: (data.source || '').trim(),
      imageUrl: data.imageUrl || '', readMin: Math.max(1, Math.ceil(words / 180))
    };
  }
  /* Giáo viên / quản trị đăng thẳng (approved); học sinh gửi vào hàng chờ (pending) */
  function submitArticle(user, data) {
    if (!user) return { error: 'Cần đăng nhập để gửi tư liệu.' };
    const err = checkArticle(data); if (err) return { error: err };
    const direct = user.role === 'teacher' || user.role === 'admin';
    const a = Object.assign({ id: uid('a'), authorId: user.id, createdAt: now(), updatedAt: now(), views: 0,
      status: direct ? 'approved' : 'pending', reviewNote: '', reviewedBy: direct ? user.id : null }, articleFields(data));
    state.articles.push(a);
    log(user.code, direct ? 'Đăng tư liệu' : 'Gửi tư liệu chờ duyệt', a.title);
    if (!trySave()) { state.articles.pop(); return { error: QUOTA_MSG }; }
    return { article: a };
  }
  function updateArticle(id, user, data) {
    const a = articleById(id); if (!a) return { error: 'Không tìm thấy tư liệu.' };
    const err = checkArticle(data); if (err) return { error: err };
    const backup = JSON.stringify(a);
    Object.assign(a, articleFields(data), { updatedAt: now() });
    if (user.role === 'student') { a.status = 'pending'; a.reviewNote = ''; a.reviewedBy = null; }
    log(user.code, 'Sửa tư liệu', a.title);
    if (!trySave()) { Object.assign(a, JSON.parse(backup)); return { error: QUOTA_MSG }; }
    return { article: a };
  }
  function reviewArticle(id, reviewer, approve, note) {
    const a = articleById(id); if (!a) return { error: 'Không tìm thấy tư liệu.' };
    a.status = approve ? 'approved' : 'rejected';
    a.reviewNote = String(note || '').trim(); a.reviewedBy = reviewer.id; a.reviewedAt = now();
    log(reviewer.code, approve ? 'Duyệt tư liệu' : 'Từ chối tư liệu', a.title);
    save();
    return { article: a };
  }
  function deleteArticle(id, user) {
    const a = articleById(id); if (!a) return { error: 'Không tìm thấy tư liệu.' };
    state.articles = state.articles.filter((x) => x.id !== id);
    log((user && user.code) || 'GV', 'Xóa tư liệu', a.title);
    save();
    return { ok: true };
  }
  function bumpArticleView(id) {
    const a = articleById(id);
    if (a && a.status === 'approved') { a.views = (a.views || 0) + 1; trySave(); }
  }
  /* Nhân vật: bản mẫu (demo) + nhân vật giáo viên thêm. Giáo viên sửa/xóa được tất cả. */
  function allFigures(opts) {
    const list = (state.figures || []).filter((f) => (opts && opts.all) || !f.status || f.status === 'approved');
    return opts && opts.demoOnly ? list.filter((f) => f.demo) : list;
  }
  function figureFields(data) {
    return { name: data.name.trim(), periodId: data.periodId, role: data.role || 'Nhà tư tưởng, văn hóa, giáo dục và khoa học',
      years: (data.years || '').trim(), year: data.year === '' || data.year == null || isNaN(Number(data.year)) ? null : Number(data.year),
      summary: data.summary.trim(), dynasty: (data.dynasty || '').trim(), scope: data.scope || 'Việt Nam',
      bio: splitParagraphs(data.bio), imageUrl: data.imageUrl || '', source: (data.source || '').trim(),
      videos: String(data.videos || '').split(/\n+/).map((x) => x.trim()).filter(Boolean),
      stories: data.storyText ? [{ title: (data.storyTitle || 'Câu chuyện bên lề').trim(), text: data.storyText.trim() }] : [] };
  }
  function checkFigure(data) {
    if (!data.name || data.name.trim().length < 2) return 'Nhập tên nhân vật.';
    if (!data.periodId) return 'Chọn thời kỳ.';
    if (!data.summary || data.summary.trim().length < 10) return 'Nhập tóm tắt ít nhất 10 ký tự.';
    return null;
  }
  function addFigure(user, data) {
    const err = checkFigure(data); if (err) return { error: err };
    const f = Object.assign({ id: uid('fx'), custom: true, kind: 'Nhân vật lịch sử', addedBy: user.id }, figureFields(data), user.role === 'student' ? { status: 'pending', authorId: user.id } : {});
    state.figures.push(f);
    log(user.code, 'Thêm nhân vật', f.name);
    if (!trySave()) { state.figures.pop(); return { error: QUOTA_MSG }; }
    return { figure: f };
  }
  function updateFigure(id, user, data) {
    const f = state.figures.find((x) => x.id === id); if (!f) return { error: 'Không tìm thấy nhân vật.' };
    const err = checkFigure(data); if (err) return { error: err };
    const ff = figureFields(data);
    if (!ff.imageUrl && f.imageUrl && data.keepImage !== false && data.imageUrl === undefined) ff.imageUrl = f.imageUrl;
    Object.assign(f, ff);
    log(user.code, 'Sửa nhân vật', f.name); save();
    return { figure: f };
  }
  function deleteFigure(id, user) {
    const f = state.figures.find((x) => x.id === id); if (!f) return { error: 'Không tìm thấy nhân vật.' };
    state.figures = state.figures.filter((x) => x.id !== id);
    log((user && user.code) || 'GV', 'Xóa nhân vật', f.name);
    save();
    return { ok: true };
  }


  /* ------------------ Dòng thời gian Việt Nam – Thế giới ------------------ */
  /* Dữ liệu mẫu: các mốc có sẵn + mốc mới, gắn sẵn bài học tương ứng. Giáo viên sửa/thêm/xóa được. */
  function seedTimeline() {
    const M = SV.MORE || { timeline: { vn: [], tw: [] } }, X = SV.EXTRA || { moreVN: [], moreTW: [], lessonByYear: { vn: {}, tw: {} } };
    const out = [];
    const push = (scope, e, i) => out.push({
      id: 'te-' + scope + '-' + (e.year < 0 ? 'm' + (-e.year) : e.year) + '-' + i, scope, year: e.year, label: e.label || '',
      title: e.title, desc: e.desc || '', figs: (e.figs || []).slice(), lessonId: e.lessonId || (X.lessonByYear[scope] || {})[e.year] || '', seed: true
    });
    M.timeline.vn.concat(X.moreVN).forEach((e, i) => push('vn', e, i));
    M.timeline.tw.concat(X.moreTW).forEach((e, i) => push('tw', e, i));
    return out;
  }
  const sortTl = (a, b) => (a.year - b.year) || String(a.title).localeCompare(String(b.title), 'vi');
  function timelineList(scope) { return state.tlEvents.filter((e) => !scope || e.scope === scope).slice().sort(sortTl); }
  function tlById(id) { return state.tlEvents.find((e) => e.id === id) || null; }
  function tlFields(data) {
    const y = Number(String(data.year).replace(',', '.'));
    const figs = Array.isArray(data.figs) ? data.figs : String(data.figs || '').split(/[,;\n]/);
    return { scope: data.scope === 'tw' ? 'tw' : 'vn', year: y, label: (data.label || '').trim(), title: (data.title || '').trim(), desc: (data.desc || '').trim(),
      figs: figs.map((x) => x.trim()).filter(Boolean), lessonId: data.lessonId || '' };
  }
  function checkTl(data) {
    if (!data.title || data.title.trim().length < 3) return 'Nhập tên sự kiện (ít nhất 3 ký tự).';
    if (data.year === '' || data.year == null || isNaN(Number(String(data.year).replace(',', '.')))) return 'Nhập năm là một số (năm trước Công nguyên nhập số âm, ví dụ -179).';
    return null;
  }
  function addTlEvent(user, data) {
    const err = checkTl(data); if (err) return { error: err };
    const e = Object.assign({ id: uid('te'), addedBy: user.id, custom: true }, tlFields(data));
    state.tlEvents.push(e);
    log(user.code, 'Thêm mốc dòng thời gian', e.title);
    if (!trySave()) { state.tlEvents.pop(); return { error: QUOTA_MSG }; }
    return { event: e };
  }
  function updateTlEvent(id, user, data) {
    const e = tlById(id); if (!e) return { error: 'Không tìm thấy sự kiện.' };
    const err = checkTl(data); if (err) return { error: err };
    Object.assign(e, tlFields(data));
    log(user.code, 'Sửa mốc dòng thời gian', e.title); save();
    return { event: e };
  }
  function deleteTlEvent(id, user) {
    const e = tlById(id); if (!e) return { error: 'Không tìm thấy sự kiện.' };
    state.tlEvents = state.tlEvents.filter((x) => x.id !== id);
    log((user && user.code) || 'GV', 'Xóa mốc dòng thời gian', e.title); save();
    return { ok: true };
  }
  function resetTimeline(user) {
    state.tlEvents = seedTimeline();
    log((user && user.code) || 'GV', 'Khôi phục dòng thời gian mẫu', ''); save();
    return { ok: true };
  }

  /* ----------------------- Liên kết bài học – nhân vật – tư liệu ----------------------- */
  const nrm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim();
  /* Các tên gọi của một nhân vật: "Lê Thái Tổ – Lê Lợi" -> ["le thai to", "le loi", ...] */
  function aliasesOf(name) {
    const out = [];
    String(name || '').split(/\s[–-]\s/).forEach((part) => {
      const m = part.match(/^(.*?)\s*\((.*?)\)\s*$/);
      if (m) { out.push(nrm(m[1])); out.push(nrm(m[2])); } else out.push(nrm(part));
    });
    return out.filter(Boolean);
  }
  function figureFull(f) {
    if (!f) return f;
    const id = String(f.id).replace(/^f-/, '');
    const X = SV.EXTRA || {};
    return Object.assign({}, f, {
      bio: (f.bio && f.bio.length) ? f.bio : (X.bios || {})[id] || null,
      stories: (f.stories && f.stories.length) ? f.stories : (X.stories || {})[id] || [],
      refs: (f.refs && f.refs.length) ? f.refs : (X.refs || {})[id] || [],
      gender: f.gender || ((X.female || []).indexOf(id) >= 0 ? 'f' : 'm')
    });
  }
  function findFigure(token) {
    if (!token) return null;
    const t = nrm(decodeURIComponent(String(token)));
    const list = state.figures || [];
    let f = list.find((x) => x.id === token || x.id === 'f-' + token || nrm(x.id) === t || nrm(x.id) === 'f-' + t);
    if (f) return f;
    f = list.find((x) => nrm(x.name) === t);
    if (f) return f;
    return list.find((x) => aliasesOf(x.name).indexOf(t) >= 0) || null;
  }
  function figuresByNames(names) {
    const seen = {}, out = [];
    (names || []).forEach((n) => {
      const al = aliasesOf(n);
      const f = (state.figures || []).find((x) => {
        if (x.status && x.status !== 'approved') return false;
        const fa = aliasesOf(x.name);
        if (al.some((a) => fa.indexOf(a) >= 0)) return true;
        /* tên đơn lẻ (Stalin, Kennedy…) khớp từ cuối của tên đầy đủ */
        return al.length === 1 && al[0].indexOf(' ') < 0 && al[0].length > 3 && fa.some((a) => a.split(' ').pop() === al[0]);
      });
      if (f && !seen[f.id]) { seen[f.id] = 1; out.push(f); }
    });
    return out;
  }
  function eventsOfLesson(lessonId) { return state.tlEvents.filter((e) => e.lessonId === lessonId).sort(sortTl); }
  /* Khoảng năm trong một chuỗi ("1945 - 1991", "179 TCN – 938"); null nếu không đọc được */
  function yearRange(str) {
    const out = [];
    String(str || '').replace(/(\d{3,4})\s*(TCN)?/g, (m, n, bc) => { out.push(bc ? -Number(n) : Number(n)); return m; });
    if (!out.length) return null;
    return [Math.min.apply(null, out), Math.max.apply(null, out)];
  }
  const overlap = (a, b) => !!a && !!b && a[0] <= b[1] && b[0] <= a[1];
  function lessonRange(lesson) {
    let r = yearRange(lesson.p);
    if (!r && lesson.date) { const y = Number(String(lesson.date).slice(0, 4)); if (y) r = [y, y]; }
    return r;
  }
  /* Tư liệu / nhân vật liên quan CHỈ khi trùng nhân vật, trùng thời gian hoặc trùng thời kỳ — không có danh sách mặc định */
  function relatedFigures(lesson) {
    if (!lesson) return [];
    const names = (lesson.fig || []).slice();
    eventsOfLesson(lesson.id).forEach((e) => (e.figs || []).forEach((n) => names.push(n)));
    return figuresByNames(names);
  }
  function relatedArticles(lesson, user) {
    if (!lesson) return [];
    const X = SV.EXTRA || { articleLessons: {} }, M = SV.MORE || { periods: [] };
    const figAl = [].concat.apply([], relatedFigures(lesson).map((f) => aliasesOf(f.name))).filter((a) => a.length > 4);
    const lr = lessonRange(lesson);
    const vnLesson = /Việt Nam/i.test(lesson.pl || '');
    return listArticles({ status: 'approved' }).filter((a) => {
      if (!user && !a.demo) return false;
      if ((X.articleLessons[a.id] || []).indexOf(lesson.id) >= 0) return true;          /* biên tập viên gắn sẵn */
      const hay = nrm(a.title + ' ' + a.summary);
      if (figAl.some((al) => hay.indexOf(al) >= 0)) return true;                           /* trùng nhân vật lịch sử */
      if (lr) {
        const ys = (a.title + ' ' + a.summary).match(/\b\d{3,4}\b/g) || [];
        if (ys.some((y) => Number(y) >= lr[0] && Number(y) <= lr[1])) return true;        /* trùng thời gian */
        const per = M.periods.find((p) => p.id === a.periodId);
        if (vnLesson && per && overlap(lr, yearRange(per.range))) return true;             /* trùng thời kỳ */
      }
      return false;
    }).slice(0, 6);
  }
  function lessonsOfFigure(fig) {
    const al = aliasesOf(fig.name);
    return allLessons().filter((l) => (l.fig || []).some((n) => aliasesOf(n).some((a) => al.indexOf(a) >= 0))
      || eventsOfLesson(l.id).some((e) => (e.figs || []).some((n) => aliasesOf(n).some((a) => al.indexOf(a) >= 0))));
  }
  function eventsOfFigure(fig) {
    const al = aliasesOf(fig.name);
    return state.tlEvents.filter((e) => (e.figs || []).some((n) => aliasesOf(n).some((a) => al.indexOf(a) >= 0))).sort(sortTl);
  }
  function articlesOfFigure(fig, user) {
    const al = aliasesOf(fig.name).filter((a) => a.length > 4);
    return listArticles({ status: 'approved' }).filter((a) => (user || a.demo) && al.some((x) => nrm(a.title + ' ' + a.summary).indexOf(x) >= 0)).slice(0, 4);
  }
  function contemporaries(fig, limit) {
    const list = (state.figures || []).filter((x) => x.id !== fig.id && x.periodId === fig.periodId);
    const y = fig.year == null ? 0 : fig.year;
    return list.sort((a, b) => Math.abs((a.year == null ? y : a.year) - y) - Math.abs((b.year == null ? y : b.year) - y)).slice(0, limit || 12);
  }

  /* EXP đọc hồ sơ nhân vật: chỉ cộng một lần khi đọc đến cuối */
  function figureReadOf(userId) { return state.figureRead[userId] || {}; }
  function markFigureRead(userId, figId) {
    state.figureRead[userId] = state.figureRead[userId] || {};
    if (state.figureRead[userId][figId]) return false;
    state.figureRead[userId][figId] = now(); save();
    return true;
  }


  Object.assign(ctx, { timelineEvents, addCustomEvent, removeCustomEvent, causalLinks, addCausal, removeCausal, materialsFor, saveMaterial, deleteMaterial, seedArticles, seedFigures, trySave, QUOTA_MSG, splitParagraphs, listArticles, articleById, checkArticle, articleFields, submitArticle, updateArticle, reviewArticle, deleteArticle, bumpArticleView, allFigures, figureFields, checkFigure, addFigure, updateFigure, deleteFigure, seedTimeline, sortTl, timelineList, tlById, tlFields, checkTl, addTlEvent, updateTlEvent, deleteTlEvent, resetTimeline, nrm, aliasesOf, figureFull, findFigure, figuresByNames, eventsOfLesson, relatedFigures, relatedArticles, lessonsOfFigure, eventsOfFigure, articlesOfFigure, contemporaries, figureReadOf, markFigureRead });
})();
