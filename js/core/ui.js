/* Sử Việt — thành phần giao diện dùng chung */
(function () {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (iso) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };
  const fmtDateTime = (iso) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };
  const initials = (name) => String(name || '?').trim().split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase();
  const roleLabel = { guest: 'Khách', student: 'Học sinh', teacher: 'Giáo viên', admin: 'Quản trị viên' };

  function toast(msg, tone) {
    const box = document.getElementById('toast');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast toast-' + (tone || 'success');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 3200);
  }

  function openModal(title, bodyHtml, onMount) {
    const wrap = document.getElementById('modal-root');
    wrap.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><h3>' + esc(title) + ('</h3><button class="icon-btn" data-close aria-label="Đóng">'+SV.icon('x')+'</button></div>') +
      '<div class="modal-body">' + bodyHtml + '</div></div></div>';
    wrap.classList.add('open');
    const close = () => { wrap.classList.remove('open'); wrap.innerHTML = ''; };
    wrap.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
    wrap.querySelector('.modal-backdrop').addEventListener('click', (e) => { if (e.target.classList.contains('modal-backdrop')) close(); });
    if (onMount) onMount(wrap, close);
    return close;
  }

  /* Hộp thoại xác nhận: dùng cho mọi thao tác xoá */
  function confirm(opts) {
    const o = typeof opts === 'string' ? { message: opts } : (opts || {});
    return new Promise((resolve) => {
      let done = false;
      const finish = (val, close) => { done = true; resolve(val); if (close) close(); };
      const close = openModal(o.title || 'Xác nhận xoá',
        '<p class="u-b1c621">' + esc(o.message || 'Bạn có chắc muốn xoá?') + '</p>' +
        (o.detail ? '<div class="u-33032c notice mt-16">' + esc(o.detail) + '</div>' : '') +
        '<div class="row-between mt-24"><button class="btn" data-cancel>Huỷ</button>' +
        '<button class="u-fe0ee7 btn" data-ok>' + esc(o.confirmLabel || 'Xoá') + '</button></div>',
        (root, closeFn) => {
          root.querySelector('[data-ok]').addEventListener('click', () => finish(true, closeFn));
          root.querySelector('[data-cancel]').addEventListener('click', () => finish(false, closeFn));
        });
      const wrap = document.getElementById('modal-root');
      wrap.querySelector('.modal-backdrop').addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop') && !done) resolve(false);
      });
    });
  }

  const badge = (text, tone) => '<span class="badge badge-' + (tone || 'neutral') + '">' + esc(text) + '</span>';
  const card = (inner, cls) => '<section class="card ' + (cls || '') + '">' + inner + '</section>';
  const pageHeader = (kicker, title, desc, extra) =>
    '<div class="page-head"><div><span class="kicker">' + esc(kicker) + '</span><h1>' + esc(title) + '</h1>' +
    (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div>' + (extra ? '<div class="page-head-extra">' + extra + '</div>' : '') + '</div>';

  /* Đang tải: vòng quay + nhãn, hoặc khung xám giữ chỗ (skeleton) đúng kích thước nội dung */
  const loading = (label) => '<div class="loading-state" role="status" aria-live="polite" aria-busy="true"><span class="spinner" aria-hidden="true"></span><span>' + esc(label || 'Đang tải…') + '</span></div>';
  const skeleton = (kind, n) => {
    const count = n || (kind === 'grid' ? 6 : 3);
    if (kind === 'grid') return '<div class="skeleton-grid" aria-busy="true" aria-label="Đang tải">' + Array.from({ length: count }, () => '<span class="skeleton skeleton-card"></span>').join('') + '</div>';
    return '<div aria-busy="true" aria-label="Đang tải"><span class="skeleton skeleton-title"></span>' + Array.from({ length: count }, (_, i) => '<span class="skeleton skeleton-line' + (i % 2 ? ' w-80' : ' w-60') + '"></span>').join('') + '</div>';
  };
  /* Lỗi cả khối: nói rõ lỗi gì + nút Thử lại (gắn data-retry, bên gọi tự bắt sự kiện) */
  const errorState = (msg, retry) =>
    '<div class="error-state" role="alert"><p class="error-title">Không tải được dữ liệu</p><p>' + esc(msg || 'Đã có lỗi xảy ra. Vui lòng thử lại.') + '</p>' +
    (retry === false ? '' : '<div class="error-action"><button class="btn btn-primary" data-retry>Thử lại</button></div>') + '</div>';
  const successBanner = (msg) => ('<div class="success-banner" role="status"><span aria-hidden="true">'+SV.icon('check')+'</span><span>') + esc(msg) + '</span></div>';

  const empty = (title, desc, action) =>
    '<div class="empty"><p class="empty-title">' + esc(title) + '</p>' + (desc ? '<p>' + esc(desc) + '</p>' : '') +
    (action ? '<div class="empty-action">' + action + '</div>' : '') + '</div>';

  const progressBar = (percent, label) =>
    '<div class="pbar"><i data-css="width:' + Math.max(0, Math.min(100, percent)) + '%"></i></div>' +
    (label ? '<p class="pbar-label">' + esc(label) + '</p>' : '');

  /* ------------------------- Mindmap nhân quả ---------------------------- */
  /* Chia chữ vừa ô: mỗi dòng tối đa `max` ký tự, tối đa `maxLines` dòng */
  function wrapText(text, max, maxLines) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    words.forEach((w0) => {
      let w = w0;
      while (w.length > max) {
        if (cur) { lines.push(cur); cur = ''; }
        lines.push(w.slice(0, max));
        w = w.slice(max);
      }
      if (!cur) cur = w;
      else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    if (!lines.length) return [''];
    if (lines.length > maxLines) {
      const out = lines.slice(0, maxLines);
      const last = out[maxLines - 1];
      out[maxLines - 1] = last.length > max - 1 ? last.slice(0, max - 1) + '…' : last + '…';
      return out;
    }
    return lines;
  }

  function mindmap(model, opts) {
    const o = opts || {};
    const causes = (model.causes || []).slice(0, 4);
    const effects = (model.effects || []).slice(0, 4);
    const deepCauses = (model.deepCauses || []).slice(0, 3);
    const deepEffects = (model.deepEffects || []).slice(0, 3);

    const W_NODE = 196, LH = 14, PAD = 9, GAP = 22;
    const COL2 = 24, COL1 = 262, COLC = 512, COL1R = 762, COL2R = 1000;
    const W = 1220;

    /* Chuẩn bị nội dung từng ô: dòng chữ + chiều cao vừa khít */
    const prep = (item, maxChars, maxLines, width) => {
      const lines = wrapText(item.title, maxChars, maxLines);
      const h = PAD + lines.length * LH + (item.dateLabel ? 16 : 6) + 6;
      return Object.assign({}, item, { lines: lines, h: h, w: width });
    };
    const center = prep({ id: model.id || 'center', title: model.title, dateLabel: model.dateLabel }, 24, 3, 208);
    const c1 = causes.map((x) => prep(x, 25, 3, W_NODE));
    const e1 = effects.map((x) => prep(x, 25, 3, W_NODE));
    const c2 = deepCauses.map((x) => prep(x, 25, 2, W_NODE));
    const e2 = deepEffects.map((x) => prep(x, 25, 2, W_NODE));

    const colH = (list) => list.reduce((n, x) => n + x.h, 0) + Math.max(0, list.length - 1) * GAP;
    const H = Math.max(300, colH(c1), colH(e1), colH(c2), colH(e2), center.h) + 96;
    const cy = H / 2;

    /* Xếp cột giữa theo chiều dọc, căn giữa */
    const stack = (list, x) => {
      const total = colH(list);
      let y = Math.max(46, (H - total) / 2);
      list.forEach((n) => { n.x = x; n.y = y; y += n.h + GAP; });
    };
    stack(c1, COL1); stack(e1, COL1R);
    center.x = COLC; center.y = cy - center.h / 2;

    /* Tầng 2 bám theo ô cha, tránh chồng lên nhau */
    const placeDeep = (list, x, parents) => {
      const placed = [];
      list.forEach((n) => {
        const parent = parents.find((p) => (p.deep || []).some((d) => d.id === n.id)) || parents[0];
        let y = parent ? parent.y + parent.h / 2 - n.h / 2 : cy - n.h / 2;
        const last = placed[placed.length - 1];
        if (last && y < last.y + last.h + GAP) y = last.y + last.h + GAP;
        y = Math.max(44, Math.min(H - n.h - 40, y));
        n.x = x; n.y = y;
        placed.push(n);
      });
    };
    placeDeep(c2, COL2, c1); placeDeep(e2, COL2R, e1);

    const anchorL = (n) => ({ x: n.x + n.w, y: n.y + n.h / 2 });
    const anchorR = (n) => ({ x: n.x, y: n.y + n.h / 2 });

    let svg = '<svg class="mindmap-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Sơ đồ nhân quả ' + esc(model.title || '') + '">';
    svg += '<defs>' +
      '<marker id="mk-red" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#8f1f24"/></marker>' +
      '<marker id="mk-teal" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#1f5f5b"/></marker>' +
      '</defs>';

    const edge = (from, to, color, mk) => {
      const x1 = from.x, y1 = from.y, x2 = to.x, y2 = to.y;
      const midX = (x1 + x2) / 2;
      const d = 'M' + x1 + ',' + y1 + ' C' + midX + ',' + y1 + ' ' + midX + ',' + y2 + ' ' + x2 + ',' + y2;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return '<path class="mm-edge" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="1.8" marker-end="url(#' + mk + ')" opacity=".72"/>' +
        '<g class="mm-sign"><circle cx="' + mx + '" cy="' + my + '" r="11" fill="#fbfaf6" stroke="' + color + '" stroke-width="1.2"/>' +
        '<text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + color + '">-></text></g>';
    };

    const node = (item, tone) => {
      const fill = tone === 'center' ? '#18283d' : tone === 'cause' ? '#fbf3ef' : tone === 'deep' ? '#f7f2ec' : '#eef5f4';
      const stroke = tone === 'center' ? '#18283d' : tone === 'cause' ? '#dcc4b8' : tone === 'deep' ? '#d8cfc4' : '#bcd6d1';
      const color = tone === 'center' ? '#fbfaf6' : '#18283d';
      const sub = tone === 'center' ? '#d8d2c6' : '#7a7a72';
      const fs = tone === 'center' ? 12.5 : 11.5;
      let s = '<g class="causal-node" data-id="' + esc(item.id) + '" tabindex="0" role="button">';
      s += '<rect x="' + item.x + '" y="' + item.y + '" rx="12" width="' + item.w + '" height="' + item.h + '" fill="' + fill + '" stroke="' + stroke + '"/>';
      const tx = tone === 'center' ? item.x + item.w / 2 : item.x + 11;
      const anchor = tone === 'center' ? 'middle' : 'start';
      item.lines.forEach((line, i) => {
        s += '<text x="' + tx + '" y="' + (item.y + PAD + 11 + i * LH) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="700" fill="' + color + '">' + esc(line) + '</text>';
      });
      if (item.dateLabel) {
        s += '<text x="' + tx + '" y="' + (item.y + item.h - 7) + '" text-anchor="' + anchor + '" font-size="' + (tone === 'center' ? 10 : 10) + '" fill="' + sub + '">' + esc(item.dateLabel) + '</text>';
      }
      s += '</g>';
      return s;
    };

    c2.forEach((item) => {
      const parent = c1.find((p) => (p.deep || []).some((d) => d.id === item.id)) || c1[0];
      if (parent) svg += edge(anchorL(item), anchorR(parent), '#b0836f', 'mk-red');
    });
    c1.forEach((item) => {
      svg += edge(anchorL(item), anchorR(center), '#8f1f24', 'mk-red');
    });
    e1.forEach((item) => {
      svg += edge(anchorL(center), anchorR(item), '#1f5f5b', 'mk-teal');
    });
    e2.forEach((item) => {
      const parent = e1.find((p) => (p.deep || []).some((d) => d.id === item.id)) || e1[0];
      if (parent) svg += edge(anchorL(parent), anchorR(item), '#4f8f8a', 'mk-teal');
    });

    svg += c2.map((n) => node(n, 'deep')).join('');
    svg += c1.map((n) => node(n, 'cause')).join('');
    svg += node(center, 'center');
    svg += e1.map((n) => node(n, 'effect')).join('');
    svg += e2.map((n) => node(n, 'effect')).join('');

    svg += '<text x="' + COL2 + '" y="20" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="#b0836f">DO ĐÂU</text>';
    svg += '<text x="' + COL1 + '" y="20" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="#8f1f24">NGUYÊN NHÂN</text>';
    svg += '<text x="' + (COL1R + W_NODE) + '" y="20" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="#1f5f5b" text-anchor="end">KẾT QUẢ</text>';
    svg += '<text x="' + (COL2R + W_NODE) + '" y="20" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="#4f8f8a" text-anchor="end">KÉO THEO</text>';
    svg += '</svg>';
    return svg;
  }

  /* Bản rút gọn dùng cho khung xem trước của giáo viên */
  function causalSvg(node, causes, effects) {
    return mindmap({ title: node.title, dateLabel: node.dateLabel, causes: causes, effects: effects });
  }

  SV.UI = SV.ui = { esc, fmtDate, fmtDateTime, initials, roleLabel, toast, openModal, confirm, badge, card, pageHeader, empty, loading, skeleton, errorState, successBanner, progressBar, mindmap, causalSvg, wrapText };
})();
