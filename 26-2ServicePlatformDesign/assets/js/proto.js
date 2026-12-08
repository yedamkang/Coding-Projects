/* 프로토타입 안내: 동작이 연결되지 않은 버튼을 누르면 토스트로 알려 줘요.
   이 파일은 다른 스크립트보다 먼저 불러와야 해요. */
(function () {
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    if (type === 'click' && this instanceof Element) this.__proto_click = true;
    return add.call(this, type, fn, opts);
  };

  const CLICKABLE = 'button, a, [role="button"], .row, .lrow, .nrow, .srow, .pcard, .mcard, .post, .chip, .opt, .tg, .ibtn';
  const ROUTED = '[data-go],[data-back],[data-toast],[data-item],[data-jump],[data-val],[data-tg],[data-k],[data-era],[data-t]';
  const MSG = '프로토타입에서는 지원하지 않는 기능이에요';

  // 다른 핸들러가 다 돈 다음(버블 단계 마지막)에 확인
  add.call(window, 'click', (e) => {
    const el = e.target.closest && e.target.closest(CLICKABLE);
    if (!el || el.disabled) return;
    if (el.tagName === 'A' && el.getAttribute('href') && !el.getAttribute('href').startsWith('#')) return;
    for (let n = e.target; n && n !== document.documentElement; n = n.parentElement) {
      if (n.__proto_click || (n.matches && n.matches(ROUTED)) || /^(INPUT|TEXTAREA|SELECT|LABEL)$/.test(n.tagName)) return;
    }
    if (typeof window.toast === 'function') window.toast(MSG);
  });
})();
