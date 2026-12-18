/**
 * rj-sail-toc.js v1.1.1 — 航线目录
 * 目的：把侧边栏那张普通目录卡变成一条"航线"——
 *      左侧一条虚线航道、已读段落点亮成实线、一艘小船停在当前小节；
 *      标题右侧的数字跟船标同源，报"当前第几节 / 共几节"。
 * 约定：只做视觉层，不动主题的 active 判定与点击跳转；
 *      没有目录 / 条目太少时保持原样。
 */
(function () {
  'use strict';
  var card = null;
  var ol = null;
  var done = null;
  var boat = null;
  var count = null;
  var countCur = null;
  var countTotal = null;
  var links = [];
  var tops = [];
  var mo = null;
  var pending = false;

  // 24px 显示：两片错落帆 + 梯形船体，这个尺寸下还能一眼认出是船
  var BOAT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M13.2 2.4 L13.2 12.6 L20.6 12.6 Z" fill="currentColor"/>' +
    '<path d="M10.6 5.8 L10.6 12.6 L4 12.6 Z" fill="currentColor" opacity=".78"/>' +
    '<path d="M3 15.4 L21 15.4 L17.8 20.4 L6.2 20.4 Z" fill="#eafbff"/>' +
    '</svg>';

  function pad(n, width) {
    var s = String(n);
    while (s.length < width) s = '0' + s;
    return s;
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      place();
    });
  }

  function place() {
    if (!ol || !ol.isConnected || !links.length) return;
    var active = ol.querySelector('a.toc-link.active') || links[0];
    var oRect = ol.getBoundingClientRect();
    var aRect = active.getBoundingClientRect();
    var y = aRect.top - oRect.top + aRect.height / 2;
    var max = ol.scrollHeight - 10;
    if (y < 10) y = 10;
    if (y > max) y = max;
    // 稍微前倾 10°，静态的小三角才不像箭头，像一条在航道上走的船
    boat.style.transform = 'translate(-50%, ' + (y - 12).toFixed(1) + 'px) rotate(-10deg)';
    done.style.height = y.toFixed(1) + 'px';

    // 数字与船标同一个来源：当前 active 项所属的一级节序号。
    // 带 h3 的文章里有二级条目，但读者看到的是"1. 2. 3."这套编号，
    // 所以分母只数一级，分子取 active 最外层 li 的位置。
    if (count && tops.length) {
      var li = active.closest('li');
      while (li && li.parentElement && li.parentElement !== ol) {
        li = li.parentElement.closest('li');
      }
      var idx = tops.indexOf(li);
      if (idx < 0) idx = 0;
      var width = String(tops.length).length;
      countCur.textContent = pad(idx + 1, width);
      countTotal.textContent = String(tops.length);
    }
  }

  function teardown() {
    if (mo) { mo.disconnect(); mo = null; }
    window.removeEventListener('resize', schedule);
    if (count && count.parentNode) count.parentNode.removeChild(count);
    if (card) card.classList.remove('rj-sail-has-count');
    card = ol = done = boat = count = countCur = countTotal = null;
    links = [];
    tops = [];
  }

  function buildCount(head) {
    count = document.createElement('span');
    count.className = 'rj-sail-count';
    count.setAttribute('aria-hidden', 'true');

    countCur = document.createElement('b');
    countCur.className = 'rj-sail-cur';

    var sep = document.createElement('i');
    sep.className = 'rj-sail-sep';
    sep.textContent = '/';

    countTotal = document.createElement('span');
    countTotal.className = 'rj-sail-total';

    count.appendChild(countCur);
    count.appendChild(sep);
    count.appendChild(countTotal);
    head.appendChild(count);
    card.classList.add('rj-sail-has-count');
  }

  function build() {
    teardown();
    card = document.getElementById('card-toc');
    if (!card) return;
    ol = card.querySelector('.toc-content > ol');
    if (!ol) return;
    links = Array.prototype.slice.call(ol.querySelectorAll('a.toc-link'));
    if (links.length < 3) return;

    tops = [];
    for (var i = 0; i < ol.children.length; i++) {
      var child = ol.children[i];
      if (child.tagName === 'LI' && child.querySelector(':scope > a.toc-link')) tops.push(child);
    }

    ol.classList.add('rj-sail');

    done = document.createElement('span');
    done.className = 'rj-sail-done';
    done.setAttribute('aria-hidden', 'true');

    boat = document.createElement('span');
    boat.className = 'rj-sail-boat';
    boat.setAttribute('aria-hidden', 'true');
    boat.innerHTML = BOAT_SVG;

    ol.appendChild(done);
    ol.appendChild(boat);

    // 主题每帧把整篇阅读百分比写进 .toc-percentage，和船标位置对不上，
    // 所以收起来，换成同一来源的"第几节 / 共几节"。
    var head = card.querySelector('.item-headline');
    if (head) buildCount(head);

    place();

    mo = new MutationObserver(schedule);
    mo.observe(ol, { attributes: true, subtree: true, attributeFilter: ['class'] });
    window.addEventListener('resize', schedule, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
  document.addEventListener('pjax:complete', build);
  document.addEventListener('pjax:send', teardown);
})();
