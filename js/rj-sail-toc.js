/**
 * rj-sail-toc.js v1.2.0 — 航线目录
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
  var port = null;
  var count = null;
  var countCur = null;
  var countTotal = null;
  var links = [];
  var tops = [];
  var mo = null;
  var pending = false;
  var mask = null;
  var scroller = null;
  var lastActive = null;
  var userTouchAt = 0;
  var glide = 0;
  var topProp = null;
  var holdTimer = 0;
  var styleMo = null;
  var maskTimer = 0;

  // 24px 显示：两片错落帆 + 梯形船体，这个尺寸下还能一眼认出是船
  var BOAT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M13.2 2.4 L13.2 12.6 L20.6 12.6 Z" fill="currentColor"/>' +
    '<path d="M10.6 5.8 L10.6 12.6 L4 12.6 Z" fill="currentColor" opacity=".78"/>' +
    '<path d="M3 15.4 L21 15.4 L17.8 20.4 L6.2 20.4 Z" fill="#eafbff"/>' +
    '</svg>';

  /* 窄屏浮层目录原来只有一条退路：再点一次同一颗按钮。
     给它铺一层薄纱，点空白、按 Esc 都能退出来。 */
  function closeToc() {
    if (window.mobileToc && typeof window.mobileToc.close === 'function') {
      window.mobileToc.close();
    }
  }

  function maskNode() {
    if (mask && mask.isConnected) return mask;
    mask = document.createElement('div');
    mask.id = 'rj-toc-mask';
    mask.setAttribute('aria-hidden', 'true');
    mask.addEventListener('click', closeToc);
    // touch-action 是沿祖先链取交集的，给 html 设 none 会连面板一起冻住；
    // 所以只在纱自己身上吃掉滚动，面板内的 .toc-content 不受影响。
    var swallow = function (e) { e.preventDefault(); };
    mask.addEventListener('wheel', swallow, { passive: false });
    mask.addEventListener('touchmove', swallow, { passive: false });
    // 必须挂进 #content-inner：它自带 z-index:2 的层叠上下文，
    // 挂到 body 上会给到 95，反而盖住 z-index:100 的目录卡。
    var host = document.getElementById('content-inner') || document.body;
    host.appendChild(mask);
    return mask;
  }

  function syncMask() {
    if (!card || !card.isConnected) {
      if (mask) mask.classList.remove('is-on');
      return;
    }
    // 主题 open() 写行内 opacity:1，close() 结束后把 style 清空回到 CSS 的 0
    var open = window.innerWidth < 900 &&
      parseFloat(window.getComputedStyle(card).opacity) > 0.06;
    if (open) maskNode().classList.add('is-on');
    else if (mask) mask.classList.remove('is-on');
    // 浮层开着时锁住背后的正文：手指落在纱上滑动，不该把文章带着滚，
    // 更不该让船标跟着跳。目录面板自己的 .toc-content 照常滚。
    document.documentElement.classList.toggle('rj-toc-lock', open);
  }

  function scheduleMask() {
    if (maskTimer) return;
    maskTimer = window.setTimeout(function () {
      maskTimer = 0;
      syncMask();
    }, 60);
  }

  /* 主题的 autoScrollToc 是按 150px 步进的，17 节这种长目录里
     船标一两屏就贴到面板边上、甚至停在渐隐区里。这里改成把当前项
     送到面板高度 45% 的位置；用户刚手动滚过列表就先让位 1.5 秒。 */
  function glideTo(target) {
    cancelAnimationFrame(glide);
    var from = scroller.scrollTop;
    var t0 = performance.now();
    var dur = 220;
    var tick = function (now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      setTop(from + (target - from) * e);
      if (p < 1) glide = requestAnimationFrame(tick);
    };
    glide = requestAnimationFrame(tick);
  }

  function centerActive() {
    if (!scroller || !ol) return;
    if (Date.now() - userTouchAt < 1500) return;
    var active = ol.querySelector('a.toc-link.active');
    if (!active) return;
    var r = active.getBoundingClientRect();
    var sr = scroller.getBoundingClientRect();
    if (sr.height < 80) return;
    var center = (r.top + r.height / 2) - sr.top;
    var target = scroller.scrollTop + center - sr.height * 0.45;
    var max = scroller.scrollHeight - scroller.clientHeight;
    target = Math.max(0, Math.min(max, target));
    if (Math.abs(target - scroller.scrollTop) < 8) return;
    glideTo(target);
  }

  // 目录列表自己会滚：滚到中途时顶/底要做渐隐，否则文字被硬切一刀
  function edge() {
    if (!scroller) return;
    var top = scroller.scrollTop;
    var bottom = top + scroller.clientHeight;
    scroller.classList.toggle('is-scrolled', top > 2);
    scroller.classList.toggle('is-more', bottom < scroller.scrollHeight - 2);
  }

  function setTop(v) {
    if (topProp) topProp.set.call(scroller, v);
    else scroller.scrollTop = v;
  }

  function markUser() {
    userTouchAt = Date.now();
    cancelAnimationFrame(glide);
    clearTimeout(holdTimer);
    holdTimer = setTimeout(function () {
      // 让位结束：只有当前项被滚出上下安全区时才接回来，否则保持用户视角
      if (!scroller) return;
      var active = ol && ol.querySelector('a.toc-link.active');
      if (!active) return;
      var r = active.getBoundingClientRect();
      var sr = scroller.getBoundingClientRect();
      var pos = (r.top + r.height / 2 - sr.top) / sr.height;
      if (pos < 0.12 || pos > 0.88) centerActive();
    }, 1560);
  }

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

    // 航线得有终点：最后一条一级标题下方 26px 落一个港口标记，
    // 虚线航道收在那里，不再一路拖到面板底部的空白里。
    var lastLi = tops.length ? tops[tops.length - 1] : null;
    var portY = 0;
    if (lastLi) {
      portY = lastLi.getBoundingClientRect().bottom - oRect.top + 26;
      if (portY > ol.scrollHeight - 16) portY = ol.scrollHeight - 16;
      if (portY < 40) portY = 40;
      port.style.transform = 'translate(-50%, ' + portY.toFixed(1) + 'px)';
      ol.style.setProperty('--rj-port-y', portY.toFixed(1) + 'px');
    }

    // 数字与船标同一个来源：当前 active 项所属的一级节序号。
    // 带 h3 的文章里有二级条目，但读者看到的是"1. 2. 3."这套编号，
    // 所以分母只数一级，分子取 active 最外层 li 的位置。
    var li = active.closest('li');
    while (li && li.parentElement && li.parentElement !== ol) {
      li = li.parentElement.closest('li');
    }
    var idx = tops.indexOf(li);
    if (idx < 0) idx = 0;
    var arrived = !!tops.length && idx === tops.length - 1;
    ol.classList.toggle('is-arrived', arrived);
    if (card) card.classList.toggle('rj-sail-arrived', arrived);

    // 稍微前倾 10°，静态的小三角才不像箭头，像一条在航道上走的船
    boat.style.transform = 'translate(-50%, ' + (y - 12).toFixed(1) + 'px) rotate(-10deg)';
    // 到港时实线一路亮到港口，航道才算走完
    done.style.height = (arrived && portY ? Math.max(y, portY - 11) : y).toFixed(1) + 'px';

    if (active !== lastActive) {
      lastActive = active;
      centerActive();
    }

    if (count && tops.length) {
      var width = String(tops.length).length;
      countCur.textContent = pad(idx + 1, width);
      countTotal.textContent = String(tops.length);
    }
  }

  function teardown() {
    if (mo) { mo.disconnect(); mo = null; }
    if (styleMo) { styleMo.disconnect(); styleMo = null; }
    if (maskTimer) { clearTimeout(maskTimer); maskTimer = 0; }
    if (mask && mask.parentNode) {
      mask.classList.remove('is-on');
      mask.parentNode.removeChild(mask);
    }
    document.documentElement.classList.remove('rj-toc-lock');
    mask = null;
    if (scroller) {
      try { delete scroller.scrollTop; } catch (e) {}
      topProp = null;
      scroller.removeEventListener('scroll', edge);
      scroller.removeEventListener('wheel', markUser);
      scroller.removeEventListener('touchstart', markUser);
      scroller.removeEventListener('pointerdown', markUser);
      scroller = null;
    }
    clearTimeout(holdTimer);
    holdTimer = 0;
    cancelAnimationFrame(glide);
    glide = 0;
    lastActive = null;
    window.removeEventListener('resize', schedule);
    if (count && count.parentNode) count.parentNode.removeChild(count);
    if (card) card.classList.remove('rj-sail-has-count');
    if (card) card.classList.remove('rj-sail-arrived');
    card = ol = done = boat = port = count = countCur = countTotal = null;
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

    port = document.createElement('span');
    port.className = 'rj-sail-port';
    port.setAttribute('aria-hidden', 'true');

    ol.appendChild(done);
    ol.appendChild(boat);
    ol.appendChild(port);

    // 主题每帧把整篇阅读百分比写进 .toc-percentage，和船标位置对不上，
    // 所以收起来，换成同一来源的"第几节 / 共几节"。
    var head = card.querySelector('.item-headline');
    if (head) buildCount(head);

    place();

    mo = new MutationObserver(schedule);
    mo.observe(ol, { attributes: true, subtree: true, attributeFilter: ['class'] });
    window.addEventListener('resize', schedule, { passive: true });

    scroller = card.querySelector('.toc-content');
    if (scroller) {
      topProp = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop');
      Object.defineProperty(scroller, 'scrollTop', {
        configurable: true,
        get: function () { return topProp.get.call(scroller); },
        set: function (v) {
          if (Date.now() - userTouchAt < 1500) return; // 用户正在看列表，主题别抢
          topProp.set.call(scroller, v);
        }
      });
      scroller.addEventListener('scroll', edge, { passive: true });
      scroller.addEventListener('wheel', markUser, { passive: true });
      scroller.addEventListener('touchstart', markUser, { passive: true });
      scroller.addEventListener('pointerdown', markUser, { passive: true });
      edge();
    }

    // 浮层开合只看 #card-toc 的行内样式：主题 open/close 全靠它
    styleMo = new MutationObserver(scheduleMask);
    styleMo.observe(card, { attributes: true, attributeFilter: ['style'] });
    card.addEventListener('animationend', scheduleMask);
    window.addEventListener('resize', scheduleMask, { passive: true });
    syncMask();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
  document.addEventListener('pjax:complete', build);
  document.addEventListener('pjax:send', teardown);

  // 点右下角「目录」按钮或点目录项后，主题会改样式，这里再对一次账
  document.addEventListener('click', function (e) {
    if (!card) return;
    var t = e.target;
    if (t && t.closest && (t.closest('#rightside') || t.closest('#card-toc'))) scheduleMask();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (mask && mask.classList.contains('is-on')) closeToc();
  });
})();
