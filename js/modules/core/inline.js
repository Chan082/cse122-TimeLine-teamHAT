/* Vị trí và phần trăm tính lúc chạy: gán qua CSSOM thay cho thuộc tính style trong HTML */
new MutationObserver(() => {
  document.querySelectorAll('[data-css]').forEach((el) => { el.style.cssText += ';' + el.dataset.css; el.removeAttribute('data-css'); });
}).observe(document.documentElement, { childList: true, subtree: true });
