/* AWCC 灯控台 · WebHID 直连
 * 协议来源：AlienMAC Sources/Services/AWCCWireProtocol.swift（USBPcap 实抓）
 *  - 输出 ReportID 0x02，长度 12B（1B ReportID + 11B payload）
 *  - 颜色帧 11B: 03 <chain> <maskH> <maskM> <maskL> R G B r2 g2 b2
 *  - 会话: 08 <DataID> → [03 …]* → 08 <DataID> → 04 00 → 09 00 → 05 00
 *  - 实时颜色 DataID = 0x01
 */
(function () {
  'use strict';

  var VID = 0x187c;              // Dell / Alienware
  var PID_R4 = 0x0530;           // Alienware 17 R4
  var REPORT_ID = 0x02;
  var DATA_ID = 0x01;

  // chain = ZoneID, mask = 1 << LEDID（17R4 真机核对，11 个可寻址区）
  var ZONES = [
    { chain: 2,  mask: 0x000008, name: '键盘 · 左段' },
    { chain: 3,  mask: 0x000004, name: '键盘 · 中左' },
    { chain: 4,  mask: 0x000002, name: '键盘 · 中右' },
    { chain: 5,  mask: 0x000001, name: '键盘 · 右段' },
    { chain: 6,  mask: 0x000020, name: '外星人头' },
    { chain: 7,  mask: 0x000040, name: '顶盖 Logo' },
    { chain: 8,  mask: 0x000080, name: '触控板' },
    { chain: 9,  mask: 0x000400, name: 'Tron 左' },
    { chain: 10, mask: 0x000800, name: 'Tron 右' },
    { chain: 11, mask: 0x001000, name: 'LCD 左缘' },
    { chain: 12, mask: 0x002000, name: 'LCD 右缘' }
  ];

  var SWATCHES = ['#a855f7', '#22d3ee', '#f472b6', '#4ade80', '#fbbf24', '#ffffff'];

  var dev = null;
  var LEN = 11;                 // payload 字节数（不含 ReportID）
  var initFrames = null;
  var ready = false;
  var busy = false;
  var mode = 'static';
  var timer = null;
  var sessionCount = 0;
  var state = { on: [], rgb: [] };

  var $ = function (id) { return document.getElementById(id); };
  var elDot = $('dot'), elStatus = $('statusText'), elMeta = $('deviceMeta');
  var elProg = $('prog'), elProgBar = elProg.firstElementChild;
  var elLog = $('log'), elZones = $('zones'), elHint = $('hintSend');
  var elPanel = $('devPanel'), elWarn = $('warnTip');
  var btnConnect = $('btnConnect'), btnReconnect = $('btnReconnect');
  var btnInit = $('btnInit'), btnDisconnect = $('btnDisconnect');

  /* ---------- 基础工具 ---------- */

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(c) {
    return '#' + c.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    }).join('');
  }
  function hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    function f(t) {
      t = t < 0 ? t + 1 : (t > 1 ? t - 1 : t);
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }
  function mul(c, k) { return [c[0] * k, c[1] * k, c[2] * k]; }

  function log(msg, cls) {
    var now = new Date();
    var t = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') +
            ':' + String(now.getSeconds()).padStart(2, '0');
    var line = document.createElement('div');
    line.innerHTML = '<span class="t">' + t + '</span> ' +
                     (cls ? '<span class="' + cls + '">' + msg + '</span>' : msg);
    elLog.appendChild(line);
    while (elLog.childNodes.length > 60) elLog.removeChild(elLog.firstChild);
    elLog.scrollTop = elLog.scrollHeight;
  }
  function hexStr(payload) {
    return payload.map(function (b) { return b.toString(16).padStart(2, '0').toUpperCase(); }).join(' ');
  }

  function setStatus(text, kind, meta) {
    elStatus.textContent = text;
    elDot.className = 'dot' + (kind ? ' ' + kind : '');
    if (meta !== undefined) elMeta.textContent = meta || '';
  }

  /* ---------- HID 收发 ---------- */

  function payloadLen(d) {
    try {
      var cols = d.collections || [];
      for (var i = 0; i < cols.length; i++) {
        var reps = cols[i].outputReports || [];
        for (var j = 0; j < reps.length; j++) {
          if (reps[j].reportId === REPORT_ID) {
            var bits = 0;
            reps[j].items.forEach(function (it) { if (it.reportCount) bits += it.reportCount; });
            if (bits > 0) return Math.max(2, Math.round(bits / 8));
          }
        }
      }
    } catch (e) { /* 用默认值 */ }
    return 11;
  }

  async function rawSend(payload) {
    var buf = new Uint8Array(LEN);
    var n = Math.min(payload.length, LEN);
    for (var i = 0; i < n; i++) buf[i] = payload[i];
    await dev.sendReport(REPORT_ID, buf);
  }

  function colorFrame(z, c) {
    return [0x03, z.chain,
      (z.mask >> 16) & 0xff, (z.mask >> 8) & 0xff, z.mask & 0xff,
      c[0] | 0, c[1] | 0, c[2] | 0, 0, 0, 0];
  }

  function gapMs() { return parseInt($('gap').value, 10) || 0; }

  // 一次完整写会话；frames 为颜色帧数组
  async function pushSession(frames) {
    if (!dev || !ready || !frames.length) return;
    var g = gapMs();
    var seq = [[0x08, DATA_ID]].concat(frames, [
      [0x08, DATA_ID],
      [0x04, 0x00],
      [0x09, 0x00],
      [0x05, 0x00]
    ]);
    for (var i = 0; i < seq.length; i++) {
      await rawSend(seq[i]);
      if (g) await sleep(g);
    }
    sessionCount++;
    elHint.textContent = '已下发 ' + sessionCount + ' 次会话';
  }

  /* ---------- 初始化序列 ---------- */

  async function loadInit() {
    if (initFrames) return initFrames;
    var res = await fetch('device-init.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('device-init.json 读取失败: ' + res.status);
    var doc = await res.json();
    initFrames = doc.frames || [];
    return initFrames;
  }

  async function replayInit() {
    if (!dev || !ready) return;
    var frames = await loadInit();
    if (!frames.length) throw new Error('初始化帧为空');
    elProg.classList.add('on');
    setStatus('初始化中 0/' + frames.length, 'busy');
    log('开始重放 ' + frames.length + ' 帧设备就绪序列', 'dim');
    var g = Math.max(gapMs(), 1);
    for (var i = 0; i < frames.length; i++) {
      await rawSend(frames[i]);
      if (i % 10 === 0) {
        elProgBar.style.width = ((i / frames.length) * 100).toFixed(1) + '%';
        setStatus('初始化中 ' + i + '/' + frames.length, 'busy');
      }
      await sleep(g);
    }
    elProgBar.style.width = '100%';
    await sleep(200);
    elProg.classList.remove('on');
    elProgBar.style.width = '0';
    log('初始化完成 · ' + frames.length + ' 帧', 'ok');
    setStatus('就绪 · 可以下发颜色', 'on');
  }

  /* ---------- 颜色计算与动画 ---------- */

  var baseRgb = hex2rgb('#a855f7');

  function computeColors() {
    var t = performance.now() / 1000;
    var out = [];
    for (var i = 0; i < ZONES.length; i++) {
      if (!state.on[i]) { out.push([0, 0, 0]); continue; }
      var c = state.rgb[i];
      var k = 1;
      switch (mode) {
        case 'breathe':
          k = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(t * 1.9));
          break;
        case 'heartbeat':
          var ph = (t % 1.15) / 1.15;
          k = 0.16 + 0.84 * Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 10);
          break;
        case 'rainbow':
          c = hsl2rgb(rgbHue(baseRgb) + i * 24 + t * 55, 0.85, 0.58);
          break;
        case 'wave':
          k = 0.16 + 0.84 * (0.5 + 0.5 * Math.sin(t * 1.6 - i * 0.62));
          break;
        case 'cyber':
          var bh = rgbHue(baseRgb);
          if (i >= 8) c = hsl2rgb(bh + 150, 0.82, 0.55);
          else if (i === 4 || i === 5) c = hsl2rgb(bh + 320, 0.78, 0.62);
          else c = hsl2rgb(bh, 0.82, 0.58);
          k = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.1 - i * 0.4));
          break;
        case 'off':
          c = [0, 0, 0];
          break;
      }
      out.push(mul(c, k));
    }
    return out;
  }

  function rgbHue(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (d === 0) return 0;
    var h;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return ((h * 60) % 360 + 360) % 360;
  }

  function buildFrames(colors) {
    var frames = [];
    for (var i = 0; i < ZONES.length; i++) frames.push(colorFrame(ZONES[i], colors[i]));
    return frames;
  }

  async function applyOnce() {
    if (!ready || !dev || busy) return;
    busy = true;
    try {
      await pushSession(buildFrames(computeColors()));
    } catch (e) {
      fail(e);
    } finally {
      busy = false;
    }
  }

  function loopOn() {
    loopOff();
    if (mode === 'static' || mode === 'off') { applyOnce(); return; }
    var period = mode === 'heartbeat' ? 40 : 48;
    timer = setInterval(applyOnce, period);
  }
  function loopOff() { if (timer) { clearInterval(timer); timer = null; } }

  function fail(e) {
    var msg = (e && e.message) ? e.message : String(e);
    log('错误 · ' + msg, 'err');
    setStatus('下发失败', 'err');
    loopOff();
    if (/open|claim|busy|NotAllowed|Security/i.test(msg)) {
      elWarn.hidden = false;
      elWarn.innerHTML = '设备被占用：在 Windows 上关闭 AWCC（AlienFX / Alienware Update 服务），' +
                         '在 macOS 上退出 AlienMAC 后断开重连。';
    }
  }

  /* ---------- 连接 ---------- */

  async function openDevice(d) {
    if (d.opened) { /* 已开 */ } else { await d.open(); }
    dev = d;
    LEN = payloadLen(d);
    ready = true;
    btnInit.disabled = false;
    btnDisconnect.disabled = false;
    btnConnect.disabled = true;
    btnReconnect.hidden = true;
    var line = d.productName || 'HID 设备';
    setStatus('已连接 · 正在初始化', 'busy', 'PID 0x' + d.productId.toString(16).toUpperCase());
    elPanel.innerHTML = '产品 <b style="color:#e9d5ff">' + line + '</b><br>' +
      'VID 0x' + d.vendorId.toString(16).toUpperCase() + ' · PID 0x' + d.productId.toString(16).toUpperCase() + '<br>' +
      'Output Report 0x02 · ' + (LEN + 1) + ' 字节<br>' +
      '采集集合 ' + (d.collections ? d.collections.length : 0) + ' 个';
    log('已打开 ' + line + '（payload ' + LEN + 'B）', 'ok');
    if (d.productId !== PID_R4) {
      log('注意：该 PID 不是 17 R4，若发送失败请核对 report 长度', 'dim');
    }
    d.addEventListener('inputreport', function (ev) {
      var bytes = [];
      var v = ev.data;
      for (var i = 0; i < Math.min(v.byteLength, 6); i++) bytes.push(v.getUint8(i));
      log('RX report ' + ev.reportId + ': ' + hexStr(bytes), 'dim');
    });
    await replayInit();
    applyOnce();
    loopOn();
  }

  btnConnect.addEventListener('click', async function () {
    if (!('hid' in navigator)) {
      setStatus('当前浏览器不支持 WebHID', 'err');
      elWarn.hidden = false;
      elWarn.textContent = '请用 Chrome / Edge / Opera 桌面版打开本页（Safari 与所有手机浏览器都不支持）。';
      return;
    }
    try {
      var filters = [{ vendorId: VID }];
      var list = await navigator.hid.requestDevice({ filters: filters });
      if (!list || !list.length) { setStatus('未选择设备'); return; }
      await openDevice(list[0]);
    } catch (e) { fail(e); }
  });

  btnReconnect.addEventListener('click', async function () {
    if (!('hid' in navigator)) return;
    try {
      var granted = await navigator.hid.getDevices();
      if (!granted.length) { btnReconnect.hidden = true; setStatus('没有已授权的设备', 'err'); return; }
      await openDevice(granted[0]);
    } catch (e) { fail(e); }
  });

  btnInit.addEventListener('click', async function () {
    try { await replayInit(); applyOnce(); }
    catch (e) { fail(e); }
  });

  btnDisconnect.addEventListener('click', async function () {
    loopOff();
    ready = false;
    try { if (dev) await dev.close(); } catch (e) { /* 忽略 */ }
    dev = null;
    sessionCount = 0;
    elHint.textContent = '已下发 0 次会话';
    btnInit.disabled = true;
    btnDisconnect.disabled = true;
    btnConnect.disabled = false;
    setStatus('未连接');
    log('已断开', 'dim');
  });

  if ('hid' in navigator) {
    navigator.hid.addEventListener('disconnect', function (ev) {
      if (dev && ev.device === dev) {
        dev = null; ready = false; loopOff();
        btnInit.disabled = true; btnDisconnect.disabled = true; btnConnect.disabled = false;
        setStatus('设备已拔出', 'err');
        log('设备断开', 'err');
      }
    });
    navigator.hid.getDevices().then(function (list) {
      if (list && list.length) { btnReconnect.hidden = false; log('发现 ' + list.length + ' 台已授权设备，可直接重连', 'dim'); }
    }).catch(function () {});
  } else {
    setStatus('当前浏览器不支持 WebHID', 'err');
    elWarn.hidden = false;
    elWarn.textContent = 'WebHID 只在 Chromium 内核浏览器可用（Chrome / Edge / Opera 桌面版），并且页面必须是 HTTPS。';
  }

  /* ---------- 灯区 UI ---------- */

  function renderZones() {
    elZones.innerHTML = '';
    ZONES.forEach(function (z, i) {
      var card = document.createElement('div');
      card.className = 'zone on';
      card.dataset.i = i;
      card.style.setProperty('--zc', rgb2hex(state.rgb[i]));
      card.innerHTML = '<div class="zlamp"></div>' +
        '<span class="zname">' + z.name + '</span>' +
        '<span class="zaddr">chain ' + z.chain + ' · mask<br>0x' +
        z.mask.toString(16).padStart(6, '0').toUpperCase() + '</span>';
      card.addEventListener('click', function () {
        state.on[i] = !state.on[i];
        card.classList.toggle('off', !state.on[i]);
        card.classList.toggle('on', state.on[i]);
        applyOnce();
      });
      elZones.appendChild(card);
    });
  }

  function syncZoneColors() {
    Array.prototype.forEach.call(elZones.children, function (card) {
      var i = parseInt(card.dataset.i, 10);
      card.style.setProperty('--zc', rgb2hex(state.rgb[i]));
    });
  }

  function setBase(hex) {
    baseRgb = hex2rgb(hex);
    for (var i = 0; i < ZONES.length; i++) state.rgb[i] = baseRgb.slice();
    syncZoneColors();
    applyOnce();
  }

  $('picker').addEventListener('input', function (e) {
    setBase(e.target.value);
  });

  SWATCHES.forEach(function (hex) {
    var s = document.createElement('div');
    s.className = 'sw';
    s.style.background = hex;
    s.title = hex;
    s.addEventListener('click', function () {
      $('picker').value = hex;
      setBase(hex);
    });
    $('swatches').appendChild(s);
  });

  document.querySelectorAll('#modes button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#modes button').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      mode = b.dataset.mode;
      log('模式切换 · ' + b.textContent, 'dim');
      if (mode === 'off') {
        for (var i = 0; i < ZONES.length; i++) { state.on[i] = true; }
        Array.prototype.forEach.call(elZones.children, function (c) { c.classList.remove('off'); c.classList.add('on'); });
      }
      loopOn();
    });
  });

  $('btnAllOn').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = true;
    Array.prototype.forEach.call(elZones.children, function (c) { c.classList.remove('off'); c.classList.add('on'); });
    applyOnce();
  });
  $('btnAllOff').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = false;
    Array.prototype.forEach.call(elZones.children, function (c) { c.classList.add('off'); c.classList.remove('on'); });
    applyOnce();
  });
  $('btnLogClear').addEventListener('click', function () { elLog.innerHTML = ''; });

  $('brightness').addEventListener('input', function (e) {
    var v = parseInt(e.target.value, 10);
    $('brightVal').textContent = v + '%';
    if (!ready || busy) return;
    busy = true;
    rawSend([0x1c, v, 0x01]).then(function () { busy = false; })
      .catch(function (err) { busy = false; fail(err); });
  });

  $('gap').addEventListener('input', function (e) {
    $('gapVal').textContent = e.target.value + 'ms';
  });

  /* ---------- 启动 ---------- */

  for (var i = 0; i < ZONES.length; i++) { state.on[i] = true; state.rgb[i] = baseRgb.slice(); }
  renderZones();
  log('协议就绪 · 等待连接设备', 'dim');
})();
