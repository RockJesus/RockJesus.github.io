/* 侧栏「灯控台」快捷卡 · 预设 / 亮度 / 入口（键盘 17 R4 + 鼠标 AW558 + 显示器 AW3423DWF）
 *
 * 为什么单独一支：灯控台 app.js 是 108KB 的单页控制台，绑了一整套面板 DOM，
 * 不能挂到全站每个页面。侧栏只需要「一键换色 + 拉亮度」这两件事，所以这里只带两条最小写链路，
 * 帧格式与 app.js 逐字节一致：
 *
 *   17 R4 内置灯（APIv3 / 12B Output，ReportID 2）
 *     0x08 01 → 0x0E 节奏 → 逐灯 0x03 → 0x08 01 → 0x04 00 → 0x09 00 → 0x05 00
 *     亮度 0x1C + 百分制 + 0x01（硬件下限 20%，见 BRIGHT_MIN）
 *
 *   AW558 鼠标（0x5A 族 / 64B，ReportID 0，先 Output 拒了再 Feature）
 *     颜色 03 01 <r> <g> <b>          —— 亮度靠 RGB 直接缩放出效果（固件没有独立亮度命令）
 *     模式 03 04 09 00 01 01 00 01    —— mode 9 常亮 + color 1 单色，与 app.js awApply 同序
 *
 *   AW3423DWF 显示器（187C:100E，APIv9 / 192B Output）
 *     登录 40 E1 01 → 收回包算 key → 40 E1 02 + key@64
 *     上色 40 C6 … 51 87 D0 04 / ledId / RGB / 64 / id2，三区（Logo·编号·电源键）
 *     登录要等 inputreport 回包，所以这支脚本给它挂了 inputreport 监听
 *
 * 选色后把 base/bright 合并进 alienfx.prefs.v1（灯控台读同一份键）；
 * AW558 另存 baseMouse/brightMouse，显示器另存 baseMon/brightMon，键名对 app.js 无副作用。
 *
 * 权限：WebHID 的授权按源记忆，点一次色块允许后，同源页面不必再弹窗。
 */
