/* AWCC 灯控台 · WebHID 直连（笔记本内置 + Alienware 外设）
 * 内置灯（17 R4）：Output Report 0x02 / 12B，AWCC 写会话协议（USBPcap 实抓）
 * 外设（AW510K/AW410K 一族）：65B Report，0x05 直色 + 0x0E 初始化 + commit（OpenRGB 实测实现）
 * Legacy（Dell LED 控制器一类）：33B Feature Report，命令 0x20/0x26/0x27
 */
(function () {
  'use strict';

  var VID = 0x187c;
  var PID_R4 = 0x0530;
  var REPORT_ID = 0x02;
  var DATA_ID = 0x01;

  var KIND = { BUILTIN: 'builtin', PERI65: 'peri65', LEGACY34: 'legacy34', UNKNOWN: 'unknown' };
  var KIND_LABEL = {
    builtin: '内置灯 · 12B Output',
    peri65: '外设 · 65B Report',
    legacy34: '外设 · 34B Feature',
    unknown: '协议未识别'
  };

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

  var devs = [];          // { dev, pid, name, kind, out, feat }
  var active = null;
  var initFrames = null;
  var ready = false;
  var busy = false;
  var mode = 'static';
  var timer = null;
  var sessions = 0;
  var baseRgb = [168, 85, 247];
  var state = { on: [], rgb: [] };
  var pz = { count: 8, on: [] };

  var $ = function (id) { return document.getElementById(id); };
  var elDot = $('dot'), elStatus = $('statusText'), elMeta = $('deviceMeta');
  var elProg = $('prog'), elProgBar = elProg.firstElementChild;
  var elLog = $('log'), elZones = $('zones'), elHint = $('hintSend');
  var elPanel = $('devList'), elWarn = $('warnTip'), elProbe = $('probeOut');
  var elZoneTitle = $('zoneTitle');
  var btnConnect = $('btnConnect'), btnReconnect = $('btnReconnect');
  var btnInit = $('btnInit'), btnDisconnect = $('btnDisconnect');
  var btnProbe = $('btnProbe'), btnScan = $('btnScan');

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
  function rgbHue(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    if (d === 0) return 0;
    var h;
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return ((h * 60) % 360 + 360) % 360;
  }
  function hexStr(arr) {
    return Array.prototype.map.call(arr, function (b) {
      return b.toString(16).padStart(2, '0').toUpperCase();
    }).join(' ');
  }

  function log(msg, cls) {
    var now = new Date();
    var t = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') +
            ':' + String(now.getSeconds()).padStart(2, '0');
    var line = document.createElement('div');
    line.innerHTML = '<span class="t">' + t + '</span> ' +
                     (cls ? '<span class="' + cls + '">' + msg + '</span>' : msg);
    elLog.appendChild(line);
    while (elLog.childNodes.length > 80) elLog.removeChild(elLog.firstChild);
    elLog.scrollTop = elLog.scrollHeight;
  }
  function setStatus(text, kind, meta) {
    elStatus.textContent = text;
    elDot.className = 'dot' + (kind ? ' ' + kind : '');
    if (meta !== undefined) elMeta.textContent = meta || '';
  }
  function fail(e) {
    var msg = (e && e.message) ? e.message : String(e);
    log('错误 · ' + msg, 'err');
    setStatus('下发失败', 'err');
    loopOff();
    if (/open|claim|busy|NotAllowed|Security|blocked/i.test(msg)) {
      elWarn.hidden = false;
      elWarn.innerHTML = '设备被占用或被系统屏蔽：Windows 上关闭 AWCC（AlienFX 服务），macOS 上退出 AlienMAC 后重连；' +
                         '若浏览器提示「设备被系统阻止」，换一个厂商专用接口再连。';
    }
  }

  /* ---------- HID 描述符探测 ---------- */

  function reportSizes(dev, which) {
    var out = [];
    try {
      (dev.collections || []).forEach(function (col) {
        (col[which] || []).forEach(function (rep) {
          var bits = 0;
          (rep.items || []).forEach(function (it) { bits += (it.reportCount || 0); });
          out.push({ id: rep.reportId, bytes: bits > 0 ? Math.round(bits / 8) : 0 });
        });
      });
    } catch (e) { /* ignore */ }
    return out;
  }

  function sizesSummary(list) {
    if (!list.length) return '—';
    return list.map(function (r) { return (r.id || 0) + ':' + (r.bytes + 1) + 'B'; }).join(' ');
  }

  function detectKind(d) {
    var outs = reportSizes(d, 'outputReports').map(function (r) { return r.bytes + 1; });
    var feats = reportSizes(d, 'featureReports').map(function (r) { return r.bytes + 1; });
    if (d.productId === PID_R4) return KIND.BUILTIN;
    if (feats.indexOf(34) >= 0) return KIND.LEGACY34;
    if (outs.indexOf(65) >= 0 || feats.indexOf(65) >= 0) return KIND.PERI65;
    if (outs.indexOf(12) >= 0) return KIND.BUILTIN;
    return KIND.UNKNOWN;
  }

  function kindHint(kind) {
    switch (kind) {
      case KIND.BUILTIN: return '内置灯协议：12 字节 Output Report，走 AWCC 写会话。';
      case KIND.PERI65: return '外设 65 字节 Report：按 AW510K / AW410K 同族帧尝试（0x05 直色 + 0x0E 初始化 + commit）。';
      case KIND.LEGACY34: return '外设 34 字节 Feature：按 Dell LED 控制器命令族（0x20 读配置 / 0x26 亮度 / 0x27 直色）。';
      default: return '没识别出已知报告长度，先点「探测接口」把描述符导出来。';
    }
  }

  /* ---------- 设备注册与激活 ---------- */

  function renderDevList() {
    if (!devs.length) {
      elPanel.innerHTML = '未连接。<br>点「连接设备」后会弹出浏览器选择框，可多选各个接口。';
      return;
    }
    elPanel.innerHTML = '';
    devs.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'devitem' + (active === r ? ' active' : '');
      row.innerHTML =
        '<div class="devrow"><b>' + (r.name || 'HID 设备') + '</b>' +
        (r.pid === PID_R4 ? '<span class="tag">17 R4</span>' : '') + '</div>' +
        '<div class="devsub">PID 0x' + r.pid.toString(16).toUpperCase() + ' · ' + KIND_LABEL[r.kind] + '</div>' +
        '<div class="devsub">out ' + sizesSummary(r.out) + ' · feat ' + sizesSummary(r.feat) + '</div>';
      row.addEventListener('click', function () { activate(r).catch(fail); });
      elPanel.appendChild(row);
    });
  }

  async function register(d) {
    if (!d.opened) await d.open();
    var rec = {
      dev: d,
      pid: d.productId,
      name: d.productName || 'HID 设备',
      kind: detectKind(d),
      out: reportSizes(d, 'outputReports'),
      feat: reportSizes(d, 'featureReports')
    };
    var idx = devs.findIndex(function (x) { return x.dev === d; });
    if (idx >= 0) devs[idx] = rec; else devs.push(rec);
    d.addEventListener('inputreport', function (ev) {
      var v = ev.data, parts = [];
      for (var i = 0; i < Math.min(v.byteLength, 8); i++) parts.push(v.getUint8(i));
      log('RX ' + ev.reportId + ': ' + hexStr(parts), 'dim');
    });
    log('打开 ' + rec.name + ' · ' + KIND_LABEL[rec.kind], 'ok');
    return rec;
  }

  async function activate(rec) {
    loopOff();
    ready = false;
    busy = false;
    active = rec;
    sessions = 0;
    elHint.textContent = '已下发 0 次会话';
    btnInit.disabled = rec.kind !== KIND.BUILTIN;
    btnProbe.disabled = false;
    btnScan.disabled = rec.kind === KIND.BUILTIN;
    renderDevList();
    renderZones();
    setStatus('已连接 · ' + KIND_LABEL[rec.kind], 'busy', 'PID 0x' + rec.pid.toString(16).toUpperCase());
    elWarn.hidden = true;
    try {
      if (rec.kind === KIND.BUILTIN) {
        await replayInit();
        ready = true;
        await applyOnce();
        loopOn();
      } else {
        ready = true;
        if (rec.kind === KIND.PERI65) { await periInit(); await periStatic(baseRgb); }
        else if (rec.kind === KIND.LEGACY34) { await legProbe(); }
        setStatus('就绪 · ' + KIND_LABEL[rec.kind], 'on');
      }
    } catch (e) { fail(e); }
  }

  /* ---------- 内置灯协议（17 R4） ---------- */

  function builtinLen() {
    var out = reportSizes(active.dev, 'outputReports');
    for (var i = 0; i < out.length; i++) if (out[i].id === REPORT_ID && out[i].bytes) return out[i].bytes;
    return 11;
  }

  async function sendOut(payload) {
    var len = builtinLen();
    var buf = new Uint8Array(len);
    for (var i = 0; i < Math.min(payload.length, len); i++) buf[i] = payload[i];
    await active.dev.sendReport(REPORT_ID, buf);
  }

  function colorFrame(z, c) {
    return [0x03, z.chain, (z.mask >> 16) & 0xff, (z.mask >> 8) & 0xff, z.mask & 0xff,
            c[0] | 0, c[1] | 0, c[2] | 0, 0, 0, 0];
  }

  async function loadInit() {
    if (initFrames) return initFrames;
    var res = await fetch('device-init.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('device-init.json 读取失败: ' + res.status);
    initFrames = (await res.json()).frames || [];
    return initFrames;
  }

  async function replayInit() {
    var frames = await loadInit();
    if (!frames.length) throw new Error('初始化帧为空');
    elProg.classList.add('on');
    var g = Math.max(gapMs(), 1);
    for (var i = 0; i < frames.length; i++) {
      await sendOut(frames[i]);
      if (i % 10 === 0) {
        elProgBar.style.width = ((i / frames.length) * 100).toFixed(1) + '%';
        setStatus('初始化中 ' + i + '/' + frames.length, 'busy');
      }
      await sleep(g);
    }
    elProgBar.style.width = '100%';
    await sleep(180);
    elProg.classList.remove('on');
    elProgBar.style.width = '0';
    log('内置灯初始化完成 · ' + frames.length + ' 帧', 'ok');
  }

  async function builtinSession(frames) {
    if (!frames.length) return;
    var g = gapMs();
    var seq = [[0x08, DATA_ID]].concat(frames, [[0x08, DATA_ID], [0x04, 0], [0x09, 0], [0x05, 0]]);
    for (var i = 0; i < seq.length; i++) {
      await sendOut(seq[i]);
      if (g) await sleep(g);
    }
    bump();
  }

  /* ---------- 外设 65B 帧族（AW510K / AW410K） ---------- */

  function buf65() { return new Uint8Array(65); }
  async function write65(buf) { await active.dev.sendReport(0, buf); }

  async function periInit() {
    var b = buf65();
    b[0x01] = 0x0e; b[0x02] = 0x01; b[0x04] = 0x01; b[0x05] = 0xad;
    b[0x06] = 0x80; b[0x07] = 0x10; b[0x08] = 0xa5; b[0x0a] = 0x0a; b[0x12] = 0x01;
    await write65(b); await sleep(2);
    log('外设初始化帧 0x0E · A5 80 10', 'tx');
  }

  async function periEdit() {
    var b = buf65();
    b[0x01] = 0x01; b[0x02] = 0x00; b[0x03] = 0x01;
    await write65(b); await sleep(2);
  }

  async function periCommit() {
    var b = buf65();
    b[0x01] = 0x05; b[0x02] = 0x01; b[0x0a] = 0x10; b[0x0b] = 0x0a;
    b[0x0c] = 0x01; b[0x0d] = 0x02; b[0x0e] = 0x01;
    await write65(b); await sleep(20);
  }

  async function periDirect(zone, c) {
    var b = buf65();
    b[0x01] = 0x05; b[0x02] = 0x01; b[0x03] = zone & 0xff;
    b[0x04] = c[0] | 0; b[0x05] = c[1] | 0; b[0x06] = c[2] | 0;
    b[0x0b] = 0x0a; b[0x0d] = 0x01; b[0x0e] = 0x01;
    await write65(b); await sleep(2);
  }

  async function periStatic(c, zones) {
    if (!ready) return;
    await periEdit();
    var list = zones || range(1, pz.count);
    for (var i = 0; i < list.length; i++) await periDirect(list[i], c);
    await periCommit();
    bump();
    log('外设直色 · ' + rgb2hex(c) + ' · zone ' + list.join(','), 'tx');
  }

  /* ---------- Legacy 34B Feature 命令族 ---------- */

  async function legCmd(buf) {
    await active.dev.sendFeatureReport(0, buf);
    await sleep(60);   // 控制器不接受密集连发，实测 60ms
  }

  async function legDim(percent) {
    var b = new Uint8Array(33);
    b[0] = 0x03; b[1] = 0x26; b[2] = percent;
    b[3] = 0; b[4] = pz.count;
    for (var i = 0; i < pz.count; i++) b[5 + i] = i;
    await legCmd(b);
    log('Legacy 亮度 · ' + percent + '%', 'tx');
  }

  async function legProbe() {
    var b = new Uint8Array(33);
    b[0] = 0x03; b[1] = 0x20; b[2] = 0x02;
    await legCmd(b);
    var resp = null;
    try { resp = await active.dev.receiveFeatureReport(0); } catch (e) { /* 有的设备不回 */ }
    if (!resp) {
      elProbe.textContent = 'Feature 0x20/0x02 无回读，设备未响应配置查询。';
      log('Legacy 配置查询无回读', 'dim');
      return;
    }
    var d = (resp.buffer ? new DataView(resp.buffer, resp.byteOffset || 0, resp.byteLength) : new DataView(resp));
    var platform = (d.getUint8(4) << 8) | d.getUint8(5);
    var zones = d.getUint8(6);
    var raw = [];
    for (var i = 0; i < Math.min(d.byteLength, 16); i++) raw.push(d.getUint8(i));
    elProbe.textContent = '配置回读: ' + hexStr(raw) +
      '\nplatform 0x' + platform.toString(16).toUpperCase().padStart(4, '0') + ' · zones ' + zones;
    log('Legacy 配置 · platform 0x' + platform.toString(16).toUpperCase() + ' · zones ' + zones, 'ok');
  }

  async function legColor(c) {
    var b = new Uint8Array(33);
    b[0] = 0x03; b[1] = 0x27; b[2] = c[0]; b[3] = c[1]; b[4] = c[2];
    b[5] = 0; b[6] = pz.count;
    for (var i = 0; i < pz.count; i++) b[7 + i] = i;
    await legCmd(b);
    log('Legacy 直色 · ' + rgb2hex(c), 'tx');
    bump();
  }

  /* ---------- 通用应用 ---------- */

  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function bump() { sessions++; elHint.textContent = '已下发 ' + sessions + ' 次会话'; }
  function gapMs() { return parseInt($('gap').value, 10) || 0; }

  function computeColors() {
    var t = performance.now() / 1000;
    var out = [];
    for (var i = 0; i < ZONES.length; i++) {
      if (!state.on[i]) { out.push([0, 0, 0]); continue; }
      var c = state.rgb[i], k = 1;
      switch (mode) {
        case 'breathe': k = 0.22 + 0.78 * (0.5 + 0.5 * Math.sin(t * 1.9)); break;
        case 'heartbeat':
          var ph = (t % 1.15) / 1.15;
          k = 0.16 + 0.84 * Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 10);
          break;
        case 'rainbow': c = hsl2rgb(rgbHue(baseRgb) + i * 24 + t * 55, 0.85, 0.58); break;
        case 'wave': k = 0.16 + 0.84 * (0.5 + 0.5 * Math.sin(t * 1.6 - i * 0.62)); break;
        case 'cyber':
          var bh = rgbHue(baseRgb);
          if (i >= 8) c = hsl2rgb(bh + 150, 0.82, 0.55);
          else if (i === 4 || i === 5) c = hsl2rgb(bh + 320, 0.78, 0.62);
          else c = hsl2rgb(bh, 0.82, 0.58);
          k = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.1 - i * 0.4));
          break;
        case 'off': c = [0, 0, 0]; break;
      }
      out.push(mul(c, k));
    }
    return out;
  }

  async function applyOnce() {
    if (!ready || busy || !active) return;
    busy = true;
    try {
      if (active.kind === KIND.BUILTIN) {
        var colors = computeColors();
        await builtinSession(ZONES.map(function (z, i) { return colorFrame(z, colors[i]); }));
      } else if (active.kind === KIND.PERI65) {
        await periStatic(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.LEGACY34) {
        await legColor(mode === 'off' ? [0, 0, 0] : baseRgb);
      }
    } catch (e) { fail(e); }
    finally { busy = false; }
  }

  function loopOn() {
    loopOff();
    if (!active) return;
    if (active.kind !== KIND.BUILTIN) { applyOnce(); return; }
    if (mode === 'static' || mode === 'off') { applyOnce(); return; }
    var period = mode === 'heartbeat' ? 40 : 48;
    timer = setInterval(applyOnce, period);
  }
  function loopOff() { if (timer) { clearInterval(timer); timer = null; } }

  /* ---------- 灯区渲染 ---------- */

  function zoneCard(name, sub, color, on, onClick) {
    var card = document.createElement('div');
    card.className = 'zone ' + (on ? 'on' : 'off');
    card.style.setProperty('--zc', rgb2hex(color));
    card.innerHTML = '<div class="zlamp"></div><span class="zname">' + name + '</span>' +
                     '<span class="zaddr">' + sub + '</span>';
    card.addEventListener('click', onClick);
    return card;
  }

  function renderZones() {
    elZones.innerHTML = '';
    if (!active || active.kind === KIND.BUILTIN) {
      elZoneTitle.textContent = '灯区 · 11 个可寻址位';
      ZONES.forEach(function (z, i) {
        elZones.appendChild(zoneCard(
          z.name,
          'chain ' + z.chain + ' · mask<br>0x' + z.mask.toString(16).padStart(6, '0').toUpperCase(),
          state.rgb[i], state.on[i],
          function () {
            state.on[i] = !state.on[i];
            renderZones();
            applyOnce();
          }));
      });
    } else {
      elZoneTitle.textContent = '外设分区 · 1–' + pz.count + '（逐区试）';
      for (var i = 0; i < pz.count; i++) {
        (function (idx) {
          elZones.appendChild(zoneCard(
            '区域 ' + (idx + 1),
            'zone id ' + (idx + 1),
            pz.on[idx] ? baseRgb : [40, 40, 48], pz.on[idx],
            function () {
              pz.on[idx] = !pz.on[idx];
              renderZones();
              periStatic(pz.on[idx] ? baseRgb : [0, 0, 0], [idx + 1]).catch(fail);
            }));
        })(i);
      }
    }
  }

  /* ---------- 连接 ---------- */

  async function adopt(d) {
    var rec = await register(d);
    renderDevList();
    return rec;
  }

  btnConnect.addEventListener('click', async function () {
    if (!('hid' in navigator)) {
      setStatus('当前浏览器不支持 WebHID', 'err');
      elWarn.hidden = false;
      elWarn.textContent = '请用 Chrome / Edge / Opera 桌面版打开本页（Safari 与所有手机浏览器都不支持）。';
      return;
    }
    try {
      var list = await navigator.hid.requestDevice({ filters: [{ vendorId: VID }] });
      if (!list || !list.length) { setStatus('未选择设备'); return; }
      var last = null;
      for (var i = 0; i < list.length; i++) last = await adopt(list[i]);
      btnConnect.disabled = true;
      btnReconnect.hidden = true;
      if (last) await activate(last);
    } catch (e) { fail(e); }
  });

  btnReconnect.addEventListener('click', async function () {
    try {
      var granted = await navigator.hid.getDevices();
      if (!granted.length) { btnReconnect.hidden = true; setStatus('没有已授权设备', 'err'); return; }
      var last = null;
      for (var i = 0; i < granted.length; i++) last = await adopt(granted[i]);
      if (last) await activate(last);
    } catch (e) { fail(e); }
  });

  btnDisconnect.addEventListener('click', async function () {
    loopOff();
    ready = false;
    if (active) {
      try { await active.dev.close(); } catch (e) { /* ignore */ }
      devs = devs.filter(function (r) { return r.dev !== active.dev; });
      active = null;
    }
    btnInit.disabled = true;
    btnProbe.disabled = true;
    btnScan.disabled = true;
    btnConnect.disabled = false;
    setStatus('未连接');
    renderDevList();
    renderZones();
    log('已断开', 'dim');
  });

  btnInit.addEventListener('click', async function () {
    if (!active || active.kind !== KIND.BUILTIN) return;
    try { await replayInit(); ready = true; await applyOnce(); loopOn(); }
    catch (e) { fail(e); }
  });

  btnProbe.addEventListener('click', function () {
    if (!active) return;
    var lines = [];
    lines.push(active.name + '  PID 0x' + active.pid.toString(16).toUpperCase());
    lines.push('判定：' + KIND_LABEL[active.kind] + ' — ' + kindHint(active.kind));
    (active.dev.collections || []).forEach(function (col, i) {
      var outs = (col.outputReports || []).map(function (r) {
        var bits = 0; (r.items || []).forEach(function (it) { bits += it.reportCount || 0; });
        return (r.reportId || 0) + '→' + Math.round(bits / 8) + 'B';
      }).join(' ');
      var feats = (col.featureReports || []).map(function (r) {
        var bits = 0; (r.items || []).forEach(function (it) { bits += it.reportCount || 0; });
        return (r.reportId || 0) + '→' + Math.round(bits / 8) + 'B';
      }).join(' ');
      lines.push('#' + i + ' usage 0x' + (col.usagePage || 0).toString(16).toUpperCase() + '/' +
                 (col.usage || 0).toString(16).toUpperCase() + '  out[' + (outs || '—') + ']' +
                 '  feat[' + (feats || '—') + ']');
    });
    elProbe.textContent = lines.join('\n');
    log('接口探测 · ' + active.name, 'dim');
  });

  btnScan.addEventListener('click', async function () {
    if (!active || active.kind === KIND.BUILTIN) return;
    var z = [255, 0, 255];
    for (var i = 1; i <= pz.count; i++) {
      try { await periStatic(z, [i]); } catch (e) { fail(e); return; }
      log('扫描 zone ' + i, 'tx');
      await sleep(900);
    }
    try { await periStatic([0, 0, 0]); } catch (e) { fail(e); }
    log('扫描结束', 'dim');
  });

  /* ---------- 控件 ---------- */

  function setBase(hex) {
    baseRgb = hex2rgb(hex);
    for (var i = 0; i < ZONES.length; i++) state.rgb[i] = baseRgb.slice();
    for (var j = 0; j < pz.count; j++) pz.on[j] = true;
    renderZones();
    applyOnce();
  }

  $('picker').addEventListener('input', function (e) { setBase(e.target.value); });

  SWATCHES.forEach(function (hex) {
    var s = document.createElement('div');
    s.className = 'sw';
    s.style.background = hex;
    s.title = hex;
    s.addEventListener('click', function () { $('picker').value = hex; setBase(hex); });
    $('swatches').appendChild(s);
  });

  document.querySelectorAll('#modes button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#modes button').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      mode = b.dataset.mode;
      if (mode === 'off') {
        for (var i = 0; i < ZONES.length; i++) state.on[i] = true;
        for (var j = 0; j < pz.count; j++) pz.on[j] = true;
        renderZones();
      }
      log('模式切换 · ' + b.textContent, 'dim');
      loopOn();
    });
  });

  $('btnAllOn').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = true;
    for (var j = 0; j < pz.count; j++) pz.on[j] = true;
    renderZones();
    applyOnce();
  });
  $('btnAllOff').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = false;
    for (var j = 0; j < pz.count; j++) pz.on[j] = false;
    renderZones();
    if (active && active.kind !== KIND.BUILTIN) {
      periStatic([0, 0, 0]).catch(fail);
    } else { applyOnce(); }
  });
  $('btnLogClear').addEventListener('click', function () { elLog.innerHTML = ''; });

  $('brightness').addEventListener('input', function (e) {
    var v = parseInt(e.target.value, 10);
    $('brightVal').textContent = v + '%';
    if (!active || !ready || busy) return;
    busy = true;
    var job = active.kind === KIND.BUILTIN ? sendOut([0x1c, v, 0x01])
            : active.kind === KIND.LEGACY34 ? legDim(v)
            : Promise.resolve();
    job.then(function () { busy = false; })
       .catch(function (err) { busy = false; fail(err); });
  });
  $('gap').addEventListener('input', function (e) { $('gapVal').textContent = e.target.value + 'ms'; });

  /* ---------- 启动 ---------- */

  for (var i = 0; i < ZONES.length; i++) { state.on[i] = true; state.rgb[i] = baseRgb.slice(); }
  for (var j = 0; j < pz.count; j++) pz.on[j] = true;
  renderZones();

  if ('hid' in navigator) {
    navigator.hid.addEventListener('disconnect', function (ev) {
      devs = devs.filter(function (r) { return r.dev !== ev.device; });
      if (active && active.dev === ev.device) {
        loopOff(); ready = false; active = null;
        btnInit.disabled = true; btnProbe.disabled = true; btnScan.disabled = true;
        btnConnect.disabled = false;
        setStatus('设备已拔出', 'err');
        log('设备断开', 'err');
      }
      renderDevList(); renderZones();
    });
    navigator.hid.getDevices().then(function (list) {
      if (list && list.length) {
        list.forEach(function (d) { devs.push({ dev: d, pid: d.productId, name: d.productName || 'HID 设备',
          kind: detectKind(d), out: reportSizes(d, 'outputReports'), feat: reportSizes(d, 'featureReports') }); });
        renderDevList();
        btnReconnect.hidden = false;
        btnConnect.disabled = true;
        log('发现 ' + list.length + ' 个已授权接口，点设备卡即可使用', 'dim');
      }
    }).catch(function () {});
  } else {
    setStatus('当前浏览器不支持 WebHID', 'err');
    elWarn.hidden = false;
    elWarn.textContent = 'WebHID 只在 Chromium 内核浏览器可用（Chrome / Edge / Opera 桌面版），并且页面必须是 HTTPS。';
  }

  log('协议就绪 · 内置灯 12B / 外设 65B / Legacy 34B', 'dim');
})();
