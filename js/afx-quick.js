/* 侧栏「灯控台」快捷卡 · 预设 / 亮度 / 入口
 *
 * 为什么单独一支：灯控台 app.js 是 108KB 的单页控制台，绑了一整套面板 DOM，
 * 不能挂到全站每个页面。侧栏只需要「一键换色 + 拉亮度」这两件事，
 * 所以这里只带 17 R4 内置灯（APIv3 12B）最小的那段写会话，帧格式与 app.js 逐字节一致：
 *   0x08 01 → 0x0E 节奏 → 逐灯 0x03 → 0x08 01 → 0x04 00 → 0x09 00 → 0x05 00
 *   亮度 0x1C + 百分制 + 0x01
 * 选色后同时把 base/bright 合并进 alienfx.prefs.v1（灯控台读同一份键），
 * 打开灯控台时基色与亮度就是刚才点的那一个。
 *
 * 权限：WebHID 的授权按源记忆，点一次色块允许后，同源页面不必再弹窗。
 */
(function () {
  'use strict';

  var VID = 0x187c, PID_R4 = 0x0530;
  var REPORT_ID = 0x02, DATA_ID = 0x01;
  var TEMPO = 3000, BRIGHT_MIN = 20, GAP = 0;

  /* 与 app.js 的 ZONES 同一张表（AVCC ModelResources 实抓，11 区） */
  var ZONES = [
    { chain: 2,  mask: 0x000008 },
    { chain: 3,  mask: 0x000004 },
    { chain: 4,  mask: 0x000002 },
    { chain: 5,  mask: 0x000001 },
    { chain: 6,  mask: 0x000020 },
    { chain: 7,  mask: 0x000040 },
    { chain: 8,  mask: 0x000080 },
    { chain: 9,  mask: 0x000400 },
    { chain: 10, mask: 0x000800 },
    { chain: 11, mask: 0x001000 },
    { chain: 12, mask: 0x002000 }
  ];

  var PREFS = 'alienfx.prefs.v1';

  var card = null, elState = null, elGrid = null, elBri = null, elVal = null, elOpen = null, elOpenT = null, elOpenS = null;
  var dev = null, busy = false, briTimer = 0;

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function hex2rgb(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  /* 03 chain m3 m2 m1 R G B 00 00 00（与 app.js colorFrame 一致） */
  function colorFrame(z, c) {
    return [0x03, z.chain, (z.mask >> 16) & 0xff, (z.mask >> 8) & 0xff, z.mask & 0xff,
            c[0] | 0, c[1] | 0, c[2] | 0, 0, 0, 0];
  }

  function tempoFrame() {
    return [0x0e, 0x00, 0x64, TEMPO & 0xff, (TEMPO >> 8) & 0xff];
  }

  /* 输出报文净长度：取描述符里 reportId=0x02 的那条，取不到就按 11B 补 */
  function reportLen(d) {
    var best = 0;
    try {
      (d.collections || []).forEach(function (col) {
        (col.outputReports || []).forEach(function (rep) {
          var bits = 0;
          (rep.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
          if (rep.reportId === REPORT_ID && bits > 0) best = Math.max(best, Math.round(bits / 8));
        });
      });
    } catch (e) { /* 描述符缺项时走兜底 */ }
    return best || 11;
  }

  async function sendOut(payload) {
    var len = reportLen(dev);
    var buf = new Uint8Array(len);
    for (var i = 0; i < Math.min(payload.length, len); i++) buf[i] = payload[i];
    await dev.sendReport(REPORT_ID, buf);
  }

  function setState(text, kind) {
    if (!elState) return;
    elState.textContent = text;
    if (card) card.setAttribute('data-state', kind || 'idle');
  }

  function curBri() {
    var v = parseInt(elBri && elBri.value, 10);
    return isNaN(v) ? 100 : Math.max(BRIGHT_MIN, Math.min(100, v));
  }

  /* base / bright 合并进灯控台那份 pref，其余字段原样保留 */
  function savePrefs(patch) {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(PREFS) || '{}') || {}; } catch (e) { p = {}; }
    for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) p[k] = patch[k];
    try { localStorage.setItem(PREFS, JSON.stringify(p)); } catch (e) { /* 无痕模式忽略 */ }
  }

  function markSwatch(hex) {
    var list = elGrid ? elGrid.querySelectorAll('.rj-aq-sw') : [];
    for (var i = 0; i < list.length; i++) {
      var on = String(list[i].getAttribute('data-color')).toLowerCase() === String(hex).toLowerCase();
      list[i].classList.toggle('is-on', on);
      list[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  async function openDevice() {
    if (!('hid' in navigator)) throw new Error('这个浏览器没有 WebHID，换 Chrome / Edge 打开');
    if (dev && dev.opened) return dev;
    var granted = await navigator.hid.getDevices();
    var d = granted.filter(function (x) { return x.vendorId === VID && x.productId === PID_R4; })[0];
    if (!d) {
      var list = await navigator.hid.requestDevice({ filters: [{ vendorId: VID, productId: PID_R4 }] });
      d = (list || []).filter(function (x) { return x.vendorId === VID && x.productId === PID_R4; })[0];
    }
    if (!d) throw new Error('没选到 17 R4 的内置灯');
    if (!d.opened) await d.open();
    dev = d;
    return d;
  }

  /* 与 AWCC 实抓同序：08 01 → 0E 节奏 →（46ms 空档）→ 逐灯 03 → 08/04/09/05 收尾 */
  async function session(frames) {
    var seq = [[0x08, DATA_ID], tempoFrame()].concat(frames, [[0x08, DATA_ID], [0x04, 0], [0x09, 0], [0x05, 0]]);
    for (var i = 0; i < seq.length; i++) {
      await sendOut(seq[i]);
      await sleep(i === 1 ? 46 : GAP);
    }
  }

  async function paint(hex) {
    await session(ZONES.map(function (z) { return colorFrame(z, hex2rgb(hex)); }));
    await sendOut([0x1c, curBri(), 0x01]);
  }

  function fail(e) {
    setState((e && e.message ? e.message : '发送失败').slice(0, 24), 'error');
    window.clearTimeout(fail._t);
    fail._t = window.setTimeout(function () {
      setState(dev && dev.opened ? '已连接 · 17 R4' : '未连接', dev && dev.opened ? 'ready' : 'idle');
    }, 3200);
  }

  async function run(fn) {
    if (busy) return;
    busy = true;
    try { await fn(); }
    catch (e) { fail(e); }
    finally { busy = false; }
  }

  function bind() {
    card = document.getElementById('rj-afx-quick');
    if (!card) return;
    elState = document.getElementById('rjAqState');
    elGrid = document.getElementById('rjAqPresets');
    elBri = document.getElementById('rjAqBri');
    elVal = document.getElementById('rjAqBriVal');
    elOpen = document.getElementById('rjAqOpen');
    elOpenT = elOpen ? elOpen.querySelector('.rj-aq-open-t') : null;
    elOpenS = elOpen ? elOpen.querySelector('.rj-aq-open-s') : null;

    var onConsole = !!document.getElementById('afxRoot');
    card.classList.toggle('is-console', onConsole);
    if (onConsole) {
      if (elOpenT) elOpenT.textContent = '回到灯控面板';
      if (elOpenS) elOpenS.textContent = '本页上方就是控制台';
      setState('本页已开', 'ready');
    }

    restore();

    if (!onConsole && navigator.hid && navigator.hid.getDevices) {
      navigator.hid.getDevices().then(function (list) {
        var d = (list || []).filter(function (x) { return x.vendorId === VID && x.productId === PID_R4; })[0];
        if (d && d.opened) { dev = d; setState('已连接 · 17 R4', 'ready'); }
      }).catch(function () { /* 无授权过就静默 */ });
    }

    if (elGrid) {
      elGrid.addEventListener('click', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('.rj-aq-sw') : null;
        if (!btn) return;
        var hex = btn.getAttribute('data-color');
        markSwatch(hex);
        savePrefs({ base: hex });
        if (onConsole) return;
        run(async function () {
          setState('发送中…', 'sending');
          await openDevice();
          await paint(hex);
          setState('已连接 · 17 R4', 'ready');
        });
      });
    }

    if (!elBri) return;

    elBri.addEventListener('input', function () {
      var v = curBri();
      elVal.textContent = v + '%';
      savePrefs({ bright: v });
      window.clearTimeout(briTimer);
      briTimer = window.setTimeout(function () {
        if (!dev || !dev.opened) return;
        run(async function () {
          setState('发送中…', 'sending');
          await sendOut([0x1c, v, 0x01]);
          setState('已连接 · 17 R4', 'ready');
        });
      }, 170);
    });

    /* 松开滑杆时若还没授权，就地补一次授权并下发（拖动过程中不弹窗打断手感） */
    elBri.addEventListener('change', function () {
      if (onConsole || (dev && dev.opened)) return;
      run(async function () {
        setState('连接中…', 'connecting');
        await openDevice();
        await sendOut([0x1c, curBri(), 0x01]);
        setState('已连接 · 17 R4', 'ready');
      });
    });

    if (onConsole && elOpen) {
      elOpen.addEventListener('click', function (ev) {
        var root = document.getElementById('afxRoot');
        if (!root) return;
        ev.preventDefault();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* 首屏与 pjax 换页都会重建侧栏，绑定按元素存活情况重来 */
  function restore() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(PREFS) || '{}') || {}; } catch (e) { p = {}; }
    var base = typeof p.base === 'string' && /^#[0-9a-f]{6}$/i.test(p.base) ? p.base.toLowerCase() : '';
    if (base) markSwatch(base);
    if (typeof p.bright === 'number') {
      var bv = Math.max(BRIGHT_MIN, Math.min(100, p.bright));
      elBri.value = String(bv);
      elVal.textContent = bv + '%';
    }
  }

  function boot() {
    if (!document.getElementById('rj-afx-quick')) return;
    if (card && document.getElementById('rj-afx-quick') === card) return;
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  document.addEventListener('pjax:complete', boot);
})();
