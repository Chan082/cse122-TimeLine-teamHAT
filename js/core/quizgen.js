/* Sử Việt — sinh câu hỏi quiz cho từng bài học từ chính dữ liệu bài */
(function () {
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) { let s = seed || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function shuffle(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  const uniq = (arr) => arr.filter((x, i) => x && arr.indexOf(x) === i);
  const cut = (s, n) => { const t = String(s || '').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const shortChapter = (t) => { const p = String(t || '').split('·'); return p.length > 1 ? p[1].trim() : t; };

  /* Trả về danh sách câu hỏi: ngân hàng tự sinh + câu giáo viên thêm */
  SV.lessonQuizFor = function (lesson, extras) {
    const S = SV.store;
    const grade = Number(lesson.grade);
    const peers = S.lessonsOf(grade).filter((l) => l.id !== lesson.id);
    const rand = rng(hash(lesson.id));
    const qs = [];

    const add = (q, correct, pool, explain) => {
      const wrong = uniq(pool).filter((x) => x && x !== correct).slice(0, 3);
      if (wrong.length < 3) return;
      const opts = shuffle([correct].concat(wrong), rand);
      qs.push({ q: q, o: opts, a: opts.indexOf(correct), e: explain || ('Đáp án đúng: ' + correct + '.') });
    };

    if (lesson.date) {
      const year = SV.flow.fmtYear(lesson.date);
      add('Mốc thời gian nào gắn với “' + lesson.t + '”?', year,
        peers.filter((p) => p.date).map((p) => SV.flow.fmtYear(p.date)),
        '“' + lesson.t + '” diễn ra ' + year + '.');
    }
    if (lesson.pl) {
      add('“' + lesson.t + '” gắn với địa điểm nào?', lesson.pl,
        peers.map((p) => p.pl), 'Địa điểm: ' + lesson.pl + '.');
    }
    if (lesson.fig && lesson.fig.length) {
      add('Nhân vật nào gắn với “' + lesson.t + '”?', lesson.fig[0],
        peers.flatMap((p) => p.fig || []), 'Nhân vật tiêu biểu: ' + lesson.fig.join(', ') + '.');
    }
    add('“' + lesson.t + '” thuộc chương nào?', shortChapter(lesson.chapterTitle),
      peers.map((p) => shortChapter(p.chapterTitle)),
      'Bài này nằm trong ' + lesson.chapterTitle + '.');
    if (lesson.d && lesson.d.length) {
      add('Nội dung nào thuộc diễn biến của “' + lesson.t + '”?', cut(lesson.d[0], 90),
        peers.flatMap((p) => (p.d || []).slice(0, 2)).map((x) => cut(x, 90)),
        'Diễn biến mở đầu: ' + lesson.d[0]);
    }
    if (lesson.r && lesson.r.length) {
      add('Kết quả nào đúng với “' + lesson.t + '”?', cut(lesson.r[0], 90),
        peers.flatMap((p) => (p.r || []).slice(0, 2)).map((x) => cut(x, 90)),
        'Kết quả: ' + lesson.r[0]);
    }

    const extra = (extras || []).map((x) => ({ q: x.q, o: x.o, a: x.a, e: x.e, added: true }));
    return qs.slice(0, 4).concat(extra);
  };
})();
