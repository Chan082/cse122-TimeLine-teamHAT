/* [GĐ2 · SV3] Sử Việt — tầng truy cập dữ liệu duy nhất (api.js).
   Mọi nơi đọc/ghi cơ sở dữ liệu đều đi qua SV.api; không màn hình nào tự gọi localStorage/fetch cho dữ liệu.
   Ba nơi lưu, tự chọn:
     'mockapi' — js/config.js đặt mockApiUrl -> dịch vụ MockAPI (mockapi.io…): 1 bản ghi chứa toàn bộ dữ liệu
     'server'  — chạy `node server.js` -> /api/db (ghi vào data/db.json, kiểu JSON Server)
     'local'   — còn lại -> localStorage của trình duyệt
   Nạp trước store.core.js. */
window.SV = window.SV || {};
SV.api = (function () {
  const storage = (function () {
    try { const t = '__sv_test'; window.localStorage.setItem(t, '1'); window.localStorage.removeItem(t); return window.localStorage; }
    catch (e) {
      const mem = {};
      return { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
    }
  })();
  const KEY = 'suviet-db-v6';
  const CFG = window.SV_CONFIG || {};
  const MOCK = String(CFG.mockApiUrl || '').replace(/\/+$/, '');
  const MOCK_URL = MOCK ? MOCK + '/' + (CFG.resource || 'suviet') : '';
  const MOCK_ID = String(CFG.recordId || '1');
  const API = MOCK ? MOCK_URL + '/' + MOCK_ID : 'api/db';
  const DELAY = MOCK ? 800 : 150;      /* dịch vụ mock giới hạn số lần gọi -> gom nhiều thay đổi thành 1 lần ghi */
  let remote = false, timer = null, pending = null;      /* pending = hàm trả về trạng thái cần ghi */
  let lastError = null;

  const bodyOf = (text) => (MOCK ? JSON.stringify({ data: text }) : text);
  function xhr(method, url, body) {
    const x = new XMLHttpRequest(); x.open(method, url, false);
    if (body != null) x.setRequestHeader('Content-Type', 'application/json');
    x.send(body == null ? null : body); return x;
  }

  /* Đọc dữ liệu lúc khởi động: chuỗi JSON | null (chưa có -> nạp dữ liệu mẫu) */
  function read() {
    let fromRemote;
    try {
      if (MOCK || /^https?:$/.test(location.protocol)) {
        const x = xhr('GET', API);
        if (MOCK) {
          if (x.status === 404) { const c = xhr('POST', MOCK_URL, JSON.stringify({ data: '' })); if (c.status >= 200 && c.status < 300) { remote = true; fromRemote = null; } }
          else if (x.status === 200) { remote = true; const r = JSON.parse(x.responseText); fromRemote = r && r.data ? r.data : null; }
        } else if (x.status === 200) { remote = true; fromRemote = x.responseText; }
        else if (x.status === 204) { remote = true; fromRemote = null; }
      }
    } catch (e) { lastError = e; /* không có máy chủ API: dùng localStorage */ }
    return fromRemote === undefined ? storage.getItem(KEY) : fromRemote;
  }

  function push() {
    timer = null; if (!remote || !pending) return;
    const text = pending(); pending = null;
    try { fetch(API, { method: MOCK ? 'PUT' : 'PUT', headers: { 'Content-Type': 'application/json' }, body: bodyOf(text) })
      .then((r) => { if (!r.ok) lastError = new Error('HTTP ' + r.status); }).catch((e) => { lastError = e; }); } catch (e) { lastError = e; }
  }
  /* Ghi: luôn lưu bản đệm trong trình duyệt; nếu có máy chủ thì gom và ghi lên máy chủ */
  function write(getText) {
    try { storage.setItem(KEY, getText()); } catch (e) { /* đầy bộ nhớ trình duyệt: vẫn ghi lên máy chủ */ }
    if (remote) { pending = getText; if (timer) clearTimeout(timer); timer = setTimeout(push, DELAY); }
  }
  /* Sau lần nạp đầu (kể cả dữ liệu mẫu mới) -> đẩy lên máy chủ */
  function afterLoad(getText) { if (remote) { pending = getText; push(); } }
  function clear() {
    storage.removeItem(KEY);
    if (remote) { try { if (MOCK) xhr('PUT', API, JSON.stringify({ data: '' })); else xhr('DELETE', API); } catch (e) { lastError = e; } }
  }
  window.addEventListener('beforeunload', () => {   /* còn ghi dở khi đóng trang -> ghi đồng bộ cho chắc */
    if (!timer || !pending) return; clearTimeout(timer); timer = null;
    try { xhr('PUT', API, bodyOf(pending())); } catch (e) {}
  });

  return { storage, KEY, read, write, afterLoad, clear,
    get mode() { return !remote ? 'local' : (MOCK ? 'mockapi' : 'server'); },
    get lastError() { return lastError; } };
})();
