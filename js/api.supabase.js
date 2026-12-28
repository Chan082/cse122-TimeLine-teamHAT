/* Mỗi thực thể là một bảng (id, pos, data); chỉ gửi những dòng thay đổi */
(function () {
  const C = window.SV_CONFIG || {}, A = SV.api;
  const LISTS = {"users": "users", "classes": "classes", "assignments": "assignments", "submissions": "submissions", "logs": "logs", "games": "games", "materials": "materials", "topics": "topics", "paintings": "paintings", "articles": "articles", "figures": "figures", "periods": "periods", "timelines": "timelines", "tlEvents": "events", "causalLinks": "causality_links", "quizQuestions": "quiz_questions", "quizResults": "quiz_results", "customEvents": "custom_events", "customLessons": "custom_lessons", "hiddenLessons": "hidden_lessons", "topicPosts": "topic_posts", "lessonQuizResults": "lesson_quiz_results"};
  /* Dữ liệu riêng của từng học sinh: tách dòng để hai người không ghi đè nhau */
  const PERSONAL = ['progress', 'paintingScores', 'lessonScores', 'notes', 'figureRead'];
  function personalRows(state, out) {
    out.mindmaps = [];
    Object.keys(state.mindmaps || {}).forEach((uid) => Object.keys(state.mindmaps[uid]).forEach((lesson) => {
      out.mindmaps.push({ id: uid + '|' + lesson, pos: 0, data: state.mindmaps[uid][lesson] });
    }));
    out.user_data = [];
    PERSONAL.forEach((key) => Object.keys(state[key] || {}).forEach((uid) => {
      out.user_data.push({ id: key + '|' + uid, pos: 0, data: { v: state[key][uid] } });
    }));
  }
  function mergePersonal(state, all) {
    const put = (key, a, b, v) => { state[key] = state[key] || {}; if (b === null) state[key][a] = v; else { state[key][a] = state[key][a] || {}; state[key][a][b] = v; } };
    ['mindmaps'].concat(PERSONAL).forEach((k) => { state[k] = state[k] || {}; });
    (all.mindmaps || []).forEach((r) => { const p = r.id.split('|'); put('mindmaps', p[0], p[1], r.data); });
    (all.user_data || []).forEach((r) => { const p = r.id.split('|'); put(p[0], p[1], null, r.data.v); });
  }

  function rows(state) {
    const out = {};
    Object.keys(LISTS).forEach((key) => {
      const seen = {};
      out[LISTS[key]] = (state[key] || []).map((item, i) => {
        let id = String(item && item.id != null ? item.id : typeof item === 'string' ? item : 'row' + i);
        if (seen[id]) id += '#' + i;
        seen[id] = true;
        return { id: id, pos: i, data: item };
      });
    });
    personalRows(state, out);
    out.app_meta = Object.keys(state).filter((k) => !LISTS[k] && k !== 'mindmaps' && PERSONAL.indexOf(k) < 0).map((k, i) => ({ id: k, pos: i, data: { v: state[k] } }));
    return out;
  }
  A.rows = rows;
  if (!C.supabaseUrl || !C.supabaseKey) return;
  const base = C.supabaseUrl + '/rest/v1/';
  const head = { apikey: C.supabaseKey, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' };
  const saved = {};
  let online = false, timer = null, pending = null, queue = Promise.resolve();

  function sync(method, path, body) {
    const x = new XMLHttpRequest();
    x.open(method, base + path, false);
    Object.keys(head).forEach((k) => x.setRequestHeader(k, head[k]));
    x.send(body || null);
    return x;
  }
  function changes() {
    const list = [], all = rows(JSON.parse(pending()));
    Object.keys(all).forEach((table) => {
      const old = saved[table] || {}, next = {};
      const up = all[table].filter((r) => { next[r.id] = JSON.stringify([r.pos, r.data]); return old[r.id] !== next[r.id]; });
      const gone = Object.keys(old).filter((id) => !(id in next));
      if (up.length) list.push({ method: 'POST', path: table, body: JSON.stringify(up) });
      for (let i = 0; i < gone.length; i += 100) {
        list.push({ method: 'DELETE', path: table + '?id=in.(' + gone.slice(i, i + 100).map((id) => encodeURIComponent('"' + id + '"')).join(',') + ')' });
      }
      list.done = list.done || {};
      list.done[table] = next;
    });
    return list;
  }
  function push() {
    timer = null;
    queue = queue.then(async () => {
      if (!online || !pending) return;
      const list = changes();
      for (const c of list) {
        const r = await fetch(base + c.path, { method: c.method, headers: head, body: c.body });
        if (!r.ok) throw new Error(c.path + ' ' + r.status);
      }
      Object.assign(saved, list.done);
    }).catch((e) => console.error('Supabase: ghi lỗi', e));
  }
  A.read = function () {
    try {
      const x = sync('POST', 'rpc/tl_load', '{}');
      if (x.status !== 200) { console.error('Supabase: đọc lỗi', x.status, x.responseText); return A.storage.getItem(A.KEY); }
      online = true;
      console.info('Supabase: đã kết nối');
      const all = JSON.parse(x.responseText);
      if (!(all.users || []).length) return A.storage.getItem(A.KEY);
      const state = {};
      const tables = Object.keys(LISTS).map((k) => [k, LISTS[k]]).concat([[null, 'mindmaps'], [null, 'user_data'], [null, 'app_meta']]);
      tables.forEach(([key, table]) => {
        const list = (all[table] || []).sort((a, b) => a.pos - b.pos);
        saved[table] = {};
        list.forEach((r) => { saved[table][r.id] = JSON.stringify([r.pos, r.data]); });
        if (key) state[key] = list.map((r) => r.data);
        else if (table === 'app_meta') list.forEach((r) => { state[r.id] = r.data.v; });
      });
      mergePersonal(state, all);
      return JSON.stringify(state);
    } catch (e) { console.error('Supabase: không kết nối được', e); }
    return A.storage.getItem(A.KEY);
  };
  A.write = function (getText) {
    A.storage.setItem(A.KEY, getText());
    pending = getText;
    clearTimeout(timer);
    timer = setTimeout(push, 400);
  };
  A.afterLoad = function (getText) { pending = getText; push(); };
  A.clear = function () {
    clearTimeout(timer); timer = null; pending = null;
    A.storage.removeItem(A.KEY);
    if (online) Object.values(LISTS).concat('mindmaps', 'user_data', 'app_meta').forEach((t) => { sync('DELETE', t + '?id=not.is.null'); saved[t] = {}; });
  };
  /* Rời trang khi chưa kịp gửi: fetch keepalive (trình duyệt cấm XHR đồng bộ lúc này) */
  window.addEventListener('pagehide', () => {
    if (!timer || !online) return;
    clearTimeout(timer); timer = null;
    changes().forEach((c) => fetch(base + c.path, { method: c.method, headers: head, body: c.body, keepalive: true }).catch(() => {}));
  });
})();
