/* Sơ đồ nhân quả dưới mỗi mốc: nguyên nhân -> sự kiện -> hệ quả */
SV.causalDiagram = function (e) {
  const S = SV.store, esc = SV.ui.esc;
  const l = e.lessonId ? S.lessonById(e.lessonId) : null;
  const causes = l ? SV.flow.causesOf(l.id, l.grade) : [];
  const effects = l ? SV.flow.effectsOf(l.id, l.grade) : [];
  const node = (n, why) => '<li><b>' + esc(n.title) + '</b>' + (why ? '<span>' + esc(why) + '</span>' : '') + '</li>';
  const col = (label, list, isCause) => '<p class="cq-label">' + label + '</p><ul>' + (list.length ? list.map((n) => {
    const src = isCause ? S.lessonById(n.id) : l;
    return node(n, n.link.note || (src && src.s));
  }).join('') : '<li class="cq-none">Chưa có dữ liệu</li>') + '</ul>';
  return '<details class="cq" data-stop><summary>Sơ đồ nhân quả</summary>' + (causes.length || effects.length
    ? col('Nguyên nhân (do sự kiện nào)', causes, true) + ('<p class="cq-arrow">'+SV.icon('arrow-down')+' dẫn đến</p><p class="cq-now">') + esc(e.title) + ('</p><p class="cq-arrow">'+SV.icon('arrow-down')+' dẫn đến</p>') + col('Hệ quả (sự kiện tiếp theo)', effects, false)
    : '<p class="cq-none">Mốc này chưa được nối nhân quả.</p>') + '</details>';
};
