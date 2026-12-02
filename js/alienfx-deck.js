/* AlienFX 灯控台 · 文章首屏粒子星尘
   只在页面里存在 .rj-deck 时启动；pjax 换页后重新挂载。
   参数克制：60 帧循环里只画点与近邻连线，离开视口即暂停。 */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    var host = document.querySelector('.rj-deck');
    if (!host || host.dataset.fxReady === '1') return;
    var cv = host.querySelector('.rj-deck-fx');
    if (!cv || !cv.getContext) return;
    host.dataset.fxReady = '1';

    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = 0, h = 0, pts = [], raf = 0, visible = true;
    var mx = 0.5, my = 0.5, hasPointer = false;

    function build() {
      var n = Math.round(Math.min(78, Math.max(30, w / 12)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -(0.05 + Math.random() * 0.3),
          r: 0.6 + Math.random() * 1.5,
          a: 0.12 + Math.random() * 0.42,
          c: Math.random() < 0.45 ? '34,211,238' : '168,85,247'
        });
      }
    }

    function resize() {
      var r = host.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function paint() {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + a.c + ',' + a.a + ')';
        ctx.arc(a.x, a.y, a.r, 0, 6.2832);
        ctx.fill();
        for (j = i + 1; j < pts.length; j++) {
          b = pts[j];
          dx = a.x - b.x;
          dy = a.y - b.y;
          d = dx * dx + dy * dy;
          if (d < 10400) {
            ctx.strokeStyle = 'rgba(34,211,238,' + (0.10 - d / 130000) + ')';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      if (hasPointer) {
        var gx = mx * w, gy = my * h;
        var g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 120);
        g.addColorStop(0, 'rgba(34,211,238,0.10)');
        g.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = g;
        ctx.fillRect(gx - 120, gy - 120, 240, 240);
      }
    }

    function step() {
      var i, a;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (hasPointer) {
          var gx = mx * w, gy = my * h;
          var dx = gx - a.x, dy = gy - a.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140 && d > 0.5) {
            a.x += dx / d * 0.35;
            a.y += dy / d * 0.35;
          }
        }
        if (a.y < -6) { a.y = h + 6; a.x = Math.random() * w; }
        if (a.x < -6) a.x = w + 6;
        if (a.x > w + 6) a.x = -6;
      }
      paint();
      raf = requestAnimationFrame(step);
    }

    function start() { if (!raf && visible && !reduce) raf = requestAnimationFrame(step); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

    resize();
    paint();
    start();

    window.addEventListener('resize', function () {
      resize();
      if (reduce) paint();
    });

    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect();
      mx = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
      my = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.max(1, r.height)));
      hasPointer = true;
    });
    host.addEventListener('pointerleave', function () { hasPointer = false; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        visible ? start() : stop();
      }, { threshold: 0.05 }).observe(host);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  document.addEventListener('pjax:complete', init);
  document.addEventListener('pjax:success', init);
})();
