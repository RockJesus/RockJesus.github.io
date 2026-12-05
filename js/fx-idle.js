/* ============================================================
   失焦暂停（fx-idle）· v1.0.0（2026-12-05）
   ------------------------------------------------------------
   窗口没有焦点时（切到别的 App、点了另一个窗口、标签页被藏到后台），
   把整站还在跑的特效按住；回到窗口再接着跑，不动任何状态。

   按住三类：
     1. requestAnimationFrame —— 包一层可挂起的版本。灯控台星尘
        （alienfx-deck.js 的 step）、唱片频谱（player.js 的 frame）、
        液态玻璃（liquid-glass.js）、看板娘 L2Dwidget 的 PIXI ticker
        都是每帧回调，挂起后整体冻在当前帧，回来从这一帧继续；
     2. CSS 帧动画 —— 给 <html> 挂 rj-idle，custom.css 里那条
        `animation-play-state: paused !important` 把它们停掉
        （本站 18 处 infinite：星尘光斑、紫色呼吸边、浮标光晕等）；
     3. <video> —— 只暂停本来在播的，回来再按原样恢复。
        oc-video-bg / cover-video 自己只听 visibilitychange，窗口失焦
        但标签页仍可见时它们不会停，这一层补上。

   刻意不动：
     - <audio> / WebAudio —— 音乐照放，只是频谱不画了；
     - 灯控台面板 app.js 的 setInterval 硬件灯效循环 —— 那是「灯要一直
       亮」，切窗口不该灭灯；侧栏卡的呼吸/心跳同理，只随标签页隐藏停；
     - 保存状态、天气刷新这类低频定时器，接管收益不值当。

   挂起状态同时写 window.__rjIdle，页面里其它脚本可据此让路。
   ============================================================ */
(function () {
  'use strict';

  var natRAF = window.requestAnimationFrame && window.requestAnimationFrame.bind(window);
  var natCAF = window.cancelAnimationFrame && window.cancelAnimationFrame.bind(window);
  if (!natRAF || !natCAF) return;

  var seq = 0;
  var live = {};      // 我发的 id -> 原生 id（在跑）
  var parked = {};    // 我发的 id -> 回调（挂起中，等回焦再排）
  var paused = false;
  var root = document.documentElement;

  /* ---------- rAF 闸门 ---------- */

  window.requestAnimationFrame = function (cb) {
    var id = ++seq;
    if (paused) { parked[id] = cb; return id; }
    live[id] = natRAF(function (ts) {
      delete live[id];
      cb(ts);
    });
    return id;
  };

  window.cancelAnimationFrame = function (id) {
    if (parked[id]) { delete parked[id]; return; }
    var n = live[id];
    if (n !== undefined) { delete live[id]; natCAF(n); }
  };

  function flush() {
    var list = parked, id;
    parked = {};
    for (id in list) {
      if (!Object.prototype.hasOwnProperty.call(list, id)) continue;
      (function (key, cb) {
        live[key] = natRAF(function (ts) {
          delete live[key];
          cb(ts);
        });
      })(id, list[id]);
    }
  }

  /* ---------- 背景视频 ---------- */

  var stopped = [];

  function pauseVideos() {
    stopped = [];
    var all = document.getElementsByTagName('video'), i, v;
    for (i = 0; i < all.length; i++) {
      v = all[i];
      if (v.paused || v.ended) continue;
      stopped.push(v);
      try { v.pause(); } catch (e) {}
    }
  }

  function resumeVideos() {
    var i, v, p;
    for (i = 0; i < stopped.length; i++) {
      v = stopped[i];
      if (!v.parentNode || !v.paused) continue;
      try {
        p = v.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }
    stopped = [];
  }

  /* ---------- 状态切换 ---------- */

  function hold() {
    if (paused) return;
    paused = true;
    window.__rjIdle = true;
    root.classList.add('rj-idle');
    pauseVideos();
  }

  function release() {
    if (!paused) return;
    paused = false;
    window.__rjIdle = false;
    root.classList.remove('rj-idle');
    resumeVideos();
    flush();
  }

  function sync() {
    var hidden = document.visibilityState === 'hidden';
    var focused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
    if (hidden || !focused) hold();
    else release();
  }

  document.addEventListener('visibilitychange', sync);
  window.addEventListener('blur', sync);
  window.addEventListener('focus', sync);
  window.addEventListener('pageshow', sync);

  /* 首屏直接开在后台时不必等事件 */
  sync();
})();
