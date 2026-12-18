/**
 * rj-toast.js v1.0.0 — 玻璃提示条
 * 目的：站上"复制成功"这类一次性别操作一直没有反馈（只有图标变色），
 *      这里给一个统一的轻提示，任何脚本都能调 window.rjToast('...')。
 * 约定：不拦截点击（pointer-events:none）、aria-live 播报、reduced-motion 直接出现。
 */
(function () {
  'use strict';
  if (window.rjToast) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var host = null;
  var timer = 0;

  function ensure() {
    if (host && host.isConnected) return host;
    host = document.createElement('div');
    host.className = 'rj-toast-host';
    host.setAttribute('aria-live', 'polite');
    host.setAttribute('aria-atomic', 'true');
    document.body.appendChild(host);
    return host;
  }

  /**
   * @param {string} text 提示文案
   * @param {object} [opts] ms 停留毫秒数
   */
  window.rjToast = function (text, opts) {
    opts = opts || {};
    if (!text) return;
    var box = ensure();
    var el = document.createElement('div');
    el.className = 'rj-toast';
    el.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12.5l4.4 4.4L19 7.4"/></svg><span></span>';
    el.querySelector('span').textContent = text;
    box.appendChild(el);
    if (!reduce) {
      requestAnimationFrame(function () { el.classList.add('is-in'); });
    } else {
      el.classList.add('is-in', 'is-static');
    }
    var ms = opts.ms || 1900;
    clearTimeout(timer);
    timer = setTimeout(function () {
      el.classList.remove('is-in');
      setTimeout(function () { el.remove(); }, reduce ? 0 : 240);
    }, ms);
  };

  // 页面切换时清场，避免提示条跟到下一篇
  document.addEventListener('pjax:send', function () {
    if (host) host.innerHTML = '';
  });
})();