(function () {
  'use strict';

  var PREFS = 'alienfx.prefs.v1';

  /* ---------- 17 R4 内置灯 ---------- */
  var R4 = { vid: 0x187c, pid: 0x0530 };
  var REPORT_ID = 0x02, DATA_ID = 0x01;
  var TEMPO = 3000, BRIGHT_MIN = 20, GAP = 0;

  /* 与 app.js 的 ZONES 同一张表（AWCC ModelResources 实抓，11 区） */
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

  /* ---------- AW558 鼠标 ---------- */
  var MOUSE = { vid: 0x04ca, pid: 0x00a5, usagePage: 0x000c, usage: 0x0001 };
  var MOUSE_MIN = 0;      /* 固件没有独立亮度命令，0% 即 RGB 全 0 = 熄灯 */
  var MOUSE_GAP = 24;     /* app.js mouseApply 的帧间空档 */

  /* ---------- AW3423DWF 显示器（187C:100E，OpenRGB 登录握手） ---------- */
  var MON = { vid: 0x187c, pid: 0x100e };
  var MON_MIN = 0;        /* 协议没有亮度命令，同样按 RGB 缩放 */
  var MON_IDS = [0x01, 0x02, 0x08];   /* 背面 Logo / 编号灯 / 电源键 */
  var MON_KEY = [0xf5, 0x3f, 0xc1, 0x39, 0x44, 0x3a, 0x31, 0x79, 0x0d, 0xb1, 0x82, 0x76];

  var card = null, elState = null, elGrid = null, elBri = null, elVal = null, elOpen = null, elOpenT = null, elOpenS = null, elTabs = null, elConn = null, elOff = null;
  var devR4 = null, devMouse = null, devMon = null, busy = false, briTimer = 0, cur = 'r4';
  var monPending = null;   /* 显示器登录要等一条输入回包 */

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Safari / Firefox / iOS 内置浏览器根本没有 WebHID：这不是「没插设备」，
     是连问都问不了，卡面得直说「不支持」，控件一起置灰 */
  function hidOk() {
    return !!(navigator.hid && navigator.hid.getDevices && navigator.hid.requestDevice);
  }

  function hex2rgb(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  /* ---------- 帧构造 ---------- */

  /* 03 chain m3 m2 m1 R G B 00 00 00（与 app.js colorFrame 一致） */
  function colorFrame(z, c) {
    return [0x03, z.chain, (z.mask >> 16) & 0xff, (z.mask >> 8) & 0xff, z.mask & 0xff,
            c[0] | 0, c[1] | 0, c[2] | 0, 0, 0, 0];
  }

  function tempoFrame() {
    return [0x0e, 0x00, 0x64, TEMPO & 0xff, (TEMPO >> 8) & 0xff];
  }

  /* [LEN][5A][CMD][SUB]…[A5]，补 0 到 64B（与 app.js mouseFrame 一致） */
  function mouseFrame(body) {
    var out = [body.length + 1].concat(body, [0xa5]);
    while (out.length < 64) out.push(0);
    return new Uint8Array(out.slice(0, 64));
  }

  /* 亮度按 RGB 缩放：mSingle(c, aw.bri) 同款算法 */
  function mouseColor(c, bri) {
    var k = Math.min(Math.max(bri, 0), 100) / 100;
    return mouseFrame([0x5a, 0x03, 0x01].concat(c.map(function (v) {
      return Math.min(255, Math.max(0, Math.round(v * k)));
    })));
  }

  /* 常亮（mode 9）+ 单色（color 1）+ 中速（tempo 1） */
  function mouseModes() {
    return mouseFrame([0x5a, 0x03, 0x04, 0x09, 0x00, 0x01, 0x01, 0x00, 0x01]);
  }

  /* ---------- 下发 ---------- */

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
    var len = reportLen(devR4);
    var buf = new Uint8Array(len);
    for (var i = 0; i < Math.min(payload.length, len); i++) buf[i] = payload[i];
    await devR4.sendReport(REPORT_ID, buf);
  }

  /* AW558：先 Output 后 Feature，两条都拒才算失败（与 app.js mouseSend 一致） */
  async function mouseSend(payload) {
    try {
      await devMouse.sendReport(0, payload);
      return 'output';
    } catch (e1) {
      await devMouse.sendFeatureReport(0, payload);
      return 'feature';
    }
  }

  async function sessionR4(frames) {
    var seq = [[0x08, DATA_ID], tempoFrame()].concat(frames, [[0x08, DATA_ID], [0x04, 0], [0x09, 0], [0x05, 0]]);
    for (var i = 0; i < seq.length; i++) {
      await sendOut(seq[i]);
      await sleep(i === 1 ? 46 : GAP);
    }
  }

  async function paintR4(hex, bri) {
    await sessionR4(ZONES.map(function (z) { return colorFrame(z, hex2rgb(hex)); }));
    await sendOut([0x1c, bri, 0x01]);
  }

  async function paintMouse(hex, bri) {
    await mouseSend(mouseColor(hex2rgb(hex), bri));
    await sleep(MOUSE_GAP);
    await mouseSend(mouseModes());
  }

  /* ---------- 显示器下发（与 app.js monSendColor 逐字节一致） ---------- */

  async function monWrite(buf) {
    await devMon.sendReport(0, buf);
  }

  function waitMon(ms) {
    return new Promise(function (resolve) {
      var done = false;
      var t = setTimeout(function () {
        if (done) return;
        done = true;
        monPending = null;
        resolve(null);
      }, ms);
      monPending = function (ev) {
        if (done) return;
        done = true;
        clearTimeout(t);
        resolve(ev);
      };
    });
  }

  /* 有 inputreport 就用它，收不到再试 feature 回读 */
  async function monResponse() {
    var ev = await waitMon(400);
    if (ev) {
      var v = ev.data, arr = [];
      for (var i = 0; i < Math.min(v.byteLength, 17); i++) arr.push(v.getUint8(i));
      return arr;
    }
    try {
      var r = await devMon.receiveFeatureReport(0);
      if (r && r.byteLength) {
        var a2 = [];
        for (var j = 0; j < Math.min(r.byteLength, 17); j++) a2.push(r.getUint8(j));
        return a2;
      }
    } catch (e) { /* 无 feature 回读 */ }
    return null;
  }

  /* OpenRGB GenerateKey：OEM 表展开 8 字节种子 + 回包奇偶分支异或 */
  function monKeyOf(resp) {
    var syn = [0, 0, 0, 0, 0, 0, 0, 0], ok = 0, sk = 0;
    while (ok < MON_KEY.length && sk < 8) {
      var subLen = (MON_KEY[ok] & 1) + ((MON_KEY[ok] & 0x10) >> 4);
      for (var i = 0; i < subLen && sk < 8; i++) {
        syn[sk] = MON_KEY[ok + 1] ^ MON_KEY[ok];
        ok++; sk++;
      }
      ok++;
    }
    var v15 = (resp[15] | 0) | ((resp[0] | 0) << 8);
    var ones = 0, x = v15;
    while (x) { ones += x & 1; x >>= 1; }
    var out = [], i2, idx;
    if (ones % 2 !== 0) {
      for (i2 = 0; i2 < 8; i2++) out.push(resp[i2] || 0);
      idx = (resp[14] | 0) & 0x07;
      if (idx + 8 < resp.length) out[idx] ^= (resp[idx + 8] || 0);
    } else {
      for (i2 = 8; i2 < 16; i2++) out.push(resp[i2] || 0);
      idx = (resp[6] | 0) & 0x07;
      if (idx < resp.length) out[idx] ^= (resp[idx] || 0);
    }
    for (i2 = 0; i2 < 8; i2++) syn[i2] = (syn[i2] ^ (out[i2] || 0)) & 0xff;
    return syn;
  }

  async function monLogin() {
    var p = new Uint8Array(192);
    p[0] = 0x40; p[1] = 0xe1; p[2] = 0x01;
    await monWrite(p);
    var resp = await monResponse();
    if (!resp || resp.length < 16) throw new Error('显示器没回登录挑战，换 Chrome / Edge 且用 USB 直连');
    var key = monKeyOf(resp);
    var lp = new Uint8Array(192);
    lp[0] = 0x40; lp[1] = 0xe1; lp[2] = 0x02;
    for (var i = 0; i < 8; i++) lp[64 + i] = key[i];
    await monWrite(lp);
    await sleep(60);
  }

  async function monSendColor(ledId, c) {
    var id2 = ledId === 1 ? 0xf6 : ledId === 2 ? 0xf5 : ledId === 8 ? 0xff : 0xfc;
    await monLogin();
    var p = new Uint8Array(192);
    p[0] = 0x40; p[1] = 0xc6;
    p[6] = 0x0a; p[8] = 0x6e; p[10] = 0x82;
    p[64] = 0x51; p[65] = 0x87; p[66] = 0xd0; p[67] = 0x04;
    p[68] = ledId; p[69] = c[0]; p[70] = c[1]; p[71] = c[2];
    p[72] = 0x64; p[73] = id2;
    await monWrite(p);
    await sleep(200);
  }

  async function paintMon(hex, bri) {
    var rgb = hex2rgb(hex);
    var k = Math.min(Math.max(bri, 0), 100) / 100;   /* 按 RGB 缩放当亮度 */
    var c = rgb.map(function (v) { return Math.min(255, Math.max(0, Math.round(v * k))); });
    for (var i = 0; i < MON_IDS.length; i++) await monSendColor(MON_IDS[i], c);
  }

  /* ---------- 设备 ---------- */

  /* 显示器登录要读回包：同一条连接只挂一次监听 */
  function wireMon(d) {
    if (!d || d.__rjMonWired || !d.addEventListener) return;
    d.__rjMonWired = true;
    d.addEventListener('inputreport', function (ev) {
      if (!monPending) return;
      var f = monPending;
      monPending = null;
      f(ev);
    });
  }

  async function openDevice(which) {
    if (!hidOk()) throw new Error('这个浏览器没有 WebHID，换 Chrome / Edge 打开');
    if (which === 'r4') {
      if (devR4 && devR4.opened) return devR4;
      var granted = await navigator.hid.getDevices();
      var d = granted.filter(function (x) { return x.vendorId === R4.vid && x.productId === R4.pid; })[0];
      if (!d) {
        var list = await navigator.hid.requestDevice({ filters: [{ vendorId: R4.vid, productId: R4.pid }] });
        d = (list || []).filter(function (x) { return x.vendorId === R4.vid && x.productId === R4.pid; })[0];
      }
      if (!d) throw new Error('没选到键盘的灯控接口');
      if (!d.opened) await d.open();
      devR4 = d;
      return d;
    }
    if (which === 'mon') {
      if (devMon && devMon.opened) return devMon;
      var mf = [{ vendorId: MON.vid, productId: MON.pid }];
      var mg = await navigator.hid.getDevices();
      var mo = mg.filter(function (x) { return x.vendorId === MON.vid && x.productId === MON.pid; })[0];
      if (!mo) {
        var moPick = await navigator.hid.requestDevice({ filters: mf });
        mo = (moPick || []).filter(function (x) { return x.vendorId === MON.vid && x.productId === MON.pid; })[0];
      }
      if (!mo) throw new Error('没选到显示器的灯控接口');
      if (!mo.opened) await mo.open();
      wireMon(mo);
      devMon = mo;
      return mo;
    }
    if (devMouse && devMouse.opened) return devMouse;
    /* 必须收敛到可写的 000C/01：同一只鼠标的 0001/02、0001/06 在 macOS 上被系统独占，
       点进去就是 Failed to open the device（v2.4.3 踩过） */
    var f = [{ vendorId: MOUSE.vid, productId: MOUSE.pid, usagePage: MOUSE.usagePage, usage: MOUSE.usage }];
    var got = await navigator.hid.getDevices();
    var m = got.filter(function (x) { return x.vendorId === MOUSE.vid && x.productId === MOUSE.pid; })[0];
    if (!m) {
      var picked = await navigator.hid.requestDevice({ filters: f });
      m = (picked || []).filter(function (x) { return x.vendorId === MOUSE.vid && x.productId === MOUSE.pid; })[0];
    }
    if (!m) throw new Error('没选到鼠标的灯控接口');
    if (!m.opened) await m.open();
    devMouse = m;
    return m;
  }

  /* ---------- 状态与偏好 ---------- */

  function setState(text, kind) {
    if (!elState) return;
    elState.textContent = text;
    if (card) card.setAttribute('data-state', kind || 'idle');
    syncConn();
  }

  /* 连接按钮跟着当前设备走：未连 → 连接设备，已连 → 断开 */
  function syncConn() {
    if (!elConn) return;
    var on = online(cur);
    elConn.textContent = on ? '断开' : '连接设备';
    elConn.classList.toggle('is-on', on);
    elConn.setAttribute('aria-pressed', on ? 'true' : 'false');
    elConn.setAttribute('aria-label', on ? '断开' + label(cur) : '连接' + label(cur) + '设备');
    elConn.disabled = !!busy || !hidOk();
  }

  function online(which) {
    var d = which === 'r4' ? devR4 : which === 'mouse' ? devMouse : devMon;
    return !!(d && d.opened);
  }

  function label(which) {
    return which === 'r4' ? '键盘' : which === 'mouse' ? '鼠标' : '显示器';
  }

  /* 哪一路还连着就报「已连接」，全断了才「未连接」 */
  function idleState() {
    var any = online('r4') || online('mouse') || online('mon');
    if (any) setState('已连接', 'ready');
    else setState('未连接', 'idle');
  }

  /* 灯控台页：面板连上后，卡片接管面板那只已打开的接口（同一个 HIDDevice 对象），
     不用再弹一次授权、也不会二次 open 失败；面板断开就交还，卡片收回一句状态。 */
  var panelDev = null, onConsolePage = false;

  /* 面板没连时的角标：授权过任何一只就说「本页已开」，否则「无设备」 */
  function panelRecheck() {
    var wait = function () { setState('无设备', 'idle'); };
    navigator.hid.getDevices().then(function (list) {
      var hit = (list || []).some(function (x) {
        return (x.vendorId === R4.vid && x.productId === R4.pid) ||
               (x.vendorId === MOUSE.vid && x.productId === MOUSE.pid) ||
               (x.vendorId === MON.vid && x.productId === MON.pid);
      });
      setState(hit ? '本页已开' : '无设备', hit ? 'ready' : 'idle');
    }).catch(wait);
  }

  function panelSync(dev) {
    if (!card) return;
    if (!dev) {
      panelDev = null;
      card.classList.remove('is-live');
      if (onConsolePage) panelRecheck();
      else idleState();
      return;
    }
    panelDev = dev;
    if (dev.vendorId === R4.vid && dev.productId === R4.pid) { devR4 = dev; setTab('r4'); }
    else if (dev.vendorId === MOUSE.vid && dev.productId === MOUSE.pid) { devMouse = dev; setTab('mouse'); }
    else if (dev.vendorId === MON.vid && dev.productId === MON.pid) { wireMon(dev); devMon = dev; setTab('mon'); }
    else return;
    card.classList.add('is-live');
    setState('已连接', 'ready');
  }

  function minBri(which) {
    return which === 'r4' ? BRIGHT_MIN : 0;
  }

  function curBri() {
    var v = parseInt(elBri && elBri.value, 10);
    return isNaN(v) ? 100 : Math.max(minBri(cur), Math.min(100, v));
  }

  /* base / bright 合并进灯控台那份 pref，其余字段原样保留 */
  function savePrefs(patch) {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(PREFS) || '{}') || {}; } catch (e) { p = {}; }
    for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) p[k] = patch[k];
    try { localStorage.setItem(PREFS, JSON.stringify(p)); } catch (e) { /* 无痕模式忽略 */ }
  }

  function readPrefs() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(PREFS) || '{}') || {}; } catch (e) { p = {}; }
    return p;
  }

  function hexOk(v) {
    return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : '';
  }

  function markSwatch(hex) {
    var list = elGrid ? elGrid.querySelectorAll('.rj-aq-sw') : [];
    for (var i = 0; i < list.length; i++) {
      var on = String(list[i].getAttribute('data-color')).toLowerCase() === String(hex).toLowerCase();
      list[i].classList.toggle('is-on', on);
      list[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function setTab(which) {
    cur = which === 'mouse' ? 'mouse' : which === 'mon' ? 'mon' : 'r4';
    if (card) card.setAttribute('data-dev', cur);
    if (elTabs) {
      var btns = elTabs.querySelectorAll('.rj-aq-tab');
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-dev') === cur;
        btns[i].classList.toggle('is-on', on);
        btns[i].setAttribute('aria-selected', on ? 'true' : 'false');
      }
    }
    if (elBri) elBri.min = String(minBri(cur));
    restore();
    syncConn();
  }

  function fail(e) {
    setState((e && e.message ? e.message : '发送失败').slice(0, 24), 'error');
    window.clearTimeout(fail._t);
    fail._t = window.setTimeout(idleState, 3200);
  }

  async function run(fn) {
    if (busy) return;
    busy = true;
    try { await fn(); }
    catch (e) { fail(e); }
    finally { busy = false; syncConn(); }
  }

  /* 全灭下发完把按钮字临时换成「已关」——灯灭了屏幕上看不出，得让手知道生效了 */
  function flashOff() {
    if (!elOff) return;
    elOff.textContent = '已关';
    elOff.classList.add('is-done');
    window.clearTimeout(flashOff._t);
    flashOff._t = window.setTimeout(function () {
      if (!elOff) return;
      elOff.textContent = '全灭';
      elOff.classList.remove('is-done');
    }, 1400);
  }

  function apply(hex) {
    var bri = curBri();
    var which = cur;
    run(async function () {
      setState('发送中…', 'sending');
      await openDevice(which);
      if (which === 'r4') await paintR4(hex, bri);
      else if (which === 'mouse') await paintMouse(hex, bri);
      else await paintMon(hex, bri);
      setState('已连接', 'ready');
    });
  }

  /* ---------- 绑定 ---------- */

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
    elTabs = document.getElementById('rjAqTabs');
    elConn = document.getElementById('rjAqConn');
    elOff = document.getElementById('rjAqOff');

    var onConsole = !!document.getElementById('afxRoot');
    onConsolePage = onConsole;
    var noHid = !hidOk();
    card.classList.toggle('is-console', onConsole);
    card.classList.toggle('is-nohid', noHid);
    if (noHid) {
      /* 连 WebHID 都没有：不谎称「无设备」，控件全部停用，
         只说「不支持」，点「打开」照样能进面板看它能干什么 */
      setState('不支持', 'off');
      if (elConn) { elConn.disabled = true; elConn.setAttribute('title', '这个浏览器不支持 WebHID'); }
      if (elOff) elOff.disabled = true;
      if (elBri) elBri.disabled = true;
      if (elGrid) {
        var sws = elGrid.querySelectorAll('.rj-aq-sw');
        for (var si = 0; si < sws.length; si++) sws[si].disabled = true;
      }
      if (elTabs) {
        var tbs = elTabs.querySelectorAll('.rj-aq-tab');
        for (var ti = 0; ti < tbs.length; ti++) tbs[ti].disabled = true;
      }
    }
    if (onConsole) {
      /* 灯控台页：标签从「打开」换成「面板」——窄侧栏里「回到面板」会把
         「无设备」挤成省略号；完整的意思留在 title / aria-label 上 */
      if (elOpenT) elOpenT.textContent = '面板';
      if (elOpen) elOpen.setAttribute('title', '本页上方就是控制台');
      if (elOpen) elOpen.setAttribute('aria-label', '回到灯控面板');
      if (noHid) setState('不支持', 'off');
      else {
        /* 面板已经连过（比如切换主题重新 bind）就直接接管，否则先报状态 */
        if (window.__afxPanelDevice) panelSync(window.__afxPanelDevice);
        else panelRecheck();
        if (navigator.hid.addEventListener) {
          navigator.hid.addEventListener('connect', function () { if (!panelDev) panelRecheck(); });
          navigator.hid.addEventListener('disconnect', function () { if (!panelDev) panelRecheck(); });
        }
        /* 面板那几枚连接键点过之后，授权设备才进 getDevices，隔一拍再读一次 */
        document.addEventListener('click', function (ev) {
          var t = ev.target && ev.target.closest ? ev.target.closest('#btnConnect, #btnConnectAll, #btnReconnect') : null;
          if (t) setTimeout(function () { if (!panelDev) panelRecheck(); }, 1500);
        }, true);
      }
    }

    window.addEventListener('afx:panel', function (ev) { panelSync(ev.detail || null); });

    setTab(card.getAttribute('data-dev') || 'r4');

    if (!onConsole && !noHid) {
      navigator.hid.getDevices().then(function (list) {
        (list || []).forEach(function (x) {
          if (x.vendorId === R4.vid && x.productId === R4.pid && x.opened) devR4 = x;
          if (x.vendorId === MOUSE.vid && x.productId === MOUSE.pid && x.opened) devMouse = x;
          if (x.vendorId === MON.vid && x.productId === MON.pid && x.opened) { wireMon(x); devMon = x; }
        });
        if (devR4 || devMouse || devMon) idleState();
      }).catch(function () { /* 无授权过就静默 */ });
    }

    if (elTabs) {
      elTabs.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('.rj-aq-tab') : null;
        if (!b || b.classList.contains('is-on')) return;
        setTab(b.getAttribute('data-dev'));
      });
    }

    if (elConn) {
      elConn.addEventListener('click', function () {
        if (busy) return;
        var which = cur;
        /* 灯控台页：面板才是握着授权和 picker 的那一方，
           卡片的「连接设备 / 断开」原样转给面板，自己不开第二次接口 */
        if (onConsolePage) {
          if (online(which) || panelDev) {
            if (typeof window.__afxPanelDisconnect === 'function') window.__afxPanelDisconnect();
            return;
          }
          if (typeof window.__afxPanelConnect === 'function') {
            setState('连接中…', 'connecting');
            window.__afxPanelConnect('vendor');
            setTimeout(function () { if (!panelDev) panelRecheck(); }, 2500);
            return;
          }
        }
        if (online(which)) {
          var d = which === 'r4' ? devR4 : which === 'mouse' ? devMouse : devMon;
          try { if (d && d.close) d.close(); } catch (e) { /* 设备先拔了就算了 */ }
          if (which === 'r4') devR4 = null;
          else if (which === 'mouse') devMouse = null;
          else devMon = null;
          idleState();
          syncConn();
          return;
        }
        run(async function () {
          setState('连接中…', 'connecting');
          await openDevice(which);
          setState('已连接', 'ready');
        });
      });
    }

    if (elGrid) {
      elGrid.addEventListener('click', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('.rj-aq-sw') : null;
        if (!btn) return;
        var hex = btn.getAttribute('data-color');
        markSwatch(hex);
        savePrefs(cur === 'r4' ? { base: hex } : cur === 'mouse' ? { baseMouse: hex } : { baseMon: hex });
        apply(hex);
      });
    }

    if (!elBri) return;

    /* 全灭：在线的一起关，一路都没连就先按当前标签授权一台再关 —— 键盘用 0% 亮度 = 黑，
       鼠标与显示器没有亮度命令，直接 RGB 全 0 */
    if (elOff) {
      elOff.addEventListener('click', function () {
        if (busy || !hidOk()) return;
        run(async function () {
          setState('关灯中…', 'sending');
          var patch = {};
          var painted = false;
          if (online('r4')) { await paintR4('#000000', BRIGHT_MIN); patch.base = '#000000'; painted = true; }
          if (online('mouse')) { await paintMouse('#000000', 0); patch.baseMouse = '#000000'; painted = true; }
          if (online('mon')) { await paintMon('#000000', 0); patch.baseMon = '#000000'; painted = true; }
          if (!painted) {
            await openDevice(cur);
            if (cur === 'r4') { await paintR4('#000000', BRIGHT_MIN); patch.base = '#000000'; }
            else if (cur === 'mouse') { await paintMouse('#000000', 0); patch.baseMouse = '#000000'; }
            else { await paintMon('#000000', 0); patch.baseMon = '#000000'; }
          }
          markSwatch('#000000');
          savePrefs(patch);
          setState('已连接', 'ready');
          flashOff();
        });
      });
    }

    elBri.addEventListener('input', function () {
      var v = curBri();
      var which = cur;
      elVal.textContent = v + '%';
      savePrefs(which === 'r4' ? { bright: v } : which === 'mouse' ? { brightMouse: v } : { brightMon: v });
      window.clearTimeout(briTimer);
      briTimer = window.setTimeout(function () {
        if (!online(which)) return;
        run(async function () {
          setState('发送中…', 'sending');
          if (which === 'r4') await sendOut([0x1c, v, 0x01]);
          else if (which === 'mouse') await paintMouse(activeHex(), v);
          else await paintMon(activeHex(), v);
          setState('已连接', 'ready');
        });
      }, 170);
    });

    /* 松开滑杆时若还没授权，就地补一次授权并下发（拖动过程中不弹窗打断手感） */
    elBri.addEventListener('change', function () {
      if (onConsolePage || online(cur)) return;
      var which = cur;
      run(async function () {
        setState('连接中…', 'connecting');
        await openDevice(which);
        if (which === 'r4') await sendOut([0x1c, curBri(), 0x01]);
        else if (which === 'mouse') await paintMouse(activeHex(), curBri());
        else await paintMon(activeHex(), curBri());
        setState('已连接', 'ready');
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

  function activeHex() {
    var p = readPrefs();
    var h = hexOk(cur === 'r4' ? p.base : cur === 'mouse' ? p.baseMouse : p.baseMon);
    if (h) return h;
    var on = elGrid ? elGrid.querySelector('.rj-aq-sw.is-on') : null;
    return on ? on.getAttribute('data-color') : '#0000F0';
  }

  /* 首屏与 pjax 换页都会重建侧栏，绑定按元素存活情况重来 */
  function restore() {
    var p = readPrefs();
    /* 没存过就清空选中态：与其瞎猜一个「当前色」，不如什么都不标 */
    markSwatch(hexOk(cur === 'r4' ? p.base : cur === 'mouse' ? p.baseMouse : p.baseMon) || '');
    var bv = cur === 'r4' ? p.bright : cur === 'mouse' ? p.brightMouse : p.brightMon;
    var lo = minBri(cur);
    var v = typeof bv === 'number' ? Math.max(lo, Math.min(100, bv)) : 100;
    if (elBri) elBri.value = String(v);
    if (elVal) elVal.textContent = v + '%';
    /* 灯控台页的角标是「本页已开」，不能被这里的未连接态盖掉；
       没有 WebHID 的浏览器也别把「不支持」盖成「未连接」 */
    if (!card.classList.contains('is-nohid') && !card.classList.contains('is-console') &&
        !online('r4') && !online('mouse') && !online('mon')) setState('未连接', 'idle');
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
