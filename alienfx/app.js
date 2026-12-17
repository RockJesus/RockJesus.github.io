/* AWCC 灯控台 · WebHID 直连（Alienware 全系，按 AlienFX-SDK 分族）
 * APIv3 12B（17 R4）：Output Report 0x02，AWCC 写会话协议（USBPcap 实抓）
 * APIv2 9B / APIv4 34B / APIv5 64B Feature / APIv6 65B / APIv7 65B / APIv8 65B：命令字、report id、校验掩码取自 T-Troll/alien-tools 的 AlienRGB-SDK
 * AW558 0x5A 族（04CA:00A5）：64B 帧，取自 AlienMAC FXMouseCodec（实机验收）
 * AW3423DWF（187C:100E）：APIv9 192B output + 登录握手（OpenRGB 实现）
 */
(function () {
  'use strict';

  /* 同一页只跑一次：pjax 重进或脚本被重复引入时，直接退出，避免灯效按钮 / DPI 格被追加两遍 */
  if (window.__afxConsoleBooted) return;
  window.__afxConsoleBooted = true;

  var VID = 0x187c;
  var PID_R4 = 0x0530;
  var REPORT_ID = 0x02;
  var DATA_ID = 0x01;

  var AW_VID = 0x04ca, AW_PID = 0x00a5;   // AW558
  var MON_PID = 0x100e;                   // AW3423DWF

  /* Alienware 体系出现的厂商 ID：187C 本体、04F2 键鼠（Chicony）、04CA 鼠标（Lite-On）、
   * 0424 Microchip（APIv6 65B 外设）、0461 Primax（APIv7 65B 鼠标）、413C/0D62 兜底 */
  var AW_VIDS = [0x187c, 0x04f2, 0x04ca, 0x0424, 0x0461, 0x413c, 0x0d62];

  /* 设备档案：VID/PID → 展示名 + 协议族 + 验证状态
   * 187C:0550 是「整机灯控控制器」，但被十几款机器共用（m15R1 / m15R3R4 / m17R2R3R4 / Area-51m R1 R2 /
   * Aurora R12–R16 / Dell G5 G7 / x15 x17）。单看这一个 VID:PID 认不出型号，所以这里标 family:true，
   * 展示名交给 resolveModel() 按「实际在线的控制器集合」判定，而不是第一条命中。 */
  var PROFILES = [
    { vid: 0x187c, pid: 0x0530, name: 'Alienware 17 R4', kind: 'builtin',  tag: '17 R4', state: '实抓' },
    { vid: 0x187c, pid: 0x100e, name: 'Alienware AW3423DWF 显示器', kind: 'monitor', tag: '显示器', state: '开源' },
    { vid: 0x187c, pid: 0x0550, name: 'Alienware / Dell 整机灯控控制器', kind: 'legacy34', tag: '0550 族', state: '待验', family: true },
    { vid: 0x187c, pid: 0x0551, name: 'Dell G 系列 LED 控制器', kind: 'legacy34', tag: 'G 系列', state: '开源' },
    { vid: 0x04ca, pid: 0x00a5, name: 'Alienware AW558 鼠标', kind: 'mouse5a', tag: 'AW558', state: '实机' },
    { vid: 0x04f2, pid: 0x1830, name: 'Alienware AW510K 键盘', kind: 'peri65', tag: 'AW510K', state: '开源' },
    { vid: 0x04f2, pid: 0x1968, name: 'Alienware AW410K 键盘', kind: 'peri65', tag: 'AW410K', state: '开源' },
    /* 0D62（Darfon）逐键 RGB 键盘：多款机型各带一只，键位表随机型不同。
     * 以前只在 detectKind 里按 VID 兜到 APIv5，档案里没有条目 —— 面板上显示成「HID 设备 · 协议未识别」。 */
    { vid: 0x0d62, pid: 0x1a1c, name: 'Alienware 逐键 RGB 键盘（ACL）', kind: 'v5', tag: 'ACL KB', state: '待验' },
    { vid: 0x0d62, pid: 0x0a1c, name: 'Alienware m15R3/R4 逐键键盘', kind: 'v5', tag: 'm15R3/4 KB', state: '待验' },
    { vid: 0x0d62, pid: 0x2a1c, name: 'Alienware Area-51m R1 逐键键盘', kind: 'v5', tag: 'A51mR1 KB', state: '待验' },
    { vid: 0x0d62, pid: 0xcabc, name: 'Dell G 系列逐键键盘', kind: 'v5', tag: 'Dell G KB', state: '待验' },
    { vid: 0x0d62, pid: 0xdabc, name: 'Alienware 逐键键盘（DABC）', kind: 'v5', tag: 'ACL KB', state: '待验' },
    { vid: 0x0d62, pid: 0x3740, name: 'Alienware 逐键键盘（3740）', kind: 'v5', tag: 'ACL KB', state: '待验' }
  ];

  function profileOf(d) {
    for (var i = 0; i < PROFILES.length; i++) {
      if (PROFILES[i].vid === d.vendorId && PROFILES[i].pid === d.productId) return PROFILES[i];
    }
    return null;
  }

  /* 型号族：一项 = 一组「必须同时在线」的控制器。命中控制器多的胜出，同分取表内靠前的。
   * 顺序即优先级 —— 110 区的 Area-51m R2 必须排在「0550 单控制器」前面，
   * 否则会重演 AlienMAC 里 DeviceReportService 的 first-match 误判（把 A51m R2 报成 m15R1）。
   * 数据源：AlienMAC Resources/ModelCatalog.json + awcc-generation-models.json（A51MR2 与 m17R3/R4 合并一条表）。 */
  var FAMILIES = [
    { id: 'A51MR2', name: 'Alienware Area-51m R2 / m17R3 / m17R4', tag: 'A51mR2 · 110区',
      need: [[0x187c, 0x0550], [0x0d62, 0x1a1c]],
      note: 'AWCC 6 把这三款合并成一条 110 灯区表：机身控制器只认 4 盏（StadiumT / StadiumB / Power / Alienhead），逐键在 0D62:1A1C 上。' },
    { id: 'M15R3', name: 'Alienware m15R3 / m15R4', tag: 'm15R3/4 · 87区',
      need: [[0x187c, 0x0550], [0x0d62, 0x0a1c]], note: '' },
    { id: 'A51MR1', name: 'Alienware Area-51m R1', tag: 'A51mR1',
      need: [[0x187c, 0x0550], [0x0d62, 0x2a1c]], note: '' },
    { id: 'KBCABC', name: 'Dell G5 / G7（逐键键盘）', tag: 'Dell G · 逐键',
      need: [[0x187c, 0x0550], [0x0d62, 0xcabc]], note: '' },
    { id: 'ONLY550', name: '187C:0550 单控制器机型（m15R1 / m17R2 / Aurora R12–R16 / Dell G）', tag: '0550 单控',
      need: [[0x187c, 0x0550]],
      note: '这几款的 0550 控制器共用同一 VID:PID，没有伴随控制器可区分，只能按灯区回读数认（8 区 = m15R1 一族）。' }
  ];

  function onlineKeys(extraPairs) {
    var set = {};
    for (var i = 0; i < devs.length; i++) set[devs[i].vendorId + ':' + devs[i].pid] = true;
    if (extraPairs) for (var k = 0; k < extraPairs.length; k++) set[extraPairs[k][0] + ':' + extraPairs[k][1]] = true;
    return set;
  }

  /// 按在线控制器集合认机型：全是「必须项命中」才算候选，命中条数多者优先
  /// extraPairs 传还没进 devs 的 VID/PID 对（正在注册的那只），不该因此漏判
  function resolveModel(extraPairs) {
    var have = onlineKeys(extraPairs), best = null, bestHit = 0;
    for (var i = 0; i < FAMILIES.length; i++) {
      var f = FAMILIES[i], hit = 0;
      for (var j = 0; j < f.need.length; j++) if (have[f.need[j][0] + ':' + f.need[j][1]]) hit++;
      if (hit === f.need.length && hit > bestHit) { best = f; bestHit = hit; }
    }
    return best;
  }

  var KIND = { BUILTIN: 'builtin', V2: 'v2', MOUSE5A: 'mouse5a', PERI65: 'peri65', LEGACY34: 'legacy34', V5: 'v5', V6: 'v6', V7: 'v7', MONITOR: 'monitor', UNKNOWN: 'unknown' };
  var KIND_LABEL = {
    builtin: 'APIv3 · 12B Output',
    v2: 'APIv2 · 9B Output',
    mouse5a: '0x5A 鼠标族',
    peri65: 'APIv8 · 65B Report',
    legacy34: 'APIv4 · 34B Feature',
    v5: 'APIv5 · 64B Feature（Darfon）',
    v6: 'APIv6 · 65B Interrupt（显示器 / 187C 65B）',
    v7: 'APIv7 · 65B Interrupt（AW610M 鼠标）',
    monitor: 'APIv9 · 192B 登录握手（AW3423DWF）',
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
    { chain: 12, mask: 0x002000, name: 'LCD · 右缘' }
  ];

  /// 第 12 区候选：AWCC 自己的 device-init 里确实出现过 chain 1 · mask 0x000100（颜色 0000F0 / FF9900），
  /// 而我方 11 区表里没有这一位；同一 mask 空间里 AWCC 还发过 chain 2 · 0x0FFEFF（除 bit8 外全灭）做清场，
  /// 说明 bit8 是一个能单独控制的真实地址。它到底是 1×5 宏键还是别的灯，机器侧看不出来，只能点给人眼看。
  /// 2026-12-08 在 17 R4 上实测：chain 1 · 0x000100 发绿、chain 13 · 0x0F0210 发蓝，宏键与电源键均无变化。
  /// 与 AlienMAC 的结论一致——宏键 brightnessOnly（只吃亮度），电源键由 0x08 电源状态块驱动（蓝=电池、橙=外接电源），
  /// 两者都不接受实时设色。故 bit8 对 17 R4 的灯效无作用，默认不并入表。
  /// 默认不并入灯区表；用户在页面上记下后才在下次加载时启用（localStorage，跨机不跟随）。
  var Z12 = { chain: 1, mask: 0x000100, name: '第 12 区（候选）' };
  var Z12_KEY = 'alienfx.z12.v1';
  function z12Wanted() { try { return localStorage.getItem(Z12_KEY) === '1'; } catch (e) { return false; } }
  if (z12Wanted()) ZONES.push(Z12);

  /* 基色快捷块：原来是柔和中间色（点下去灯上偏白、饱和度不够），换成彩虹七色全饱和版本 */
  var SWATCHES = ['#ff0000', '#ff8000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#8000ff'];
  var SWATCH_NAMES = ['红', '橙', '黄', '绿', '青', '蓝', '紫'];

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

  /* ---------- 34B（APIv4）灯区：数不是常数，按设备回读走 ----------
   * 以前这里只有一个 8 —— 任何 0550 机器都按索引 0–7 发。可 0550 是十几款共用的控制器：
   * m15R1 是 8 区，Area-51m R2 的机身只有 4 盏（AWCC 6 表里的 StadiumT / StadiumB / Power / Alienhead）。
   * legProbe() 的 0x20/0x02 本来就回读 zones，现在把它回填进 pz.count，不再硬编码。 */
  var LEG_MAX_ZONES = 26;   // 0x27 直色帧：索引区 b[7..32]，一帧最多 26 个索引
  var LEG4_NAMES = ['StadiumT · 上圈', 'StadiumB · 下圈', 'Power · 电源键', 'Alienhead · 外星人头'];
  var legZoneNames = null;  // 回读 zones=4 时才用 AWCC 的 4 盏名字，其它数量一律「区域 N」

  /// 回读到的灯区数落到 pz：夹到 1..26，同步 pz.on 长度，4 区时换成 AWCC 的灯名
  function applyLegZones(n) {
    n = parseInt(n, 10);
    if (!(n > 0)) return false;
    var capped = n > LEG_MAX_ZONES ? LEG_MAX_ZONES : n;
    pz.count = capped;
    while (pz.on.length < capped) pz.on.push(true);
    if (pz.on.length > capped) pz.on.length = capped;
    legZoneNames = (capped === 4) ? LEG4_NAMES.slice() : null;
    if (capped !== n) log('设备报 ' + n + ' 个灯区，34B 一帧只带得下 ' + LEG_MAX_ZONES + ' 个索引，按前 ' + LEG_MAX_ZONES + ' 个发', 'dim');
    return true;
  }

  /* pz.count 在多个族里共用（9B 最多 8、65B 最多 12 或 4）。34B 回读会把 4 区的机器压到 4，
   * 切到别的族必须复位，否则 9B/65B 会跟着少发。 */
  var PZ_DEFAULT = { v2: 8, v5: 8, v6: 12, v7: 4, legacy34: 8 };
  function resetPz(kind) {
    var n = PZ_DEFAULT[kind] || 8;
    pz.count = n;
    pz.on = [];
    for (var i = 0; i < n; i++) pz.on.push(true);
    if (kind !== KIND.LEGACY34) legZoneNames = null;
  }
  var pendingInput = null;   // 显示器登录要等一条输入回包

  var $ = function (id) { return document.getElementById(id); };
  var elDot = $('dot'), elStatus = $('statusText'), elMeta = $('deviceMeta');
  var elProg = $('prog'), elProgBar = elProg.firstElementChild;
  var elLog = $('log'), elZones = $('zones'), elHint = $('hintSend');
  var elZDetail = $('zdetail');
  var elPanel = $('devList'), elWarn = $('warnTip'), elProbe = $('probeOut');
  var elZoneTitle = $('zoneTitle');

  /* ---------- 偏好持久化：模式 / 基色 / 亮度 / 节奏 / 帧间隔 / 灯区，存在浏览器本地 ---------- */
  var PREFS_KEY = 'alienfx.prefs.v1';
  /// 当前配置对象：localStorage、剪贴板导出、框内导入三处共用同一份结构，避免字段漂移
  function prefsObj() {
    return {
      mode: mode,
      base: rgb2hex(baseRgb),
      bright: parseInt($('brightness').value, 10) || 100,
      gap: parseInt($('gap').value, 10) || 0,
      tempo: builtinTempo,
      zones: state.on.slice(),
      guard: guardOn ? 1 : 0
    };
  }
  function savePrefs() {
    /* 合并写：这份 pref 里还有侧栏卡片自己的字段（fxR4/fxMouse/fxMon/brightMouse…），
       整包覆盖会把「卡片选了哪档光效」抹掉，面板一存盘卡片就回默认档 */
    try {
      var p = prefsObj();
      try {
        var old = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {};
        for (var k in old) {
          if (Object.prototype.hasOwnProperty.call(old, k) &&
              !Object.prototype.hasOwnProperty.call(p, k)) p[k] = old[k];
        }
      } catch (e2) { /* 旧值坏了就当没有 */ }
      localStorage.setItem(PREFS_KEY, JSON.stringify(p));
    } catch (e) { /* 无痕模式 localStorage 可能不可写，忽略即可 */ }
  }

  /// 把一份配置对象套到界面上，返回生效摘要；applyPrefs（本地）与「从框内导入」（跨机）共用
  function applyPrefsObj(p) {
    if (!p || typeof p !== 'object') return null;
    var got = [];
    if (typeof p.base === 'string' && /^#[0-9a-f]{6}$/i.test(p.base)) {
      baseRgb = hex2rgb(p.base);
      $('picker').value = p.base.toLowerCase();
      got.push('基色 ' + p.base.toLowerCase());
    }
    if (typeof p.bright === 'number') {
      var bv = Math.max(BRIGHT_MIN, Math.min(100, p.bright));
      $('brightness').value = String(bv);
      $('brightVal').textContent = bv + '%';
      got.push('亮度 ' + bv + '%');
    }
    if (typeof p.gap === 'number') {
      $('gap').value = String(p.gap);
      $('gapVal').textContent = p.gap + 'ms';
      got.push('帧间隔 ' + p.gap + 'ms');
    }
    if (typeof p.tempo === 'number' && $('btempo').querySelector('option[value="' + p.tempo + '"]')) {
      builtinTempo = p.tempo;
      $('btempo').value = String(p.tempo);
      $('btempoVal').textContent = builtinTempo + ' ms';
      got.push('节奏 ' + builtinTempo + 'ms');
    }
    if (p.guard === 0 || p.guard === 1) {
      guardOn = !!p.guard;
      if ($('guardToggle')) $('guardToggle').checked = guardOn;
      got.push(guardOn ? '守护开' : '守护关');
    }
    if (p.mode && document.querySelector('#modes button[data-mode="' + p.mode + '"]')) {
      mode = p.mode;
      document.querySelectorAll('#modes button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false');
      });
      got.push(mode);
    }
    // 灯区数组长度必须与当前 ZONES 一致，否则旧配置会逐位错配（以后增删灯区时靠这条兜住）
    if (Array.isArray(p.zones)) {
      if (p.zones.length === ZONES.length) {
        for (var i = 0; i < ZONES.length; i++) if (typeof p.zones[i] === 'boolean') state.on[i] = p.zones[i];
        got.push('灯区 ' + p.zones.filter(function (v) { return v === true; }).length + '/' + ZONES.length);
      } else {
        for (var k = 0; k < ZONES.length; k++) state.on[k] = true;
        got.push('灯区位数 ' + p.zones.length + '≠' + ZONES.length + '（已按全开处理）');
      }
    }
    return got.length ? got.join(' · ') : '';
  }

  function applyPrefs() {
    var p = null;
    try { p = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null'); } catch (e) { p = null; }
    return !!applyPrefsObj(p);
  }

  /// 写剪贴板：navigator.clipboard 在非 https / 无授权时会抛，退回 textarea + execCommand
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { /* 走兜底 */ }
    var ta = document.createElement('textarea');
    ta.value = t;
    ta.setAttribute('readonly', 'readonly');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  var btnConnect = $('btnConnect'), btnReconnect = $('btnReconnect');
  var btnInit = $('btnInit'), btnDisconnect = $('btnDisconnect');
  var btnProbe = $('btnProbe'), btnScan = $('btnScan');
  var btnSaveSlot = $('btnSaveSlot'), guardToggle = $('guardToggle');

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
    /* 只有本来就在底部时才跟随滚动：上翻查看旧记录时不被打断 */
    var stick = elLog.scrollHeight - elLog.scrollTop - elLog.clientHeight < 48;
    elLog.appendChild(line);
    while (elLog.childNodes.length > 80) elLog.removeChild(elLog.firstChild);
    if (stick) elLog.scrollTop = elLog.scrollHeight;
  }
  function setStatus(text, kind, meta) {
    elStatus.textContent = text;
    elDot.className = 'dot' + (kind ? ' ' + kind : '');
    if (meta !== undefined) elMeta.textContent = meta || '';
  }
  /* 没连设备时用户点了按钮：给一条节流提示，别让面板看起来「失灵」。
     1.2s 内只记一条，避免滑块/连点把日志刷满。 */
  var lastOfflineHint = 0, metaFlashTimer = null, metaBase = '';
  function hintOffline(what) {
    if (active) return;
    var now = Date.now();
    if (now - lastOfflineHint < 1200) return;
    lastOfflineHint = now;
    log('未连接设备 · ' + (what || '这次操作') + '只改了面板预览，没有下发', 'dim');
    /* 日志默认收在「工具」折叠里，普通用户看不到；顺手把状态栏右侧的会话计数位闪成提示 */
    if (!metaFlashTimer) metaBase = elMeta.textContent;
    elMeta.textContent = '未连接 · 只改预览';
    clearTimeout(metaFlashTimer);
    metaFlashTimer = setTimeout(function () {
      elMeta.textContent = metaBase;
      metaFlashTimer = null;
    }, 2600);
  }

  /* 错误按「谁在拦」分级：浏览器没授权 / 接口被别的进程攥着 / 接口选错 / 只是这一帧没发出去。
     以前所有错误都写成「关掉 AWCC」，2026-12-11 在 17 R4 上实测推翻了这个说法：
     AWCC 常驻时共享句柄照样能开、29 帧全部被接受 —— 不该再让用户为了用这个页面去卸自家软件。 */
  function fail(e) {
    var msg = (e && e.message) ? e.message : String(e);
    var name = (e && e.name) ? e.name : '';
    var all = name + ' ' + msg;
    log('错误 · ' + msg, 'err');
    setStatus('下发失败', 'err');
    loopOff();
    var box = null;
    if (/NotAllowed|SecurityError|Permission|denied|拒绝|未授权/i.test(all)) {
      box = '<b>浏览器没给授权</b><br>点「连接设备」重新选一次，弹窗里要真的点上这只设备。' +
            'WebHID 的授权只对当次选择生效，换接口、换端口都要重新选。';
    } else if (/sharing|0x20|in use|占用|busy|Occupied|Failed to open|无法打开/i.test(all)) {
      box = '<b>接口被别人攥着，或选到了只读的那条</b><br>' +
            '先看「设备」页的体检表：标<b>可写</b>的是灯控通道（厂商自定义 0xFF00 / 消费控制 0x000C·01）。' +
            '若可写那条也打不开，通常是 AWCC（Windows 上的 <code>AlienwareAlienFXController</code>）或 mac 上的 AlienMAC 正占着端点：' +
            '临时结束这个进程再点一次连接，测完重启它即可（它会把自己的主题重刷回去）。<b>不需要卸载 AWCC</b>。';
    } else if (/InvalidState|not connected|断开|no longer|disconnected/i.test(all)) {
      box = '<b>设备已经掉线</b><br>拔插或睡眠唤醒后接口会被系统重建，页面会在 0.4 秒后自动重连一次；' +
            '没接上就点「重连已授权设备」。';
    } else {
      box = '<b>这一帧没发出去</b><br>端点瞬时忙，已按 12ms（普通帧）/ 220ms（<code>08 01</code> 开合帧）退避补发过一次；' +
            '还报错就再点一次刚才的操作，别连续猛点。';
    }
    elWarn.hidden = false;
    elWarn.innerHTML = box;
  }

  /* ---------- HID 描述符探测 ---------- */

  function reportSizes(dev, which) {
    var out = [];
    try {
      (dev.collections || []).forEach(function (col) {
        (col[which] || []).forEach(function (rep) {
          var bits = 0;
          (rep.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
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

  function collectionStats(d) {
    var hit = { consumer64: false };
    (d.collections || []).forEach(function (col) {
      var outs = (col.outputReports || []).map(function (r) {
        var bits = 0; (r.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
        return Math.round(bits / 8) + 1;
      });
      var ins = (col.inputReports || []).map(function (r) {
        var bits = 0; (r.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
        return Math.round(bits / 8) + 1;
      });
      var big = outs.concat(ins).some(function (n) { return n >= 64; });
      if ((col.usagePage === 0x0c && col.usage === 0x01 && big) ||
          (col.usagePage === 0xff00 && big)) hit.consumer64 = true;
    });
    return hit;
  }

  /* 协议判定：照 AlienFX-SDK 的 AlienFXProbeDevice —— 先看 VID，再按「输出报告总长（含 report id）」
   * 0x187C：9→APIv2 / 12→APIv3 / 34→APIv4 / 65→APIv6
   * 0x0D62（Darfon）→ APIv5；0x0424（Microchip，除 274C）→ APIv6；0x0461（Primax）→ APIv7；0x04F2（Chicony）→ APIv8
   */
  function totalLens(d, type) {
    return reportSizes(d, type).map(function (r) { return r.bytes + 1; });
  }

  function detectKind(d) {
    var prof = profileOf(d);
    if (prof) return prof.kind;
    var outs = totalLens(d, 'outputReports');
    var feats = totalLens(d, 'featureReports');
    if (d.vendorId === 0x0d62) return KIND.V5;
    if (d.vendorId === 0x187c) {
      if (d.productId === PID_R4) return KIND.BUILTIN;
      if (d.productId === MON_PID) return KIND.MONITOR;
      if (outs.indexOf(9) >= 0) return KIND.V2;
      if (outs.indexOf(12) >= 0) return KIND.BUILTIN;
      if (outs.indexOf(34) >= 0) return KIND.LEGACY34;
      if (outs.indexOf(65) >= 0) return KIND.V6;
      if (outs.indexOf(193) >= 0 || feats.indexOf(193) >= 0) return KIND.MONITOR;
    }
    if (d.vendorId === 0x0424 && d.productId !== 0x274c) return KIND.V6;
    if (d.vendorId === 0x0461) return KIND.V7;
    if (d.vendorId === 0x04f2) return KIND.PERI65;
    if (d.vendorId === AW_VID && d.productId === AW_PID) return KIND.MOUSE5A;
    if (collectionStats(d).consumer64) return KIND.MOUSE5A;
    if (feats.indexOf(34) >= 0) return KIND.LEGACY34;
    if (feats.indexOf(64) >= 0) return KIND.V5;
    if (outs.indexOf(65) >= 0 || feats.indexOf(65) >= 0) return KIND.PERI65;
    if (outs.indexOf(193) >= 0 || feats.indexOf(193) >= 0) return KIND.MONITOR;
    if (outs.indexOf(12) >= 0) return KIND.BUILTIN;
    return KIND.UNKNOWN;
  }

  function scoreDev(rec) {
    var s = 0;
    if (collectionStats(rec.dev).consumer64) s += 50;
    if (rec.kind === KIND.MOUSE5A) s += 30;
    if (rec.kind === KIND.MONITOR) s += 40;
    if (rec.profile) s += 60;
    if (rec.out.some(function (r) { return r.bytes + 1 >= 64; })) s += 20;
    return s;
  }

  /* 顶层集合的 usage page / usage：同一只设备会枚举成多个 HID 接口，
   * 只有其中一个带可写的长报告（AW558 是 000C/01），其余多为只读或受保护集合。 */
  function usageLabel(d) {
    try {
      var c = (d.collections || [])[0];
      if (c) {
        return '0x' + (c.usagePage || 0).toString(16).toUpperCase().padStart(4, '0') +
               '/0x' + (c.usage || 0).toString(16).toUpperCase().padStart(2, '0');
      }
    } catch (e) { /* ignore */ }
    return '—';
  }

  /* 各族「一条报告总长」的判据（含 Report ID）。写死 64 会把 9B 的 APIv2 与 34B 的 APIv4
   * 一律判成只读——2026-12-07 的 mock 全机型测试就是这么被抓出来的。 */
  function needLen(kind) {
    if (kind === KIND.BUILTIN) return 12;
    if (kind === KIND.V2) return 9;
    if (kind === KIND.LEGACY34) return 34;
    if (kind === KIND.PERI65) return 65;
    if (kind === KIND.V6) return 65;
    if (kind === KIND.V7) return 65;
    if (kind === KIND.MONITOR) return 192;
    return 64;
  }

  function inCollection(cols, page, usage) {
    for (var i = 0; i < (cols || []).length; i++) {
      var c = cols[i];
      if (c.usagePage === page && c.usage === usage) return true;
      if (c.children && inCollection(c.children, page, usage)) return true;
    }
    return false;
  }

  /* Chrome 对 AW558 的 0x000C/0x01 只按 HID 描述符报 9B 输出报告，但这条接口实际接受 64B 长报告：
   * IOKit 侧 maxOut=64，网页把 0x5A 帧补到 64B 下发也都收到 0x41 ACK（关灯 / 恢复默认 / 性能 / DPI
   * 均在 2026-12-03 实机验过）。所以 0x5A 族不看描述符长度，只看有没有输出报告。
   * 但可写接口必须精确收敛到 0x000C/0x01：v2.4.3 放宽成「带 output/feature 就判可写」的副作用是
   * Windows 上 0x0001/0x02（鼠标）、0x0001/0x06（键盘）也被判可写，从这两条下发会静默无 ACK；
   * 同一只鼠标还有一条从属的 0x000C/0x01（MI_02 Col02）根本没有输出报告，同样只读（2026-12-03 实测）。 */
  function writable(rec) {
    if (rec.kind === KIND.MOUSE5A) return rec.out.length > 0 && inCollection(rec.dev.collections, 0x0c, 0x01);
    var need = needLen(rec.kind);
    return rec.out.some(function (r) { return r.bytes + 1 >= need; }) ||
           rec.feat.some(function (r) { return r.bytes + 1 >= need; });
  }

  /* macOS 对 0x0001/0x02（鼠标）、0x0001/0x06（键盘）这两个顶层集合是系统独占的，
   * IOKit 直接返回 kIOReturnNotPermitted，浏览器侧就表现为 Failed to open the device. */
  function systemOwned(d) {
    try {
      var c = (d.collections || [])[0];
      if (!c) return false;
      return c.usagePage === 0x01 && (c.usage === 0x02 || c.usage === 0x06);
    } catch (e) { return false; }
  }

  /* 枚举过滤器：AW558 只把可写的 000C/01 放进选择框，避免勾到系统独占的鼠标/键盘集合 */
  function enumFilters() {
    var f = [{ vendorId: AW_VID, productId: AW_PID, usagePage: 0x0c, usage: 0x01 }];
    AW_VIDS.forEach(function (v) { if (v !== AW_VID) f.push({ vendorId: v }); });
    return f;
  }

  function pickBest(recs) {
    if (!recs.length) return null;
    return recs.slice().sort(function (a, b) {
      var wa = writable(a) ? 1 : 0, wb = writable(b) ? 1 : 0;
      if (wa !== wb) return wb - wa;
      return scoreDev(b) - scoreDev(a);
    })[0];
  }

  function kindHint(kind) {
    switch (kind) {
      case KIND.BUILTIN: return 'APIv3 · 12 字节 Output Report：AWCC 写会话协议（17 R4 实抓，17R5 / 13R2 同族）。';
      case KIND.V2: return 'APIv2 · 9 字节 Output Report（ReportID 2）：4bit 色 + 逐灯掩码，M11x / M14x / M15x / 13R2 / 15R2。';
      case KIND.MOUSE5A: return 'AW558 鼠标族：64 字节帧 [LEN][5A][CMD][SUB]…[A5]，灯控落在消费控制接口 000C/01。';
      case KIND.PERI65: return 'APIv8 · 65 字节 Report：AW768 / AW410K 外接键盘（直色 + commit）。';
      case KIND.LEGACY34: return 'APIv4 · 34 字节 Feature：m/x 系列笔记本、Aurora R10–R14 台式机、Dell G 系列（0x26 亮度 / 0x27 直色）。';
      case KIND.V5: return 'APIv5 · 64 字节 Feature（ReportID 0xCC）：Darfon 逐键 RGB 键盘，0x8C/0x02 写块 + 0x8C/0x13 提交。';
      case KIND.V6: return 'APIv6 · 65 字节 Interrupt：0x92/0x37 + 0x87 直色，AW3420DW / AW3423DW 显示器与 187C 65B 设备。';
      case KIND.V7: return 'APIv7 · 65 字节 Interrupt：0x40/0x10/0x0C 控制字 + 直色，AW610M 鼠标族。';
      case KIND.MONITOR: return 'APIv9 · 192 字节 output：先 0x40E101 取挑战、算 key 再 0x40E102 登录，最后 0x40C6 逐灯区上色。';
      default: return '没识别出已知报告长度：可在「试控台」手动指定协议族，或用原始帧自行试探。';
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
        (r.tag ? '<span class="tag">' + r.tag + '</span>' : '') +
        (r.profile && r.profile.state ? '<span class="tag">' + r.profile.state + '</span>' : '') +
        (r.vendorId !== VID ? '<span class="tag">0x' + r.vendorId.toString(16).toUpperCase() + '</span>' : '') +
        (r.writable === false ? '<span class="tag warn">只读</span>' : '') + '</div>' +
        '<div class="devsub">PID 0x' + r.pid.toString(16).toUpperCase() + ' · ' + (r.usage || '—') + ' · ' + KIND_LABEL[r.kind] + '</div>' +
        '<div class="devsub">out ' + sizesSummary(r.out) + ' · feat ' + sizesSummary(r.feat) +
        (r.kind === KIND.MOUSE5A ? ' · 0x5A 帧按 64B 下发' : '') + '</div>';
      row.addEventListener('click', function () { activate(r).catch(fail); });
      elPanel.appendChild(row);
    });
  }

  /// 设备是分批授权的：0550 可能比伴随键盘先到，先认成「单控」。
  /// 每注册一只就整体重算一遍，机型名与标签跟着在线集合走，不吃注册顺序。
  function refreshFamilies() {
    var fam = resolveModel();
    for (var i = 0; i < devs.length; i++) {
      var r = devs[i];
      if (!(r.profile && r.profile.family)) continue;
      r.family = fam;
      if (fam) { r.name = fam.name; r.tag = fam.tag; }
    }
  }

  async function register(d) {
    if (!d.opened) await d.open();
    var prof = profileOf(d);
    /* 0550 家族：按在线控制器集合认机型（A51m R2 要 0550 + 0D62:1A1C 同时在线才算） */
    var fam = resolveModel([[d.vendorId, d.productId]]);
    var rec = {
      dev: d,
      pid: d.productId,
      vendorId: d.vendorId,
      profile: prof,
      family: fam,
      name: (prof && prof.family && fam) ? fam.name : ((prof && prof.name) || d.productName || 'HID 设备'),
      tag: (prof && prof.family && fam) ? fam.tag : (prof && prof.tag) || '',
      usage: usageLabel(d),
      kind: detectKind(d),
      out: reportSizes(d, 'outputReports'),
      feat: reportSizes(d, 'featureReports')
    };
    rec.writable = writable(rec);
    var idx = devs.findIndex(function (x) { return x.dev === d; });
    if (idx >= 0) devs[idx] = rec; else devs.push(rec);
    refreshFamilies();
    if (!rec._wired) {
      rec._wired = true;
      d.addEventListener('inputreport', function (ev) {
        var v = ev.data, parts = [];
        for (var i = 0; i < Math.min(v.byteLength, 24); i++) parts.push(v.getUint8(i));
        log('RX ' + ev.reportId + ': ' + hexStr(parts), 'dim');
        if (pendingInput) { var f = pendingInput; pendingInput = null; f(ev); }
      });
    }
    log('打开 ' + rec.name + ' · ' + rec.usage + ' · ' + KIND_LABEL[rec.kind] + (rec.writable ? '' : ' · 只读接口'), 'ok');
    return rec;
  }

  /* 侧栏「灯控台」快捷卡和面板同在一个页面里。面板已经把接口 open 了，
     卡片再 open 一次必然失败（同一 Device 不能重复打开），所以这里把当前接口
     交给卡片接管——同源同 realm，传的就是同一个 HIDDevice 对象，卡片直接写。 */
  function shareActive() {
    var dev = (active && ready) ? active.dev : null;
    window.__afxPanelDevice = dev;
    try { window.dispatchEvent(new CustomEvent('afx:panel', { detail: dev })); } catch (e) { /* 忽略 */ }
  }

  async function activate(rec) {
    loopOff();
    guardStop();
    ready = false;
    busy = false;
    if (!rec.dev.opened) {
      try { await rec.dev.open(); }
      catch (e) { fail(e); return; }
    }
    /* 每次都重算：试控台的「手动指定协议族」会就地改 rec.kind，若沿用旧判定，
     * 原本被判只读的接口即使换了族也还是只读（反过来也一样），只能刷新页面才恢复。 */
    rec.writable = writable(rec);
    active = rec;
    lastWant = { v: rec.dev.vendorId, p: rec.pid };
    btnDisconnect.disabled = false;
    sessions = 0;
    elHint.textContent = '已下发 0 次会话';
    btnInit.disabled = rec.kind !== KIND.BUILTIN;
    btnProbe.disabled = false;
    // 逐区扫描走 APIv8 的 0x40/0x10 分区直色，只有 65B 外设族有 zone；
    // 鼠标 0x5A 族是整机单色、显示器/9B/64BFeature 也没有 zone，一律禁用，免得按了只报错。
    btnScan.disabled = rec.kind === KIND.BUILTIN || rec.kind === KIND.MONITOR || rec.kind === KIND.MOUSE5A ||
      rec.kind === KIND.V2 || rec.kind === KIND.V5 || rec.kind === KIND.V6 || rec.kind === KIND.V7;
    renderDevList();
    /* 换设备前先把灯区数复位到这个族的基线：34B 回读把 4 区机器压成 4 之后，
       再切到 9B / 65B 不能让它们跟着只发 4 个。 */
    resetPz(rec.kind);
    renderZones();
    renderTargets();
    renderBpick();
    paintDevMap();
    var isMouse = rec.kind === KIND.MOUSE5A;
    var isMon = rec.kind === KIND.MONITOR;
    var isSimple = rec.kind === KIND.V2 || rec.kind === KIND.V5 || rec.kind === KIND.V6 || rec.kind === KIND.V7;
    $('awCard').hidden = !isMouse;
    if (isMouse) {
      awLastRx = null;
      awLastRaw = '';
      awSamples = [];
      awRenderHist();
      awReadLine('回读：已连接 · 点「回读」取链路证据');
    }
    $('monCard').hidden = !isMon;
    $('zoneCard').hidden = isMouse || isMon || isSimple;
    /* 外设没有机位图，灯区页给一句去处说明，别留空白页 */
    if ($('zoneEmpty')) $('zoneEmpty').hidden = !(isMouse || isMon || isSimple);
    $('fxCard').hidden = isMouse || isMon;
    [].forEach.call(document.querySelectorAll('#modes button'), function (b) {
      var basic = b.dataset.mode === 'static' || b.dataset.mode === 'off';
      b.disabled = isSimple ? !basic : (rec.kind !== KIND.BUILTIN && !basic);
    });
    setStatus('已连接 · ' + KIND_LABEL[rec.kind], 'busy',
      'PID 0x' + rec.pid.toString(16).toUpperCase() + (rec.family ? ' · ' + rec.family.tag : ''));
    elWarn.hidden = true;
    if (rec.writable === false) {
      elWarn.hidden = false;
      elWarn.innerHTML = '这条接口（' + rec.usage + '）不带长输出报告，只能读不能写。点「全部 HID」把这只设备的所有接口一起授权，' +
        '体检表里标「可写」的那条才是灯控通道。';
      setStatus('该接口只读', 'err', 'PID 0x' + rec.pid.toString(16).toUpperCase());
      log('只读接口 · ' + rec.usage + '，换可写接口再试', 'err');
      syncOut();
      return;
    }
    try {
      if (rec.kind === KIND.BUILTIN) {
        await replayInit();
        ready = true;
        await applyOnce();
        loopOn();
      } else {
        ready = true;
        if (rec.kind === KIND.PERI65) { await periInit(); await periStatic(baseRgb); }
        else if (rec.kind === KIND.LEGACY34) { await legProbe(); await legColor(baseRgb); }
        else if (rec.kind === KIND.MOUSE5A) { await awApply(); }
        else if (rec.kind === KIND.MONITOR) { await monApply(); }
        else if (rec.kind === KIND.V2) { await v2Color(baseRgb); }
        else if (rec.kind === KIND.V5) { await v5Color(baseRgb); }
        else if (rec.kind === KIND.V6) { await v6Color(baseRgb); }
        else if (rec.kind === KIND.V7) { await v7Color(baseRgb); }
        setStatus('就绪 · ' + KIND_LABEL[rec.kind], 'on');
      }
      shareActive();
      syncOut();
      guardStart();
    } catch (e) { fail(e); }
  }

  /* ---------- 自动恢复：睡眠唤醒 / 掉线 / 页面回到前台 ---------- */

  /// 记住最近接上的设备特征（VID/PID），重连时只碰同一只设备（系统重建后 device 对象换了，特征不变）。
  var lastWant = null;
  var reviveBusy = false;

  /// 静默重连：只用已授权的接口（不会再弹选择框），打开 → 注册 → 挑可写的 → 走完整 activate。
  /// 睡眠唤醒后 macOS 上开句柄会瞬时 0x20，这里等 320ms 再试一次，不做无限重试。
  async function revive(reason) {
    if (reviveBusy || connecting) return;
    if (ready && active) return;    // 已经有活连接，不需要重连
    if (!('hid' in navigator) || !navigator.hid.getDevices) return;
    reviveBusy = true;
    try {
      var list = await navigator.hid.getDevices();
      if (!list || !list.length) return;
      var same = list.filter(function (d) {
        return !lastWant || (d.vendorId === lastWant.v && d.productId === lastWant.p);
      });
      if (!same.length) { log('自动恢复 · 没找到已授权的同一只设备，需要重新点「连接设备」', 'dim'); return; }
      var recs = [];
      for (var i = 0; i < same.length; i++) {
        var d = same[i];
        if (!d.opened) {
          try { await d.open(); }
          catch (e1) {
            await sleep(320);
            try { await d.open(); } catch (e2) { continue; }
          }
        }
        try {
          var r = await register(d);
          if (!devs.some(function (x) { return x.dev === d; })) devs.push(r);
          recs.push(r);
        } catch (e3) { /* 这条接口打不开就跳过，别的接口还能用 */ }
      }
      var best = pickBest(recs);
      if (!best) { setStatus('自动恢复失败 · 接口打不开', 'err'); log('自动恢复 · 所有已授权接口都打不开', 'err'); return; }
      /* 开场那一轮自动接续可能刚在这几帧里接上，别把同一只设备接两次 */
      if (ready && active) { devs = devs.filter(function (x) { return recs.indexOf(x) < 0; }); return; }
      log('自动恢复 · ' + best.name + ' · ' + best.usage + (reason ? ' · ' + reason : ''), 'ok');
      await activate(best);
      btnReconnect.hidden = false;
      renderDevList();
    } catch (e) {
      log('自动恢复异常 · ' + ((e && e.message) || e), 'dim');
    } finally { reviveBusy = false; }
  }

  /* ---------- 内置灯协议（17 R4） ---------- */

  function builtinLen() {
    var out = reportSizes(active.dev, 'outputReports');
    for (var i = 0; i < out.length; i++) if (out[i].id === REPORT_ID && out[i].bytes) return out[i].bytes;
    return 11;
  }

  function chanLen(col, rid) {
    var arr = reportSizes(active.dev, col);
    for (var i = 0; i < arr.length; i++) if (arr[i].id === rid && arr[i].bytes) return arr[i].bytes;
    return 0;
  }

  async function sendOut(payload) {
    var len = builtinLen();
    var buf = new Uint8Array(len);
    for (var i = 0; i < Math.min(payload.length, len); i++) buf[i] = payload[i];
    await active.dev.sendReport(REPORT_ID, buf);
  }

  /* 17 R4 橙色补偿（真机逐色标定，别再走弯路）
     · 外星人头 chain 6 / 顶盖 Logo chain 7 的红通道远强于绿、蓝：橙色下这两片明显偏红，
       把红压下来、绿给足之后，橙色就能和其余 9 区对齐。
     · 第二路色（byte9–11）实测对这两片完全无效：整机只发第二路时全灭，改它也改不动灯。
     · 分区亮度命令（0x1C）用正确的 11 字节帧重试也无效，这两片亮度上限天生低于键盘。
     · 黄色（绿给满仍显暗橙）、紫色（红压到 19 仍显红）、青/蓝（绿蓝功率不足）软件无解，
       所以这里只对"橙色"做补偿，其它颜色原样下发，免得把本来就准的红、绿改暗。 */
  function orangeWeight(c) {
    var r = c[0] | 0, g = c[1] | 0, b = c[2] | 0;
    if (r < 60 || g <= 0 || b > r * 0.15) return 0;
    var ratio = g / r;                       /* 纯橙 #ff8000 约 0.50，黄为 1.0，红为 0 */
    var w = 1 - Math.abs(ratio - 0.5) / 0.22;
    return w > 0 ? (w > 1 ? 1 : w) : 0;
  }

  function colorFrame(z, c) {
    var r = c[0] | 0, g = c[1] | 0, b = c[2] | 0;
    if (z.chain === 6 || z.chain === 7) {
      var w = orangeWeight(c);
      if (w > 0) {
        if (z.chain === 6) {
          r = Math.round(r * (1 - 0.55 * w));
        } else {
          r = Math.round(r * (1 - 0.28 * w));
          g = Math.min(255, Math.round(g * (1 + w)));
        }
      }
    }
    var c2r = Math.round(r * 0.5);
    var c2g = Math.round(g * 0.5);
    var c2b = Math.round(b * 0.5);
    return [0x03, z.chain, (z.mask >> 16) & 0xff, (z.mask >> 8) & 0xff, z.mask & 0xff,
            r, g, b, c2r, c2g, c2b];
  }

  async function loadInit() {
    if (initFrames) return initFrames;
    var res = await fetch('/alienfx/device-init.json', { cache: 'no-store' });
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
    // 收尾必须把「初始化中 130/134」换掉，否则跑完还挂着进度文案
    if (active) setStatus('就绪 · ' + KIND_LABEL[active.kind], 'on');
  }

  /// AWCC 17 R4 能力表：亮度硬件下限 20%
  /// 关于节奏标度：AWCC JSON 写 tempo 100–1000（默认 200），但线协议实抓的 device-init 第 107 帧是
  /// 0E 00 64 0B B8 → 0x0BB8 = 3000，AlienMAC 默认也是 2000，说明 0x0E 帧里承载的是「毫秒」而不是
  /// AWCC 的那个 100–1000 档位。本页按毫秒下发，控件档位因此是 4000/3000/1500/800。
  var BRIGHT_MIN = 20;

  /// 0x0E 节奏帧：00 0E 00 64 <tempo lo> <tempo hi>，tempo 为 ms（AWCC 实抓默认 3000）
  var builtinTempo = 3000;
  function tempoFrame() {
    return [0x0E, 0x00, 0x64, builtinTempo & 0xff, (builtinTempo >> 8) & 0xff];
  }

  /// 最近一次真正下发的会话留档：帧原样存下来，可一键导出与 AWCC 的 device-init 逐帧对照
  var lastSession = null;
  function recordSession(seq) {
    lastSession = {
      at: new Date().toISOString(),
      mode: mode,
      base: rgb2hex(baseRgb),
      bright: parseInt($('brightness').value, 10) || 100,
      tempo: builtinTempo,
      gap: gapMs(),
      // 按 sendOut 的补齐规则存「线上真实字节」：短帧（08 01 / 04 00 / 09 00 / 05 00）尾部补 00 到 output 长度，
      // 否则导出文本与线上不一致，回放比对会出现「只差补位」的假差异
      frames: seq.map(function (f) {
        var L = Math.max(builtinLen(), f.length);
        var a = new Array(L);
        for (var i = 0; i < L; i++) a[i] = i < f.length ? f[i] : 0;
        return a;
      })
    };
  }

  /* 动效档的提速结论（真机逐轮测过，别再走弯路）
     · 「长开会话、每 tick 只补颜色帧」不行：没有 05 提交，设备根本不执行，灯停在存储槽主题
       （表现为全白、不动、饱和度不对）。
     · 「11 条颜色 + 一条锁存」不行：锁存必须逐帧跟，否则全亮但发淡、没有明暗。
     · 成立的最小 tick：08 01 写开始 → 11×（03 颜色 + 04 锁存）→ 08 01 / 04 / 09 / 05 提交，
       不每 tick 发 07 04 复位、也不发 0E 节奏（复位和节奏只在进入动效/重连时发一次）。
       16 帧一 tick，真机约 4 次/秒（原来 29 帧 2.1 次/秒），饱和度和呼吸都正常。 */
  /// 静态一次完整会话：复位 → 写开始 → 节奏 → 每区「颜色 + 锁存」→ 提交。
  /// 动效 tick 不走它（tick 用 builtinAnim），但常亮 / 全亮 / 全灭 / 单区点击 / 第 12 区试探
  /// 全都只能走完整会话，否则设备停在存储槽主题。v4.7.3 清长开会话链路时把它一起删了，
  /// 于是那一版起所有静态操作都抛 `builtinSession is not defined`（本轮真机日志抓到）。
  /// 静态会话：07 04 复位 → 08 01 开写 → 0E 节奏 → 逐区颜色+04 锁存 → 08 01/04 提交 → 05。
  /// 09（写存储槽）默认不发：真机实测 09 一帧要 2.2ms 但会磨 flash，且每次调色都落盘毫无意义 ——
  /// 只有用户显式点「保存到设备」时才带 opts.save，让固件在断电/重启后自己播这一套颜色。
  /// 踩过的坑：v4.7.3 清长开会话链路时把这函数一起删了，导致静态操作全抛 `builtinSession is not defined`。
  async function builtinSession(frames, opts) {
    var save = !!(opts && opts.save);
    var seq = [[0x07, 0x04], [0x08, DATA_ID], tempoFrame()];
    for (var j = 0; j < frames.length; j++) { seq.push(frames[j]); seq.push([0x04, 0]); }
    seq.push([0x08, DATA_ID], [0x04, 0]);
    if (save) seq.push([0x09, 0]);
    seq.push([0x05, 0]);
    recordSession(seq);
    await sendRetry([0x07, 0x04]);
    await sleep(80);
    for (var k = 1; k < seq.length; k++) await sendRetry(seq[k]);
    bump();
  }

  /// 「保存到设备」：带 09 写一次存储槽，固件断电/重启后自播这套颜色。
  /// 只在用户显式点按钮时发生，不跟每次调色绑定（09 会磨 flash，一秒钟写几次纯属损耗）。
  async function saveToSlot() {
    if (!ready || !active) { hintOffline('保存到设备'); return; }
    if (active.kind !== KIND.BUILTIN) { log('保存到设备只对内置灯（17 R4 12B 族）有效', 'err'); return; }
    if (busy) { log('通道正忙（动效或上一次下发还没跑完），稍等再点', 'dim'); return; }
    var wasAnim = !!timer;
    loopOff();
    busy = true;
    try {
      var colors = computeColors();
      await builtinSession(ZONES.map(function (z, i) { return colorFrame(z, colors[i]); }), { save: true });
      log('已写入设备存储槽 · 断电/重启后自播这一套颜色', 'ok');
      setStatus('已保存到设备', 'on', 'PID 0x' + active.pid.toString(16).toUpperCase());
    } catch (e) { fail(e); }
    finally {
      busy = false;
      if (pendingBright !== null) flushBright();
      if (wasAnim) loopOn();     // 动效档被暂停过，接回去
    }
  }

  /// 进入动效前练一次「复位 + 节奏」：复位把设备从「播存储槽主题」拉出来，
  /// 0E 把节奏设成毫秒档；之后每个 tick 只做颜色 + 提交，这两帧不再重复。
  async function builtinPrelude() {
    await sendOut([0x07, 0x04]);
    await sleep(80);
    await sendOut([0x08, DATA_ID]);
    await sendOut(tempoFrame());
    await sleep(46);
  }

  /// 下发一帧，瞬时失败（设备端点忙时 sendReport 会抛）退一下再发一次。
  /// 退避不是常数：17 R4 上 `08 01`（开/关写会话）实测单帧要 148.5ms，其余帧 2–3ms。
  /// 慢帧失败后立刻补发会把「已经开起来又失败判定的会话」再开一次，灯闪两下 ——
  /// 所以 08 帧等 220ms 再补，一次；普通帧仍走 12ms。
  var SLOW_FRAME_MS = 220;
  function frameBackoff(payload) {
    return (payload && payload[0] === 0x08) ? SLOW_FRAME_MS : 12;
  }
  async function sendRetry(payload) {
    try { await sendOut(payload); return; }
    catch (e) {
      window.__afxErr = (window.__afxErr || 0) + 1;
      await sleep(frameBackoff(payload));
      await sendOut(payload);
    }
  }

  /// 一批批下发。真机结论：WebHID 对同一设备按调用顺序排队，批内并发只是省 JS 调度，
  /// USB 事务照样一条条走 —— 16 帧并发和串行实测都是 232ms，并发还会偶发「下发失败」。
  /// 所以默认 size=1（串行、稳定）；提速只能靠减帧，不能靠并发。
  /// 调试入口 window.__afxBurstCfg = { size, gap } 可临时改批大小与批间间隔。
  function burstCfg() {
    var c = window.__afxBurstCfg || {};
    return { size: Math.max(1, parseInt(c.size, 10) || 1), gap: Math.max(0, parseInt(c.gap, 10) || 0) };
  }

  function burst(list) {
    var cfg = burstCfg();
    var chain = Promise.resolve();
    for (var j = 0; j < list.length; j += cfg.size) {
      var slice = list.slice(j, j + cfg.size);
      chain = chain.then(async function (s) {
        if (cfg.gap) await sleep(cfg.gap);
        await Promise.all(s.map(function (f) { return sendRetry(f); }));
      }.bind(null, slice));
    }
    return chain;
  }

  /// 动效 tick = 08 01 写开始 → 11 条颜色 → 一条 04 锁存 → 08 01 / 04 / 05 提交，共 16 帧。
  /// 踩过的坑（都别再试）：
  ///   · 长开会话、只发颜色和锁存、不提交 → 设备不执行，停在存储槽主题（全白、发淡）。
  ///   · 每条颜色后面都跟 04 锁存 → 27 帧一 tick，真机 310ms，约 3 次/秒。
  ///   · 23 帧一次性全部并发 → 真机报「下发失败」；批内并发对 USB 也没用，事务照样串行。
  /// · tick 里带 09（写存储槽）时整 tick 251ms（3.6 次/秒）：那一帧要写 flash，单帧就吃掉约 100ms，
  ///   而且每秒 4~8 次写 flash 纯属磨损。动效不需要落盘，去掉后 144ms（7.0 次/秒）。
  /// 调试开关：window.__afxSave09 把 09 加回来（默认不加）、
  ///          window.__afxSlim 去掉 tail 的 08/04（只留 05 提交，实测 123ms ≈ 8.0 次/秒）。
  async function builtinAnim(frames, quiet) {
    if (!frames.length) return;
    var head = [[0x08, DATA_ID]];
    for (var i = 0; i < frames.length; i++) head.push(frames[i]);
    head.push([0x04, 0]);
    var tail = [];
    if (!window.__afxSlim) {
      tail.push([0x08, DATA_ID], [0x04, 0]);
      if (window.__afxSave09) tail.push([0x09, 0]);
    }
    tail.push([0x05, 0]);
    /* 守护补发走 quiet：不写「最近会话」、不涨会话计数 —— 用户「导出最近会话」该拿到的是他自己那次操作 */
    if (!quiet) recordSession(head.concat(tail));
    await burst(head);    // 颜色批先落地
    await burst(tail);    // 提交批一定在颜色之后
    if (!quiet) bump();
  }

  /// 第 12 个灯区「1x5 Macro Keys」在 AWCC 表里是 mask 0x00000001 且 brightnessOnly，
  /// AlienMAC 的 LightZone.isBrightnessOnly 也只对 macroKeys 返回 true —— 两处独立来源都指向
  /// 「它没有独立的颜色地址，只跟随键盘亮度」。但 full catalog 里确实没给 chain，光看表下不了结论，
  /// 于是提供这条路：逐档 chain 0–15 只点亮 lsb 那一位，1.2s/档。
  ///   · 某一档把宏键点亮 → 说明它其实可寻址，记下 chain，下一版加进灯区表；
  ///   · 全程不亮 → brightnessOnly 成立，11 区就是这台机器的完整可寻址集合，不必再找。
  var macroBusy = false;
  async function macroProbe() {
    if (!active || active.kind !== KIND.BUILTIN) { log('宏键试探只对内置灯（17 R4）有意义', 'err'); return; }
    if (macroBusy) return;
    macroBusy = true;
    var keepMode = mode, keepLoop = !!timer;
    loopOff();
    while (busy) await sleep(20);
    busy = true;
    var cyan = [0, 200, 255];
    $('btnMacro').disabled = true;
    log('宏键试探开始 · chain 0–15 逐档 1.2s · 请盯 1×5 宏键那一排', 'tx');
    try {
      for (var ch = 0; ch < 16; ch++) {
        var one = [{ chain: ch, mask: 0x000001 }];
        var seq = [[0x07, 0x04], [0x08, DATA_ID], tempoFrame()].concat(one.map(function (z) { return colorFrame(z, cyan); }),
                  [[0x04, 0], [0x08, DATA_ID], [0x04, 0], [0x09, 0], [0x05, 0]]);
        for (var i = 0; i < seq.length; i++) { await sendOut(seq[i]); await sleep(gapMs() || 1); }
        bump();
        setStatus('宏键试探 · chain ' + ch + ' / 15', 'busy');
        log('宏键试探 · chain ' + ch + ' · mask 0x000001', 'dim');
        await sleep(1200);
      }
      log('宏键试探结束 · 有任何一档点亮宏键就记下 chain；全程不亮即证实这区只跟随键盘亮度', 'ok');
    } catch (e) { fail(e); }
    finally {
      busy = false;
      mode = keepMode;
      macroBusy = false;
      $('btnMacro').disabled = false;
      if (active) setStatus('就绪 · ' + KIND_LABEL[active.kind], 'on');
      if (keepLoop) loopOn(); else applyOnce();
    }
  }

  /* ---------- AW558 鼠标族（0x5A 帧，AlienMAC 已实机验证） ---------- */

  /// AW558 官方 8 种灯效（与 AlienMAC v2.21.5 的 AW558Profile.Effect 一一对齐）。
  /// mode 字节 = AWCC BacklitMode，color = BacklitColor(0 Off / 1 单色 / 2 双色 / 3 七彩)。
  /// 旋转 Rotary 的 EffectID 是 27，但 AWCC 元数据实际下发 wire mode 8（RotaryRainbow），
  /// 早期按 mode 5 下发在本机型是空模式、会直接熄灯；v2.20.7 已按元数据修正。
  var AW_EFFECTS = [
    /* 面板只留中文短名，英文档名与 EffectID 进按钮 title，省宽度换单行 */
    { id: 1,  name: '渐变', en: 'Morph',     mode: 3, color: 2 },
    { id: 2,  name: '脉冲', en: 'Pulse',     mode: 1, color: 1 },
    { id: 4,  name: '常亮', en: 'Color',     mode: 9, color: 1 },
    { id: 7,  name: '呼吸', en: 'Breathing', mode: 2, color: 1 },
    { id: 8,  name: '光谱', en: 'Spectrum',  mode: 4, color: 3 },
    { id: 14, name: '烟花', en: 'Fireworks', mode: 6, color: 1 },
    /* 官方蓝 Static：与常亮同一个 mode 9，但配色固定 00F0F0，不吃「色 1」 */
    { id: 19, name: '官方蓝', en: 'Static',  mode: 9, color: 1, fixed: [0, 240, 240] },
    /* 旋转 Rotary：和光谱一样走 03/03 七彩帧，mode 8 */
    { id: 27, name: '旋转', en: 'Rotary',    mode: 8, color: 3 }
  ];

  /// 官方 Spectrum / Rotary 固定七彩（AWCC 元数据 0xFFFF0000 … 0xFF800080）
  var AW_RAINBOW = [[255, 0, 0], [255, 165, 0], [255, 255, 0], [0, 128, 0],
                    [0, 192, 255], [0, 0, 255], [128, 0, 128]];

  var DPI_CODES = [4, 6, 8, 11, 13, 15, 18, 20, 22, 25,
                   27, 29, 32, 34, 36, 39, 41, 43, 46, 48,
                   50, 52, 55, 57, 59, 62, 64, 66, 69, 71,
                   73, 76, 78, 80, 83, 85, 87, 90, 92, 94,
                   97, 99, 101, 104, 106, 108, 111, 113, 115];

  /// 官方 12 预设色（AWCC 界面「预设颜色 ×12」）
  var AW_PRESETS = ['#0000F0', '#1E3CF0', '#28A0F0', '#000000', '#14DC12', '#78F000',
                    '#C8F400', '#F08000', '#F00000', '#B40078', '#B400B4', '#3200F0'];

  /// 官方 13 个可分配按键（buttonId 0…12，顺序与 AWCC 一致）
  var AW_BUTTONS = ['左键', '右键', '中键', '前进键', '后退键', 'Game1', 'Game2',
                    'Game3', 'Game4', 'Game9', 'Game10', '左倾', '右倾'];

  /// 宏功能码：0 默认 / 1 厂商模式 / 2 狙击键
  var AW_SWITCH_NAME = ['默认', '厂商模式', '狙击键'];

  var aw = { effect: 4, c1: [0, 240, 240], c2: [240, 0, 240], bri: 100, tempo: 1,
             xy: false, funcs: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };

  /* 出厂蓝 = 单色 00F0F0 + mode 9（AlienMAC 硬件验证）。#0000F0 只是 AWCC 12 个预设色之一，
     不是「官方蓝」的配色，早期把它当出厂蓝是错的。 */
  var AW_OFFICIAL_BLUE = [0, 240, 240];

  function awEff() {
    return AW_EFFECTS.filter(function (e) { return e.id === aw.effect; })[0] || AW_EFFECTS[2];
  }

  function rgbHex(c) {
    return '#' + c.map(function (v) { return ('0' + Math.round(Math.min(255, Math.max(0, v))).toString(16)).slice(-2); }).join('').toUpperCase();
  }

  function awStateLine() {
    var eff = awEff();
    var s = eff.name + ' · ';
    if (eff.fixed) s += rgbHex(eff.fixed) + '（固定）';
    else if (eff.mode === 4 || eff.mode === 8) s += '七彩 7 色（固定）';
    else {
      s += rgbHex(aw.c1);
      if (eff.id === 1) s += ' / ' + rgbHex(aw.c2);
    }
    s += ' · ' + aw.bri + '% · ' + ['慢', '中', '快'][aw.tempo];
    var el = $('awState');
    if (el) el.textContent = s;
  }

  function dpiCode(v) {
    var step = Math.floor(v / 100) - 2;
    if (step < 0) return 4;
    if (step >= DPI_CODES.length) return 115;
    return DPI_CODES[step];
  }

  /// 组帧：[LEN][5A][CMD][SUB]…[A5]，补 0 到 64 字节
  function mouseFrame(body) {
    var out = [body.length + 1].concat(body, [0xa5]);
    while (out.length < 64) out.push(0);
    return new Uint8Array(out.slice(0, 64));
  }

  function awRgb(c, bri) {
    var k = Math.min(Math.max(bri === undefined ? aw.bri : bri, 0), 100) / 100;
    return c.map(function (v) {
      return Math.min(255, Math.max(0, Math.round(Math.min(255, Math.max(0, v)) * k)));
    });
  }

  function mSingle(c, bri) { var p = awRgb(c, bri); return mouseFrame([0x5a, 0x03, 0x01].concat(p)); }
  function mDual(a, b, bri) { return mouseFrame([0x5a, 0x03, 0x02].concat(awRgb(a, bri), awRgb(b, bri))); }
  function mSeven(list, bri) {
    var body = [0x5a, 0x03, 0x03];
    for (var i = 0; i < 7; i++) body = body.concat(awRgb(list[i] || list[list.length - 1], bri));
    return mouseFrame(body);
  }
  function mModes(effect, tempo) {
    // 官方 BacklitTempo：0 快 / 1 中 / 2 慢；界面 0 慢 / 1 中 / 2 快
    var t = [2, 1, 0][tempo] === undefined ? 1 : [2, 1, 0][tempo];
    return mouseFrame([0x5a, 0x03, 0x04, effect.mode, 0x00, effect.color, t, 0x00, 0x01]);
  }
  function mBoot(option) { return mouseFrame([0x5a, 0x01, 0x00, option]); }
  function mSleep(index, breathing) { return mouseFrame([0x5a, 0x02, 0x00, index, breathing ? 1 : 0]); }
  function mRate(index) { return mouseFrame([0x5a, 0x11, 0x00, index]); }
  function mDpi(index, x, y) { return mouseFrame([0x5a, 0x12, 0x00, index, x, y]); }
  function mDpiEnable(flags) { return mouseFrame([0x5a, 0x12, 0x02].concat(flags)); }
  function mReset() { return mouseFrame([0x5a, 0x10, 0x00].concat(Array.from('Reset').map(function (ch) { return ch.charCodeAt(0); }))); }
  function mFuncCodes(codes) { return mouseFrame([0x5a, 0x15, 0x00, 0x00].concat(codes.slice(0, 13))); }

  /* 宏序列（对齐 AlienMAC FXMouseCodec）：
     头帧 08 5A 21 00 00 btn lenLo lenHi，数据帧 5A 21 00 seq bytes(≤57)，
     落地 13 5A 21 02 00 [button3…10 各 1 字节]。每步固定 3 字节 [kind,data0,data1]。 */
  var MACRO_MAX_BYTES = 600, MACRO_MAX_EVENTS = 200, MACRO_CHUNK = 57;
  var MACRO_KIND = { end: 0, normalMake: 1, hotkeyMake: 2, mouseMake: 3,
                     delay: 15, normalBreak: 129, hotkeyBreak: 130, mouseBreak: 131 };

  function mMacroHeader(btn, count) {
    return mouseFrame([0x5a, 0x21, 0x00, 0x00, btn, count & 0xff, (count >> 8) & 0xff]);
  }
  function mMacroChunk(seq, bytes) { return mouseFrame([0x5a, 0x21, 0x00, seq % 256].concat(bytes)); }
  function mMacroFinal(btn) {
    var body = [0x5a, 0x21, 0x02, 0x00];
    for (var i = 3; i < 11; i++) body.push(i === btn ? 1 : 0);
    return mouseFrame(body);
  }

  /// 解析宏脚本：每行 KEY 04 / DELAY 100 / MOUSE 01，# 注释；返回 [kind,data0,data1] 数组
  function awParseMacro(text) {
    var steps = [], bad = [];
    (text || '').split(/\r?\n/).forEach(function (line, i) {
      var t = line.replace(/#.*$/, '').trim();
      if (!t) return;
      var m = t.match(/^(KEY|MOUSE|DELAY)\s+(0x[0-9a-f]+|[0-9]+)$/i);
      if (!m) { bad.push('第 ' + (i + 1) + ' 行：' + line.trim()); return; }
      var op = m[1].toUpperCase();
      var v = /^0x/i.test(m[2]) ? parseInt(m[2].slice(2), 16) : parseInt(m[2], 10);
      if (isNaN(v)) { bad.push('第 ' + (i + 1) + ' 行数值无效'); return; }
      if (op === 'KEY') {
        if (v < 0 || v > 255) { bad.push('第 ' + (i + 1) + ' 行 KEY 超出 1 字节'); return; }
        steps.push([MACRO_KIND.normalMake, v, 0], [MACRO_KIND.normalBreak, v, 0]);
      } else if (op === 'MOUSE') {
        steps.push([MACRO_KIND.mouseMake, v & 0xff, 0], [MACRO_KIND.mouseBreak, v & 0xff, 0]);
      } else {
        var u = Math.min(Math.max(Math.round(v / 50), 1), 65535);
        steps.push([MACRO_KIND.delay, u & 0xff, (u >> 8) & 0xff]);
      }
    });
    return { steps: steps, bad: bad };
  }

  /// 外设写：先 Output，被拒再 Feature；两条都拒才抛错
  async function mouseSend(payload) {
    try {
      await active.dev.sendReport(0, payload);
      return 'output';
    } catch (e1) {
      try {
        await active.dev.sendFeatureReport(0, payload);
        return 'feature';
      } catch (e2) {
        throw new Error('Output / Feature 都被拒（' + (e1.message || e1) + ' ; ' + (e2.message || e2) + '）');
      }
    }
  }

  async function mouseApply(frames, label) {
    for (var i = 0; i < frames.length; i++) {
      var via = await mouseSend(frames[i]);
      log('AW558 ' + (label || '') + ' · 帧' + (i + 1) + ' 走 ' + via + ' · ' + hexStr(frames[i].slice(0, 12)), 'tx');
      await sleep(24);
    }
    bump();
  }

  async function awApply() {
    if (!ready || !active || active.kind !== KIND.MOUSE5A) return;
    var eff = awEff();
    var frames = [];
    /* 先颜色帧、后模式帧，与 AWCC 的下发顺序一致 */
    if (eff.id === 1) frames.push(mDual(aw.c1, aw.c2));
    else if (eff.mode === 4 || eff.mode === 8) frames.push(mSeven(AW_RAINBOW));
    else if (eff.fixed) frames.push(mSingle(eff.fixed));
    else frames.push(mSingle(aw.c1));
    frames.push(mModes(eff, aw.tempo));
    try { await mouseApply(frames, eff.name); setStatus('已下发 · ' + eff.name, 'on', 'AW558'); awStateLine(); }
    catch (e) { fail(e); }
  }

  /* 回读：AW558 固件不提供灯效/亮度读命令 —— 0x03/0x05…0x0F 全回 0xE0（不支持），
   * 0x03/0x00 只回空 ACK，0x12/00 读 DPI 也回 0xE0（2026-12-03 逐条实测）。
   * 唯一会带数据回包的是 0x17/00 按键状态，所以「回读」= 刷新面板里的下发状态 + 发一条 0x17/00 握手，
   * 用真实 RX 证明链路活着，而不是假装能读回固件里的灯效。 */
  var awLastRx = null;
  var awLastRaw = '';
  var awSamples = [];
  var AW_SAMPLE_MAX = 5;

  /// 解析 0x5A 回包：[LEN][5A][CMD][SUB][状态]…[A5]，LEN = 帧总长 - 1（与下发方向同构）
  function awParseRx(arr) {
    var total = Math.min(arr[0] + 1, arr.length);
    return {
      len: arr[0],
      total: total,
      cmd: arr[2],
      sub: arr[3],
      st: arr[4],
      payload: arr.slice(5, total > 5 ? total - 1 : 5),
      raw: arr.slice(0, total)
    };
  }

  function awStName(st) {
    if (st === undefined) return '无状态字节';
    if (st === 0x41) return 'ACK 0x41';
    if (st === 0xe0) return '不支持 0xE0';
    return '状态 0x' + st.toString(16).toUpperCase();
  }

  function awBytesHex(b) {
    return b < 16 ? '0' + b.toString(16).toUpperCase() : b.toString(16).toUpperCase();
  }

  function awHms() {
    var d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
      + ':' + String(d.getSeconds()).padStart(2, '0');
  }

  /// 最近 5 次回读采样表：只关心 0x17/00 回包的负载字节怎么变
  function awRenderHist() {
    var box = $('awHist');
    if (!box) return;
    if (!awSamples.length) {
      box.innerHTML = '<p class="val">采样：暂无。连上后每点一次「回读」记一条（最多 ' + AW_SAMPLE_MAX + ' 条）。</p>';
      return;
    }
    var rows = awSamples.map(function (s) {
      return '<tr><td>' + s.t + '</td><td>' + s.st + '</td><td>' + s.p + '</td><td>' + s.mark + '</td></tr>';
    }).join('');
    box.innerHTML = '<table class="awHist"><thead><tr><th>时间</th><th>状态</th><th>负载</th><th>对比上次</th></tr></thead><tbody>'
      + rows + '</tbody></table>'
      + '<p class="val">最近 ' + awSamples.length + ' 次回读采样 · 新的一条在最上</p>';
  }

  function awHistText() {
    if (!awSamples.length) return '';
    var lines = ['# AW558 0x17/00 回读采样 · ' + awSamples.length + ' 条 · 最新在上'];
    awSamples.forEach(function (s) {
      lines.push(s.t + '  ' + s.raw + '  [' + s.st + '] (' + s.mark + ')');
    });
    return lines.join('\n');
  }

  function awReadLine(t) {
    var out = $('awReadOut');
    if (out) out.textContent = t;
  }

  /// 把最近一次回包的原始 hex 复制出来，方便把 09 A5 17 … 直接贴给作者排错
  async function awCopyRaw() {
    if (!awLastRaw) { awReadLine('回读：还没有回包可复制，先点「回读」'); return; }
    var ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(awLastRaw);
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) {
      try {
        var ta = document.createElement('textarea');
        ta.value = awLastRaw;
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e2) { ok = false; }
    }
    log('AW558 回读 · 复制回包 ' + awLastRaw + (ok ? ' · 已写入剪贴板' : ' · 剪贴板被拒，请手动选中'), ok ? 'ok' : 'dim');
    if (!ok) awReadLine('回读：' + awLastRaw + '（剪贴板被拒，请手动选中）');
  }

  /// 把最近 5 条采样整段粘出来：一次带走多帧，便于对照负载变化
  async function awCopyHist() {
    var txt = awHistText();
    if (!txt) { awReadLine('回读：还没有采样，先连上设备点几次「回读」'); return; }
    var ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e2) { ok = false; }
    }
    log('AW558 回读 · 复制最近 ' + awSamples.length + ' 条回包'
      + (ok ? ' · 已写入剪贴板' : ' · 剪贴板被拒，请手动选中'), ok ? 'ok' : 'dim');
    if (!ok) awReadLine('回读：复制被拒，采样见下方表格');
  }

  /// 17/00 回包负载：[按键标志位(恒 01，不含按键)] [当前 DPI 档索引，0 基]
  /// 结论来自 AlienMAC 真机 12000 点采样 + 按 DPI 键观察索引 01→02（2026-12-03）
  function awDpiMark(slot) {
    var cells = document.querySelectorAll('#awDpiRow .dpiCell');
    [].forEach.call(cells, function (c, i) { c.classList.toggle('is-cur', i === slot); });
  }

  function awReadDpiSlot(r) {
    if (!r || r.cmd !== 0x17 || r.sub !== 0x00 || !r.payload || r.payload.length < 2) return '';
    var slot = r.payload[1];
    if (slot > 4) return '';
    awDpiMark(slot);
    return ' · 当前第 ' + (slot + 1) + ' 档';
  }

  async function awRead(label) {
    awStateLine();
    var out = $('awReadOut');
    var pre = label ? (label + ' · ') : '';
    if (!ready || !active || active.kind !== KIND.MOUSE5A) {
      if (out) out.textContent = pre + '回读：先连接 AW558';
      return;
    }
    try {
      var task = waitInput(500);
      await mouseSend(mouseFrame([0x5a, 0x17, 0x00]));
      var ev = await task;
      if (!ev) {
        if (out) out.textContent = pre + '回读：设备 500ms 无输入报告';
        log('AW558 回读 · 0x17/00 无回应', 'dim');
        return;
      }
      var arr = [], v = ev.data;
      for (var i = 0; i < Math.min(v.byteLength, 16); i++) arr.push(v.getUint8(i));
      var r = awParseRx(arr);
      var p = r.payload.length ? hexStr(r.payload) : '空';
      var diff = '';
      if (awLastRx && r.payload.length) {
        diff = awLastRx.join(',') === r.payload.join(',') ? ' · 负载与上次相同' : ' · 负载与上次不同';
      }
      if (r.payload.length) awLastRx = r.payload.slice();
      awLastRaw = hexStr(r.raw);
      var mark = awSamples.length ? (awSamples[0].p === p ? '与上次相同' : '与上次不同') : '首条';
      awSamples.unshift({ t: awHms(), st: awStName(r.st), p: p, raw: awLastRaw, mark: mark });
      if (awSamples.length > AW_SAMPLE_MAX) awSamples.length = AW_SAMPLE_MAX;
      awRenderHist();
      var txt = pre + '回读：' + awHms() + ' · LEN 0x' + awBytesHex(r.len)
        + ' · CMD 0x' + awBytesHex(r.cmd) + '/0x' + awBytesHex(r.sub)
        + ' · ' + awStName(r.st)
        + ' · 负载 ' + p + diff + awReadDpiSlot(r);
      if (out) out.textContent = txt;
      log('AW558 回读 · 0x17/00 回应 ' + hexStr(r.raw) + ' · ' + awStName(r.st) + diff, r.st === 0x41 ? 'ok' : 'dim');
    } catch (e) {
      if (out) out.textContent = pre + '回读失败：' + (e.message || e);
    }
  }

  async function awBlackout() {
    try { await mouseApply([mSingle([0, 0, 0], 0)], '关灯'); log('AW558 关灯（固件是否真熄灭以肉眼为准）', 'dim'); }
    catch (e) { fail(e); }
  }

  async function awPerf() {
    var rate = parseInt($('awRate').value, 10) - 1;
    var sleepIdx = parseInt($('awSleep').value, 10);
    var breath = $('awBreath').checked;
    var welcome = parseInt($('awWelcome').value, 10);
    try {
      await mouseApply([mRate(rate), mSleep(sleepIdx, breath), mBoot(welcome)], '性能');
    } catch (e) { fail(e); }
  }

  /// AW558 官方只有 3 档（DPI_1…3，默认 800/1600/3200）。协议里 5 个槽位仍在，
  /// 但 4/5 号是 Blackhand（AW958/959）的 9000/12000 档，本机固定关闭、界面不显示。
  async function awDpi() {
    var inputs = document.querySelectorAll('#awDpiRow .dpiIn');
    var ys = document.querySelectorAll('#awDpiRow .dpiY');
    var flags = document.querySelectorAll('#awDpiRow .dpiEn');
    var xy = $('awDpiXY') && $('awDpiXY').checked;
    var frames = [];
    var en = [];
    for (var i = 0; i < 5; i++) {
      var has = i < inputs.length;
      var vx = has ? (parseInt(inputs[i].value, 10) || 800) : 3200;
      var vy = (xy && has && ys[i]) ? (parseInt(ys[i].value, 10) || vx) : vx;
      frames.push(mDpi(i, dpiCode(vx), dpiCode(vy)));
      en.push(has && flags[i] && flags[i].checked ? 1 : 0);
    }
    frames.push(mDpiEnable(en));
    try { await mouseApply(frames, 'DPI' + (xy ? '（X/Y 分离）' : '')); } catch (e) { fail(e); }
  }

  /* ---------- 13 键宏功能码 + 宏序列 ---------- */

  async function awFuncApply() {
    var sels = document.querySelectorAll('#awFuncGrid select');
    var codes = [].map.call(sels, function (sel) { return parseInt(sel.value, 10) || 0; });
    while (codes.length < 13) codes.push(0);
    aw.funcs = codes.slice(0, 13);
    var sniper = [];
    codes.forEach(function (c, i) { if (c === 2) sniper.push(AW_BUTTONS[i]); });
    try {
      await mouseApply([mFuncCodes(codes)], '功能码');
      log('宏功能码 · ' + (sniper.length ? '狙击键：' + sniper.join('、') : '全部默认行为'), 'ok');
    } catch (e) { fail(e); }
  }

  async function awMacroWrite() {
    var btn = parseInt($('awMacroBtn').value, 10) || 0;
    var parsed = awParseMacro($('awMacroText').value);
    if (parsed.bad.length) {
      log('宏脚本有 ' + parsed.bad.length + ' 行无法解析：' + parsed.bad.slice(0, 3).join(' / '), 'err');
      return;
    }
    var steps = parsed.steps.slice();
    if (!steps.length) { log('宏序列为空，未下发', 'err'); return; }
    var last = steps[steps.length - 1];
    if (last[0] !== MACRO_KIND.end) steps.push([MACRO_KIND.end, 0, 0]);
    if (steps.length > MACRO_MAX_EVENTS) {
      log('宏 ' + steps.length + ' 个事件超出上限 ' + MACRO_MAX_EVENTS + '，未下发', 'err');
      return;
    }
    var bytes = [];
    steps.forEach(function (st) { bytes.push(st[0], st[1], st[2]); });
    if (bytes.length > MACRO_MAX_BYTES) {
      log('宏 ' + bytes.length + 'B 超出上限 ' + MACRO_MAX_BYTES + 'B，未下发', 'err');
      return;
    }
    var frames = [mMacroHeader(btn, bytes.length)];
    for (var off = 0, seq = 0; off < bytes.length; off += MACRO_CHUNK, seq++) {
      frames.push(mMacroChunk(seq, bytes.slice(off, off + MACRO_CHUNK)));
    }
    frames.push(mMacroFinal(btn));
    try {
      await mouseApply(frames, '宏·' + AW_BUTTONS[btn]);
      log('宏写入 ' + AW_BUTTONS[btn] + ' · ' + steps.length + ' 事件 / ' + bytes.length + 'B / ' + frames.length + ' 帧', 'ok');
    } catch (e) { fail(e); }
  }

  /* ---------- AW558 能力体检 ---------- */
  /* 4 条只读命令，全部在 AW558 真机上验过（AlienMAC v2.20.8/Docs/aw558-hardware-probe.md）。
     回包状态：41 支持 / E0 设备没有这条命令 / 其它 失败 / 超时 无回包。 */
  var AW_PROBES = [
    { cmd: 0x17, sub: 0x00, name: '读按键状态', body: [0x5a, 0x17, 0x00] },
    { cmd: 0x14, sub: 0x02, name: '读传感器参数', body: [0x5a, 0x14, 0x02],
      note: '元数据没有 SensorParameter，LOD / 表面参数不可调' },
    { cmd: 0x21, sub: 0x01, name: '读宏（前进键）', body: [0x5a, 0x21, 0x01, 0x00, 0x03],
      note: '宏只能由主机侧保存，固件不支持回读' },
    { cmd: 0x14, sub: 0x00, name: '表面校准', body: [0x5a, 0x14, 0x00],
      note: '官方界面不提供，仅 Blackhand 系列有' }
  ];

  var AW_CAP_LABEL = { ok: '支持', no: '不支持', warn: '失败', none: '无回包', off: '未连接' };

  function awCapCmd(p) { return awBytesHex(p.cmd) + '/' + awBytesHex(p.sub); }

  function awRenderCap(rows, summary) {
    var box = $('awCap');
    if (!box) return;
    var tr = rows.map(function (r) {
      return '<tr><td>' + r.cmd + '</td><td>' + r.name + '</td>'
        + '<td><span class="capSt ' + r.st + '">' + AW_CAP_LABEL[r.st] + '</span></td>'
        + '<td>' + r.detail + '</td></tr>';
    }).join('');
    box.innerHTML = '<table><thead><tr><th>命令</th><th>项目</th><th>结论</th><th>说明</th></tr></thead><tbody>'
      + tr + '</tbody></table><p class="val">' + summary + '</p>';
  }

  async function awProbeAll() {
    if (!ready || !active || active.kind !== KIND.MOUSE5A) {
      awRenderCap(AW_PROBES.map(function (p) {
        return { cmd: awCapCmd(p), name: p.name, st: 'off', detail: '先连接 AW558' };
      }), '未连接，体检未执行');
      return;
    }
    var rows = [];
    for (var i = 0; i < AW_PROBES.length; i++) {
      var p = AW_PROBES[i];
      var row = { cmd: awCapCmd(p), name: p.name, st: 'none', detail: '' };
      try {
        var task = waitInput(400);
        await mouseSend(mouseFrame(p.body));
        var ev = await task;
        if (!ev) {
          row.st = 'none';
          row.detail = '设备在，但这条命令没回话';
        } else {
          var arr = [];
          for (var k = 0; k < Math.min(ev.data.byteLength, 16); k++) arr.push(ev.data.getUint8(k));
          var r = awParseRx(arr);
          if (r.st === 0x41) {
            row.st = 'ok';
            if (p.cmd === 0x17 && r.payload.length >= 2) {
              awDpiMark(r.payload[1]);
              row.detail = '当前第 ' + (r.payload[1] + 1) + ' 档';
            } else row.detail = '回包 ' + hexStr(r.raw);
          } else if (r.st === 0xe0) {
            row.st = 'no';
            row.detail = p.note || '设备没有这条命令';
          } else {
            row.st = 'warn';
            row.detail = awStName(r.st) + ' · ' + hexStr(r.raw);
          }
        }
      } catch (e) {
        row.st = 'warn';
        row.detail = e.message || String(e);
      }
      rows.push(row);
      await sleep(40);
    }
    function cnt(st) { return rows.filter(function (r) { return r.st === st; }).length; }
    var parts = [];
    if (cnt('ok')) parts.push(cnt('ok') + ' 支持');
    if (cnt('no')) parts.push(cnt('no') + ' 不支持');
    if (cnt('warn')) parts.push(cnt('warn') + ' 失败');
    if (cnt('none')) parts.push(cnt('none') + ' 无回包');
    awRenderCap(rows, rows.length + ' 项：' + parts.join(' · '));
    log('AW558 能力体检 · ' + parts.join(' · '), cnt('warn') ? 'dim' : 'ok');
  }

  async function awReset() {
    try {
      await mouseApply([mReset()], '恢复默认');
      log('恢复默认未在 AlienMAC 侧验证（verifiedReset=false），以灯效与按键是否回出厂为准', 'dim');
      await sleep(400);
      await awRead('复位后');
    } catch (e) { fail(e); }
  }

  /* ---------- 外设 65B 帧族（AW510K / AW410K） ---------- */

  /* OpenRGB 的 65 字节缓冲把 report id 0 放在 [0]，WebHID 的 sendReport 只收 payload，故丢掉首字节 */
  function buf65() { return new Uint8Array(65); }
  async function write65(buf) { await active.dev.sendReport(0, buf.slice(1)); }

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
      elProbe.textContent = 'Feature 0x20/0x02 无回读，设备未响应配置查询。灯区数沿用 ' + pz.count + '（可在试控台手动发帧）。';
      log('Legacy 配置查询无回读', 'dim');
      return;
    }
    var d = (resp.buffer ? new DataView(resp.buffer, resp.byteOffset || 0, resp.byteLength) : new DataView(resp));
    var platform = (d.getUint8(4) << 8) | d.getUint8(5);
    var zones = d.getUint8(6);
    var raw = [];
    for (var i = 0; i < Math.min(d.byteLength, 16); i++) raw.push(d.getUint8(i));
    var synced = applyLegZones(zones);
    elProbe.textContent = '配置回读: ' + hexStr(raw) +
      '\nplatform 0x' + platform.toString(16).toUpperCase().padStart(4, '0') + ' · zones ' + zones +
      (synced ? '\n→ 灯区数已按回读同步为 ' + pz.count +
        (legZoneNames ? '（' + legZoneNames.join(' / ') + '）' : '') : '');
    log('Legacy 配置 · platform 0x' + platform.toString(16).toUpperCase() + ' · zones ' + zones, 'ok');
    if (synced) {
      log('灯区数按回读同步 → ' + pz.count + ' 个索引', 'ok');
      renderZones();
    }
    return zones;
  }

  /* 逐区直色：34B 帧里直接塞索引列表（0 基）。同一帧最多带 26 个索引 ——
   * 0x27 的索引区从 b[7] 起、帧长 33，33-7=26；0x26 亮度从 b[5] 起是 28，取小者。 */
  /// 34B 直色帧（纯函数，无硬件自检也走这一份）：ids 为空 = 全部灯区
  function legColorFrame(ids, c) {
    var list = (ids && ids.length ? ids : range(0, pz.count - 1)).slice(0, LEG_MAX_ZONES);
    if (!list.length) return null;
    var b = new Uint8Array(33);
    b[0] = 0x03; b[1] = 0x27; b[2] = c[0]; b[3] = c[1]; b[4] = c[2];
    b[5] = 0; b[6] = list.length;
    for (var i = 0; i < list.length; i++) b[7 + i] = list[i];
    return { buf: b, list: list };
  }

  async function legZone(ids, c) {
    var f = legColorFrame(ids, c);
    if (!f) return;
    await legCmd(f.buf);
    log('Legacy 分区直色 · ' + rgb2hex(c) + ' · idx ' + f.list.join(','), 'tx');
    bump();
  }

  async function legColor(c) {
    await legZone(null, c);
  }

  /* 无硬件自检口：控制台里 __afxDiag.modelOf([...]) / .frame([...], [r,g,b]) / .zones(4)
   * 用来核对「认机型 / 灯区数 / 34B 帧字节」这三件事，不碰任何设备。 */
  var diagPrevActive;
  window.__afxDiag = {
    modelOf: function (pairs) { return resolveModel(pairs || []); },
    families: function () { return FAMILIES.map(function (f) { return { id: f.id, tag: f.tag, need: f.need }; }); },
    zones: function (n) { return applyLegZones(n); },
    zoneNames: function () { return legZoneNames ? legZoneNames.slice() : null; },
    pz: function () { return { count: pz.count, on: pz.on.slice() }; },
    frame: function (ids, rgb) {
      var f = legColorFrame(ids || null, rgb || [1, 2, 3]);
      return f ? { bytes: Array.prototype.slice.call(f.buf, 0, 16), indices: f.list } : null;
    },
    /* 按 34B 族的「已连接」状态渲染一次灯区条，把标题与小格标题读回来 ——
       没有真机也能验「4 盏用 AWCC 名字」这条 UI 分支 */
    previewLegacy: function (n, keep) {
      /* 记住「真实连接」，不是上一次的 diag 假设备 —— 否则连点两次 keep 会把假设备当成真身留下面 */
      if (diagPrevActive === undefined) diagPrevActive = active;
      active = { kind: KIND.LEGACY34, name: 'diag · 0550', pid: 0x0550, vendorId: 0x187c, family: null };
      applyLegZones(n);
      renderZones();
      paintDevMap();
      var out = {
        title: elZoneTitle.textContent,
        chips: [].map.call(elZones.children, function (c) { return c.title + '|' + c.textContent; })
      };
      if (!keep) {
        active = diagPrevActive;
        diagPrevActive = undefined;
        renderZones();
        paintDevMap();
      }
      return out;
    }
  };

  /* ---------- APIv2：9B Output（ReportID 2，4bit 色，AlienFX-SDK 调用链） ---------- */

  var v2chain = 1;

  async function v2Cmd(payload) {
    await active.dev.sendReport(0x02, payload);
    await sleep(20);
  }

  async function v2Color(c) {
    var n = pz.count > 8 ? 8 : pz.count;
    for (var i = 0; i < n; i++) {
      var mask = 1 << i;
      var b = new Uint8Array(8);
      b[0] = 0x03; b[1] = v2chain;
      b[2] = (mask >> 16) & 0xff; b[3] = (mask >> 8) & 0xff; b[4] = mask & 0xff;
      b[5] = (c[0] & 0xf0) | ((c[1] & 0xf0) >> 4);
      b[6] = (c[2] & 0xf0);
      await v2Cmd(b);
    }
    await v2Cmd(new Uint8Array([0x04]));
    v2chain = v2chain >= 0xff ? 1 : v2chain + 1;
    log('APIv2 直色 · ' + rgb2hex(c) + ' · ' + n + ' 灯', 'tx');
    bump();
  }

  async function v2Dim(percent) {
    var b = new Uint8Array([0x1c, Math.round(percent * 0.64), 0x01]);  // 0..64 刻度
    await v2Cmd(b);
    log('APIv2 亮度 · ' + percent + '%', 'tx');
  }

  /* ---------- APIv5：64B Feature（ReportID 0xCC，Darfon 逐键键盘） ---------- */

  async function v5Cmd(payload) {
    await active.dev.sendFeatureReport(0xcc, payload);
    await sleep(20);
  }

  async function v5Color(c) {
    var n = pz.count > 12 ? 12 : pz.count;
    var pos = 0;
    while (pos < n) {
      var b = new Uint8Array(63);
      b[0] = 0x8c; b[1] = 0x02;
      for (var slot = 3; slot < 63 && pos < n; slot += 4) {
        b[slot] = pos + 1; b[slot + 1] = c[0]; b[slot + 2] = c[1]; b[slot + 3] = c[2];
        pos++;
      }
      await v5Cmd(b);
    }
    await v5Cmd(new Uint8Array([0x8c, 0x13]));
    log('APIv5 直色 · ' + rgb2hex(c), 'tx');
    bump();
  }

  /* ---------- APIv6：65B Interrupt（187C 65B / Microchip 显示器） ---------- */

  var v6bright = 0x64;   // SDK 用 0..64 刻度

  async function v6Color(c, only) {
    var ids = only ? [only] : [];
    if (!only) for (var i = 0; i < pz.count; i++) ids.push(i);
    for (var k = 0; k < ids.length; k++) {
      var id = ids[k];
      var b = new Uint8Array(64);
      b.fill(0xff);
      b[0] = 0x92; b[1] = 0x37; b[2] = 0x0a;
      b[5] = 0x87; b[7] = 0x04;               // 0x87 直色 / TCode 4
      b[8] = id; b[9] = c[0]; b[10] = c[1]; b[11] = c[2];
      b[12] = v6bright;
      b[13] = (c[0] ^ c[1] ^ c[2] ^ id ^ 0x08) & 0xff;   // SDK 的校验掩码
      await active.dev.sendReport(0, b);
      await sleep(20);
    }
    log('APIv6 直色 · ' + rgb2hex(c) + ' · ' + ids.length + ' 灯', 'tx');
    bump();
  }

  /* ---------- APIv7：65B Interrupt（Primax / AW610M 鼠标） ---------- */

  async function v7Color(c) {
    var n = pz.count > 4 ? 4 : pz.count;
    for (var i = 1; i <= n; i++) {
      var b = new Uint8Array(64);
      b[0] = 0x40; b[1] = 0x10; b[2] = 0x0c; b[3] = 0x00;
      b[4] = 0x01;                            // 直色
      b[5] = 0x64;                            // 亮度 0..100
      b[6] = i; b[7] = c[0]; b[8] = c[1]; b[9] = c[2];
      await active.dev.sendReport(0, b);
      await sleep(20);
    }
    var u = new Uint8Array(64);
    u[0] = 0x40; u[1] = 0x60; u[2] = 0x07; u[3] = 0x00;
    u[4] = 0xc0; u[5] = 0x4e; u[6] = 0x00; u[7] = 0x01;
    await active.dev.sendReport(0, u);
    log('APIv7 直色 · ' + rgb2hex(c), 'tx');
    bump();
  }

  /* ---------- 显示器：AW3423DWF（187C:100E，OpenRGB 协议） ---------- */

  var MON_ZONES = [
    { id: 0x01, name: '背面 Logo' },
    { id: 0x02, name: '编号灯' },
    { id: 0x08, name: '电源键' }
  ];
  var mon = { rgb: [[0, 240, 240], [240, 0, 240], [168, 85, 247]] };
  var OEM_KEY = [0xf5, 0x3f, 0xc1, 0x39, 0x44, 0x3a, 0x31, 0x79, 0x0d, 0xb1, 0x82, 0x76];

  async function monWrite(p) {
    await active.dev.sendReport(0, p);
  }

  function waitInput(ms) {
    return new Promise(function (resolve) {
      var done = false;
      var t = setTimeout(function () {
        if (done) return;
        done = true;
        pendingInput = null;
        resolve(null);
      }, ms);
      pendingInput = function (ev) {
        if (done) return;
        done = true;
        clearTimeout(t);
        resolve(ev);
      };
    });
  }

  async function monResponse() {
    var ev = await waitInput(400);
    if (ev) {
      var v = ev.data, arr = [];
      for (var i = 0; i < Math.min(v.byteLength, 17); i++) arr.push(v.getUint8(i));
      return arr;
    }
    try {
      var r = await active.dev.receiveFeatureReport(0);
      if (r && r.byteLength) {
        var a2 = [];
        for (var j = 0; j < Math.min(r.byteLength, 17); j++) a2.push(r.getUint8(j));
        return a2;
      }
    } catch (e) { /* 无 feature 回读 */ }
    return null;
  }

  /// OpenRGB GenerateKey：先按 OEM 表展开 8 字节种子，再用回包做奇偶分支异或
  function monKey(resp) {
    var syn = [0, 0, 0, 0, 0, 0, 0, 0], ok = 0, sk = 0;
    while (ok < OEM_KEY.length && sk < 8) {
      var subLen = (OEM_KEY[ok] & 1) + ((OEM_KEY[ok] & 0x10) >> 4);
      for (var i = 0; i < subLen && sk < 8; i++) {
        syn[sk] = OEM_KEY[ok + 1] ^ OEM_KEY[ok];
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
    if (!resp || resp.length < 16) {
      throw new Error('显示器没回登录挑战：浏览器可能收不到该接口的 input report');
    }
    var key = monKey(resp);
    var lp = new Uint8Array(192);
    lp[0] = 0x40; lp[1] = 0xe1; lp[2] = 0x02;
    for (var i = 0; i < 8; i++) lp[64 + i] = key[i];
    await monWrite(lp);
    log('显示器登录 · challenge ' + hexStr(resp.slice(0, 8)) + ' · key ' + hexStr(key), 'tx');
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
    log('显示器上色 · 0x' + ledId.toString(16).toUpperCase() + ' → ' + rgb2hex(c), 'tx');
  }

  async function monApply(only) {
    if (!active || active.kind !== KIND.MONITOR) return;
    try {
      for (var i = 0; i < MON_ZONES.length; i++) {
        if (only !== undefined && only !== i) continue;
        await monSendColor(MON_ZONES[i].id, mon.rgb[i]);
      }
      bump();
      setStatus('显示器灯效已下发', 'on');
    } catch (e) { fail(e); }
  }

  function renderMonZones() {
    var box = $('monZones');
    if (!box) return;
    box.innerHTML = '';
    MON_ZONES.forEach(function (z, i) {
      var row = document.createElement('div');
      row.className = 'row';
      row.style.marginTop = '8px';
      row.innerHTML = '<label style="min-width:78px">' + z.name + '</label>' +
        '<input type="color" value="' + rgb2hex(mon.rgb[i]) + '">' +
        '<span class="val">LED 0x' + z.id.toString(16).toUpperCase() + '</span>';
      row.querySelector('input').addEventListener('input', function (e) {
        mon.rgb[i] = hex2rgb(e.target.value);
        syncOut();
      });
      box.appendChild(row);
    });
  }

  /* ---------- 试控台：未知 Alienware 设备 ---------- */

  function parseHex(s) {
    var clean = String(s || '').replace(/0x/gi, ' ').replace(/[^0-9a-fA-F]/g, ' ').trim();
    if (!clean) return [];
    return clean.split(/\s+/).filter(Boolean).map(function (t) {
      var v = parseInt(t, 16);
      if (isNaN(v) || v > 255) throw new Error('非法字节: ' + t);
      return v;
    });
  }

  function firstReportId(list) {
    return list && list.length ? (list[0].id || 0) : 0;
  }

  async function rawSend(hexText, channel, padLen) {
    if (!active) throw new Error('未连接设备');
    var bytes = parseHex(hexText);
    if (!bytes.length) throw new Error('帧为空');
    var isFeat = channel === 'feature';
    var rid = firstReportId(isFeat ? active.feat : active.out);
    var cap = chanLen(isFeat ? 'featureReports' : 'outputReports', rid);
    if (cap > 0) {
      // 粘贴的是含 Report ID 的整帧 → 自动剥掉首字节
      if (bytes.length === cap + 1 && bytes[0] === rid) {
        bytes = bytes.slice(1);
        log('试控 · 已剥掉 Report ID 0x' + rid.toString(16).toUpperCase() + '，按 ' + cap + 'B 数据发', 'dim');
      }
      if (bytes.length > cap) throw new Error('帧 ' + bytes.length + 'B 超过该接口单帧 ' + cap + 'B（不含 Report ID），请先缩短');
      if (padLen > cap) {
        log('试控 · 补齐 ' + padLen + 'B 超过单帧 ' + cap + 'B，按 ' + cap + 'B 发', 'dim');
        padLen = cap;
      }
    }
    var len = Math.max(padLen || 0, bytes.length);
    var buf = new Uint8Array(len);
    for (var i = 0; i < bytes.length; i++) buf[i] = bytes[i];
    if (isFeat) {
      if (!active.feat || !active.feat.length) throw new Error('这条接口没有 feature 报告');
      await active.dev.sendFeatureReport(rid, buf);
      log('试控 · feature ' + rid + ' · ' + hexStr(bytes), 'tx');
      return 'feature';
    }
    try {
      await active.dev.sendReport(rid, buf);
      log('试控 · output ' + rid + ' · ' + hexStr(bytes), 'tx');
      return 'output';
    } catch (e1) {
      if (!active.feat || !active.feat.length) throw e1;
      try {
        await active.dev.sendFeatureReport(firstReportId(active.feat), buf);
        log('试控 · output 被拒（' + (e1.message || e1) + '）改 feature · ' + hexStr(bytes), 'tx');
        return 'feature';
      } catch (e2) {
        throw new Error('output 被拒（' + (e1.message || e1) + '）；feature 回退也失败（' + (e2.message || e2) + '）');
      }
    }
  }

  /* ---------- 通用应用 ---------- */

  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function bump() { sessions++; if (soloList) hintSolo(); else elHint.textContent = '已下发 ' + sessions + ' 次会话'; }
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

  /* ---------- 坞底灯带：把 11 个可寻址位平铺成一条实时预览 ----------
     侧栏那张卡是用 11 段 <i> 铺出来的；这里复用同一份 computeColors()，
     预览和真正下发的帧同源，模式 / 基色 / 亮度 / 单区开关都跟着走。 */
  var elBand = $('zband');
  var BAND_TICKS = [4, 7, 9];   /* 键盘|人头、触控板|Tron、Tron|屏缘 三处分组刻度 */
  var bandRaf = 0, bandAt = 0, bandSig = '';

  function bandNodes() {
    if (!elBand) return null;
    if (!elBand.children.length) {
      var html = '';
      for (var i = 0; i < ZONES.length; i++) {
        html += '<i data-z="' + (i + 1) + '"' +
                (BAND_TICKS.indexOf(i + 1) >= 0 ? ' data-tick="1"' : '') + '></i>';
      }
      elBand.innerHTML = html;
    }
    return elBand.children;
  }

  function bandPaint() {
    var nodes = bandNodes();
    if (!nodes) return;
    var cols;
    if (active && active.kind !== KIND.BUILTIN) {
      /* 鼠标 / 显示器 / 旧版外设：协议里没有分区，整条就是一个基色 */
      var flat = mode === 'off' ? [0, 0, 0] : baseRgb;
      cols = [];
      for (var j = 0; j < nodes.length; j++) cols.push(flat);
    } else {
      cols = computeColors();
    }
    if (soloList && state.on.filter(Boolean).length !== soloList.length) { soloList = null; soloSaved = null; }
    for (var k = 0; k < nodes.length && k < cols.length; k++) {
      nodes[k].style.setProperty('--c', rgb2hex(cols[k]));
      /* 索引小格的灯点在灯带里跟随实时颜色（含 06 这种机位图上没有的区） */
      if (elZones && elZones.children[k]) elZones.children[k].style.setProperty('--zc', rgb2hex(cols[k]));
      nodes[k].classList.toggle('is-solo', soloHas(k));
      nodes[k].classList.toggle('is-sel', k === bandSel && !soloHas(k));
    }
    paintDrag();
    paintDevMap();
    var bri = (parseInt($('brightness').value, 10) || 100) / 100;
    /* 试灯时盯着单块容易刺眼，预览整体压一档；硬件亮度不动 */
    elBand.style.opacity = String((0.44 + 0.56 * bri) * (soloList ? 0.82 : 1));
    if (btnBandAll) btnBandAll.hidden = !soloList;
  }

  /* ---------- 灯带：点按单区试灯 / 按住拖过一串选连续多段 ---------- */
  var soloList = null, soloSaved = null;   /* 试灯中的段，多段时是一整条连续区间 */
  var bandSel = -1;                        /* 键盘/点按选中的主段，-1 表示没选 */
  var dragA = -1, dragB = -1, dragging = false;
  var btnBandAll = $('btnBandAll');

  function soloHas(i) { return !!soloList && soloList.indexOf(i) >= 0; }

  /* 选段同步到下面那排灯区卡：眼睛不用在灯带和 11 张卡之间来回找 */
  /* ---------- 灯区索引：一行小格，悬停看编号/地址，点一下开关 ---------- */
  var hoverZone = -1;
  var ZGROUPS = [
    { name: '键盘', idx: [0, 1, 2, 3] },
    { name: '人头', idx: [4] },
    { name: '顶盖', idx: [5] },
    { name: '触控板', idx: [6] },
    { name: 'Tron', idx: [7, 8] },
    { name: '屏缘', idx: [9, 10] }
  ];

  function zShort(i) { return ('0' + (i + 1)).slice(-2); }

  function zDetailDefault() {
    var lit = 0, i, g;
    for (i = 0; i < ZONES.length; i++) if (state.on[i]) lit++;
    var parts = [];
    for (g = 0; g < ZGROUPS.length; g++) {
      var it = ZGROUPS[g], n = 0;
      for (i = 0; i < it.idx.length; i++) if (state.on[it.idx[i]]) n++;
      parts.push(it.name + n);
    }
    return (active ? '已亮' : '预览') + ' <b>' + lit + '/' + ZONES.length + '</b> · ' + parts.join(' · ') +
           (active ? '' : ' · 未连接，仅演示');
  }

  function zDetailOf(i) {
    var z = ZONES[i];
    return '<b>' + zShort(i) + '</b> ' + z.name + ' · chain ' + z.chain +
      ' · 0x' + z.mask.toString(16).padStart(6, '0').toUpperCase() +
      ' · ' + (state.on[i] ? '开' : '关') +
      (i === 5 ? ' · 合盖才可见，机位图不显示' : '');
  }

  function zDetailSet(i) {
    if (!elZDetail) return;
    if (active && active.kind !== KIND.BUILTIN) {
      /* 小格只写 Z1/Z2，全名放在这行里 —— 4 盏的机器直接用 AWCC 的灯名 */
      elZDetail.textContent = (active.kind === KIND.LEGACY34 && legZoneNames)
        ? legZoneNames.map(function (n, k) { return 'Z' + (k + 1) + ' ' + n; }).join(' · ') +
          ' · 点小格逐盏开关'
        : '点小格逐区开关 · 灯带拖选可多段试灯';
      return;
    }
    elZDetail.innerHTML = (i >= 0 && i < ZONES.length) ? zDetailOf(i) : zDetailDefault();
  }

  function zHover(i) {
    if (hoverZone === i) return;
    hoverZone = i;
    zDetailSet(i);
    if (elZones) for (var k = 0; k < elZones.children.length; k++) {
      elZones.children[k].classList.toggle('is-hover', k === i);
    }
    if (elMapBody) {
      var ms = elMapBody.querySelectorAll('.dm-z');
      for (var m = 0; m < ms.length; m++) {
        ms[m].classList.toggle('is-focus', (parseInt(ms[m].dataset.z, 10) - 1) === i);
      }
    }
  }

  /* 索引行：悬停联动机位图与详情行（只挂一次） */
  if (elZones) {
    elZones.addEventListener('mouseover', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.zchip') : null;
      if (!t) return;
      var k = Array.prototype.indexOf.call(elZones.children, t);
      if (k >= 0) zHover(k);
    });
    elZones.addEventListener('mouseleave', function () { zHover(-1); });
  }

  function syncSelCard() {
    if (!elZones) return;
    for (var i = 0; i < elZones.children.length; i++) {
      elZones.children[i].classList.toggle('is-sel', soloHas(i) || i === bandSel);
    }
  }

  /* 拖动过程中的实时框选，松手才真正生效 */
  function paintDrag() {
    var nodes = bandNodes();
    if (!nodes) return;
    var a = Math.min(dragA, dragB), b = Math.max(dragA, dragB);
    for (var k = 0; k < nodes.length; k++) {
      nodes[k].classList.toggle('is-pick', dragging && k >= a && k <= b);
    }
  }

  /* 悬停提示走标题右侧那条 hint，不另做浮标——浮标必压模式条 */
  function hintIdle() { zHover(-1); elHint.textContent = '已下发 ' + sessions + ' 次会话'; }
  function hintAt(idx) {
    zHover(idx);
    if (!(idx >= 0 && idx < ZONES.length)) { hintIdle(); return; }
    elHint.textContent = ('0' + (idx + 1)).slice(-2) + ' · ' + ZONES[idx].name +
      (soloHas(idx) ? ' · 框选中的段，再点复原'
                    : (state.on[idx] ? ' · 点一下熄灭这段' : ' · 点一下点亮这段'));
  }
  /* 试灯中的常驻提示：单段说名字，多段说区间 */
  function hintSolo() {
    if (!soloList) { hintIdle(); return; }
    if (soloList.length > 1) {
      var a = soloList[0], b = soloList[soloList.length - 1];
      elHint.textContent = ('0' + (a + 1)).slice(-2) + '–' + ('0' + (b + 1)).slice(-2) +
        ' · ' + soloList.length + ' 段 · 已点亮，再点复原';
    } else {
      hintAt(soloList[0]);
    }
  }
  function hintRange(a, b) {
    var n = b - a + 1;
    elHint.textContent = ('0' + (a + 1)).slice(-2) + '–' + ('0' + (b + 1)).slice(-2) +
      ' · ' + n + ' 段连续 · 松开只亮这一片';
  }

  /* 一次点亮一段或一整条区间；同一组再点一次就复原 */
  function bandPick(list) {
    if (active && active.kind !== KIND.BUILTIN) return;
    list = (list || []).filter(function (i) { return i >= 0 && i < ZONES.length; })
                       .sort(function (a, b) { return a - b; });
    if (!list.length) return;
    var same = !!soloList && soloList.length === list.length &&
               soloList.every(function (v, i) { return v === list[i]; });
    if (same) {
      if (soloSaved) state.on = soloSaved;
      soloList = null; soloSaved = null;
      log('试灯结束 · 恢复 ' + state.on.filter(Boolean).length + ' / ' + ZONES.length + ' 区', 'dim');
    } else {
      if (!soloList) soloSaved = state.on.slice();
      soloList = list;
      for (var i = 0; i < ZONES.length; i++) state.on[i] = list.indexOf(i) >= 0;
      if (list.length > 1) {
        log('试灯 · ' + ZONES[list[0]].name + ' → ' + ZONES[list[list.length - 1]].name +
            ' · ' + list.length + ' 段，其余压黑', 'dim');
      } else {
        log('单区试灯 · ' + ZONES[list[0]].name + ' · 其余压黑，再点这一段复原', 'dim');
      }
    }
    renderZones();
    applyOnce();
    bandPaint();
    syncSelCard();
    renderBpick();
  }

  function bandSolo(idx) { bandPick([idx]); }

  /* 单击灯区 = 只翻转这一段，其余灯区原样不动。
     之前是「只亮这一段、其余压黑」，全亮时点某段会变成只剩它亮，方向正好相反。 */
  function bandTap(idx) {
    bandSel = idx;
    if (idx < 0 || idx >= ZONES.length) return;
    if (soloList) {                    /* 退出框选试灯态，先回到原来那张开关表 */
      if (soloSaved) state.on = soloSaved.slice();
      soloList = null; soloSaved = null;
    }
    state.on[idx] = !state.on[idx];
    log('灯区 ' + ('0' + (idx + 1)).slice(-2) + ' · ' + ZONES[idx].name + ' · ' +
        (state.on[idx] ? '点亮' : '熄灭') + ' · 其余保持', 'dim');
    renderZones();
    applyOnce();
    bandPaint();
    syncSelCard();
    renderBpick();
  }

  /* 试灯态下的一键复原：不用回去找那一段 */
  function bandAll() {
    if (!soloList) return;
    bandPick(soloList.slice());
    hintIdle();
  }
  if (btnBandAll) btnBandAll.addEventListener('click', bandAll);

  if (elBand) {
    /* 指针被捕获后 e.target 会变成容器本身，所以按坐标反查；落在间隙里就按几何折算 */
    var bandIdxOf = function (e) {
      var x = e.clientX, y = e.clientY;
      var hit = document.elementFromPoint(x, y);
      if (hit && hit.tagName === 'I' && elBand.contains(hit)) return parseInt(hit.dataset.z, 10) - 1;
      var r = elBand.getBoundingClientRect();
      if (!r.width || x < r.left - 4 || x > r.right + 4) return -1;
      var i = Math.floor((x - r.left) / (r.width / ZONES.length));
      return Math.max(0, Math.min(ZONES.length - 1, i));
    };

    elBand.addEventListener('mouseover', function (e) {
      var i = bandIdxOf(e);
      if (i < 0 || dragging) return;
      /* 悬停在已点亮的区间里，别把区间提示改回单段 */
      if (soloList && soloHas(i) && soloList.length > 1) { hintSolo(); return; }
      hintAt(i);
    });
    elBand.addEventListener('mouseleave', function () {
      if (dragging) return;
      if (soloList) hintSolo(); else hintIdle();
    });

    /* 按住横向拖过几段 = 一次点亮这一条；点一下 = 单段 */
    elBand.addEventListener('pointerdown', function (e) {
      var i = bandIdxOf(e);
      if (i < 0) return;
      if (active && active.kind !== KIND.BUILTIN) return;
      if (e.button && e.button !== 0) return;
      dragging = true; dragA = i; dragB = i; bandSel = i;
      elBand.classList.add('is-drag');
      try { elBand.setPointerCapture(e.pointerId); } catch (err) {}
      elBand.focus({ preventScroll: true });
      paintDrag(); syncSelCard();
      hintAt(i);
      e.preventDefault();
    });
    elBand.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var i = bandIdxOf(e);
      if (i < 0 || i === dragB) return;
      dragB = i;
      paintDrag();
      var a = Math.min(dragA, dragB), b = Math.max(dragA, dragB);
      if (a !== b) hintRange(a, b); else hintAt(i);
    });
    var bandDrop = function (e) {
      if (!dragging) return;
      var same = dragA === dragB;
      var a = Math.min(dragA, dragB), b = Math.max(dragA, dragB);
      dragging = false; dragA = -1; dragB = -1;
      elBand.classList.remove('is-drag');
      try { elBand.releasePointerCapture(e.pointerId); } catch (err) {}
      if (same) {
        if (soloList && soloHas(a)) bandAll(); else bandTap(a);
      } else {
        var range = (function () { var r = []; for (var k = a; k <= b; k++) r.push(k); return r; })();
        saveBpick(range);
        bandPick(range);
      }
      if (soloList) hintSolo(); else hintIdle();
      paintDrag();
    };
    elBand.addEventListener('pointerup', bandDrop);
    document.addEventListener('pointerup', function (e) { if (dragging) bandDrop(e); });
    elBand.addEventListener('pointercancel', function (e) {
      if (!dragging) return;
      dragging = false; dragA = -1; dragB = -1;
      elBand.classList.remove('is-drag');
      try { elBand.releasePointerCapture(e.pointerId); } catch (err) {}
      paintDrag();
    });

    /* 键盘党：←/→ 选段，空格试灯，Esc 复原 */
    elBand.addEventListener('focus', function () {
      if (bandSel < 0) { bandSel = 0; bandPaint(); syncSelCard(); }
      if (soloList) hintSolo(); else hintAt(bandSel);
    });
    elBand.addEventListener('blur', function () {
      if (dragging) return;
      bandSel = -1; bandPaint(); syncSelCard();
      if (soloList) hintSolo(); else hintIdle();
    });
    elBand.addEventListener('keydown', function (e) {
      var n = ZONES.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (active && active.kind !== KIND.BUILTIN) return;
        bandSel = bandSel < 0 ? (e.key === 'ArrowRight' ? 0 : n - 1)
                              : (bandSel + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
        bandPaint(); syncSelCard(); hintAt(bandSel);
      } else if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
        e.preventDefault();
        if (active && active.kind !== KIND.BUILTIN) return;
        if (bandSel < 0) bandSel = 0;
        bandTap(bandSel);
        if (soloList) hintSolo(); else hintAt(bandSel);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (soloList) { bandAll(); bandPaint(); syncSelCard(); }
      }
    });
  }

  /* ---------- 灯带区间预设：键盘 / 人头+Logo / Tron / 屏缘，外加最近拖出来的那一条 ---------- */
  var elBpick = $('bpick');
  var BPICK = [
    { name: '键盘', range: [0, 1, 2, 3] },
    { name: '人头+Logo', range: [4, 5] },
    { name: 'Tron', range: [7, 8] },
    { name: '屏缘', range: [9, 10] }
  ];
  var bpickMine = null;   /* 最近一次拖出来的区间，存本地，刷新还在 */

  try {
    var saved = JSON.parse(localStorage.getItem('rj-afx-bpick') || 'null');
    if (saved && saved.length >= 2) bpickMine = saved;
  } catch (e) {}

  function saveBpick(list) {
    bpickMine = list.slice();
    try { localStorage.setItem('rj-afx-bpick', JSON.stringify(bpickMine)); } catch (e) {}
  }

  function sameRange(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function rangeLabel(list) {
    var a = list[0] + 1, b = list[list.length - 1] + 1;
    return ('0' + a).slice(-2) + '–' + ('0' + b).slice(-2);
  }

  function renderBpick() {
    if (!elBpick) return;
    var html = '';
    var list = BPICK.slice();
    if (bpickMine) list.push({ name: '上次', range: bpickMine, mine: true });
    for (var i = 0; i < list.length; i++) {
      var g = list[i];
      var on = sameRange(soloList, g.range);
      html += '<button type="button" data-i="' + i + '"' +
              (g.mine ? ' class="is-custom"' : '') +
              ' aria-pressed="' + (on ? 'true' : 'false') + '">' +
              '<span class="k">' + rangeLabel(g.range) + '</span>' + g.name + '</button>';
    }
    elBpick.innerHTML = html;
    for (var j = 0; j < elBpick.children.length; j++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var g = list[parseInt(btn.dataset.i, 10)];
          if (!g) return;
          if (sameRange(soloList, g.range)) { bandAll(); }
          else { bandSel = g.range[0]; bandPick(g.range); }
          bandPaint(); syncSelCard();
          if (soloList) hintSolo(); else hintIdle();
          renderBpick();
        });
      })(elBpick.children[j]);
    }
  }

  /* ---------- 机位示意：对应型号的俯视图，11 个热点实时跟着灯走 ---------- */
  var elMap = $('devmap'), elMapBody = $('dmBody'), elMapModel = $('dmModel'), elMapFoot = $('dmFoot');
  var elMapImg = $('dmImg');
  var mapKind = '';

  function mapMarkup(kind) {
    if (kind === 'mouse') {
      return {
        model: 'AW558 · 整机单色',
        pic: '/img/devices/aw558.webp',
        html: '<svg viewBox="0 0 360 200" role="img" aria-label="AW558 鼠标机位示意">' +
          '<path class="dm-body" d="M180 18c32 0 49 29 49 68v22c0 33-21 54-49 54s-49-21-49-54V86c0-39 17-68 49-68z"/>' +
          '<path class="dm-z" data-z="1" d="M180 38c25 0 39 23 39 54v12c0 27-17 44-39 44s-39-17-39-44V92c0-31 14-54 39-54z"/>' +
          '<rect class="dm-panel" x="174" y="52" width="12" height="26" rx="6"/>' +
          '<rect class="dm-panel" x="132" y="96" width="9" height="16" rx="3"/>' +
          '<rect class="dm-panel" x="132" y="118" width="9" height="16" rx="3"/>' +
          '<line class="dm-hinge" x1="180" y1="86" x2="180" y2="140" stroke="rgba(255,255,255,.14)" stroke-width="1"/>' +
          '</svg>',
        foot: '鼠标没有分区：<b>整机一个基色 + 亮度</b>，点模型或灯带都走同一条帧。'
      };
    }
    if (kind === 'mon') {
      return {
        model: 'AW3423DWF · 屏背三点',
        pic: '/img/devices/aw3423.webp',
        html: '<svg viewBox="0 0 360 190" role="img" aria-label="AW3423DWF 显示器机位示意">' +
          '<rect class="dm-body" x="34" y="26" width="292" height="106" rx="8"/>' +
          '<rect class="dm-panel" x="42" y="34" width="276" height="90" rx="4"/>' +
          '<rect class="dm-body" x="168" y="132" width="24" height="26" rx="3"/>' +
          '<rect class="dm-body" x="118" y="156" width="124" height="10" rx="5"/>' +
          '<circle class="dm-z" data-z="1" cx="80" cy="79" r="7"/>' +
          '<circle class="dm-z" data-z="2" cx="180" cy="79" r="7"/>' +
          '<circle class="dm-z" data-z="3" cx="280" cy="79" r="7"/>' +
          '</svg>',
        foot: '显示器是屏背三点灯：<b>整块同色</b>，点任意一点即试。'
      };
    }
    var keys = '<line x1="66" y1="151" x2="294" y2="151"/><line x1="66" y1="162" x2="294" y2="162"/>';
    return {
      model: 'Alienware 17 R4 · 11 区',
      pic: '/img/devices/aw17r4.webp?v=487',
      html: '<svg viewBox="0 0 360 210" role="img" aria-label="Alienware 17 R4 俯视机位示意">' +
        '<path class="dm-body" d="M52 12h256l14 116-9 74H47l-9-74z"/>' +
        '<line class="dm-hinge" x1="60" y1="122" x2="300" y2="122" stroke="rgba(255,255,255,.14)" stroke-width="1"/>' +
        '<rect class="dm-screen" x="54" y="14" width="252" height="104" rx="6"/>' +
        '<rect class="dm-panel" x="60" y="20" width="240" height="92" rx="3"/>' +
        '<rect class="dm-z" data-z="10" x="54" y="20" width="6" height="92" rx="2"/>' +
        '<rect class="dm-z" data-z="11" x="300" y="20" width="6" height="92" rx="2"/>' +
        '<circle class="dm-z" data-z="5" cx="180" cy="124" r="6.5"/>' +
        '<rect class="dm-z" data-z="1" x="66" y="130" width="58" height="42" rx="4"/>' +
        '<rect class="dm-z" data-z="2" x="128" y="130" width="58" height="42" rx="4"/>' +
        '<rect class="dm-z" data-z="3" x="190" y="130" width="58" height="42" rx="4"/>' +
        '<rect class="dm-z" data-z="4" x="252" y="130" width="42" height="42" rx="4"/>' +
        '<g class="dm-keys">' + keys + '</g>' +
        '<rect class="dm-z" data-z="7" x="152" y="178" width="56" height="22" rx="4"/>' +
        '<rect class="dm-z" data-z="8" x="42" y="118" width="6" height="74" rx="3"/>' +
        '<rect class="dm-z" data-z="9" x="312" y="118" width="6" height="74" rx="3"/>' +
        '</svg>',
      foot: '键盘 1–4 · 人头 5 · 触控板 7 · Tron 8–9 · 屏缘 10–11；' +
            '<b>06 顶盖 Logo 合盖才看见</b>，只挂在上面那条灯带上。'
    };
  }

  function paintDevMap() {
    if (!elMap || !elMapBody) return;
    /* 机位图是按 17 R4 的 11 个可寻址位画的；34B / 65B 外设族的灯区数和位置都不一样
       （Area-51m R2 的机身只有 4 盏），继续摆 17 R4 的键盘图会让人以为点的是键盘段。 */
    var other = !!(active && active.kind !== KIND.BUILTIN);
    elMap.hidden = other;
    if (other) return;
    var kind = active ? (active.kind === KIND.MOUSE5A ? 'mouse'
                      : active.kind === KIND.MONITOR ? 'mon' : 'kbd') : 'kbd';
    if (mapKind !== kind) {
      var m = mapMarkup(kind);
      elMapBody.innerHTML = m.html;
      if (elMapModel) elMapModel.textContent = m.model;
      if (elMapImg) {
        if (elMapImg.getAttribute('src') !== m.pic) elMapImg.setAttribute('src', m.pic);
        elMapImg.alt = m.model + ' 型号示意图';
      }
      if (elMapFoot) elMapFoot.innerHTML = '<span class="lg">' + m.foot + '</span>';
      mapKind = kind;
    }
    var els = elMapBody.querySelectorAll('.dm-z');
    var flat = rgb2hex(mode === 'off' ? [0, 0, 0] : baseRgb);
    var cols = (active && active.kind !== KIND.BUILTIN) ? null : computeColors();
    for (var i = 0; i < els.length; i++) {
      var z = parseInt(els[i].dataset.z, 10) - 1;
      var hex = cols ? rgb2hex(cols[z]) : flat;
      var lit = state.on[z] && mode !== 'off';
      els[i].setAttribute('fill', hex);
      /* 没点的区暗下去；试某一片时，其余也压一档，跟灯带一致 */
      els[i].style.opacity = String(lit ? (soloList && !soloHas(z) ? 0.3 : 1) : 0.16);
      els[i].style.filter = lit ? 'drop-shadow(0 0 7px ' + hex + ')' : 'none';

      els[i].classList.toggle('is-solo', soloHas(z));
      els[i].classList.toggle('is-sel', z === bandSel && !soloHas(z));
      els[i].classList.toggle('is-focus', z === hoverZone);
    }
  }

  if (elMapBody) {
    var mapIdxOf = function (t) {
      while (t && t !== elMapBody) {
        if (t.dataset && t.dataset.z) return parseInt(t.dataset.z, 10) - 1;
        t = t.parentNode;
      }
      return -1;
    };
    elMapBody.addEventListener('click', function (e) {
      var i = mapIdxOf(e.target);
      if (i < 0) return;
      bandTap(i);
      bandPaint(); syncSelCard(); renderBpick();
      if (soloList) hintSolo(); else hintAt(i);
    });
    elMapBody.addEventListener('mouseover', function (e) {
      var i = mapIdxOf(e.target);
      if (i < 0 || dragging) return;
      if (soloList && soloHas(i) && soloList.length > 1) { hintSolo(); return; }
      hintAt(i);
    });
    elMapBody.addEventListener('mouseleave', function () {
      if (soloList) hintSolo(); else hintIdle();
    });
  }

  /* ---------- 灯控对象：键盘 / 鼠标 / 显示器，一键切目标 ---------- */
  var TGT = [
    { key: 'builtin', label: '键盘', kinds: [KIND.BUILTIN, KIND.PERI65, KIND.LEGACY34, KIND.V2, KIND.V5, KIND.V6] },
    { key: 'mouse', label: '鼠标', kinds: [KIND.MOUSE5A] },
    { key: 'monitor', label: '显示器', kinds: [KIND.MONITOR] }
  ];

  function tgtDevs(def) {
    return devs.filter(function (r) { return def.kinds.indexOf(r.kind) >= 0; });
  }

  function renderTargets() {
    var btns = document.querySelectorAll('#tgts button');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i], def = null;
      for (var j = 0; j < TGT.length; j++) if (TGT[j].key === b.dataset.t) def = TGT[j];
      if (!def) continue;
      var have = tgtDevs(def);
      var on = !!(active && def.kinds.indexOf(active.kind) >= 0);
      b.dataset.have = have.length ? '1' : '0';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.disabled = !have.length && !on;
      b.title = have.length
        ? have.length + ' 个已授权接口 · ' + have[0].name
        : '没有已授权的' + def.label + '，先点「全部 HID」授权';
    }
  }

  [].forEach.call(document.querySelectorAll('#tgts button'), function (b) {
    b.addEventListener('click', function () {
      var def = null;
      for (var j = 0; j < TGT.length; j++) if (TGT[j].key === b.dataset.t) def = TGT[j];
      if (!def) return;
      var have = tgtDevs(def);
      if (!have.length) { log('没有已授权的' + def.label + '，先点「全部 HID」授权', 'err'); return; }
      var rec = pickBest(have);
      if (rec === active) return;
      log('切换灯控对象 · ' + def.label + ' · ' + rec.name, 'dim');
      activate(rec);
    });
  });

  /* 会动的档位逐帧刷；静态档只在状态真的变了才重画，别空转 */
  function bandTick(ts) {
    bandRaf = requestAnimationFrame(bandTick);
    if (document.hidden) return;
    var moving = mode !== 'static' && mode !== 'off';   /* 没连设备也要能看动效预览 */
    /* 静态档省电，90ms 一帧足够；动效档压到 40ms，机位图跟着灯带一起顺 */
    if (ts - bandAt < (moving ? 40 : 90)) return;
    bandAt = ts;

    var sig = mode + '|' + rgb2hex(baseRgb) + '|' + $('brightness').value + '|' +
              state.on.join('') + '|' + (active ? active.kind : '-');
    if (!moving && sig === bandSig) return;
    bandSig = sig;
    bandPaint();
  }

  /// 静态一次下发：撞上动效 tick 占着通道时不放弃，退 25ms 再看，最多等 8 次（约 200ms，够一个 tick 跑完）。
  /// 之前 busy 就裸 return —— 动效升到 7 次/秒后通道几乎没空档，点常亮/全亮/灯区一次都不发（真机抓到 0 帧）。
  var applyRetry = 0;

  async function applyOnce() {
    if (!ready || !active) { applyRetry = 0; if (!active) hintOffline('这次操作'); return; }
    /* 动效在跑（timer 非空）时不要插完整会话：下一个 tick（≤144ms）本来就会带上新状态，
       硬发 29 帧会占住通道约 500ms，灯会明显停一下。 */
    if (active.kind === KIND.BUILTIN && timer) return;
    if (busy) {
      if (applyRetry < 8) { applyRetry++; setTimeout(function () { applyOnce(); }, 25); return; }
      applyRetry = 0;
      return;
    }
    applyRetry = 0;
    busy = true;
    try {
      if (active.kind === KIND.BUILTIN) {
        var colors = computeColors();
        await builtinSession(ZONES.map(function (z, i) { return colorFrame(z, colors[i]); }));
      } else if (active.kind === KIND.PERI65) {
        await periStatic(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.LEGACY34) {
        await legColor(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.MOUSE5A) {
        if (mode === 'off') await awBlackout(); else await awApply();
      } else if (active.kind === KIND.V2) {
        await v2Color(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.V5) {
        await v5Color(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.V6) {
        await v6Color(mode === 'off' ? [0, 0, 0] : baseRgb);
      } else if (active.kind === KIND.V7) {
        await v7Color(mode === 'off' ? [0, 0, 0] : baseRgb);
      }
    } catch (e) { fail(e); }
    finally { busy = false; if (pendingBright !== null) flushBright(); }
  }

  /* 动效档自己排下一 tick：上一 tick 跑完再按「目标周期」补足余量，
     不用 setInterval 硬顶 —— 一 tick ~190ms 比 40/48ms 的周期长得多，
     硬顶只会让 applyOnce 被 busy 挡掉大半，节奏还乱。 */
  var animToken = 0;

  async function animTick(token) {
    if (token !== animToken) return;
    if (!ready || !active || active.kind !== KIND.BUILTIN) return;
    if (busy) { timer = setTimeout(function () { animTick(token); }, 20); return; }   // 等别的会话跑完再接着动
    busy = true;
    var t0 = (window.performance || Date).now();
    try {
      var colors = computeColors();
      await builtinAnim(ZONES.map(function (z, i) { return colorFrame(z, colors[i]); }));
    } catch (e) { fail(e); }
    busy = false;
    if (pendingBright !== null) flushBright();
    if (token !== animToken) return;
    var period = mode === 'heartbeat' ? 40 : 48;
    var dt = (window.performance || Date).now() - t0;
    timer = setTimeout(function () { animTick(token); }, Math.max(0, period - dt));
  }

  function loopOn() {
    loopOff();
    if (!active) return;
    if (active.kind !== KIND.BUILTIN) { applyOnce(); return; }
    if (mode === 'static' || mode === 'off') { applyOnce(); return; }
    animToken++;
    var tok = animToken;
    (async function () {
      await builtinPrelude();
      if (tok === animToken) animTick(tok);   // 复位期间被切档/断开就不接着发了
    })();
  }

  function loopOff() {
    animToken++;
    if (timer) { clearTimeout(timer); timer = null; }
  }

  /* ---------- 守护：被 AWCC / AlienMAC 抢回后自动盖回来 ---------- */

  /// 实测（2026-12-11 · 17 R4）：AWCC 空闲时完全不轮询 HID（12 秒内读 0 写 0），
  /// 但用户点 AWCC、切自己的主题、或 AlienwareAlienFXController 重启时，它会整机重刷一遍，
  /// 灯色被抢回自家主题。网页这边没有「灯被改了」的通知（HID 只回 12B ACK，不含状态），
  /// 所以只能用定时补发来抢：静态/全灭档每 2.5s 重发一次颜色 + 提交（16 帧 ≈ 123ms，约 5% 占空），
  /// 动效档本来就每秒 7 次在刷，不需要守护。页面在后台（document.hidden）时停手，省电也省 HID 通道。
  var guardOn = true;
  var guardToken = 0;
  var guardTimer = null;
  var GUARD_MS = 2500;

  function guardRender() {
    var s = $('guardState');
    if (!s) return;
    if (!guardOn) { s.textContent = '关'; s.className = 'val chip'; return; }
    if (!ready || !active) { s.textContent = '待连接'; s.className = 'val chip'; return; }
    if (active.kind !== KIND.BUILTIN) { s.textContent = '仅内置灯'; s.className = 'val chip'; return; }
    if (mode !== 'static' && mode !== 'off') { s.textContent = '动效直刷'; s.className = 'val chip'; return; }
    s.textContent = document.hidden ? '后台暂停' : '运行中';
    s.className = 'val chip';
  }

  function guardStop() {
    guardToken++;
    if (guardTimer) { clearTimeout(guardTimer); guardTimer = null; }
    guardRender();
  }

  async function guardPush() {
    if (!ready || !active || active.kind !== KIND.BUILTIN) return;
    if (busy || timer || connecting) return;
    busy = true;
    try {
      var colors = computeColors();
      await builtinAnim(ZONES.map(function (z, i) { return colorFrame(z, colors[i]); }), true);
    } catch (e) {
      /* 守护失败不弹错条：下一轮会再试，别把一次抢发失败渲染成「页面坏了」。
         若 tick 被拒（AWCC 刚把设备踢回存储槽主题），退一步用完整会话把它拉回来。 */
      window.__afxGuardMiss = (window.__afxGuardMiss || 0) + 1;
      if (active && active.kind === KIND.BUILTIN) {
        try {
          var c2 = computeColors();
          await builtinSession(ZONES.map(function (z, i) { return colorFrame(z, c2[i]); }));
        } catch (e2) { /* 还失败就等下一轮 */ }
      }
    }
    busy = false;
    if (pendingBright !== null) flushBright();
  }

  function guardStart() {
    guardStop();
    if (!guardOn) return;
    var tok = guardToken;
    (async function () {
      while (tok === guardToken) {
        await sleep(GUARD_MS);
        if (tok !== guardToken) return;
        guardRender();
        if (document.hidden) continue;
        if (!ready || !active || active.kind !== KIND.BUILTIN) continue;
        if (mode !== 'static' && mode !== 'off') continue;
        await guardPush();
      }
    })();
  }

  /* ---------- 灯区渲染 ---------- */

  function zChip(label, num, color, on, onClick) {
    var c = document.createElement('button');
    c.type = 'button';
    c.className = 'zchip ' + (on ? 'on' : 'off');
    c.style.setProperty('--zc', rgb2hex(color));
    c.setAttribute('aria-label', label + ' · ' + num);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
    c.title = label;   // 小格只放得下 Z1/Z2，全名留给悬停
    c.innerHTML = '<i></i>' + num;
    c.addEventListener('click', onClick);
    return c;
  }

  /* 17 R4 实测：宏键只跟亮度、电源键是电源状态灯，二者都不吃实时颜色 */
  var ZONE_NOTE = '<b style="color:#a5a5bd;font-weight:600">外星人头、顶盖 Logo 的蓝通道天生偏弱</b>：这两片的红通道强、绿和蓝弱，橙色已按色相补偿，' +
    '但黄色、紫色、青色、蓝色下它们仍会比键盘暗、偏色——这是灯珠功率差异，不是漏发，软件改不动。<br>' +
    '<b style="color:#a5a5bd;font-weight:600">11 区之外还有两处灯不吃颜色</b>：1×5 宏键在 AWCC 官方表里只跟亮度（brightnessOnly），电源键由 <code>0x08</code> 电源状态块驱动——<strong style="color:#6ba8ff">蓝</strong>是电池、<strong style="color:#ff9900">橙</strong>是外接电源。实测 <code>chain 1 · 0x000100</code> 与 <code>chain 13 · 0x0F0210</code> 下发均无变化，所以它们不随本页改色，不是漏发。';
  function zoneNote(show) {
    var p = $('zoneNote'), box = $('zoneNoteBox');
    if (!p) return;
    if (show && !p.innerHTML) p.innerHTML = ZONE_NOTE;
    /* 长文收在折叠条里：整行由 box 控制显隐，正文常驻，展开即见全文 */
    p.hidden = false;
    if (box) box.hidden = !show;
  }

  function renderZones() {
    elZones.innerHTML = '';
    /* 未连接时这些区只是面板预览，视觉上压一档，跟「已亮」区分开 */
    elZones.classList.toggle('is-preview', !active);
    if (active && active.kind === KIND.MOUSE5A) return;
    if (active && (active.kind === KIND.V2 || active.kind === KIND.V5 || active.kind === KIND.V6 || active.kind === KIND.V7)) return;
    if (!active || active.kind === KIND.BUILTIN) {
      zoneNote(true);
      elZoneTitle.textContent = '灯区 · ' + ZONES.length + ' 个可寻址位';
      ZONES.forEach(function (z, i) {
        elZones.appendChild(zChip(
          z.name,
          zShort(i),
          state.rgb[i], state.on[i],
          function () {
            state.on[i] = !state.on[i];
            renderZones();
            zHover(hoverZone);
            savePrefs();
            applyOnce();
          }));
      });
    } else if (active.kind === KIND.LEGACY34) {
      /* 34B 族按「索引区」认灯：索引是 0 基，一帧最多 26 个。
         4 区的机器（Area-51m R2 那类）直接用 AWCC 表里的灯名，别再说「区域 1..4」。 */
      zoneNote(false);
      elZoneTitle.textContent = legZoneNames
        ? '灯区 · ' + pz.count + ' 盏（AWCC 表命名）'
        : '整机分区 · 1–' + pz.count + '（逐区试）';
      for (var i = 0; i < pz.count; i++) {
        (function (idx) {
          var nm = legZoneNames ? legZoneNames[idx] : '区域 ' + (idx + 1);
          elZones.appendChild(zChip(
            nm,
            'Z' + (idx + 1),
            pz.on[idx] ? baseRgb : [40, 40, 48], pz.on[idx],
            function () {
              pz.on[idx] = !pz.on[idx];
              renderZones();
              zHover(hoverZone);
              legZone([idx], pz.on[idx] ? baseRgb : [0, 0, 0]).catch(fail);
            }));
        })(i);
      }
    } else {
      zoneNote(false);
      elZoneTitle.textContent = '外设分区 · 1–' + pz.count + '（逐区试）';
      for (var i = 0; i < pz.count; i++) {
        (function (idx) {
          elZones.appendChild(zChip(
            '区域 ' + (idx + 1),
            'Z' + (idx + 1),
            pz.on[idx] ? baseRgb : [40, 40, 48], pz.on[idx],
            function () {
              pz.on[idx] = !pz.on[idx];
              renderZones();
              zHover(hoverZone);
              periStatic(pz.on[idx] ? baseRgb : [0, 0, 0], [idx + 1]).catch(fail);
            }));
        })(i);
      }
    }
    syncSelCard();
    zDetailSet(hoverZone);
  }

  /* ---------- 连接 ---------- */

  /* 逐个接口独立打开：同一只设备会枚举成多个 HID 接口，
   * 其中能写的只有一个，其余打不开是常态，不能因此整轮连接失败。 */
  function renderDiag(rows, source) {
    if (!elProbe || !rows.length) return;
    var lines = ['接口体检 · ' + source + ' · ' + rows.length + ' 个入口'];
    rows.forEach(function (r) {
      var tail = r.ok ? (r.writable
                         ? (r.mouse ? ' · 可写（0x5A 帧按 64B 下发，描述符只报 9B）' : ' · 可写')
                         : ' · 只读（不带长报告）')
                      : (r.sys ? ' · 系统独占集合（macOS 不允许打开，正常）' : ' · ' + r.err);
      lines.push((r.ok ? '✔ ' : '✘ ') + r.name + ' · ' + r.usage +
                 ' · out ' + r.out + ' · feat ' + r.feat + tail);
    });
    elProbe.textContent = lines.join('\n');
  }

  async function adoptAll(list, source) {
    var recs = [], rows = [];
    for (var i = 0; i < list.length; i++) {
      var d = list[i];
      var prof = profileOf(d);
      var row = {
        name: (prof && prof.name) || d.productName || 'HID 设备',
        usage: usageLabel(d),
        out: sizesSummary(reportSizes(d, 'outputReports')),
        feat: sizesSummary(reportSizes(d, 'featureReports')),
        ok: false, writable: false, mouse: false, sys: systemOwned(d), err: ''
      };
      try {
        if (!d.opened) {
          try { await d.open(); }
          catch (e1) {
            /* macOS 上刚唤醒/刚枚举完的接口会瞬时返回独占，隔一拍重试一次 */
            await sleep(320);
            try { await d.open(); }
            catch (e2) { throw e2; }
          }
        }
        var rec = await register(d);
        row.ok = true;
        row.writable = rec.writable;
        row.mouse = rec.kind === KIND.MOUSE5A;
        recs.push(rec);
      } catch (e) {
        row.err = (e && e.message) ? e.message : String(e);
        log('接口未打开 · ' + row.usage + ' · ' + row.err, 'err');
      }
      rows.push(row);
    }
    renderDiag(rows, source);
    renderDevList();
    return recs;
  }

  var connecting = false;
  async function connectFlow(mode) {
    connecting = true;
    try {
      await connectFlowInner(mode);
    } finally { connecting = false; }
  }

  async function connectFlowInner(mode) {
    if (!('hid' in navigator)) {
      setStatus('当前浏览器不支持 WebHID', 'err');
      elWarn.hidden = false;
      elWarn.textContent = '请用 Chrome / Edge / Opera 桌面版打开本页（Safari 与所有手机浏览器都不支持）。';
      return;
    }
    try {
      var list;
      if (mode === 'resume') {
        list = await navigator.hid.getDevices();
        if (!list || !list.length) { btnReconnect.hidden = true; setStatus('没有已授权设备', 'err'); return; }
      } else if (mode === 'all') {
        list = await navigator.hid.requestDevice({ filters: [] });
      } else {
        list = await navigator.hid.requestDevice({ filters: enumFilters() });
      }
      if (!list || !list.length) { setStatus('未选择设备'); return; }
      var source = mode === 'resume' ? '已授权接口' : (mode === 'all' ? '全部 HID' : '厂商过滤');
      var recs = await adoptAll(list, source);
      var best = pickBest(recs);
      btnReconnect.hidden = !(await navigator.hid.getDevices()).length;
      if (!best) {
        setStatus('接口全部打不开', 'err');
        elWarn.hidden = false;
        elWarn.innerHTML = '选中的 ' + list.length + ' 个入口都没能打开。同一只鼠标/键盘在系统里会枚举成多个 HID 接口，' +
          '灯控只有「消费控制 0x000C/0x01」或「厂商自定义 0xFF00」那一条可写；' +
          '0x0001/0x02（鼠标）与 0x0001/0x06（键盘）在 macOS 上被系统独占，打不开是正常的。<br>' +
          '① 点「全部 HID」把条目一次性全勾上，体检表会标出哪条可写；<br>' +
          '② 若可写那条也失败，才是端点被别的进程攥着 —— mac 退出 AlienMAC 再连；Windows 上<b>不必卸 AWCC</b>，' +
          '临时结束 <code>AlienwareAlienFXController</code>、拔插一次再连，测完重启它就会恢复自己的主题。';
        return;
      }
      await activate(best);
    } catch (e) { fail(e); }
  }

  btnConnect.addEventListener('click', function () { connectFlow('vendor'); });

  var btnConnectAll = $('btnConnectAll');
  if (btnConnectAll) btnConnectAll.addEventListener('click', function () { connectFlow('all'); });

  btnReconnect.addEventListener('click', function () { connectFlow('resume'); });

  /* 侧栏「灯控台」卡的连接键借用面板这一套流程：授权弹窗、接口筛选、
     可写判定都只留在面板一处，卡片不再自己 requestDevice 一遍。 */
  window.__afxPanelConnect = function (mode) { return connectFlow(mode || 'vendor'); };
  window.__afxPanelDisconnect = function () { if (!btnDisconnect.disabled) btnDisconnect.click(); };
  /* 侧栏卡片要发包前先叫停面板的动画循环：两边写同一只接口，
     面板那边还在按帧刷，卡片刚上的颜色下一秒就被盖掉 */
  window.__afxPanelHold = function () { loopOff(); };

  /* ---------- 面板 ⇄ 侧栏卡片 实时同步 ----------
     两边都能直接写同一只接口，所以规矩是「谁动谁发帧，另一边只跟显示」：
     · 面板动 → syncOut() 广播状态，卡片改高亮 / 档名 / 亮度，一帧都不发
     · 卡片动 → __afxPanelMirror() 把档位、基色、亮度、三区颜色搬进面板，
       并 loopOff()：面板若还按旧档逐帧重发，卡片刚上的颜色会被盖掉。
     同步只走显示层，绝不触发 applyOnce，避免一次点击两侧各发一遍帧。 */
  var syncMute = false, extCols = null;

  function syncKind() {
    return active ? (active.kind === KIND.MOUSE5A ? 'mouse'
                   : active.kind === KIND.MONITOR ? 'mon' : 'r4') : '';
  }

  function panelState() {
    return {
      kind: syncKind(),
      mode: mode,
      effect: aw.effect,
      aw1: aw.c1.slice(), aw2: aw.c2.slice(),
      base: rgbHex(baseRgb),
      bright: parseInt($('brightness').value, 10) || 100,
      mon: mon.rgb.map(function (c) { return rgbHex(c); }),
      cols: extCols ? extCols.slice() : null
    };
  }

  function syncOut() {
    if (syncMute) return;
    if (typeof window.__afxQuickMirror !== 'function') return;
    try { window.__afxQuickMirror(panelState()); } catch (e) { /* 卡片不在这一页，静默 */ }
  }
  window.__afxPanelState = panelState;
  window.__afxPanelSync = syncOut;

  function setModeUi(m) {
    if (!m || !document.querySelector('#modes button[data-mode="' + m + '"]')) return false;
    mode = m;
    [].forEach.call(document.querySelectorAll('#modes button'), function (o) {
      o.setAttribute('aria-pressed', o.dataset.mode === m ? 'true' : 'false');
    });
    return true;
  }

  function setEffectUi(id) {
    if (typeof id !== 'number') return false;
    aw.effect = id;
    var box = $('awEffects');
    if (box) [].forEach.call(box.children, function (o) {
      o.setAttribute('aria-pressed', String(o.dataset.eff) === String(id) ? 'true' : 'false');
    });
    return true;
  }

  function setBrightUi(v) {
    if (typeof v !== 'number' || isNaN(v)) return false;
    var bv = Math.max(BRIGHT_MIN, Math.min(100, Math.round(v)));
    $('brightness').value = String(bv);
    var lbl = $('brightVal');
    if (lbl) lbl.textContent = bv + '%';
    aw.bri = bv;
    return true;
  }

  /// 卡片写下去的档位搬回面板：只改显示与预览，不自己发包
  window.__afxPanelMirror = function (st) {
    if (!st || typeof st !== 'object') return;
    syncMute = true;
    try {
      if (Array.isArray(st.cols) && st.cols.length === ZONES.length) {
        extCols = st.cols.slice();
        for (var i = 0; i < ZONES.length; i++) {
          state.rgb[i] = hex2rgb(extCols[i]);
          state.on[i] = true;
        }
        renderZones();
      } else if (Array.isArray(st.cols)) {
        extCols = null;
      }
      if (typeof st.mode === 'string') setModeUi(st.mode);
      if (typeof st.effect === 'number') setEffectUi(st.effect);
      if (Array.isArray(st.aw1) && st.aw1.length === 3) aw.c1 = st.aw1.slice();
      if (Array.isArray(st.aw2) && st.aw2.length === 3) aw.c2 = st.aw2.slice();
      if (typeof st.base === 'string' && /^#[0-9a-f]{6}$/i.test(st.base)) {
        baseRgb = hex2rgb(st.base);
        $('picker').value = st.base.toLowerCase();
        if (!Array.isArray(st.cols)) {
          for (var j = 0; j < ZONES.length; j++) state.rgb[j] = baseRgb.slice();
          renderZones();
        }
      }
      setBrightUi(st.bright);
      if (Array.isArray(st.mon) && st.mon.length === 3) {
        mon.rgb = st.mon.map(function (h) { return hex2rgb(h); });
        renderMonZones();
      }
      awStateLine();
      savePrefs();
      /* 面板的档名跟卡片的对不上一一对应时（比如卡片的「双区」在面板记作静态配色），
         日志里留一句，免得对上号的人以为面板认错了档 */
      if (st.label) log('侧栏设置 · ' + st.label, 'dim');
      bandSig = '';
      bandPaint();
      loopOff();   /* 动画归卡片，面板只跟着显示 */
    } finally { syncMute = false; }
  };

  /* 设备上报包也给外部（回归脚本 / 别的页面）取用：不必真的去点按钮、弹新窗 */
  window.__afxPanelReport = function () { return rpBuild(); };

  btnDisconnect.addEventListener('click', async function () {
    loopOff();
    ready = false;
    if (active) {
      try { await active.dev.close(); } catch (e) { /* ignore */ }
      devs = devs.filter(function (r) { return r.dev !== active.dev; });
      active = null;
    }
    shareActive();
    btnInit.disabled = true;
    btnProbe.disabled = true;
    btnScan.disabled = true;
    btnDisconnect.disabled = true;
    elProbe.textContent = '';
    $('awCard').hidden = true;
    awLastRx = null;
    awLastRaw = '';
    awSamples = [];
    awRenderHist();
    awReadLine('回读：未连接');
    $('monCard').hidden = true;
    $('fxCard').hidden = false;
    [].forEach.call(document.querySelectorAll('#modes button'), function (b) { b.disabled = false; });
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
        var bits = 0; (r.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
        return (r.reportId || 0) + '→' + Math.round(bits / 8) + 'B';
      }).join(' ');
      var feats = (col.featureReports || []).map(function (r) {
        var bits = 0; (r.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
        return (r.reportId || 0) + '→' + Math.round(bits / 8) + 'B';
      }).join(' ');
      lines.push('#' + i + ' usage 0x' + (col.usagePage || 0).toString(16).toUpperCase() + '/' +
                 (col.usage || 0).toString(16).toUpperCase() + '  out[' + (outs || '—') + ']' +
                 '  feat[' + (feats || '—') + ']');
    });
    if (active.kind === KIND.BUILTIN) {
      lines.push('AWCC 档案 · Alienware 17 R4 · 亮度 ' + BRIGHT_MIN + '–100% · 节奏 100–1000（默认 200）' +
                 ' · 12 灯区（第 12 区 1×5 宏键 mask 0x000001 只跟随键盘亮度，无独立颜色地址；' +
                 '「宏键试探」可逐 chain 证伪）');
    }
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
    extCols = null;          /* 面板自己选色：卡片那套分区配色作废 */
    savePrefs();
    for (var i = 0; i < ZONES.length; i++) state.rgb[i] = baseRgb.slice();
    for (var j = 0; j < pz.count; j++) pz.on[j] = true;
    renderZones();
    syncOut();
    applyOnce();
  }

  $('picker').addEventListener('input', function (e) { setBase(e.target.value); });

  SWATCHES.forEach(function (hex, i) {
    var s = document.createElement('div');
    s.className = 'sw';
    s.style.background = hex;
    s.title = (SWATCH_NAMES[i] || '') + ' ' + hex;
    s.setAttribute('role', 'button');
    s.setAttribute('tabindex', '0');
    s.setAttribute('aria-label', (SWATCH_NAMES[i] || '基色') + ' ' + hex);
    var pick = function () { $('picker').value = hex; setBase(hex); };
    s.addEventListener('click', pick);
    s.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    });
    $('swatches').appendChild(s);
  });

  document.querySelectorAll('#modes button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#modes button').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      mode = b.dataset.mode;
      extCols = null;
      if (mode === 'off') {
        for (var i = 0; i < ZONES.length; i++) state.on[i] = true;
        for (var j = 0; j < pz.count; j++) pz.on[j] = true;
        renderZones();
      }
      log('模式切换 · ' + b.textContent, 'dim');
      savePrefs();
      syncOut();
      loopOn();
    });
  });
  /* 初次加载把没选中的模式也显式标成 aria-pressed=false，读屏才不会当成三个态 */
  document.querySelectorAll('#modes button').forEach(function (b) {
    if (!b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', 'false');
  });

  $('btnAllOn').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = true;
    for (var j = 0; j < pz.count; j++) pz.on[j] = true;
    renderZones();
    savePrefs();
    syncOut();
    applyOnce();
  });
  $('btnAllOff').addEventListener('click', function () {
    for (var i = 0; i < ZONES.length; i++) state.on[i] = false;
    for (var j = 0; j < pz.count; j++) pz.on[j] = false;
    renderZones();
    savePrefs();
    syncOut();
    if (active && active.kind !== KIND.BUILTIN) {
      if (active.kind === KIND.PERI65) periStatic([0, 0, 0]).catch(fail);
      else applyOnce();
    } else { applyOnce(); }
  });
  $('btnLogClear').addEventListener('click', function () { elLog.innerHTML = ''; });

  var pendingBright = null, lastBrightLog = 0;

  function flushBright() {
    if (pendingBright === null || !active || !ready || busy) return;
    var v = pendingBright;
    pendingBright = null;
    busy = true;
    var job = active.kind === KIND.BUILTIN ? sendOut([0x1c, v, 0x01])
            : active.kind === KIND.LEGACY34 ? legDim(v)
            : active.kind === KIND.V2 ? v2Dim(v)
            : active.kind === KIND.V6 ? (v6bright = Math.round(v * 0.64), v6Color(baseRgb))
            : Promise.resolve();
    job.then(function () { busy = false; flushBright(); })
       .catch(function (err) { busy = false; fail(err); });
  }

  // 内置灯亮度：0x1C + 百分制 + 0x01 全局档；AWCC 硬件下限 20%，0 保留为关灯
  $('brightness').addEventListener('input', function (e) {
    var raw = parseInt(e.target.value, 10) || 0;
    $('brightVal').textContent = raw + '%';
    savePrefs();
    syncOut();
    if (!active) return;
    var pct = raw <= 0 ? 0 : Math.max(BRIGHT_MIN, Math.min(100, raw));
    pendingBright = pct;
    var now = Date.now();
    if (now - lastBrightLog > 300) {
      lastBrightLog = now;
      log('亮度 ' + raw + '%' + (pct !== raw ? ' → 按 ' + pct + '% 发（硬件下限 ' + BRIGHT_MIN + '%）' : ''), 'dim');
    }
    flushBright();
  });

  var lastGapLog = 0;
  $('gap').addEventListener('input', function (e) {
    $('gapVal').textContent = e.target.value + 'ms';
    savePrefs();
    var now = Date.now();
    if (!active || now - lastGapLog < 300) return;
    lastGapLog = now;
    log('帧间隔 ' + e.target.value + 'ms（下一帧生效）', 'dim');
  });

  $('btempo').addEventListener('change', function (e) {
    builtinTempo = parseInt(e.target.value, 10) || 3000;
    $('btempoVal').textContent = builtinTempo + ' ms';
    savePrefs();
    log('节奏 ' + builtinTempo + ' ms（0x0E 帧，随下一次会话下发）', 'dim');
    if (active && ready && active.kind === KIND.BUILTIN) applyOnce();
  });

  /* ---------- AW558 面板 ---------- */

  (function buildAwPanel() {
    var box = $('awEffects');
    box.textContent = '';
    AW_EFFECTS.forEach(function (eff) {
      var b = document.createElement('button');
      b.textContent = eff.name;
      b.title = eff.name + (eff.en ? ' ' + eff.en : '') + ' · EffectID ' + eff.id;
      b.dataset.eff = eff.id;
      b.setAttribute('aria-pressed', eff.id === aw.effect ? 'true' : 'false');
      b.addEventListener('click', function () {
        aw.effect = eff.id;
        extCols = null;
        [].forEach.call(box.children, function (o) { o.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        syncOut();
        awApply();
      });
      box.appendChild(b);
    });

    var row = $('awDpiRow');
    row.textContent = '';
    /* 只有 3 档：AW558 元数据 DPI_1…3，默认 800/1600/3200 */
    [800, 1600, 3200].forEach(function (v, i) {
      var cell = document.createElement('div');
      cell.className = 'dpiCell';
      cell.innerHTML = '<span>DPI ' + (i + 1) + '</span>' +
        '<input class="dpiIn" type="number" min="200" max="5000" step="100" value="' + v + '" title="X 轴">' +
        '<input class="dpiY" type="number" min="200" max="5000" step="100" value="' + v + '" title="Y 轴" hidden>' +
        '<label style="font-size:10.5px;color:var(--dim2)"><input type="checkbox" class="dpiEn" checked> 启用</label>';
      row.appendChild(cell);
    });

    /* 官方 12 预设色：点色块填进当前编辑槽（色 1 / 色 2） */
    var palTarget = 1;
    var palBox = $('awPresets');
    if (palBox) {
      palBox.textContent = '';
      AW_PRESETS.forEach(function (hex) {
        var sw = document.createElement('button');
        sw.className = 'swatch';
        sw.type = 'button';
        sw.style.background = hex;
        sw.title = hex;
        sw.dataset.hex = hex;
        sw.addEventListener('click', function () {
          if (palTarget === 1) { aw.c1 = hex2rgb(hex); $('awC1').value = hex.toLowerCase(); }
          else { aw.c2 = hex2rgb(hex); $('awC2').value = hex.toLowerCase(); }
          markSwatch();
          awStateLine();
        });
        palBox.appendChild(sw);
      });
    }
    function markSwatch() {
      var cur = rgbHex(palTarget === 1 ? aw.c1 : aw.c2).toLowerCase();
      [].forEach.call(palBox ? palBox.children : [], function (sw) {
        sw.classList.toggle('on', sw.dataset.hex.toLowerCase() === cur);
      });
    }
    [].forEach.call(document.querySelectorAll('#awPalTarget button'), function (b) {
      b.addEventListener('click', function () {
        palTarget = parseInt(b.dataset.slot, 10);
        [].forEach.call(document.querySelectorAll('#awPalTarget button'), function (o) {
          o.setAttribute('aria-pressed', String(o === b));
        });
        markSwatch();
      });
    });
    if (palBox) markSwatch();

    /* X/Y 分离开关：勾上才显示每档的 Y 输入框 */
    var xyBox = $('awDpiXY');
    if (xyBox) {
      xyBox.addEventListener('change', function () {
        [].forEach.call(document.querySelectorAll('#awDpiRow .dpiY'), function (y) {
          y.hidden = !xyBox.checked;
        });
        log(xyBox.checked ? 'DPI 改为 X/Y 分离下发（两轴各占一个字节）' : 'DPI 两轴同值下发', 'dim');
      });
    }

    /* 13 键功能码网格 */
    var grid = $('awFuncGrid');
    if (grid) {
      grid.textContent = '';
      AW_BUTTONS.forEach(function (name, i) {
        var cell = document.createElement('div');
        cell.className = 'funcCell';
        var opts = AW_SWITCH_NAME.map(function (t, v) {
          return '<option value="' + v + '"' + (aw.funcs[i] === v ? ' selected' : '') + '>' + t + '</option>';
        }).join('');
        cell.innerHTML = '<span>' + name + '</span><select class="sel">' + opts + '</select>';
        grid.appendChild(cell);
      });
    }

    function markEffect() {
      [].forEach.call(box.children, function (o) {
        o.setAttribute('aria-pressed', String(parseInt(o.dataset.eff, 10) === aw.effect));
      });
    }

    $('awC1').addEventListener('input', function (e) { aw.c1 = hex2rgb(e.target.value); awStateLine(); });
    $('awC2').addEventListener('input', function (e) { aw.c2 = hex2rgb(e.target.value); awStateLine(); });
    $('awBri').addEventListener('input', function (e) {
      aw.bri = parseInt(e.target.value, 10);
      $('awBriVal').textContent = aw.bri + '%';
      awStateLine();
    });
    $('awTempo').addEventListener('change', function (e) { aw.tempo = parseInt(e.target.value, 10); awStateLine(); });
    $('awApply').addEventListener('click', function () { awApply(); });
    /* 官方蓝 = 独立灯效（EffectID 19，模式 9 + 固定 00F0F0），不吃「色 1」 */
    $('awOfficialBlue').addEventListener('click', function () {
      aw.effect = 19;
      markEffect();
      awStateLine();
      awApply();
    });
    $('awRead').addEventListener('click', function () { awRead(); });
    $('awCopy').addEventListener('click', function () { awCopyRaw(); });
    $('awCopyHist').addEventListener('click', function () { awCopyHist(); });
    awRenderHist();
    awStateLine();
    $('awBlack').addEventListener('click', function () { awBlackout(); });
    $('awReset').addEventListener('click', function () { awReset(); });
    $('awPerf').addEventListener('click', function () { awPerf(); });
    $('awDpiApply').addEventListener('click', function () { awDpi(); });
    $('awProbe').addEventListener('click', function () { awProbeAll(); });
    $('awFuncApply').addEventListener('click', function () { awFuncApply(); });
    $('awMacroWrite').addEventListener('click', function () { awMacroWrite(); });
    if ($('awMacroBtn')) {
      AW_BUTTONS.forEach(function (name, i) {
        var o = document.createElement('option');
        o.value = String(i);
        o.textContent = name + '（' + i + '）';
        $('awMacroBtn').appendChild(o);
      });
      $('awMacroBtn').value = '3';
    }
  })();

  /* ---------- 显示器面板 ---------- */

  renderMonZones();
  $('monApply').addEventListener('click', function () { monApply(); });
  $('monBlack').addEventListener('click', function () {
    var keep = mon.rgb.slice();
    mon.rgb = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    monApply().then(function () { mon.rgb = keep; });
  });

  /* ---------- 配置导出 / 导入（跨机器复刻同一套灯效） ---------- */

  $('btnCfgCopy').addEventListener('click', async function () {
    var t = JSON.stringify(prefsObj());
    $('cfgBox').value = t;
    $('cfgRow').hidden = false;
    var ok = await copyText(t);
    if (ok) log('配置已复制到剪贴板 · ' + t.length + ' 字符', 'ok');
    else {
      log('剪贴板不可用 · 配置已填进下方框，手动全选复制', 'err');
      $('cfgBox').focus();
      $('cfgBox').select();
    }
  });

  $('btnCfgPaste').addEventListener('click', function () {
    var raw = ($('cfgBox').value || '').trim();
    if (!raw) { log('先在框里粘贴一段配置 JSON', 'err'); $('cfgBox').focus(); return; }
    var p;
    try { p = JSON.parse(raw); } catch (e) { log('配置 JSON 解析失败：' + (e.message || e), 'err'); return; }
    var got = applyPrefsObj(p);
    if (got === null) { log('这段内容不是配置对象', 'err'); return; }
    renderZones();
    savePrefs();
    log('已导入配置 · ' + (got || '（无有效字段）'), 'ok');
    if (active) applyOnce();
  });

  $('btnMacro').addEventListener('click', function () { macroProbe(); });

  /* ---------- 最近会话导出：把帧流摊成可 diff 的文本 ---------- */

  function sessionText() {
    if (!lastSession) return '';
    var hexb = function (b) { return ('0' + b.toString(16)).slice(-2).toUpperCase(); };
    var L = [];
    L.push('# alienfx session · ' + lastSession.at);
    L.push('# mode=' + lastSession.mode + ' · base=' + lastSession.base + ' · bright=' + lastSession.bright + '%' +
           ' · tempo=' + lastSession.tempo + 'ms · gap=' + lastSession.gap + 'ms' +
           ' · frames=' + lastSession.frames.length + '（每行已补齐到 output 长度，尾部 00 为补位；不含 Report ID 2）');
    lastSession.frames.forEach(function (f, i) {
      L.push(('00' + (i + 1)).slice(-2) + ': ' + f.map(hexb).join(' '));
    });
    return L.join('\n');
  }

  /* ---------- 会话回放：把导出文本原样重发 ---------- */

  /// 只认 `NN: XX XX …` 这样的帧行，`#` 注释与空行直接跳过；
  /// 帧长上限 64B（v9），下限 2B —— 1B 帧没有命令码，必然是坏数据。
  function parseSessionText(t) {
    var out = [], bad = 0;
    String(t || '').split(/\r?\n/).forEach(function (line) {
      var s = line.trim();
      if (!s || s.charAt(0) === '#') return;
      var m = s.match(/^(?:[0-9A-Fa-f]+\s*:\s*)?([0-9A-Fa-f]{2}(?:[\s,]+[0-9A-Fa-f]{2})*)$/);
      if (!m) { bad++; return; }
      var bytes = m[1].split(/[^0-9A-Fa-f]+/).filter(Boolean).map(function (h) { return parseInt(h, 16); });
      if (bytes.length < 2 || bytes.length > 64) { bad++; return; }
      out.push(bytes);
    });
    return { frames: out, bad: bad };
  }

  var replayBusy = false;
  async function replaySession() {
    if (!active || active.kind !== KIND.BUILTIN) { log('会话回放只对内置灯（17 R4）有意义', 'err'); return; }
    if (replayBusy) return;
    var parsed = parseSessionText($('sessBox').value || '');
    if (!parsed.frames.length) {
      log('框里没有可回放的帧 · 先点「导出最近会话」，或粘一段 `01: 08 01` 这样的文本', 'err');
      if (parsed.bad) log('另有 ' + parsed.bad + ' 行无法解析', 'dim');
      return;
    }
    replayBusy = true;
    var keepLoop = !!timer;
    loopOff();
    while (busy) await sleep(20);
    busy = true;
    $('btnReplay').disabled = true;
    $('btnSessExport').disabled = true;
    var g = gapMs();
    var t0 = Date.now();
    log('会话回放开始 · ' + parsed.frames.length + ' 帧' + (parsed.bad ? ' · 跳过 ' + parsed.bad + ' 行' : ''), 'tx');
    try {
      for (var i = 0; i < parsed.frames.length; i++) {
        await sendOut(parsed.frames[i]);
        if (parsed.frames[i][0] === 0x0E) await sleep(46);
        else if (g) await sleep(g);
        if (i % 4 === 0) setStatus('会话回放 · ' + (i + 1) + ' / ' + parsed.frames.length, 'busy');
      }
      bump();
      setStatus('就绪 · ' + KIND_LABEL[active.kind], 'on');
      log('会话回放完成 · ' + parsed.frames.length + ' 帧 · ' + (Date.now() - t0) + 'ms · 帧按文本原样下发', 'ok');
    } catch (e) {
      log('会话回放中断 · ' + (e && e.message ? e.message : e), 'err');
    } finally {
      $('btnReplay').disabled = false;
      $('btnSessExport').disabled = false;
      busy = false;
      replayBusy = false;
      if (keepLoop) loopOn();
    }
  }

  /* ---------- 灯区表校验：拿 AWCC 自己抓的 device-init 反查我方 ZONES ---------- */

  /// 口径：device-init 是 AWCC 下发真机时抓的 134 帧，里面所有 03 颜色帧就是「官方认为这台机器有哪些灯」。
  ///   · 我方 ZONES 每条都能在抓帧里找到同 chain 同 mask 且有非黑颜色 → 有官方依据
  ///   · 抓帧里有、我方没有 → 我方漏了地址（若在 chain 1 之类的低位上出现，就是第 12 区可寻址的线索）
  ///   · 纯 00 00 00 的帧是清场/熄灭，不计灯区，单独统计
  var zoneCheckBusy = false;
  function hex6(n) { return '0x' + ('000000' + n.toString(16).toUpperCase()).slice(-6); }
  function hex3(r, g, b) {
    var h = function (v) { return ('0' + (v | 0).toString(16).toUpperCase()).slice(-2); };
    return h(r) + h(g) + h(b);
  }

  async function zoneCheck() {
    if (zoneCheckBusy) return;
    zoneCheckBusy = true;
    $('btnZoneCheck').disabled = true;
    try {
      var frames = await loadInit();
      var n03 = 0, addr = {};
      frames.forEach(function (f) {
        if (f[0] !== 0x03 || f.length < 8) return;
        n03++;
        var ch = f[1], mk = (f[2] << 16) | (f[3] << 8) | f[4];
        var k = ch + ':' + mk;
        var a = addr[k];
        if (!a) a = addr[k] = { chain: ch, mask: mk, n: 0, colors: [], black: true };
        a.n++;
        if (f[5] || f[6] || f[7]) {
          a.black = false;
          if (a.colors.length < 2) a.colors.push(hex3(f[5], f[6], f[7]));
        }
      });
      var hit = 0, mineOnly = [], extra = [], blacks = [];
      ZONES.forEach(function (z) {
        var a = addr[z.chain + ':' + z.mask];
        if (a && !a.black) hit++;
        else mineOnly.push(z.chain + ' ' + z.name);
      });
      Object.keys(addr).forEach(function (k) {
        var a = addr[k];
        if (a.black) { blacks.push('chain ' + a.chain + ' · ' + hex6(a.mask) + ' ×' + a.n); return; }
        var mine = ZONES.some(function (z) { return z.chain === a.chain && z.mask === a.mask; });
        if (!mine) extra.push(a);
      });

      log('灯区表校验 · device-init ' + frames.length + ' 帧，其中 03 颜色帧 ' + n03 + ' 条', 'tx');
      log('我方 ' + hit + '/' + ZONES.length + ' 区在 AWCC 抓帧里命中（同 chain 同 mask 且有非黑颜色）',
          hit === ZONES.length ? 'ok' : 'warn');
      extra.forEach(function (a) {
        log('AWCC 另有 chain ' + a.chain + ' · ' + hex6(a.mask) + ' · ' + a.n + ' 帧 · ' + a.colors.join(' / ') +
            ' —— 我方表里没有', 'warn');
      });
      if (mineOnly.length) log('我方有、抓帧里没见到非黑下发：' + mineOnly.join(' / '), 'dim');
      if (blacks.length) log('熄灭帧（00 00 00，只清场不计灯区）：' + blacks.join(' / '), 'dim');
      if (!extra.length) log('没有额外地址 · 11 区就是这台机器的完整可寻址集合', 'ok');
      else {
        var e = extra[0];
        var probe = [0x03, e.chain, (e.mask >> 16) & 0xff, (e.mask >> 8) & 0xff, e.mask & 0xff, 0x00, 0x00, 0xff, 0, 0, 0]
          .map(function (b) { return ('0' + b.toString(16).toUpperCase()).slice(-2); }).join(' ');
        log('想确认就把这帧粘进试控台「帧内容」下发：' + probe + '（蓝）', 'dim');
      }
    } catch (e) {
      log('灯区表校验失败 · ' + (e && e.message ? e.message : e), 'err');
    } finally {
      $('btnZoneCheck').disabled = false;
      zoneCheckBusy = false;
    }
  }

  $('btnZoneCheck').addEventListener('click', function () { zoneCheck(); });

  /* ---------- 第 12 区：试探 + 记入 ---------- */

  /// 试探：先把 11 区全灭，再只点 chain 1 · mask 0x000100，保持 5 秒，最后复原当前模式。
  /// 判定口径写进日志，三选一由此人能定：
  ///   宏键那排亮 → 这一位就是第 12 区（1×5 宏键），点「记入第 12 区」变 12 区；
  ///   别处亮     → 该位属于别的灯（键帽/电源键之类），需改归属再记；
  ///   全没亮     → bit8 对本机不生效，11 区确实就是全部。
  var z12Busy = false;
  async function probeZone12() {
    if (!active || active.kind !== KIND.BUILTIN) { log('第 12 区试探只对内置灯（17 R4）有意义 · 先连接', 'err'); return; }
    if (z12Busy) return;
    z12Busy = true;
    var keepLoop = !!timer;
    loopOff();
    while (busy) await sleep(20);
    busy = true;
    $('btnZ12').disabled = true;
    try {
      await builtinSession(ZONES.map(function (z) { return colorFrame(z, [0, 0, 0]); }));
      await builtinSession([colorFrame(Z12, [59, 130, 246])]);
      log('第 12 区试探 · 只点 chain 1 · 0x000100（蓝）· 保持 5 秒 —— 抬头看 1×5 宏键那排', 'tx');
      await sleep(5000);
      log('判定：宏键亮 → 点「记入第 12 区」；别处亮 → 该位是别的灯，先别记；全没亮 → bit8 对本机不生效', 'dim');
    } catch (e) {
      log('第 12 区试探中断 · ' + (e && e.message ? e.message : e), 'err');
    } finally {
      busy = false;
      $('btnZ12').disabled = false;
      z12Busy = false;
      applyOnce();
      if (keepLoop) loopOn();
    }
  }

  function syncZ12Btn() {
    var on = z12Wanted();
    $('btnZ12Add').textContent = on ? '移除第 12 区' : '记入第 12 区';
    $('btnZ12Add').classList.toggle('pri', on);
  }
  function toggleZ12() {
    try {
      if (z12Wanted()) { localStorage.removeItem(Z12_KEY); log('已移除第 12 区 · 刷新后回到 11 区', 'dim'); }
      else { localStorage.setItem(Z12_KEY, '1'); log('已记入第 12 区（chain 1 · 0x000100）· 刷新页面后灯区变 12 个', 'ok'); }
    } catch (e) { log('本地存储不可写 · 无痕模式下记不住，本次刷新失效', 'err'); }
    syncZ12Btn();
  }
  $('btnZ12').addEventListener('click', function () { probeZone12(); });
  $('btnZ12Add').addEventListener('click', function () { toggleZ12(); });
  syncZ12Btn();

  $('btnReplay').addEventListener('click', function () { replaySession(); });

  $('btnSessExport').addEventListener('click', async function () {
    var t = sessionText();
    if (!t) { log('还没下发过内置灯会话 · 先点全开或切个模式', 'err'); return; }
    $('sessBox').value = t;
    $('sessRow').hidden = false;
    var ok = await copyText(t);
    if (ok) log('最近会话已复制 · ' + lastSession.frames.length + ' 帧 · ' + lastSession.mode, 'ok');
    else {
      log('剪贴板不可用 · 会话已填进下方框，手动全选复制', 'err');
      $('sessBox').focus();
      $('sessBox').select();
    }
  });

  /* ---------- 试控台 ---------- */

  var TRY_KIND = { none: null, builtin: KIND.BUILTIN, v2: KIND.V2, mouse5a: KIND.MOUSE5A, peri65: KIND.PERI65, legacy34: KIND.LEGACY34, v5: KIND.V5, v6: KIND.V6, v7: KIND.V7, monitor: KIND.MONITOR };

  $('tryForce').addEventListener('change', async function (e) {
    if (!active) { log('先连一台设备再指定协议族', 'err'); return; }
    var forced = TRY_KIND[e.target.value];
    if (!forced) return;
    active.kind = forced;
    log('手动指定协议族 → ' + KIND_LABEL[forced], 'tx');
    try { await activate(active); } catch (err) { fail(err); }
  });

  $('tryTpl').addEventListener('change', function (e) {
    var v = e.target.value;
    if (!v) return;
    var f = v === 'begin' ? [0x08, DATA_ID]
          : v === 'tempo' ? tempoFrame()
          : v === 'color' ? colorFrame(ZONES[0], baseRgb)
          : v === 'bright' ? [0x1C, parseInt($('brightness').value, 10) || 100, 0x01]
          : [0x05, 0x00];
    $('tryHex').value = f.map(function (b) { return ('0' + b.toString(16)).slice(-2).toUpperCase(); }).join(' ');
    log('试控台模板 · ' + e.target.options[e.target.selectedIndex].text, 'dim');
  });

  $('trySend').addEventListener('click', async function () {
    var channel = $('tryChannel').value;
    var lenOpt = parseInt($('tryLen').value, 10) || 0;
    try {
      var used = await rawSend($('tryHex').value, channel, lenOpt || 0);
      $('tryOut').textContent = '已发送（' + used + '）';
      bump();
    } catch (e) { $('tryOut').textContent = '失败：' + (e.message || e); }
  });

  $('tryRead').addEventListener('click', async function () {
    if (!active) return;
    try {
      var r = await active.dev.receiveFeatureReport(firstReportId(active.feat));
      var arr = [];
      for (var i = 0; i < Math.min(r.byteLength, 64); i++) arr.push(r.getUint8(i));
      $('tryOut').textContent = 'feature 回读: ' + hexStr(arr);
      log('feature 回读 · ' + hexStr(arr), 'dim');
    } catch (e) { $('tryOut').textContent = '读失败：' + (e.message || e); }
  });

  /* ---------- 设备档案上报 ----------
   * 手上是别的型号的人，点一下就把「描述符指纹」交过来：这边能据此判族、补档案、写回归用例。
   * 只读 HID 描述符与浏览器型号，不碰序列号 / 唯一 ID / 位置 / 任何个人数据；
   * 用户在浏览器弹窗里授权过哪台，就只报哪台。 */
  var RP_SCHEMA = 'afx.device-report/1';
  var RP_REPO = 'https://github.com/RockJesus/rockjesus-blog';
  var rpLast = null;

  function rpHex(n, w) {
    return '0x' + (n || 0).toString(16).toUpperCase().padStart(w || 4, '0');
  }

  function rpColSizes(col, which) {
    var out = [];
    (col[which] || []).forEach(function (rep) {
      var bits = 0;
      (rep.items || []).forEach(function (it) { bits += (it.reportCount || 0) * (it.reportSize || 0); });
      out.push((rep.reportId || 0) + ':' + (bits > 0 ? Math.round(bits / 8) + 1 : 0) + 'B');
    });
    return out;
  }

  /* 一台设备的指纹：VID/PID、名称、每个 collection 的 usage 与三类报告总长。
   * 这几项就够判族——长度决定 APIv2/v3/v4/v6，usage 决定能不能写。 */
  function rpFingerprint(d) {
    var cols = [];
    try {
      (d.collections || []).forEach(function (c) {
        cols.push({
          u: rpHex(c.usagePage) + '/' + rpHex(c.usage, 2),
          out: rpColSizes(c, 'outputReports'),
          feat: rpColSizes(c, 'featureReports'),
          in: rpColSizes(c, 'inputReports')
        });
      });
    } catch (e) { /* 描述符读不全也让包发得出去 */ }
    var rec = null;
    for (var i = 0; i < devs.length; i++) { if (devs[i].dev === d) { rec = devs[i]; break; } }
    var kind = rec ? rec.kind : detectKind(d);
    var probe = rec || { kind: kind, out: reportSizes(d, 'outputReports'), feat: reportSizes(d, 'featureReports'), dev: d };
    return {
      vid: rpHex(d.vendorId), pid: rpHex(d.productId),
      name: String(d.productName || '').slice(0, 64),
      kind: kind, writable: writable(probe),
      collections: cols
    };
  }

  async function rpCollect() {
    var all = [];
    try { if (navigator.hid && navigator.hid.getDevices) all = await navigator.hid.getDevices(); } catch (e) { all = []; }
    devs.forEach(function (r) { if (all.indexOf(r.dev) < 0) all.push(r.dev); });
    return {
      schema: RP_SCHEMA,
      at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
      ua: String(navigator.userAgent || '').slice(0, 180),
      platform: String(navigator.platform || ''),
      devices: all.map(rpFingerprint)
    };
  }

  function rpTitle(rep) {
    var d = rep.devices[0] || {};
    return '设备上报 · ' + (d.name || '未知 HID') + ' · ' + (d.vid || '?') + ':' + (d.pid || '?') + ' · ' + (d.kind || 'unknown');
  }

  function rpBody(rep, compact) {
    return [
      '### 机器',
      '- 型号（我这边看到的）：' + (rep.devices.map(function (d) { return d.name || '未知'; }).join(' / ') || '—'),
      '- 系统：' + (rep.platform || '—'),
      '',
      '### 控制台读到的描述符（自动生成，别改）',
      '```json',
      compact,
      '```',
      '',
      '### 现象',
      '- 识别出的协议族：' + (rep.devices.map(function (d) {
        return d.kind + (d.writable ? '（可写）' : '（只读）');
      }).join(' / ') || '—'),
      '- 上色 / 亮度有没有反应：',
      '- 日志里有没有报错：'
    ].join('\n');
  }

  function rpUrl(rep, withBody) {
    var u = RP_REPO + '/issues/new?title=' + encodeURIComponent(rpTitle(rep));
    if (withBody) u += '&body=' + encodeURIComponent(rpBody(rep, JSON.stringify(rep)));
    return u;
  }

  function rpName(rep) {
    var d = rep.devices[0] || {};
    return ('afx-' + (d.vid || '0x0') + '-' + (d.pid || '0x0')).replace(/[^A-Za-z0-9._-]/g, '');
  }

  async function rpBuild() {
    var rep = await rpCollect();
    if (!rep.devices.length) throw new Error('还没授权过设备：先点「连接 Alienware 设备」授权一次，再回来上报');
    rpLast = rep;
    $('rpWrap').hidden = false;
    $('rpJson').value = JSON.stringify(rep, null, 2);
    $('reportHint').textContent = rep.devices.length + ' 个接口 · ' + rpName(rep) + '.json';
    return rep;
  }

  async function rpCopy(rep) {
    var text = JSON.stringify(rep, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      log('上报包已复制 · ' + text.length + ' 字符', 'ok');
      return true;
    } catch (e) {
      $('rpWrap').hidden = false;
      var ta = $('rpJson');
      ta.focus(); ta.select();
      log('浏览器没给剪贴板权限：已全选，Ctrl/Cmd+C 手动复制', 'dim');
      return false;
    }
  }

  /* 一键上报：同步开窗（await 之后再 open 会被拦），包生成好再导航过去 */
  $('btnReport').addEventListener('click', function () {
    /* 没授权设备时上报只能生成空壳包，先别开窗、也别把状态栏打成「下发失败」 */
    if (!active) {
      if ($('reportHint')) $('reportHint').textContent = '还没授权过设备：先点「连接 Alienware 设备」授权一次，再来上报';
      hintOffline('上报');
      return;
    }
    var win = window.open('', '_blank');
    rpBuild().then(function (rep) {
      rpCopy(rep);
      var url = rpUrl(rep, true);
      if (url.length > 7500) {
        url = rpUrl(rep, false);
        log('工单正文超过 URL 上限：已复制，进工单后 Ctrl/Cmd+V 粘贴', 'dim');
      }
      if (win && !win.closed) win.location.href = url;
      else log('弹窗被浏览器拦下：点「只开 GitHub」手动打开', 'err');
    }).catch(function (e) {
      if (win && !win.closed) win.close();
      $('reportHint').textContent = (e && e.message) ? e.message : '上报失败：看下面日志';
      fail(e);
    });
  });

  $('btnRpCopy').addEventListener('click', function () {
    var p = rpLast ? Promise.resolve(rpLast) : rpBuild();
    p.then(function (rep) { return rpCopy(rep); }).catch(fail);
  });

  $('btnRpDl').addEventListener('click', function () {
    var p = rpLast ? Promise.resolve(rpLast) : rpBuild();
    p.then(function (rep) {
      var blob = new Blob([JSON.stringify(rep, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = rpName(rep) + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      log('已下载 ' + a.download, 'ok');
    }).catch(fail);
  });

  $('btnRpGh').addEventListener('click', function () {
    window.open(RP_REPO + '/issues/new?template=device-report.yml', '_blank');
  });

  /* ---------- 分页：控制台 / 灯区 / 档案 ---------- */
  /* 面板原本 1590px 高，一屏放不下；拆三页后每页都落在首屏。显隐用类，不用 hidden 属性 */
  (function initPanes() {
    var tabs = [].slice.call(document.querySelectorAll('#afxTabs [role="tab"]'));
    if (!tabs.length) return;
    var dockEl = $('dock');
    var gridEl = document.querySelector('.afx-root .grid');
    var zoneCardEl = $('zoneCard');
    var zoneEmptyEl = $('zoneEmpty');
    var srcEl = $('afxSrc');
    var folds = [].slice.call(document.querySelectorAll('.afx-root .cardFold'));
    var KEY = 'afxPane';

    function show(el, on) { if (el) el.classList.toggle('is-off', !on); }

    function apply(pane, remember) {
      var isCtrl = pane === 'ctrl', isZones = pane === 'zones';
      for (var i = 0; i < tabs.length; i++) {
        var on = tabs[i].dataset.pane === pane;
        tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
        tabs[i].tabIndex = on ? 0 : -1;
      }
      show(dockEl, isCtrl);
      show(gridEl, !isCtrl);
      show(zoneCardEl, isZones);
      show(zoneEmptyEl, isZones);
      /* 折叠卡只在档案页出现；07 来源卡挂在 grid 外，控制台页也得一起收起 */
      for (var j = 0; j < folds.length; j++) show(folds[j], pane === 'docs');
      show(srcEl, pane === 'docs');
      /* 机位图按容器宽算坐标，藏在 is-off 里时宽度是 0，切回来必须按新宽度重画一次 */
      if (isZones) {
        try { paintDevMap(); } catch (e) {}
        /* 灯区页首次打开时构造图可能还没解码，补一次加载，避免右上角留空块 */
        try { if (elMapImg && !elMapImg.complete) elMapImg.load(); } catch (e) {}
        try { bandPaint(); } catch (e) {}
      }
      if (remember) { try { localStorage.setItem(KEY, pane); } catch (e) {} }
    }

    function pick(node) { apply(node.dataset.pane, true); node.focus(); }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (ev) {
        var d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        ev.preventDefault();
        pick(tabs[(tabs.indexOf(t) + d + tabs.length) % tabs.length]);
      });
    });

    /* 别的模块（目标切换、提示条）也要能切页 */
    window.__afxPane = function (pane, remember) {
      for (var i = 0; i < tabs.length; i++) if (tabs[i].dataset.pane === pane) { pick(tabs[i]); break; }
      if (!remember) { try { localStorage.setItem(KEY, pane); } catch (e) {} }
    };
    var saved = '';
    try { saved = localStorage.getItem(KEY) || ''; } catch (e) {}
    var valid = tabs.some(function (t) { return t.dataset.pane === saved; });
    apply(valid ? saved : 'ctrl', false);
  })();

  /* ---------- 启动 ---------- */

  var restoredPrefs = applyPrefs();
  for (var i = 0; i < ZONES.length; i++) { if (state.on[i] === undefined) state.on[i] = true; state.rgb[i] = baseRgb.slice(); }
  for (var j = 0; j < pz.count; j++) pz.on[j] = true;
  renderZones();
  /* 灯带先画一帧（没连设备也有基色可看），之后交给 rAF 只刷会动的档 */
  if (elBand) { bandPaint(); bandTick(0); }
  renderTargets();
  renderBpick();
  paintDevMap();
  if (restoredPrefs) {
    var mb = document.querySelector('#modes button[aria-pressed="true"]');
    log('已恢复上次配置 · ' + (mb ? mb.textContent : mode) + ' · ' + rgb2hex(baseRgb) +
        ' · ' + $('brightVal').textContent + ' · 节奏 ' + builtinTempo + 'ms' +
        ' · 灯区 ' + state.on.filter(Boolean).length + '/' + ZONES.length, 'dim');
  }

  /* 守护开关：决定静态档要不要周期性补发；偏好随其它配置一起存 */
  if (guardToggle) {
    guardToggle.checked = guardOn;
    guardToggle.addEventListener('change', function () {
      guardOn = !!guardToggle.checked;
      savePrefs();
      guardStart();
      log(guardOn ? '守护已开启 · 静态档每 2.5s 补发一次颜色，被 AWCC 抢回会自动盖回来'
                  : '守护已关闭 · AWCC / AlienMAC 重刷后会停在它自己的主题', 'dim');
    });
  }
  if (btnSaveSlot) btnSaveSlot.addEventListener('click', function () { saveToSlot(); });

  if ('hid' in navigator) {
    navigator.hid.addEventListener('disconnect', function (ev) {
      devs = devs.filter(function (r) { return r.dev !== ev.device; });
      if (active && active.dev === ev.device) {
        loopOff(); guardStop(); ready = false; active = null;
        btnInit.disabled = true; btnProbe.disabled = true; btnScan.disabled = true;
        btnDisconnect.disabled = true;
        setStatus('设备已拔出', 'err');
        log('设备断开', 'err');
        /* 睡眠唤醒 / 合盖再开时系统会重建 HID 接口，浏览器先给一个 disconnect。
           0.4s 后静默试一次重连：真的拔了就不会出现在已授权列表里，什么也不做。 */
        setTimeout(function () { revive('断开后自动重连'); }, 400);
      }
      /* 伴随键盘拔掉后，0550 就不再是 Area-51m R2 了：机型名跟着在线集合退回 */
      refreshFamilies();
      renderDevList(); renderZones(); renderTargets();
    });

    navigator.hid.addEventListener('connect', function (ev) {
      var prof = profileOf(ev.device);
      var nm = (prof && prof.name) || ev.device.productName || 'HID 设备';
      log('设备接入 · ' + nm + ' · ' + usageLabel(ev.device) + '，点「重连已授权设备」接上', 'dim');
      btnReconnect.hidden = false;
      renderTargets();
      /* 就是刚才那只设备重新出现（睡眠唤醒 / 拔插）→ 直接静默接上，不用用户再点 */
      if (lastWant && ev.device.vendorId === lastWant.v && ev.device.productId === lastWant.p) {
        setTimeout(function () { revive('设备重新接入'); }, 200);
      }
    });

    /* 页面回到前台：WebHID 不监听电源事件，只能借 visibility/pagehide 这两个时机补。
       已连接就浅刷一次颜色（唤醒后设备可能已被重置），没连上就试静默重连。 */
    function onForeground(reason) {
      if (!('hid' in navigator)) return;
      if (ready && active) {
        if (document.hidden) return;
        applyOnce();
        guardStart();
      } else {
        revive(reason);
      }
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) return;
      onForeground('页面回到前台');
    });
    window.addEventListener('pageshow', function (ev) {
      if (ev.persisted) onForeground('页面从缓存恢复');
    });

    /* 已授权过的接口直接在页面加载时打开并接续，不再让用户每次重新点选择框 */
    navigator.hid.getDevices().then(function (list) {
      if (!list || !list.length) return;
      btnReconnect.hidden = false;
      log('发现 ' + list.length + ' 个已授权接口，自动接续…', 'dim');
      return adoptAll(list, '已授权接口（自动接续）').then(function (recs) {
        var best = pickBest(recs);
        if (!best) { setStatus('已授权接口打不开', 'err'); return; }
        log('自动接续 · ' + best.name + ' · ' + best.usage, 'ok');
        return activate(best);
      });
    }).catch(function () {});
  } else {
    setStatus('当前浏览器不支持 WebHID', 'err');
    elWarn.hidden = false;
    elWarn.textContent = 'WebHID 只在 Chromium 内核浏览器可用（Chrome / Edge / Opera 桌面版），并且页面必须是 HTTPS。';
  }

  log('协议就绪 · v2 9B / v3 12B / v4 34B / v5 64B / v6 65B / v7 65B / v8 65B / AW558 0x5A / v9 192B', 'dim');
})();
