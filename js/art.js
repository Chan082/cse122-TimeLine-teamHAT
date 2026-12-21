/* Sử Việt — hình minh họa cách điệu bằng SVG (tự vẽ, không dùng ảnh bên ngoài).
   Dùng cho: ảnh đại diện nhân vật, ảnh bìa bài học, ảnh bìa tư liệu khi chưa có ảnh tải lên. */
window.SV = window.SV || {};
SV.art = (function () {
  const norm = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const hash = (s) => { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const uri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

  /* [màu nền đậm, màu nền sáng, màu nhấn] — hài hòa với bảng màu đỏ son / xanh mực / vàng */
  const PAL = [
    ['#6e1519', '#b8434a', '#e8c27a'], ['#134542', '#3f8f86', '#f0d28a'], ['#7a5316', '#c89a45', '#fff1c9'],
    ['#14233a', '#3f5f8a', '#e8c27a'], ['#47295f', '#8a6bb0', '#f2d9a0'], ['#4e3520', '#a9805a', '#f6e3b4']
  ];

  /* ------------------------------ Chân dung ------------------------------ */
  const GOLD = '#e6b84a', SKIN = '#e9c9a4', HAIR = '#1d1a1f';
  const ROBE = { king: '#8f1f24', hero: '#244f4b', general: '#31415a', scholar: '#4a3a66', foreign: '#6a5a3a', modern: '#2b3a4f', world: '#2b3a4f' };

  function kindOfFigure(f) {
    const r = String(f.role || '');
    if (/Lãnh đạo thế giới/.test(r) || f.scope === 'Thế giới') return 'world';
    if (/nước ngoài/.test(r)) return 'foreign';
    if (/Vua, chúa/.test(r)) return 'king';
    if (/Lãnh đạo khởi nghĩa/.test(r)) return 'hero';
    if (/Tướng lĩnh/.test(r)) return 'general';
    if (/Nhà tư tưởng/.test(r)) return 'scholar';
    return 'hero';
  }
  const isModern = (f) => f.periodId === 'f12' || f.periodId === 'f11' || f.periodId === 'f13';

  function portraitSvg(f) {
    const idx = Math.max(0, parseInt(String(f.periodId || 'f1').slice(1), 10) - 1);
    const pal = PAL[idx % PAL.length];
    const kind = kindOfFigure(f);
    const female = !!(f.gender === 'f' || (SV.EXTRA && SV.EXTRA.female.indexOf(String(f.id).replace(/^f-/, '')) >= 0));
    const modern = isModern(f) && kind !== 'king' && kind !== 'foreign';
    const robe = ROBE[modern && kind !== 'world' ? 'modern' : kind] || ROBE.hero;
    const gid = 'g' + hash(f.id || f.name);
    let hairBack = '', hairFront = '', headwear = '', body = '';

    if (female) hairBack = '<path d="M30 70 Q28 118 44 132 L76 132 Q92 118 90 70 Q90 28 60 26 Q30 28 30 70Z" fill="' + HAIR + '"/>';
    /* thân */
    if (modern) {
      body = '<path d="M14 150 Q16 112 44 106 L60 118 L76 106 Q104 112 106 150Z" fill="' + robe + '"/>' +
        '<path d="M60 118 L52 150 L68 150Z" fill="#f4efe6"/>' + (kind === 'world' ? '<path d="M60 120 L56 128 L60 150 L64 128Z" fill="#8f1f24"/>' : '');
    } else {
      body = '<path d="M10 150 Q14 110 44 104 L60 122 L76 104 Q106 110 110 150Z" fill="' + robe + '"/>' +
        '<path d="M44 104 L60 126 L76 104" fill="none" stroke="' + pal[2] + '" stroke-width="3"/>' +
        (kind === 'king' ? '<circle cx="60" cy="136" r="7" fill="' + GOLD + '" opacity=".9"/>' : '');
    }
    const neck = '<rect x="52" y="90" width="16" height="20" rx="6" fill="#d8b48c"/>';
    const head = '<ellipse cx="60" cy="68" rx="24" ry="28" fill="' + SKIN + '"/>';

    /* tóc / mũ theo vai trò */
    if (female) {
      hairFront = '<path d="M36 64 Q40 38 60 38 Q80 38 84 64 Q70 48 60 50 Q48 48 36 64Z" fill="' + HAIR + '"/>' + '<circle cx="60" cy="30" r="9" fill="' + HAIR + '"/>';
      if (kind === 'king') headwear = '<path d="M42 40 L48 28 L54 38 L60 24 L66 38 L72 28 L78 40Z" fill="' + GOLD + '"/>';
      else headwear = '<rect x="38" y="42" width="44" height="5" rx="2.5" fill="#c9565b"/>';
    } else if (kind === 'king' && !modern) {
      hairFront = '<path d="M37 62 Q40 44 60 42 Q80 44 83 62 Q70 52 60 52 Q50 52 37 62Z" fill="' + HAIR + '"/>';
      headwear = '<rect x="38" y="34" width="44" height="10" rx="3" fill="' + GOLD + '"/><path d="M38 34 L44 20 L52 32 L60 14 L68 32 L76 20 L82 34Z" fill="' + GOLD + '"/><circle cx="60" cy="22" r="3" fill="#8f1f24"/>';
    } else if (kind === 'general' && !modern) {
      hairFront = '<path d="M38 64 Q42 48 60 48 Q78 48 82 64 Q70 54 60 54 Q50 54 38 64Z" fill="' + HAIR + '"/>';
      headwear = '<path d="M34 50 Q36 22 60 20 Q84 22 86 50Z" fill="#6b7a8c"/><rect x="32" y="46" width="56" height="6" rx="3" fill="#44505f"/><path d="M60 8 L64 22 L56 22Z" fill="#c9565b"/>';
    } else if (kind === 'scholar' && !modern) {
      hairFront = '<path d="M38 62 Q42 48 60 46 Q78 48 82 62 Q70 54 60 54 Q50 54 38 62Z" fill="' + HAIR + '"/>';
      headwear = '<path d="M38 46 Q38 26 60 24 Q82 26 82 46Z" fill="#1d1a1f"/><path d="M38 40 L16 34 L22 44 L38 46Z M82 40 L104 34 L98 44 L82 46Z" fill="#1d1a1f"/>';
    } else if (kind === 'hero' && !modern) {
      hairFront = '<path d="M37 62 Q40 44 60 42 Q80 44 83 62 Q70 52 60 52 Q50 52 37 62Z" fill="' + HAIR + '"/>';
      headwear = '<rect x="36" y="44" width="48" height="7" rx="3.5" fill="#c9565b"/><path d="M84 46 L98 56 L86 54Z" fill="#c9565b"/>';
    } else if (kind === 'foreign') {
      hairFront = '<path d="M38 62 Q42 48 60 46 Q78 48 82 62 Q70 54 60 54 Q50 54 38 62Z" fill="' + HAIR + '"/>';
      headwear = '<path d="M34 48 Q36 22 60 20 Q84 22 86 48 Q60 42 34 48Z" fill="#b89a5a"/><circle cx="60" cy="26" r="4" fill="#8f1f24"/>';
    } else { /* hiện đại */
      hairFront = '<path d="M36 64 Q38 40 60 38 Q82 40 84 64 Q72 50 60 50 Q48 50 36 64Z" fill="' + (kind === 'world' ? '#8a8a90' : HAIR) + '"/>';
    }
    const face = '<circle cx="50" cy="70" r="2.6" fill="#2a2326"/><circle cx="70" cy="70" r="2.6" fill="#2a2326"/>' +
      '<path d="M45 63 Q50 60 55 63 M65 63 Q70 60 75 63" stroke="#2a2326" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M53 82 Q60 87 67 82" stroke="#a24b46" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      (!female && (kind === 'scholar' || kind === 'general' || modern) && !isModernBeardless(f) ? '<path d="M46 86 Q60 108 74 86 Q60 96 46 86Z" fill="#3a3238" opacity=".85"/>' : '');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal[1] + '"/><stop offset="1" stop-color="' + pal[0] + '"/></linearGradient></defs>' +
      '<rect width="120" height="150" fill="url(#' + gid + ')"/>' +
      '<circle cx="60" cy="66" r="52" fill="#fff" opacity=".08"/><circle cx="60" cy="66" r="40" fill="none" stroke="' + pal[2] + '" stroke-opacity=".55" stroke-width="1.5"/>' +
      hairBack + body + neck + head + face + hairFront + headwear + '</svg>';
    return uri(svg);
  }
  /* Một số nhân vật không vẽ râu (nhân vật trẻ/ nữ) */
  function isModernBeardless(f) {
    const id = String(f.id || '').replace(/^f-/, '');
    return ['tran-quoc-toan', 'nguyen-thai-hoc', 'tran-phu', 'nguyen-thi-minh-khai'].indexOf(id) >= 0;
  }

  /* --------------------------- Ảnh bìa bài học --------------------------- */
  function motif(kind) {
    const W = 'fill="#fff" fill-opacity=".92"', S = 'fill="none" stroke="#fff" stroke-opacity=".92" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"';
    switch (kind) {
      case 'sword': return '<g transform="rotate(45)"><rect x="-5" y="-78" width="10" height="120" rx="3" ' + W + '/><rect x="-24" y="30" width="48" height="8" rx="3" ' + W + '/><rect x="-5" y="38" width="10" height="26" rx="3" ' + W + '/></g>' +
        '<g transform="rotate(-45)"><rect x="-5" y="-78" width="10" height="120" rx="3" ' + W + '/><rect x="-24" y="30" width="48" height="8" rx="3" ' + W + '/><rect x="-5" y="38" width="10" height="26" rx="3" ' + W + '/></g>';
      case 'flag': return '<rect x="-60" y="-72" width="8" height="150" rx="3" ' + W + '/><path d="M-52 -66 Q-20 -84 8 -66 T64 -66 L64 8 Q36 26 8 8 T-52 8Z" fill="#c9302c"/><path d="M6 -48 L12 -30 L30 -30 L16 -19 L21 -1 L6 -12 L-9 -1 L-4 -19 L-18 -30 L0 -30Z" fill="#f6d04d"/>';
      case 'drum': return '<ellipse cx="0" cy="-30" rx="68" ry="14" ' + W + '/><path d="M-68 -30 Q-52 24 -40 66 L40 66 Q52 24 68 -30Z" ' + W + ' fill-opacity=".7"/><circle cx="0" cy="-30" r="30" fill="none" stroke="#7a5316" stroke-width="3" stroke-opacity=".55"/><circle cx="0" cy="-30" r="18" fill="none" stroke="#7a5316" stroke-width="3" stroke-opacity=".55"/><path d="M0 -42 L3 -33 L12 -33 L5 -27 L8 -18 L0 -24 L-8 -18 L-5 -27 L-12 -33 L-3 -33Z" fill="#7a5316" fill-opacity=".7"/>';
      case 'temple': return '<path d="M-78 -18 L0 -64 L78 -18Z" ' + W + '/><rect x="-66" y="-12" width="132" height="10" rx="2" ' + W + '/>' + [-48, -16, 16, 48].map((x) => '<rect x="' + (x - 7) + '" y="2" width="14" height="62" rx="3" ' + W + '/>').join('') + '<rect x="-76" y="66" width="152" height="10" rx="3" ' + W + '/>';
      case 'pyramid': return '<path d="M-84 66 L-14 -62 L56 66Z" ' + W + '/><path d="M-14 -62 L56 66 L90 66 L18 -26Z" fill="#fff" fill-opacity=".55"/><circle cx="62" cy="-56" r="16" fill="#fff" fill-opacity=".85"/>';
      case 'gear': return '<g>' + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => '<rect x="-11" y="-78" width="22" height="24" rx="4" transform="rotate(' + a + ')" ' + W + '/>').join('') + '<circle r="56" ' + W + '/><circle r="24" fill="#000" fill-opacity=".28"/></g>';
      case 'globe': return '<circle r="68" fill="none" stroke="#fff" stroke-opacity=".92" stroke-width="7"/><ellipse rx="30" ry="68" ' + S + '/><path d="M-68 0H68M-58 -34H58M-58 34H58" ' + S + ' stroke-width="5"/>';
      case 'citadel': return '<path d="M-84 66 V-4 H-62 V-22 H-44 V-4 H-24 V-40 H-4 V-58 H16 V-40 H36 V-4 H56 V-22 H74 V-4 H84 V66Z" ' + W + '/><path d="M-14 66 V30 Q0 14 14 30 V66Z" fill="#000" fill-opacity=".3"/>';
      case 'ship': return '<path d="M-86 30 H86 L58 66 H-58Z" ' + W + '/><rect x="-3" y="-66" width="6" height="96" ' + W + '/><path d="M6 -62 L62 12 H6Z" fill="#fff" fill-opacity=".8"/><path d="M-4 -52 L-46 8 H-4Z" fill="#fff" fill-opacity=".6"/>';
      default: return '<path d="M-72 -56 H0 Q0 -40 0 66 Q-12 56 -72 56Z" ' + W + '/><path d="M72 -56 H0 Q0 -40 0 66 Q12 56 72 56Z" fill="#fff" fill-opacity=".72"/><path d="M-52 -30 H-14 M-52 -10 H-14 M-52 10 H-14 M14 -30 H52 M14 -10 H52 M14 10 H52" stroke="#000" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/>';
    }
  }
  function kindOfText(text) {
    const t = norm(text);
    if (/van lang|dong son|au lac/.test(t)) return 'drum';
    if (/bach dang|thuy chien|hai chien/.test(t)) return 'ship';
    if (/khang chien|chien thang|khoi nghia|chien tranh|dien bien|xam luoc|tay son|lam son|chong (tong|mong|nguyen|phap|my)|mau than/.test(t)) return 'sword';
    if (/dang cong san|cach mang thang|cach mang thang muoi|doc lap|doi moi|giai phong|ra doi|tuyen ngon|quoc khanh|hiep dinh|thong nhat|cach mang tu san/.test(t)) return 'flag';
    if (/cong nghiep|khoa hoc|cong nghe|toan cau hoa|tu ban/.test(t)) return 'gear';
    if (/asean|quoc te|trat tu|chien tranh lanh|hoi nhap|chau a|chau phi|my latinh|xa hoi chu nghia|lien xo/.test(t)) return 'globe';
    if (/ai cap|luong ha|an do|hy lap|la ma|trung hoa|phuc hung|cham-pa|cham pa|phu nam|dai viet|dong nam a|van minh/.test(t)) return /ai cap/.test(t) ? 'pyramid' : 'temple';
    if (/thanh|hoang thanh|thang long|co loa|kinh do|dong/.test(t)) return 'citadel';
    return 'book';
  }
  function bannerSvg(title, seed, kindHint) {
    const pal = PAL[hash(seed || title) % PAL.length];
    const kind = kindHint || kindOfText(title);
    const gid = 'b' + hash(seed || title);
    const rnd = (n) => (hash((seed || title) + n) % 1000) / 1000;
    let deco = '';
    for (let i = 0; i < 7; i++) deco += '<circle cx="' + Math.round(rnd('x' + i) * 800) + '" cy="' + Math.round(rnd('y' + i) * 260) + '" r="' + (8 + Math.round(rnd('r' + i) * 36)) + '" fill="#fff" fill-opacity="' + (0.04 + rnd('o' + i) * 0.07).toFixed(2) + '"/>';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
      '<rect width="800" height="260" fill="url(#' + gid + ')"/>' + deco +
      '<path d="M0 214 Q120 186 240 208 T480 202 T800 196 V260 H0Z" fill="#000" fill-opacity=".14"/>' +
      '<path d="M0 232 Q160 210 320 230 T640 224 T800 222 V260 H0Z" fill="#000" fill-opacity=".14"/>' +
      '<circle cx="640" cy="120" r="104" fill="' + pal[2] + '" fill-opacity=".22"/><circle cx="640" cy="120" r="104" fill="none" stroke="' + pal[2] + '" stroke-opacity=".7" stroke-width="3"/>' +
      '<g transform="translate(640 120) scale(.95)">' + motif(kind) + '</g></svg>';
    return uri(svg);
  }

  const portrait = (f) => portraitSvg(f);
  const lessonBanner = (l) => bannerSvg((l.t || '') + ' ' + (l.f || ''), l.id, kindOfText((l.t || '') + ' ' + (l.p || '')));
  const articleCover = (a) => bannerSvg(a.title || '', a.id || a.title, kindOfText((a.title || '') + ' ' + (a.summary || '')));

  return { portrait, lessonBanner, articleCover, banner: bannerSvg };
})();
