/* Sử Việt — máy chủ API giả lập (mock API), không cần cài thêm gói nào.
   Chạy:  node server.js   (mặc định http://localhost:3000, đổi cổng: PORT=8080 node server.js)
   - Phục vụ các file tĩnh của dự án.
   - Lưu toàn bộ dữ liệu vào data/db.json -> tắt/bật lại máy chủ hay trình duyệt, dữ liệu vẫn còn, mọi máy dùng chung.
   API:
     GET    /api/health            kiểm tra máy chủ
     GET    /api/db                toàn bộ cơ sở dữ liệu (204 nếu chưa có -> web tự nạp dữ liệu mẫu)
     PUT    /api/db                ghi toàn bộ cơ sở dữ liệu (web tự gọi mỗi khi thêm/sửa/xóa)
     DELETE /api/db                đặt lại (xóa data/db.json -> lần mở sau nạp dữ liệu mẫu)
     GET    /api/<bộ-sưu-tập>      chỉ đọc: users, classes, assignments, submissions, logs, topics, articles, figures, ...
     GET    /api/<bộ-sưu-tập>/<id> chỉ đọc một phần tử theo id                                                       */
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = Number(process.env.PORT) || 3000, ROOT = __dirname, DIR = path.join(ROOT, 'data'), FILE = path.join(DIR, 'db.json');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.md': 'text/plain; charset=utf-8' };
const send = (res, code, body, type) => { res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(body); };
const json = (res, code, obj) => send(res, code, JSON.stringify(obj));
const readDb = () => { try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { return null; } };
function writeDb(text) {
  fs.mkdirSync(DIR, { recursive: true });
  const tmp = FILE + '.tmp'; fs.writeFileSync(tmp, text); fs.renameSync(tmp, FILE);   /* ghi nguyên tử, không hỏng file khi mất điện */
}
function body(req) {
  return new Promise((ok, no) => { const c = []; let n = 0;
    req.on('data', (d) => { n += d.length; if (n > 60e6) { no(new Error('too large')); req.destroy(); } else c.push(d); });
    req.on('end', () => ok(Buffer.concat(c).toString('utf8'))); req.on('error', no); });
}
async function api(req, res, parts) {
  const [what, id] = parts;
  if (what === 'health') return json(res, 200, { ok: true, hasData: fs.existsSync(FILE) });
  if (what === 'db') {
    if (req.method === 'GET') { if (!fs.existsSync(FILE)) { res.writeHead(204); return res.end(); } return send(res, 200, fs.readFileSync(FILE, 'utf8')); }
    if (req.method === 'PUT') {
      let text; try { text = await body(req); const d = JSON.parse(text); if (!d || !d.users || !d.settings) throw new Error('bad'); } catch (e) { return json(res, 400, { error: 'Dữ liệu không hợp lệ.' }); }
      writeDb(text); return json(res, 200, { ok: true });
    }
    if (req.method === 'DELETE') { try { fs.unlinkSync(FILE); } catch (e) {} return json(res, 200, { ok: true }); }
    return json(res, 405, { error: 'Method not allowed' });
  }
  if (req.method !== 'GET') return json(res, 405, { error: 'Chỉ đọc' });
  const db = readDb(); if (!db) return json(res, 404, { error: 'Chưa có dữ liệu. Hãy mở trang web một lần.' });
  if (!(what in db) || what === 'users' && false) return json(res, 404, { error: 'Không có bộ sưu tập ' + what });
  let data = db[what];
  if (what === 'users' && Array.isArray(data)) data = data.map((u) => { const c = Object.assign({}, u); delete c.password; return c; });   /* không lộ mật khẩu */
  if (id !== undefined) { if (!Array.isArray(data)) return json(res, 404, { error: 'Không tìm thấy' }); const it = data.find((x) => String(x.id) === id); return it ? json(res, 200, it) : json(res, 404, { error: 'Không tìm thấy' }); }
  return json(res, 200, data);
}
http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://x'), p = decodeURIComponent(u.pathname);
    if (p === '/api' || p.startsWith('/api/')) return await api(req, res, p.split('/').slice(2).filter(Boolean));
    let f = path.normalize(path.join(ROOT, p === '/' ? 'index.html' : p));
    if (!f.startsWith(ROOT) || f.startsWith(DIR) || /server\.js$/.test(f)) return send(res, 403, 'Forbidden', 'text/plain');
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return send(res, 404, 'Not found', 'text/plain');
    send(res, 200, fs.readFileSync(f), MIME[path.extname(f).toLowerCase()] || 'application/octet-stream');
  } catch (e) { json(res, 500, { error: String(e.message || e) }); }
}).listen(PORT, () => console.log('Sử Việt chạy tại http://localhost:' + PORT + '  (dữ liệu lưu ở data/db.json)'));
