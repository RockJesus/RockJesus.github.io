/* 侧栏「灯控台」快捷卡 · 光效预设 / 亮度 / 入口（键盘 17 R4 + 鼠标 AW558 + 显示器 AW3423DWF）
 *
 * 为什么单独一支：灯控台 app.js 是 108KB 的单页控制台，绑了一整套面板 DOM，
 * 不能挂到全站每个页面。侧栏只需要「点一下就出一个光的味道 + 拉亮度」这两件事，
 * 所以这里只带三条最小写链路，帧格式与 app.js 逐字节一致：
 *
 *   17 R4 内置灯（APIv3 / 12B Output，ReportID 2）
 *     0x08 01 → 0x0E 节奏 → 逐灯 0x03 → 0x08 01 → 0x04 00 → 0x09 00 → 0x05 00
 *     亮度 0x1C + 百分制 + 0x01（硬件下限 20%，见 BRIGHT_MIN）
 *     呼吸 / 心跳这类动态靠「只发改亮度帧」实现：11 区颜色发一次，之后每 60ms 一条 0x1C，
 *     比每帧重发 11 条色帧省一个数量级
 *
 *   AW558 鼠标（0x5A 族 / 64B，ReportID 0，先 Output 拒了再 Feature）
 *     颜色 03 01 <r> <g> <b>           —— 亮度靠 RGB 直接缩放出效果（固件没有独立亮度命令）
 *     双色 03 02 …  / 七彩 03 03 …     —— 渐变、光谱、旋转要用
 *     模式 03 04 <mode> 00 <color> <tempo> 00 01 —— 与 app.js mModes 同序
 *
 *   AW3423DWF 显示器（187C:100E，APIv9 / 192B Output）
 *     登录 40 E1 01 → 收回包算 key → 40 E1 02 + key@64
 *     上色 40 C6 … 51 87 D0 04 / ledId / RGB / 64 / id2，三区（Logo·编号·电源键）
 *     登录要等 inputreport 回包，所以这支脚本给它挂了 inputreport 监听
 *
 * 预设按设备分类，不是「挑颜色」：键盘给 11 区分区光效，鼠标给固件自带的 8 种官方灯效，
 * 显示器三区直色只能给氛围组合。选中项与亮度合并进 alienfx.prefs.v1（灯控台读同一份键）。
 *
 * 权限：WebHID 的授权按源记忆，点一次光效允许后，同源页面不必再弹窗。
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

  /* 官方 Spectrum / Rotary 固定七彩（AWCC 元数据 0xFFFF0000 … 0xFF800080） */
  var AW_RAINBOW = [[255, 0, 0], [255, 165, 0], [255, 255, 0], [0, 128, 0],
                    [0, 192, 255], [0, 0, 255], [128, 0, 128]];

  /* ---------- AW3423DWF 显示器（187C:100E，OpenRGB 登录握手） ---------- */
  var MON = { vid: 0x187c, pid: 0x100e };
  var MON_MIN = 0;        /* 协议没有亮度命令，同样按 RGB 缩放 */
  var MON_IDS = [0x01, 0x02, 0x08];   /* 背面 Logo / 编号灯 / 电源键 */
  var MON_KEY = [0xf5, 0x3f, 0xc1, 0x39, 0x44, 0x3a, 0x31, 0x79, 0x0d, 0xb1, 0x82, 0x76];

  /* ---------- 光效预设表 ----------
   * dot 是按钮上的那枚小球（可以给整条渐变），zones 决定 11 区怎么铺色，
   * anim 有值时走亮度动画；鼠标条目直接对着固件 mode/color 下发。
   * pmode / awid 是给面板的对照键：面板那边按 #modes 的 data-mode 与
   * AW_EFFECTS 的 EffectID 认档，卡片和面板来回同步全靠它对上号。 */
  var FX = {
    r4: [
      { id: 'cyan',     name: '常亮',   hint: '常亮 · 11 区统一青色（出厂观感）', dot: '#00F0F0', base: '#00F0F0', zones: 'solid', pmode: 'static' },
      { id: 'breathe',  name: '呼吸',   hint: '呼吸 · 青色缓慢起伏（只发改亮度帧）', dot: '#00F0F0', base: '#00F0F0', zones: 'solid', anim: 'breathe', pmode: 'breathe' },
      { id: 'heart',    name: '心跳',   hint: '心跳 · 红色双脉冲', dot: '#F00000', base: '#F00000', zones: 'solid', anim: 'heart', pmode: 'heartbeat' },
      { id: 'duo',      name: '双区',   hint: '双区 · 左侧 5 区青 / 右侧 6 区紫', dot: 'linear-gradient(90deg,#00F0F0,#8B3CFF)', zones: 'duo', pmode: 'static' },
      { id: 'spectrum', name: '光谱',   hint: '光谱 · 11 区彩虹渐变', dot: 'linear-gradient(90deg,#ff0000,#ffd400,#00e676,#00b0ff,#b388ff)', zones: 'spectrum', pmode: 'rainbow' },
      { id: 'cyber',    name: '赛博',   hint: '赛博 · 紫 / 青 / 紫 三带', dot: 'linear-gradient(90deg,#8B3CFF,#00F0F0,#8B3CFF)', zones: 'cyber', pmode: 'cyber' }
    ],
    mouse: [
      { id: 'morph',   name: '渐变',   hint: '渐变 Morph · 青↔紫 双色流动', dot: 'linear-gradient(90deg,#00F0F0,#8B3CFF)', dual: ['#00F0F0', '#8B3CFF'], mode: 3, color: 2, awid: 1 },
      { id: 'pulse',   name: '脉冲',   hint: '脉冲 Pulse · 天蓝单色脉动', dot: '#28A0F0', base: '#28A0F0', mode: 1, color: 1, awid: 2 },
      { id: 'solid',   name: '常亮',   hint: '常亮 Color · 青色', dot: '#00F0F0', base: '#00F0F0', mode: 9, color: 1, awid: 4 },
      { id: 'breath',  name: '呼吸',   hint: '呼吸 Breathing · 紫色', dot: '#8B3CFF', base: '#8B3CFF', mode: 2, color: 1, awid: 7 },
      { id: 'spectrum', name: '光谱',  hint: '光谱 Spectrum · 七彩循环', dot: 'linear-gradient(90deg,#ff0000,#ffd400,#00e676,#00b0ff,#b388ff)', seven: true, mode: 4, color: 3, awid: 8 },
      { id: 'fire',    name: '烟花',   hint: '烟花 Fireworks · 橙色', dot: '#F08000', base: '#F08000', mode: 6, color: 1, awid: 14 },
      { id: 'blue',    name: '原厂',   hint: '原厂 Static · 固定 00F0F0 蓝青', dot: '#00F0F0', fixed: '#00F0F0', mode: 9, color: 1, awid: 19 },
      { id: 'rotate',  name: '旋转',   hint: '旋转 Rotary · 七彩旋转', dot: 'linear-gradient(90deg,#00b0ff,#00e676,#ffd400,#ff6d00)', seven: true, mode: 8, color: 3, awid: 27 }
    ],
    mon: [
      { id: 'cyan',    name: '常亮',   hint: '常亮 · 三区统一青色', dot: '#00F0F0', zones: ['#00F0F0', '#00F0F0', '#00F0F0'] },
      { id: 'aurora',  name: '极光',   hint: '极光 · 青 / 紫 / 青 三区', dot: 'linear-gradient(90deg,#00F0F0,#8B3CFF,#00F0F0)', zones: ['#00F0F0', '#8B3CFF', '#00F0F0'] },
      { id: 'lava',    name: '熔岩',   hint: '熔岩 · 红 / 橙 / 黄 三区', dot: 'linear-gradient(90deg,#F00000,#F08000,#C8F400)', zones: ['#F00000', '#F08000', '#C8F400'] },
      { id: 'ice',     name: '冰白',   hint: '冰白 · 冷白 / 冰蓝 / 纯白', dot: 'linear-gradient(90deg,#DCEBFF,#7FD8FF,#FFFFFF)', zones: ['#DCEBFF', '#7FD8FF', '#FFFFFF'] },
      { id: 'neon',    name: '霓虹',   hint: '霓虹 · 紫红 / 青 / 紫 三区', dot: 'linear-gradient(90deg,#B400B4,#00F0F0,#8B3CFF)', zones: ['#B400B4', '#00F0F0', '#8B3CFF'] },
      { id: 'sunset',  name: '落日',   hint: '落日 · 橙 / 玫红 / 紫 三区', dot: 'linear-gradient(90deg,#F08000,#B40078,#3200F0)', zones: ['#F08000', '#B40078', '#3200F0'] }
    ]
  };

  var card = null, elState = null, elGrid = null, elBri = null, elVal = null, elOpen = null, elOpenT = null, elOpenS = null, elTabs = null, elConn = null, elOff = null;
  var elHead = null, elHeadName = null, elHeadDot = null, elPrev = null, elCap = null, peekId = '', peekName = '', soloZ = 0;
  var devR4 = null, devMouse = null, devMon = null, busy = false, briTimer = 0, stateWatch = 0, cur = 'r4';
  var monPending = null;   /* 显示器登录要等一条输入回包 */
  var animTimer = 0, animBase = 100;   /* 呼吸 / 心跳的亮度循环 */
  var animKind = '';                   /* 记着当前档，标签页回来时接着跑 */

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Safari / Firefox / iOS 内置浏览器根本没有 WebHID：这不是「没插设备」，
     是连问都问不了，卡面得直说「不支持」，控件一起置灰 */
  function hidOk() {
    return !!(navigator.hid && navigator.hid.getDevices && navigator.hid.requestDevice);
  }

  function hex2rgb(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  /* 等分色环：光谱带用它铺 11 区，省一张手写色表 */
  function hueHex(t) {
    var h = (t % 1) * 6, i = Math.floor(h), f = h - i;
    var q = 1 - f, p = 0;
    var table = [[1, f, p], [q, 1, p], [p, 1, f], [p, q, 1], [f, p, 1], [1, p, q]];
    var c = table[i % 6];
    return '#' + c.map(function (v) {
      return ('0' + Math.round(Math.min(255, Math.max(0, v * 255))).toString(16)).slice(-2);
    }).join('');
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

  function scaleRgb(c, bri) {
    var k = Math.min(Math.max(bri, 0), 100) / 100;
    return c.map(function (v) { return Math.min(255, Math.max(0, Math.round(v * k))); });
  }

  /* 亮度按 RGB 缩放：mSingle(c, aw.bri) 同款算法 */
  function mouseColor(c, bri) {
    return mouseFrame([0x5a, 0x03, 0x01].concat(scaleRgb(c, bri)));
  }

  function mouseDual(a, b, bri) {
    return mouseFrame([0x5a, 0x03, 0x02].concat(scaleRgb(a, bri), scaleRgb(b, bri)));
  }

  function mouseSeven(list, bri) {
    var body = [0x5a, 0x03, 0x03];
    for (var i = 0; i < 7; i++) body = body.concat(scaleRgb(list[i] || list[list.length - 1], bri));
    return mouseFrame(body);
  }

  /* 模式帧：mode 9 常亮 / 3 渐变 / 1 脉冲 / 2 呼吸 / 4 光谱 / 6 烟花 / 8 旋转；tempo 1 = 中速 */
  function mouseModes(mode, color) {
    return mouseFrame([0x5a, 0x03, 0x04, mode, 0x00, color, 0x01, 0x00, 0x01]);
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

  /* ---------- 亮度动画（呼吸 / 心跳） ---------- */

  function stopAnim() {
    if (animTimer) window.clearInterval(animTimer);
    animTimer = 0;
  }

  /* 用户换到静态档 / 全灭 / 断开 / 换标签时用这个：连「回来要不要接着跑」
     的档位一起清掉，免得标签页一回来又自己呼吸。 */
  function killAnim() {
    stopAnim();
    animKind = '';
  }

  function startAnim(kind, bri) {
    stopAnim();
    animKind = kind;
    animBase = Math.max(bri, BRIGHT_MIN);
    var t0 = (window.performance && performance.now ? performance.now() : Date.now());
    animTimer = window.setInterval(function () {
      if (document.hidden || !online('r4')) { stopAnim(); return; }
      var t = ((window.performance && performance.now ? performance.now() : Date.now()) - t0) / 1000, v;
      if (kind === 'breathe') {
        v = 0.5 - 0.5 * Math.cos(t * Math.PI * 2 / 2.6);      /* 2.6s 一次完整呼吸 */
      } else {
        var ph = t % 1.6;                                      /* 1.6s 一轮双脉冲 */
        v = ph < 0.18 ? Math.sin(ph / 0.18 * Math.PI)
          : (ph > 0.4 && ph < 0.58 ? Math.sin((ph - 0.4) / 0.18 * Math.PI) : 0);
      }
      var b = Math.round(BRIGHT_MIN + (animBase - BRIGHT_MIN) * v);
      sendOut([0x1c, b, 0x01]).catch(function () { stopAnim(); });
    }, 60);
  }

  /* 标签页藏起来就停（硬件灯留着最后那帧亮度）；回来时若档位还是
     呼吸 / 心跳且键盘仍连着，接着跑，不用用户再点一次。
     只管标签页可见性 —— 窗口失焦（切到别的 App）时灯继续呼吸。 */
  if (document.addEventListener) {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopAnim(); return; }
      if (animKind && online('r4')) startAnim(animKind, animBase);
    });
  }

  /* ---------- 光效落地 ---------- */

  function r4Zones(look) {
    var out = [], n = ZONES.length;
    for (var i = 0; i < n; i++) {
      if (look.zones === 'duo') out.push(i < 5 ? '#00F0F0' : '#8B3CFF');
      else if (look.zones === 'cyber') out.push(i < 4 || i > 6 ? '#8B3CFF' : '#00F0F0');
      else if (look.zones === 'spectrum') out.push(hueHex(i / n));
      else out.push(look.base || '#00F0F0');
    }
    return out;
  }

  async function paintR4(look, bri) {
    if (look.anim) {
      /* 先铺一层底色，再让亮度自己动；不重发色帧 */
      await sessionR4(ZONES.map(function (z) { return colorFrame(z, hex2rgb(look.base)); }));
      await sendOut([0x1c, bri, 0x01]);
      startAnim(look.anim, bri);
      return;
    }
    killAnim();
    var cols = r4Zones(look);
    await sessionR4(ZONES.map(function (z, i) { return colorFrame(z, hex2rgb(cols[i])); }));
    await sendOut([0x1c, bri, 0x01]);
  }

  async function paintMouse(look, bri) {
    var frames = [];
    if (look.dual) frames.push(mouseDual(hex2rgb(look.dual[0]), hex2rgb(look.dual[1]), bri));
    else if (look.seven) frames.push(mouseSeven(AW_RAINBOW, bri));
    else frames.push(mouseColor(hex2rgb(look.fixed || look.base), bri));
    frames.push(mouseModes(look.mode, look.color));
    for (var i = 0; i < frames.length; i++) {
      await mouseSend(frames[i]);
      await sleep(MOUSE_GAP);
    }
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

  /* 三区各上各的色，亮度按 RGB 等比缩放 */
  async function paintMon(look, bri) {
    for (var i = 0; i < MON_IDS.length; i++) {
      var hex = look.zones[i] || look.zones[look.zones.length - 1];
      await monSendColor(MON_IDS[i], scaleRgb(hex2rgb(hex), bri));
    }
  }

  async function paintBlank(which) {
    if (which === 'r4') {
      stopAnim();
      var black = ZONES.map(function (z) { return colorFrame(z, [0, 0, 0]); });
      await sessionR4(black);
      await sendOut([0x1c, BRIGHT_MIN, 0x01]);
    } else if (which === 'mouse') {
      await mouseSend(mouseColor([0, 0, 0], 0));
      await sleep(MOUSE_GAP);
      await mouseSend(mouseModes(9, 1));
    } else {
      await paintMon({ zones: ['#000000', '#000000', '#000000'] }, 0);
    }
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
    /* 授权弹窗被浏览器吞掉时 requestDevice 永远不返回，状态会一直挂着「发送中…」；
       15s 还没结论就退回真实连接状态，别让人以为还在发 */
    window.clearTimeout(stateWatch);
    if (kind === 'sending' || kind === 'connecting') {
      stateWatch = window.setTimeout(function () {
        if (elState.textContent === text) idleState();
      }, 15000);
    }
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
    syncCapVis();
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
      killAnim();
      if (onConsolePage) panelRecheck();
      else idleState();
      return;
    }
    panelDev = dev;
    var which = '';
    if (dev.vendorId === R4.vid && dev.productId === R4.pid) { devR4 = dev; which = 'r4'; }
    else if (dev.vendorId === MOUSE.vid && dev.productId === MOUSE.pid) { devMouse = dev; which = 'mouse'; }
    else if (dev.vendorId === MON.vid && dev.productId === MON.pid) { wireMon(dev); devMon = dev; which = 'mon'; }
    else return;
    card.classList.add('is-live');
    setState('已连接', 'ready');
    setTab(which);
    /* 面板切到这只设备之后，把它当前的档位/亮度也搬进卡片，别让卡片还挂着上一台的脸 */
    if (typeof window.__afxPanelSync === 'function') {
      try { window.__afxPanelSync(); } catch (e) { /* 面板还没就绪 */ }
    }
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

  function fxKey(which) {
    return which === 'r4' ? 'fxR4' : which === 'mouse' ? 'fxMouse' : 'fxMon';
  }

  function lookOf(which, id) {
    var list = FX[which] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function curLook() {
    return lookOf(cur, readPrefs()[fxKey(cur)]);
  }

  /* 当前设备的「主色」：给面板的 base 键留个同步值，也让亮度走 RGB 缩放时有色可用 */
  function lookHex(look) {
    if (!look) return '#00F0F0';
    if (look.base) return look.base;
    if (look.fixed) return look.fixed;
    if (look.dual) return look.dual[0];
    if (look.zones && look.zones.length) return look.zones[0];
    return '#00F0F0';
  }

  function markFx() {
    var id = readPrefs()[fxKey(cur)] || '';
    var list = elGrid ? elGrid.querySelectorAll('.rj-aq-fx') : [];
    for (var i = 0; i < list.length; i++) {
      var on = list[i].getAttribute('data-fx') === id;
      list[i].classList.toggle('is-on', on);
      list[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  /* 按当前标签重铺光效按钮：键盘 6 个分区光效、鼠标 8 种固件灯效、显示器 6 种三区组合 */
  function renderPresets() {
    if (!elGrid) return;
    elGrid.innerHTML = '';
    var list = FX[cur] || [];
    /* 列数跟着条目数走（6 → 3 列、8 → 4 列），两行刚好铺满，不留半行空格 */
    elGrid.setAttribute('data-n', String(list.length));
    list.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'rj-aq-fx';
      b.setAttribute('data-fx', p.id);
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', '光效 ' + p.name);
      b.setAttribute('title', p.hint || p.name);
      b.style.setProperty('--rj-aq-c', p.dot || '#00F0F0');
      var dot = document.createElement('i');
      dot.className = 'rj-aq-dot';
      dot.setAttribute('aria-hidden', 'true');
      /* 胶囊里的色点直接跑效果自身的节奏：不用点下去才知道它长什么样 */
      paintDot(dot, p.dot || '#00F0F0');
      dot.style.animation = animOf(p);
      var t = document.createElement('span');
      t.className = 'rj-aq-fx-t';
      t.textContent = p.name;
      b.appendChild(dot);
      b.appendChild(t);
      if (!hidOk()) b.disabled = true;
      elGrid.appendChild(b);
    });
    markFx();
  }

  /* ---------- 折叠 + 灯带预览 ----------
   * 卡面以前一上来就铺两行胶囊（≈210px），侧栏一屏塞不进三张卡；现在默认只留
   * 「当前档」一行 + 一条 8px 灯带，点开才铺胶囊。展开状态记在 localStorage，
   * 下次进站还是你上次的姿势。
   *
   * 灯带是真实分区：键盘 11 段、显示器 3 段（Logo / 编号灯 / 电源键）、鼠标按
   * 固件七彩走 7 段。动画节奏与下发帧一致——呼吸 3s、心跳是「咚·咚——」的不是匀速、
   * 渐变/光谱靠色相旋转，烟花用不规则闪烁。它只是预览，不产生任何 HID 请求。
   */
  var OPEN_KEY = 'alienfx.aq.open';
  var ANIM = {
    breathe: 'rj-aq-bre 3s ease-in-out infinite',
    heart: 'rj-aq-heart 3s ease-in-out infinite',
    pulse: 'rj-aq-bre 1.7s ease-in-out infinite',
    flow: 'rj-aq-flow 2.6s ease-in-out infinite',
    hue: 'rj-aq-hue 4.5s linear infinite',
    flicker: 'rj-aq-flicker 1.5s steps(1,end) infinite',
    none: ''
  };
  var BAND = ['#00F0F0', '#8B3CFF'];
  /* 17 R4 的 11 区不是 11 个键：4 段键盘 + 外星人头 + 顶盖 Logo + 触控板 +
     两侧 Tron 灯条 + 屏左右缘。名字与 alienfx 面板里的 ZONES 一一对应。 */
  var MON_NAMES = ['背面 Logo', '编号灯', '电源键'];
  var ZONE_NAMES = ['键盘 · 左段', '键盘 · 中左', '键盘 · 中右', '键盘 · 右段',
                    '外星人头', '顶盖 Logo', '触控板',
                    'Tron 灯条 · 左', 'Tron 灯条 · 右', '屏左缘', '屏右缘'];

  function rgbHex(c) {
    return '#' + c.map(function (v) {
      return ('0' + Math.min(255, Math.max(0, v | 0)).toString(16)).slice(-2);
    }).join('');
  }

  /* 一枚胶囊/一颗色点的动效：按 id 认，比按 mode 数字认稳 */
  function animOf(p) {
    if (!p) return '';
    if (p.id === 'breathe') return ANIM.breathe;
    if (p.id === 'heart') return ANIM.heart;
    if (p.id === 'pulse') return ANIM.pulse;
    if (p.id === 'fire') return ANIM.flicker;
    if (p.seven) return ANIM.hue;
    if (p.zones === 'spectrum') return ANIM.hue;
    if (p.dual) return ANIM.flow;
    if (p.zones) return ANIM.flow;
    return '';
  }

  function paintDot(node, spec) {
    if (!node || !spec) return;
    var d = spec || '#00F0F0';
    if (d.indexOf('gradient') >= 0) {
      node.style.background = d;
      node.style.backgroundColor = '';
    } else {
      node.style.background = '';
      node.style.backgroundColor = d;
    }
  }

  function lookNow() {
    /* 面板设了一档卡片里没有的光效时，extLook 临时顶上来；卡片自己一点就作废 */
    if (extLook) return extLook;
    return curLook() || (FX[cur] || [])[0] || null;
  }

  /* 当前档写回头部：名字 + 那颗会动的色点 */
  function updateHead() {
    if (!elHead) return;
    var look = lookNow();
    var p = readPrefs();
    var dark = p && p.base === '#000000' && !curLook();
    if (elHeadName) elHeadName.textContent = dark ? '全灭' : (look ? look.name : '未选');
    if (elHeadDot) {
      if (dark) {
        elHeadDot.style.background = '';
        elHeadDot.style.backgroundColor = '#2a2a38';
        elHeadDot.style.animation = '';
      } else if (look) {
        paintDot(elHeadDot, look.dot);
        elHeadDot.style.animation = animOf(look);
      }
    }
    elHead.setAttribute('aria-expanded', card && card.classList.contains('is-open') ? 'true' : 'false');
  }

  /* 灯带配色：完全按 look 的分区定义铺，跟下发给硬件的颜色一致 */
  function prevColors(look) {
    var out = [], i;
    if (cur === 'r4') {
      var z = look && look.zones;
      var base = lookHex(look);
      /* 面板设的分区配色（卡片里没有这一档）原样铺出来，别用基色糊一片 */
      if (look && look.cols && look.cols.length === 11) return look.cols.slice();
      if (z === 'spectrum') {
        for (i = 0; i < 11; i++) out.push(hueHex(i / 11));
      } else if (z === 'duo') {
        for (i = 0; i < 11; i++) out.push(i < 5 ? BAND[0] : BAND[1]);
      } else if (z === 'cyber') {
        for (i = 0; i < 11; i++) out.push(i < 4 ? BAND[1] : i < 8 ? BAND[0] : BAND[1]);
      } else {
        for (i = 0; i < 11; i++) out.push(base);
      }
      return out;
    }
    if (cur === 'mon') {
      var zs = (look && look.zones) || [];
      for (i = 0; i < 3; i++) out.push(zs[i] || lookHex(look));
      return out;
    }
    /* 鼠标：七彩走 7 段，双色走 7 段过渡，单色就一整条 */
    if (look && look.seven) return AW_RAINBOW.map(rgbHex);
    if (look && look.dual) {
      var a = look.dual[0], b = look.dual[1];
      for (i = 0; i < 7; i++) out.push(i < 4 ? a : b);
      return out;
    }
    out.push(lookHex(look));
    return out;
  }

  function prevAnim(look) {
    if (!look) return 'none';
    if (look.seven) return 'hue';
    if (cur === 'r4') {
      if (look.anim === 'breathe') return 'breathe';
      if (look.anim === 'heart') return 'heart';
      if (look.zones === 'spectrum') return 'hue';
      if (look.zones === 'duo' || look.zones === 'cyber') return 'flow';
      return 'none';
    }
    if (cur === 'mouse') {
      if (look.id === 'pulse') return 'pulse';
      if (look.id === 'breath') return 'breathe';
      if (look.id === 'fire') return 'flicker';
      if (look.dual) return 'flow';
      return 'none';
    }
    return 'flow';
  }

  function renderPrev() {
    if (!elPrev) return;
    paintPrev(lookNow());
  }

  /* 只重画灯带/示意，不碰状态：悬停预览时借它把某一档先演一遍 */
  function paintPrev(look) {
    var cols = prevColors(look);
    /* 收起时是 8px 灯带（扫一眼现在什么光），展开时换成机位示意：
       键区、人头、触控板、两侧灯条、屏缘各在自己的位置亮，11 段平铺会讲错位置；
       显示器则画一块屏背，三个区各就各位 */
    var map = cur === 'r4' && !!card && card.classList.contains('is-open');
    var monMap = cur === 'mon' && !!card && card.classList.contains('is-open');
    if (monMap) map = true;
    elPrev.classList.toggle('rj-aq-prev--map', map);
    elPrev.classList.toggle('rj-aq-prev--mon', monMap);
    /* 单区试灯：只留点中的那块，其余全黑（预览时不受它影响，先看整档） */
    var solo = soloZ && map && !peekId;
    if (solo) {
      for (var j = 0; j < cols.length; j++) if (j !== soloZ - 1) cols[j] = '#000000';
    }
    var names = cur === 'r4' ? ZONE_NAMES : cur === 'mon' ? MON_NAMES : null;
    var html = '';
    for (var i = 0; i < cols.length; i++) {
      /* 鼠标那 7 段只知道是七组灯，协议里没有区名，就不编名字 */
      var nm = names && names[i] ? ' title="' + names[i] + '"' : '';
      var cls = solo && i === soloZ - 1 ? ' class="is-solo"' : '';
      html += '<i' + cls + ' style="--c:' + cols[i] + ';--i:' + i + '" data-z="' + (i + 1) + '"' + nm + '></i>';
    }
    /* 一道扫光横着掠过示意：光走到哪块，哪块就亮一下，不做整条一起呼吸 */
    if (map) html += '<span class="rj-aq-sweep" aria-hidden="true"></span>';
    elPrev.innerHTML = html;
    elPrev.setAttribute('data-anim', prevAnim(look));
    elPrev.style.setProperty('--rj-aq-bri', String(curBri() / 100));
    if (card && card.classList.contains('is-open')) setCap(peekName || (solo ? soloCap() : ''));
  }

  /* 悬停某个光效胶囊：先把那一档在灯带上演一遍，不用点下去才知道长什么样 */
  function lookById(id) {
    var list = FX[cur] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function peek(id) {
    var look = id && lookById(id);
    var act = curLook();
    if (!look || (act && act.id === id)) {
      if (!peekId) return;
      peekId = ''; peekName = '';
      renderPrev();
      return;
    }
    peekId = id;
    peekName = '预览 · ' + look.name;
    paintPrev(look);
  }

  /* 图例行：平时显示「档名 · N 区」，指到某块就换成区名。
     不用浮标是因为它必然压在标签栏或预设上，来回闪更乱 */
  function capEl() {
    if (!elCap) {
      elCap = document.createElement('div');
      elCap.className = 'rj-aq-zcap';
      if (elPrev && elPrev.parentNode) elPrev.parentNode.insertBefore(elCap, elPrev.nextSibling);
    }
    return elCap;
  }

  function capDefault() {
    var look = lookNow();
    var n = prevColors(look).length;
    var unit = cur === 'mouse' ? ' 段' : ' 区';
    return (look ? look.name : '未选') + ' · ' + n + unit;
  }

  function setCap(text) {
    var e = capEl();
    e.textContent = text || capDefault();
    e.classList.toggle('is-hot', !!text);
    syncCapVis();
  }

  /* 没连上就没有实时状态可报：整行收起，连上了再出来 */
  function syncCapVis() {
    if (!elCap) return;
    var on = online(cur);
    elCap.style.display = on ? '' : 'none';
    /* 图例收走后示意图和预设会贴在一起，补一口气再走 */
    if (elPrev) elPrev.style.marginBottom = on ? '' : '18px';
  }

  function zoneName(z) {
    var names = cur === 'r4' ? ZONE_NAMES : cur === 'mon' ? MON_NAMES : null;
    return (names && names[z - 1]) || ('区 ' + z);
  }

  function soloCap() {
    return '单区 · ' + zoneName(soloZ) + ' · 再点复原';
  }

  /* 只给一块发色，其余压黑：拿来看看「这一块到底在哪亮」 */
  function applySolo() {
    var look = lookNow();
    if (!look) return;
    var which = cur, z = soloZ, bri = curBri();
    run(async function () {
      setState('发送中…', 'sending');
      await openDevice(which);
      if (which === 'r4') {
        var cols = r4Zones(look), frames = [];
        for (var i = 0; i < ZONES.length; i++) {
          frames.push(colorFrame(ZONES[i], hex2rgb(i === z - 1 ? cols[i] : '#000000')));
        }
        killAnim();
        await sessionR4(frames);
        await sendOut([0x1c, bri, 0x01]);
      } else {
        var mc = prevColors(look);
        await paintMon({ zones: mc.map(function (c, k) { return k === z - 1 ? c : '#000000'; }) }, bri);
      }
      setState('单区 · ' + zoneName(z), 'ready');
      renderPrev();
    });
  }

  function setOpen(open, persist) {
    if (!card) return;
    card.classList.toggle('is-open', !!open);
    if (!open) soloZ = 0;
    if (elHead) elHead.setAttribute('aria-expanded', open ? 'true' : 'false');
    renderPrev(); /* 展开换机位示意、收起回灯带，两边都由它重画 */
    if (persist) { try { localStorage.setItem(OPEN_KEY, open ? '1' : '0'); } catch (e) { /* 隐私模式 */ } }
  }

  function readOpen() {
    try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (e) { return false; }
  }

  function setTab(which) {
    soloZ = 0;
    if (!mirroring) extLook = null;   /* 自己换标签：面板那档的临时名作废 */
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
    if (cur !== 'r4') killAnim();
    renderPresets();
    restore();
    updateHead();
    renderPrev();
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

  /* 点一枚光效：连上就下发，没连就先授权；动画类会在这里起步 */
  function holdPanel() {
    /* 灯控台页：面板和卡片共用同一只接口，发包前先停掉面板的动画循环 */
    if (onConsolePage && typeof window.__afxPanelHold === 'function') window.__afxPanelHold();
  }

  /* ---------- 面板 ⇄ 卡片 实时同步 ----------
     谁动谁发帧，另一边只跟显示。卡片这边两件事：
     ① 点完光效 → panelStFor() 把档位翻译成面板的档位/配色，__afxPanelMirror 只改显示；
     ② 面板动了 → __afxQuickMirror 把高亮、档名、亮度搬回来，一帧都不重发。 */
  var extLook = null, mirroring = false;

  function upHex(h) { return typeof h === 'string' ? h.toUpperCase() : h; }

  /// 面板那一侧的状态落回卡片哪一档：鼠标按 EffectID，键盘先比 11 色再比模式名，显示器比三区色
  function presetByPanel(st) {
    var list = FX[st.kind] || [], i;
    if (st.kind === 'mouse') {
      for (i = 0; i < list.length; i++) if (list[i].awid && list[i].awid === st.effect) return list[i];
      return null;
    }
    if (st.kind === 'mon') {
      if (!st.mon || st.mon.length !== 3) return null;
      var want = st.mon.map(upHex).join(',');
      for (i = 0; i < list.length; i++) {
        if (list[i].zones && list[i].zones.map(upHex).join(',') === want) return list[i];
      }
      return null;
    }
    /* 键盘：卡片发过的分区配色面板会原样存着，先按颜色认（双区/赛博都认得回来），
       认不出再退回模式名，最后按基色 */
    if (st.cols && st.cols.length === 11) {
      var want2 = st.cols.map(upHex).join(',');
      for (i = 0; i < list.length; i++) {
        if (prevColors(list[i]).map(upHex).join(',') === want2) return list[i];
      }
    }
    for (i = 0; i < list.length; i++) if (list[i].pmode && list[i].pmode === st.mode) return list[i];
    return null;
  }

  /// 卡片这一档翻译成面板能直接套的显示状态
  function panelStFor(look) {
    var hex = lookHex(look), bri = curBri();
    if (cur === 'mouse') {
      var c1 = hex2rgb(look.fixed || look.base || (look.dual && look.dual[0]) || '#00F0F0');
      return { kind: 'mouse', effect: look.awid, base: hex, aw1: c1, label: look.name,
               aw2: look.dual ? hex2rgb(look.dual[1]) : c1, bright: bri };
    }
    if (cur === 'mon') {
      return { kind: 'mon', mon: (look.zones || [hex, hex, hex]).slice(), base: hex, label: look.name, bright: bri };
    }
    return { kind: 'r4', mode: look.pmode || 'static', cols: prevColors(look), base: hex, label: look.name, bright: bri };
  }

  function mirrorToPanel(look) {
    if (!onConsolePage || !look) return;
    if (typeof window.__afxPanelMirror !== 'function') return;
    try { window.__afxPanelMirror(panelStFor(look)); } catch (e) { /* 面板没装好就跳过 */ }
  }

  function mirrorOff() {
    if (!onConsolePage || typeof window.__afxPanelMirror !== 'function') return;
    var st = { kind: cur, mode: 'off', base: '#000000', cols: [] };
    if (cur === 'mon') st.mon = ['#000000', '#000000', '#000000'];
    try { window.__afxPanelMirror(st); } catch (e) { /* 同上 */ }
  }

  /* 面板档位名：卡片头部如实写「面板 · 波动」，不硬塞一个相近的胶囊名 */
  var MODE_CN = { static: '常亮', breathe: '呼吸', heartbeat: '心跳', rainbow: '光谱',
                  wave: '波动', cyber: '赛博', off: '全灭' };

  /// 面板动过之后把显示搬回来：只改高亮 / 档名 / 亮度，不重发一帧
  window.__afxQuickMirror = function (st) {
    if (!card || !st || !st.kind || !FX[st.kind] || mirroring) return;
    mirroring = true;
    try {
      var kind = st.kind;
      var hit = presetByPanel(st);
      var briKey = kind === 'r4' ? 'bright' : kind === 'mouse' ? 'brightMouse' : 'brightMon';
      var bv = typeof st.bright === 'number' ? Math.max(minBri(kind), Math.min(100, Math.round(st.bright))) : null;
      var hex = hexOk(st.base);
      var patch = {};
      patch[fxKey(kind)] = hit ? hit.id : '';
      if (bv !== null) patch[briKey] = bv;
      if (hex) patch.base = hex;
      savePrefs(patch);
      if (kind !== cur) setTab(kind);
      else markFx();
      if (!hit) {
        var nm = kind === 'r4' ? (MODE_CN[st.mode] || st.mode || '自定义')
               : kind === 'mon' ? '三区自定义' : ('Effect ' + st.effect);
        extLook = { id: '__ext', name: '面板 · ' + nm, dot: hex || '#00F0F0', base: hex || '#00F0F0',
                    cols: st.cols && st.cols.length === 11 ? st.cols.slice() : null };
      } else {
        extLook = null;
      }
      updateHead();
      renderPrev();
      if (bv !== null && elBri) {
        elBri.value = String(bv);
        if (elVal) elVal.textContent = bv + '%';
        if (elPrev) elPrev.style.setProperty('--rj-aq-bri', String(bv / 100));
      }
    } finally { mirroring = false; }
  };

  function applyLook(look) {
    if (!look) return;
    var bri = curBri();
    extLook = null;
    holdPanel();
    var which = cur;
    run(async function () {
      setState('发送中…', 'sending');
      await openDevice(which);
      if (which === 'r4') await paintR4(look, bri);
      else if (which === 'mouse') await paintMouse(look, bri);
      else await paintMon(look, bri);
      setState('已连接', 'ready');
      mirrorToPanel(look);
      updateHead();
      renderPrev();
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
    elHead = document.getElementById('rjAqFxHead');
    elHeadName = document.getElementById('rjAqFxName');
    elHeadDot = document.getElementById('rjAqFxDot');
    elPrev = document.getElementById('rjAqPrev');

    setOpen(readOpen(), false);
    if (elPrev) {
      /* 悬停聚焦：11 块挨得近，指到哪块其余压暗，位置就不会认错；
         区名用自己画的浮标跟手显示，不等原生 tooltip 那一秒 */
      elPrev.addEventListener('pointerover', function (e) {
        var t = e.target;
        if (!t || t.tagName !== 'I') return;
        t.classList.add('is-hot');
        var hz = parseInt(t.getAttribute('data-z'), 10) || 0;
        setCap(hz && hz === soloZ ? soloCap() : t.title);
      });
      elPrev.addEventListener('pointerout', function (e) {
        var t = e.target;
        if (t && t.tagName === 'I') t.classList.remove('is-hot');
        setCap('');
      });
      /* 展开时点一块 = 只让这一块亮（再点同一块复原）；鼠标 7 段没有区名也不分区，不开放 */
      elPrev.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || t.tagName !== 'I' || !card || !card.classList.contains('is-open')) return;
        if (cur === 'mouse') return;
        var z = parseInt(t.getAttribute('data-z'), 10) || 0;
        if (!z) return;
        if (soloZ === z) {
          /* 先让卡面复原，再下发整档；没插设备也不会停在单区画面上 */
          soloZ = 0;
          renderPrev();
          applyLook(lookNow());
          return;
        }
        soloZ = z;
        renderPrev();
        applySolo();
      });
    }
    if (elHead) {
      elHead.addEventListener('click', function () {
        setOpen(!card.classList.contains('is-open'), true);
        updateHead();
      });
    }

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
          killAnim();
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
        var btn = ev.target.closest ? ev.target.closest('.rj-aq-fx') : null;
        if (!btn || btn.disabled) return;
        var look = lookOf(cur, btn.getAttribute('data-fx'));
        if (!look) return;
        var patch = { base: lookHex(look) };
        patch[fxKey(cur)] = look.id;
        savePrefs(patch);
        markFx();
        /* 先让卡面认账：这颗胶囊、名字、灯带都立刻换成新档，
           硬件那边授权失败或没插设备也不影响「我选了什么」的反馈 */
        peekId = '';
        peekName = '';
        soloZ = 0;
        updateHead();
        renderPrev();
        applyLook(look);
      });
      /* 悬停先把这一档演一遍，移开再退回当前档 */
      elGrid.addEventListener('pointerover', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('.rj-aq-fx') : null;
        if (!btn || btn.disabled) return;
        peek(btn.getAttribute('data-fx'));
      });
      elGrid.addEventListener('pointerout', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('.rj-aq-fx') : null;
        if (!btn) return;
        if (ev.relatedTarget && btn.contains(ev.relatedTarget)) return;
        peek('');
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
          killAnim();
          var painted = false;
          if (online('r4')) { await paintBlank('r4'); painted = true; }
          if (online('mouse')) { await paintBlank('mouse'); painted = true; }
          if (online('mon')) { await paintBlank('mon'); painted = true; }
          if (!painted) {
            await openDevice(cur);
            await paintBlank(cur);
          }
          savePrefs({ base: '#000000' });
          var p = {};
          p[fxKey('r4')] = ''; p[fxKey('mouse')] = ''; p[fxKey('mon')] = '';
          savePrefs(p);
          markFx();
          setState('已连接', 'ready');
          extLook = null;
          mirrorOff();
          updateHead();
          renderPrev();
          flashOff();
        });
      });
    }

    elBri.addEventListener('input', function () {
      var v = curBri();
      var which = cur;
      elVal.textContent = v + '%';
      if (elPrev) elPrev.style.setProperty('--rj-aq-bri', String(v / 100));
      savePrefs(which === 'r4' ? { bright: v } : which === 'mouse' ? { brightMouse: v } : { brightMon: v });
      window.clearTimeout(briTimer);
      briTimer = window.setTimeout(function () {
        if (!online(which)) return;
        holdPanel();
        var look = lookOf(which, readPrefs()[fxKey(which)]);
        run(async function () {
          setState('发送中…', 'sending');
          if (which === 'r4') {
            if (look && look.anim) {
              startAnim(look.anim, v);
              setState('已连接', 'ready');
              if (look) mirrorToPanel(look);
              return;
            }
            await sendOut([0x1c, v, 0x01]);
          } else if (which === 'mouse') {
            look = look || FX.mouse[2];
            await paintMouse(look, v);
          } else {
            look = look || FX.mon[0];
            await paintMon(look, v);
          }
          setState('已连接', 'ready');
          if (look) mirrorToPanel(look);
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
        var look = lookOf(which, readPrefs()[fxKey(which)]);
        if (which === 'r4') {
          if (look) await paintR4(look, curBri());
          else await sendOut([0x1c, curBri(), 0x01]);
        } else if (which === 'mouse') await paintMouse(look || FX.mouse[2], curBri());
        else await paintMon(look || FX.mon[0], curBri());
        setState('已连接', 'ready');
        if (look) mirrorToPanel(look);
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
    var p = readPrefs();
    /* 没选过就清空选中态：与其瞎猜一个「当前光效」，不如什么都不标 */
    markFx();
    var bv = cur === 'r4' ? p.bright : cur === 'mouse' ? p.brightMouse : p.brightMon;
    var lo = minBri(cur);
    var v = typeof bv === 'number' ? Math.max(lo, Math.min(100, bv)) : 100;
    if (elBri) elBri.value = String(v);
    if (elVal) elVal.textContent = v + '%';
    /* 灯控台页的角标是「本页已开」，不能被这里的未连接态盖掉；
       没有 WebHID 的浏览器也别把「不支持」盖成「未连接」 */
    if (!card.classList.contains('is-nohid') && !card.classList.contains('is-console') &&
        !online('r4') && !online('mouse') && !online('mon')) setState('未连接', 'idle');
    updateHead();
    renderPrev();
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
