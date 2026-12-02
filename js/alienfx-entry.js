/* 首页「灯控台」入口的指针跟随光斑。
   用事件委托挂在 document 上：pjax 换页后新插入的入口块也能生效，
   不需要重新绑定，也不会因为重复执行而叠加监听。 */
(function () {
  if (window.__rjAfxEntry) return;
  window.__rjAfxEntry = true;

  var raf = 0;
  var latest = null;

  function paint() {
    raf = 0;
    var d = latest;
    if (!d || !d.el.isConnected) return;
    var r = d.el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    var mx = ((d.x - r.left) / r.width) * 100;
    var my = ((d.y - r.top) / r.height) * 100;
    // 指针离开区块时坐标会被算到框外，夹在 0–100 之间，光斑才不会被推到边外
    mx = Math.min(100, Math.max(0, mx));
    my = Math.min(100, Math.max(0, my));
    d.el.style.setProperty('--afx-mx', mx.toFixed(2) + '%');
    d.el.style.setProperty('--afx-my', my.toFixed(2) + '%');
  }

  document.addEventListener('pointermove', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest('.rj-afx-entry');
    if (!el) return;
    latest = { el: el, x: e.clientX, y: e.clientY };
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
})();
