/* RockJesus site music player — fixed mini APlayer（自托管/QQ 歌单双源） */
(function () {
  if (window.__rjMusicInit) return; // pjax 防重复初始化
  window.__rjMusicInit = true;

  // 只保留两个源。jsDelivr 已移除：它对 @main 有 12 小时缓存，素材仓更新后
  // 仍返回旧歌单，而它恰恰响应最快（~250ms）——只要前一个源慢一点，它就会
  // 抢先返回旧数据，表现成「列表又变回 30 首」。宁可少一个兜底，也不要错数据。
  var PLAYLIST_URLS = [
    // 首选本站构建产物：与部署产物同一次构建，绝不会有旧数据。
    // 实测带 ?v= 时 4s（Envoy 缓存命中），不带 ?v= 才 19s，所以发版必须换 ?v=。
    '/data/playlist.json?v=2.1.7',
    // 兜底 jsDelivr：带 CORS 头、响应快，但它对 @main 有 12 小时 CDN 缓存，
    // 且实测 ?v= 不能绕过该缓存（曾因此把旧的全量歌单喂给前端，57% 是坏链，
    // 表现成「点了播不出」）。因此只能放兜底，不能放首选。
    // 不能用 raw.githubusercontent —— 它不给 Access-Control-Allow-Origin，
    // 浏览器 fetch 会被 CORS 直接拦掉（实测 ERR_FAILED，等于没这个源）。
    'https://cdn.jsdelivr.net/gh/RockJesus/rockjesus-blog@main/source/data/playlist.json?v=2.1.7'
  ];
  var SEED = {
    name: 'RockJesus Station',
    artist: 'CC0 · Pixabay',
    url: 'https://cdn.jsdelivr.net/gh/rockjesus/rockjesus@main/music/seed1.mp3',
    /* 默认封面必须是 1:1 的「唱片标签」，不能用横幅图：
       3064 首里 2161 首没有封面，都会落到这张图上，而圆盘是正圆 + 旋转。
       原来用 header_oc.webp（400×225 深底横幅、中间一块白卡片），
       cover 裁进圆里就变成「圆中嵌一块被切碎的白方图」，在暗色 UI 里极跳。
       现在这张是 480×480：深碳径向底 + 音槽 + 品牌渐变环 + 外星人头型，
       66px 下仍能读成「一张唱片」。 */
    cover: '/img/pl-cover-default.webp'
  };

  // 带超时的 fetch。歌单 583KB，CDN 冷回源时可能十几秒，超时给短了会直接掉到
  // 种子曲（表现为「播放列表只剩 1 首」）。所以：单次 20s，同一个源再试一遍。
  function fetchOnce(url, timeout) {
    return new Promise(function (resolve, reject) {
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); reject(new Error('timeout')); }, timeout || 20000);
      // 不要用 cache:'no-cache'：它会带 Cache-Control: no-cache 强制回源，
      // 583KB 的 JSON 每次都要等源头，首屏能卡到 30s+。
      // 版本更新靠 URL 上的 ?v= 控制（换版本 = 换缓存键），默认缓存策略即可。
      fetch(url, { signal: ctrl.signal })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) { clearTimeout(timer); resolve(d); })
        .catch(function (e) { clearTimeout(timer); reject(e); });
    });
  }
  function fetchJson(url, timeout) {
    return fetchOnce(url, timeout).catch(function () { return fetchOnce(url, timeout); });
  }

  function fetchPlaylist(i) {
    i = i || 0;
    if (i >= PLAYLIST_URLS.length) return Promise.reject(new Error('all sources failed'));
    return fetchJson(PLAYLIST_URLS[i]).catch(function () { return fetchPlaylist(i + 1); });
  }

  // APlayer 库自托管优先：从 jsDelivr 拉在境内能等 10s+，首屏全卡在这一步。
  // 同域 /lib 命中 CDN 缓存通常 <300ms；jsDelivr 留作兜底。
  function ensureAplayer(cb) {
    if (window.APlayer) return cb();
    var srcs = ['/lib/APlayer.min.js?v=1.10.1',
                'https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js'];
    var i = 0;
    function next() {
      if (i >= srcs.length) { cb(); return; }
      var s = document.createElement('script');
      s.src = srcs[i++];
      s.onload = cb;
      s.onerror = next;
      document.head.appendChild(s);
    }
    next();
  }

  function normalize(list) {
    var out = [];
    (list || []).forEach(function (t) {
      if (!t || !t.name) return;
      // v1.8.0：列表只保留可播曲目。拿不到直链的（版权/会员限制）直接过滤，
      // 列表所见即可播，不再展示置灰项。切歌路径里的可播校验（rjSkip 等）全部
      // 保留兜底 —— 应对 vkey 在列表停留期间过期的极端情况。
      if (!t.url) return;
      out.push({
        name: t.name,
        artist: t.artist || '',
        url: t.url,
        cover: t.cover || SEED.cover,
        duration: t.duration || 0
      });
    });
    return out;
  }

  // —— 歌单过期判断 ——
  // 刷新脚本会写 expires（updated + 20h，保守取 vkey 的 22h 寿命）。
  // 2026-12-02：定时任务整轮没跑，歌单里 754 首直链全部 403，列表满满当当、
  // 一首也播不出。过期就别把死链端给用户：直接播种子曲并提示，等下一轮刷新。
  function playlistExpired(data) {
    if (!data || !data.expires) return false;   // 老版本歌单没这个字段，按「未过期」处理
    var t = Date.parse(data.expires);
    return !isNaN(t) && Date.now() > t;
  }

  // —— 可播性判定与查找 ——
  // 列表里同时存在可播/不可播两种曲目，所有切歌入口都必须绕过不可播的，
  // 否则会出现「切到一首空 src 的歌 → 播放器停在静默状态」。
  function rjIsPlayable(ap, i) {
    var a = ap && ap.list && ap.list.audios && ap.list.audios[i];
    return !!(a && a.url);
  }
  function rjFindPlayable(ap, from, dir) {
    var n = (ap && ap.list && ap.list.audios && ap.list.audios.length) || 0;
    for (var s = 1; s <= n; s++) {
      var i = ((from + dir * s) % n + n) % n;
      if (i === from) break;
      if (rjIsPlayable(ap, i)) return i;
    }
    return -1;
  }
  function rjRandomPlayable(ap) {
    var n = (ap && ap.list && ap.list.audios && ap.list.audios.length) || 0;
    var pool = [];
    for (var i = 0; i < n; i++) if (rjIsPlayable(ap, i)) pool.push(i);
    if (!pool.length) return -1;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // 随机模式下「下一首」用：在可播池里挑，且避开当前这首（否则有概率原地不动）
  function rjRandomPlayableExcept(ap, exclude) {
    var n = (ap && ap.list && ap.list.audios && ap.list.audios.length) || 0;
    var pool = [];
    for (var i = 0; i < n; i++) if (i !== exclude && rjIsPlayable(ap, i)) pool.push(i);
    if (!pool.length) return -1;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // 列表高度按「整行」收口：写死 px 在不同字体/断点下会露出半行。
  // 实测首行与第 2 行高度（第 2 行起多 1px 描边）再定 maxHeight。
  function rjFitListRows(listEl, rows) {
    if (!listEl) return;
    var ol = listEl.querySelector('ol');
    if (!ol || !ol.children.length) return;
    var h1 = ol.children[0].getBoundingClientRect().height;
    var h2 = (ol.children[1] || ol.children[0]).getBoundingClientRect().height;
    if (!h1 || h1 < 8 || !h2) return;
    ol.style.maxHeight = Math.round(h1 + h2 * ((rows || 7) - 1)) + 'px';
  }

  // 断点变化后行高会变，重新收口一次（只绑一次，pjax 不重复挂）
  if (!window.__rjFitBound) {
    window.__rjFitBound = true;
    var __rjFitTimer = null;
    window.addEventListener('resize', function () {
      if (__rjFitTimer) clearTimeout(__rjFitTimer);
      __rjFitTimer = setTimeout(function () {
        rjFitListRows(document.querySelector('.aplayer .aplayer-list'), 7);
      }, 180);
    });
  }

  // —— 统一装饰：自绘外壳 + 封面毛玻璃底 + 播放状态 + 断点记忆 ——
  function decorate(ap, container, list) {
    // —— 播放/暂停淡入淡出 ——
    // 【2026-11-04 重做】原版在「音量线性值」上做 easeInOutQuad，物理上是对的，
    // 但人耳对响度的感知接近对数：音量砍一半（0.75→0.375）只相当于降 6dB，
    // 听着像「小了一点点」。实测原曲线在 50% 时间点听觉还有 89%，
    // 接着最后 60ms 断崖归零 —— 听感是「卡一下突然没声」，不是渐弱。
    // 改为在「对数域」插值：dB 线性变化，听感才是匀速的淡入淡出。
    //   gain(k) = 10^((1-k)·lg(peak) + k·lg(floor))
    //   50% 时间点听觉约 48%，全程均匀下降。
    var RJ_VOL = 1;               // 默认音量拉满（用户可在音量滑块上自行调低）
    var RJ_FLOOR = 0.0001;        // 淡出终点 = -80dB，等同静音，避免 log(0)
    var RJ_FADE_IN = 520;         // 稍拉长，对数曲线下更好听
    var RJ_FADE_OUT = 420;
    var rjFadeTimer = null, rjPendingPause = false;
    // 「用户音量」：滑块/接口设定的目标音量。淡入淡出只临时压低实际音量，
    // 结束后必须回到这里，而不是写死 RJ_VOL —— 否则用户调过音量会被重置。
    var rjUserVol = (typeof rjGV === 'number' && isFinite(rjGV)) ? rjGV : RJ_VOL;
    function rjClamp(v) { return Math.max(0, Math.min(1, v)); }

    function rjFadeTo(target, ms, done) {
      if (rjFadeTimer) { clearTimeout(rjFadeTimer); rjFadeTimer = null; }
      var a = ap.audio;
      if (!a) { if (done) done(); return; }
      var from = rjClamp(a.volume), to = rjClamp(target);
      if (ms <= 0 || Math.abs(to - from) < 0.005) { a.volume = to; if (done) done(); return; }
      // 对数域端点；target 为 0 时用 floor 兜底（-80dB 人耳已不可闻）
      var lgFrom = Math.log(Math.max(from, RJ_FLOOR));
      var lgTo = Math.log(Math.max(to, RJ_FLOOR));
      var t0 = Date.now();
      (function step() {
        var cur = ap.audio;
        if (!cur || cur !== a) { rjFadeTimer = null; return; } // 播放器已重建/换源，弃掉余晖
        var k = Math.min(1, (Date.now() - t0) / ms);
        cur.volume = rjClamp(Math.exp(lgFrom + (lgTo - lgFrom) * k));
        if (k < 1) { rjFadeTimer = setTimeout(step, 20); }
        else {
          rjFadeTimer = null;
          cur.volume = to;                 // 精确落到终点，避免残留 0.0000999
          if (done) done();
        }
      })();
    }

    var rjOrigPause = ap.pause.bind(ap);
    ap.pause = function () {
      var a = ap.audio;
      if (!a || a.paused) { rjOrigPause(); return; }
      rjCancelFade(a);                 // 首播渐入途中被暂停：先收掉那条曲线，交给下面的淡出，避免两条互写
      rjPendingPause = true;
      rjFadeTo(0, RJ_FADE_OUT, function () {
        if (!rjPendingPause) return;      // 淡出途中又点了播放：放弃这次暂停
        rjPendingPause = false;
        rjOrigPause();
        // 复位到用户音量（不是写死 0.75），下次淡入从这里的目标起坡
        if (ap.audio) ap.audio.volume = rjUserVol;
      });
    };
    // 淡出途中再点播放：音频未 paused，浏览器不会再发 play 事件，
    // 必须在这里显式取消挂起的暂停并把音量爬回正常值
    var rjOrigPlay = ap.play.bind(ap);
    ap.play = function () {
      if (rjPendingPause) {
        rjPendingPause = false;
        var a0 = ap.audio;
        if (a0 && !a0.paused) rjFadeTo(rjUserVol, RJ_FADE_IN);
      }
      return rjOrigPlay();
    };
    ap.on('play', function () {
      rjPendingPause = false;             // 新的播放意图作废挂起的淡出暂停
      var a = ap.audio; if (!a) return;
      // 首播 / 解静音的渐入由 rjBootFadeIn 独占，这里让路（否则两条曲线抢写 volume，1.5s 会被压成 0.5s）。
      // 让路时连「自动解静音」也一起跳过：静音兜底起播正是靠 muted 才被浏览器放行，抢着解静音会立刻出声。
      if (rjBootFadeLock) return;
      // 「进度在走却没声音」最常见就是 muted 残留：只要用户确实按了播放，
      // 就保证没被静音卡住（用户主动拖到 0 时尊重其静音意图）
      if (a.muted && rjUserVol > 0) a.muted = false;
      // 只在实际音量高于起点时才淡入：用户把音量调到很低时不该被「抬」起来
      if (a.volume > rjUserVol * 0.9) a.volume = RJ_FLOOR;
      rjFadeTo(rjUserVol, RJ_FADE_IN);
    });

    var body = container.querySelector('.aplayer-body');
    var pic = container.querySelector('.aplayer-pic');
    var info = container.querySelector('.aplayer-info');
    // APlayer 自带的封面块 / 信息块 / 控制器 / 折叠箭头全部隐藏：
    // 只保留它的 audio、歌单数据和 .aplayer-list 面板，可见界面由 rj-pl 自绘
    if (pic) pic.style.display = 'none';
    if (info) info.style.display = 'none';
    var miniSw = container.querySelector('.aplayer-miniswitcher');
    if (miniSw) miniSw.style.display = 'none';
    var row = null; // 自绘外壳，沿用旧变量名承接后面对它的引用
    function curAudio() {
      var list = ap.list && ap.list.audios;
      return (list && list[ap.list.index]) || null;
    }
    // ============================================================
    //  切歌 V1.6.7
    //  APlayer 1.10.1 的 list 对象只有 switch()，没有 prev()/next()：
    //  旧代码调 ap.list.prev()/next() 会抛异常并被 try 吞掉 → 按钮「按了没反应」。
    //  正确入口是 player 级 skipBack()/skipForward()：按当前 order（含 random）
    //  取上一/下一序号，并自带首尾环绕。
    // ============================================================
    function rjSkip(dir, forcePlay) {
      var n = (ap.list && ap.list.audios && ap.list.audios.length) || 0;
      if (n < 2) return false;
      // 不能直接用 skipForward/skipBack：它们按列表顺序走，会落在不可播曲目上。
      // 这里沿同一方向线性找最近的可用曲目（环形，避开当前）。
      // 随机模式下「下一首」改成真随机跳，否则按下去和顺序播放没区别。
      var target = (dir > 0 && rjPlayMode === 'random')
        ? rjRandomPlayableExcept(ap, ap.list.index)
        : rjFindPlayable(ap, ap.list.index, dir);
      if (target < 0) return false;
      var wasPlaying = forcePlay || !!(ap.audio && !ap.audio.paused);
      try { ap.list.switch(target); } catch (e) { return false; }
      resetTime();
      // 播放中换台继续播；暂停时换台停在新歌开头（保留用户的暂停意图）
      if (wasPlaying) {
        try {
          var pr = ap.play();
          // audio.play() 返回 promise，被自动播放策略拒时会抛 uncaught rejection
          if (pr && pr.catch) pr.catch(function () {});
        } catch (e) {}
      }
      return true;
    }
    // —— 换歌必须从头播：switch() 内部会 seek(0)，但「src 刚换」时对 currentTime
    //    的赋值可能被忽略，元数据就绪后再钉一次 0 作为保险 ——
    function resetTime() {
      if (!ap.audio) return;
      try { ap.audio.currentTime = 0; } catch (e) {}
      if (ap.audio.readyState < 1) {
        ap.audio.addEventListener('loadedmetadata', function () {
          try { ap.audio.currentTime = 0; } catch (e) {}
        }, { once: true });
      }
    }
    // —— 试听片段检测：vkey 受限时 QQ 只给一段试听，播放器会把它当成整首歌。
    //    以前判据是「实际时长 < 歌单标注时长的 60%」，但 meting 中转那条主通道
    //    把 duration 写死成 0（sync_qq_music_meting.py），标注时长不存在，
    //    这个检测于是一直直接 return —— 试听片段就这么被当成完整曲目播了，
    //    听感就是「一进来这首歌就从中间开始」。改为：有标注按比例判，没标注按
    //    绝对阈值判（完整曲目极少低于 100 秒）。
    var rjPreviewGuard = { n: 0, t: 0 };
    function rjSkipPreview() {
      try {
        var a = curAudio();
        if (!ap.audio || !a) return;
        var real = ap.audio.duration;
        if (!real || !isFinite(real) || real <= 0) return;
        var meta = a.duration;
        var isPreview = (meta && meta > 30) ? (real < meta * 0.6) : (real < 100);
        if (!isPreview) return;
        // 30 秒内连续跳 3 首说明这一档音源整体降级了，停下别再跳，
        // 免得用户点了播放却看到进度条一路往后蹦。
        var now = Date.now();
        if (now - rjPreviewGuard.t > 30000) rjPreviewGuard.n = 0;
        if (rjPreviewGuard.n >= 3) return;
        rjPreviewGuard.n++;
        rjPreviewGuard.t = now;
        rjSkip(1);
      } catch (e) {}
    }
    // —— 每次加载新的音源都要落回 0 秒 ——
    // APlayer 只在 setAudio 里 seek(0)，而 preload:'none' 时对 readyState=0 的
    // 赋值会被忽略；首次进入还没有 resetTime() 兜底，于是可能停在上一次的播放位。
    // loadedmetadata 只在换 src 时触发，所以这里归零不影响「暂停后续播」。
    function rjRewindOnLoad() {
      try {
        if (!ap.audio) return;
        if (ap.audio.currentTime > 0.05) ap.audio.currentTime = 0;
      } catch (e) {}
      rjSkipPreview();
    }
    if (ap.audio) ap.audio.addEventListener('loadedmetadata', rjRewindOnLoad);
    // —— 首播前置校验 V1.8.16 ——
    // 现实：歌单里约 1/4 曲目的 vkey 已被 QQ 限流，直链返回 403。只有真的加载才会
    // 触发 <audio> 的 error，而 APlayer 的错误自动切歌每首要 ~2s，实测最坏一次
    // 「点了播放，连跳 3 首，7.2 秒后才出声」。
    // 做法：空闲时用 1 字节 Range 请求悄悄探一下当前曲目，403 就先换到下一首
    // （保持暂停、不动播放状态），让用户第一次点播放就出声。
    // 三个保护：只在「还没播过」时切、探查回来时若已在播就放弃、网络异常不乱跳。
    function rjPreflight(depth) {
      try {
        if (!ap || !ap.audio || !ap.audio.paused) return;
        if (ap.audio.currentTime > 0.5) return;
        var a = curAudio();
        if (!a || !a.url) return;
        var url = a.url;
        fetch(url, { method: 'GET', headers: { Range: 'bytes=0-0' }, cache: 'no-store' })
          .then(function (r) {
            if (r.status < 400) return;
            // 回来时用户可能已经点播了 / 已经换歌了 → 不要再动
            if (!ap.audio || !ap.audio.paused || ap.audio.currentTime > 0.5) return;
            var now = curAudio();
            if (!now || now.url !== url) return;
            if (depth >= 8) return;                 // 连跳上限：实测死链比例高，4 首不够用
            // rjSkip 内部要走封面预加载/switch，紧接着再探会读到还没换完的状态，
            // 隔一拍再探（实测同一 tick 连探会停在第二个死链上）
            if (rjSkip(1)) setTimeout(function () { rjPreflight(depth + 1); }, 150);
          })
          .catch(function () {});                    // 跨域/网络问题：保持现状，交给 error 兜底
      } catch (e) {}
    }
    window.__rjPreflight = rjPreflight;
    // —— 封面同步 V15：预加载新封面成功后再切换（消除旧图残留/跨域加载竞态），
    //    加载失败兜底默认封面；listswitch/play/loadeddata 三事件双保险，封面始终跟随播放中的歌曲 ——
    function syncCover() {
      if (!body) return;
      var a = curAudio();
      var cover = (a && a.cover) || SEED.cover;
      function apply(u) {
        // 卡片底色 = 同一张封面的模糊版（CSS 侧读 --rj-pl-cover 做毛玻璃层），
        // 缩略封面也用这张图；不再把锐利大图铺到整卡，避免文字被照片压灰
        if (body) body.style.setProperty('--rj-pl-cover', 'url("' + u + '")');
        if (row) row.style.setProperty('--rj-pl-cover', 'url("' + u + '")');
        // 落到默认唱片标签时给外壳打个标记：圆盘停止旋转。
        // 专辑封面转起来是唱片质感，但默认标签中央是外星人头型，
        // 整块跟着转一圈会像「图卡住了」——它本质是一块品牌铭牌，静止才成立。
        var shell = container.querySelector('.rj-pl');
        if (shell) shell.classList.toggle('rj-pl-default-art', u === SEED.cover);
      }
      var img = new Image();
      img.onload = function () {
        if (curAudio() !== a) return; // 已切走，忽略过期加载结果
        apply(cover);
      };
      img.onerror = function () {
        if (curAudio() !== a) return;
        apply(SEED.cover);
      };
      img.src = cover;
    }
    var syncTimer = null;
    function syncCoverDebounced() {
      if (syncTimer) clearTimeout(syncTimer);
      syncTimer = setTimeout(syncCover, 120); // 等待事件序列稳定，避免读到切换中间态
    }
    syncCover();

    ap.on('listswitch', syncCoverDebounced);
    ap.on('play', function () {
      if (row) row.classList.add('rj-playing');
      syncCoverDebounced();
    });
    ap.on('pause', function () { if (row) row.classList.remove('rj-playing'); });
    ap.on('ended', function () {
      if (row) row.classList.remove('rj-playing');
      // APlayer 自己会切到列表下一首，但下一首可能不可播 → 停在空 src 上静默。
      // 等它切完再用索引判断，落在不可播就沿列表继续找下一首能播的。
      setTimeout(function () {
        if (!rjIsPlayable(ap, ap.list.index)) rjSkip(1, true);
      }, 280);
    });
    ap.on('loadeddata', syncCoverDebounced);

    // 断点续播记忆
    var STATE_KEY = 'rjPlayerState';
    function saveState(fixedTime, fixedIdx) {
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify({
          idx: typeof fixedIdx === 'number' ? fixedIdx : ap.list.index,
          // 换歌瞬间 listswitch 先于 setAudio 触发，此刻 currentTime 还是上一首的，
          // 必须显式写 0，否则下次打开会把「新歌」续播到「旧进度」
          time: typeof fixedTime === 'number' ? fixedTime : ((ap.audio && ap.audio.currentTime) || 0)
        }));
      } catch (e) {}
    }
    setInterval(function () { saveState(); }, 3000);
    // listswitch 载荷带的是「即将切到的」index（此时 ap.list.index 还没更新），必须用它
    var rjFixing = false;
    ap.on('listswitch', function (d) {
      saveState(0, d && d.index);
      // 兜住所有「自行切台」的入口：播完自动切、随机顺序、loop 回绕。
      // 只监听 ended 不够 —— APlayer 的切换发生在其事件处理之后，280ms 检查容易抓错时刻。
      // 这里在每次切换后校验落点，若不可播就顺延到下一首能播的。
      var idx = (d && typeof d.index === 'number') ? d.index : ap.list.index;
      if (rjFixing || rjIsPlayable(ap, idx)) return;
      // 先暂停：APlayer 的 setAudio 会守 this.paused，暂停后它不会去 play 一个空 src
      // （空 src 上 audio.play() 会抛 unhandledrejection，控制台脏但不影响功能）
      try { ap.pause(); } catch (e) {}
      rjFixing = true;
      setTimeout(function () {
        rjFixing = false;
        if (!rjIsPlayable(ap, ap.list.index)) rjSkip(1, true);
      }, 160);
    });
    ap.on('pause', function () { saveState(); });

    // —— 播放列表：展开播放器即常显（旧版「10 秒无操作自动收起」已移除，
    //    与新交互的「展开默认带列表」冲突）；只有折叠播放器时才收起 ——
    var listEl = container.querySelector('.aplayer-list');

    // ============================================================
    //  曲目可播状态（V1.6.8）
    //  歌单已改为全量收录，列表里同时存在可播 / 不可播两类曲目。
    //  不可播的置灰（CSS）+ 角标，并在捕获阶段拦掉点击 ——
    //  否则会切到空 src 上，表现为「点了没反应」。
    // ============================================================
    // 顶部统计 + 搜索。3000+ 首纯靠滚动找歌不可用，搜索是这一版的必需品：
    // 过滤只切 li 的显隐，不重建 DOM，所以「行 → 曲目索引」的映射始终成立
    // （点击拦截用 children 序号取原索引，隐藏行仍在 children 里）。
    var searchTimer = null;
    function applyFilter(kw) {
      if (!listEl) return 0;
      var lis = listEl.querySelectorAll('ol li');
      var audios = (ap.list && ap.list.audios) || [];
      var q = (kw || '').trim().toLowerCase();
      var hit = 0;
      for (var i = 0; i < lis.length; i++) {
        var a = audios[i] || {};
        var m = !q ||
          String(a.name || '').toLowerCase().indexOf(q) >= 0 ||
          String(a.artist || '').toLowerCase().indexOf(q) >= 0;
        if (m) {
          hit++;
          lis[i].classList.remove('rj-hide');
        } else {
          lis[i].classList.add('rj-hide');
        }
      }
      var ol = listEl.querySelector('ol');
      if (ol) ol.scrollTop = 0;
      return hit;
    }
    function syncStat() {
      if (!listEl) return;
      var audios = (ap.list && ap.list.audios) || [];
      var ok = 0;
      for (var i = 0; i < audios.length; i++) if (audios[i] && audios[i].url) ok++;
      var box = listEl.querySelector('.rj-pl-stat');
      if (!box) {
        box = document.createElement('div');
        box.className = 'rj-pl-stat';
        box.innerHTML = '<span class="rj-pl-stat-num"></span>' +
          '<input class="rj-pl-search" type="search" placeholder="搜索歌名 / 歌手" />';
        listEl.insertBefore(box, listEl.firstChild);
        // APlayer 在播放器容器上挂了「点列表行 → 读 aplayer-list-index 换算出序号」的处理，
        // 点到统计条/搜索框时会走进它，而那里没有 index 元素 →
        // 抛「Cannot read properties of undefined (reading 'innerHTML')」。
        // 统计条是自绘交互区，直接截住事件不让它冒到 APlayer 的处理器上。
        ['click', 'mousedown', 'pointerdown', 'touchstart'].forEach(function (t) {
          box.addEventListener(t, function (e) { e.stopPropagation(); }, false);
        });
        var inp = box.querySelector('.rj-pl-search');
        inp.addEventListener('input', function () {
          if (searchTimer) clearTimeout(searchTimer);
          var v = this.value;
          searchTimer = setTimeout(function () { applyFilter(v); }, 200);
        });
        // 别让搜索框的按键冒到热键/翻页逻辑上
        inp.addEventListener('keydown', function (e) { e.stopPropagation(); });
      }
      var num = box.querySelector('.rj-pl-stat-num');
      // v1.8.0 列表只含可播曲目：统计只报总数，不再区分可播/不可播
      if (num) num.innerHTML = '歌单 <b>' + audios.length + '</b> 首 · 每 10 分钟自动更新';
    }
    // 列表高度按「整行」算：CSS 里写死 230px 是按桌面 32+33×6 推的，
    // 移动端行高更大（≈37），230 会露出半行。实测行高再定，永远整行收口。
    function fitListRows(rows) { rjFitListRows(listEl, rows); }
    function markRows() {
      if (!listEl) return;
      var lis = listEl.querySelectorAll('ol li');
      var audios = (ap.list && ap.list.audios) || [];
      for (var i = 0; i < lis.length; i++) {
        var playable = !!(audios[i] && audios[i].url);
        if (playable) {
          if (lis[i].classList.contains('rj-nop')) lis[i].classList.remove('rj-nop');
        } else if (!lis[i].classList.contains('rj-nop')) {
          lis[i].classList.add('rj-nop');
        }
      }
      syncStat();
      fitListRows(7);
    }
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var t = e.target;
        var li = t && t.closest ? t.closest('li') : null;
        if (!li || !li.parentNode || li.parentNode.tagName !== 'OL') return;
        var idx = Array.prototype.indexOf.call(li.parentNode.children, li);
        if (idx >= 0 && !rjIsPlayable(ap, idx)) {
          e.stopPropagation();
          e.preventDefault();
          var a = ap.list.audios[idx];
          showTip('「' + ((a && a.name) || '这首') + '」暂无可播地址，换一首吧');
        }
      }, true);
    }
    // 首屏优先出画面，标记放到下一个宏任务（3000+ 行 class 操作约 100ms）
    setTimeout(markRows, 40);

    // —— 交互模型 V1.6.2 ——
    //    圆盘：单击 = 播放/暂停，双击 = 展开 / 折叠（任意状态都翻一次）
    //    卡片空白处单击 = 播放/暂停
    //    展开时播放列表默认打开；点页面其它任何位置自动折叠播放器
    var singleTimer = null;
    var lastTap = 0;         // 上一记圆盘点击的时间戳，用来在触屏上判双击
    var TAP_GAP = 320;       // 两次点击间隔小于它算一次双击
    var vizSync = null;      // buildShell 内赋值，折叠/展开状态变化时同步律动启停
    function isInteractive(el) {
      return !!(el && el.closest && el.closest(
        '.rj-pl-bar, .rj-pl-btns, .rj-pl-disc, ' +
        '.aplayer-bar-wrap, .aplayer-menu, .aplayer-volume-wrap, .aplayer-loop, ' +
        '.aplayer-icon, .aplayer-time, .aplayer-miniswitcher, ' +
        '.aplayer-list, input, textarea, button, a'
      ));
    }
    function togglePlay() {
      if (!ap.audio) return;
      // 首屏第一次点击已由全局 pointerdown 开始播放，这里让掉这一次，避免瞬间暂停
      if (Date.now() - (container.__rjBootAt || 0) < 500) { container.__rjBootAt = 0; return; }
      try {
        if (ap.audio.paused) { ap.play(); } else { ap.pause(); }
      } catch (e) {}
    }
    function listHidden() {
      return !listEl || listEl.classList.contains('aplayer-list-hide') || listEl.style.display === 'none';
    }
    function showList() {
      if (!listEl) return;
      try { ap.list.show(); } catch (e) { listEl.style.display = 'block'; }
    }
    function hideList() {
      if (!listEl) return;
      try { ap.list.hide(); } catch (e) { listEl.style.display = 'none'; }
    }
    function isCollapsed() {
      return container.classList.contains('rj-pl-collapsed');
    }
    function setCollapsed(v) {
      container.classList.toggle('rj-pl-collapsed', v);
      if (v) { if (!listHidden()) hideList(); }
      else if (listHidden()) { showList(); }
      if (vizSync) vizSync();   // 只有折叠态才跑律动，展开时停掉省电
    }
    // ============================================================
    //  自绘播放器外壳 rj-pl
    //  折叠态：64px 圆形唱片（透明底，封面常转；单击播放/暂停，双击展开）
    //  展开态：328px 玻璃卡片（封面 + 曲目 + 进度 + 控制钮 + 列表）
    //  APlayer 只保留 audio 与歌单，可见 UI 全部由本层接管
    // ============================================================
    (function buildShell() {
      if (!body) return;
      var P = {
        play: 'M9.2 6.4v11.2L17.6 12z',
        /* 暂停用两个圆角胶囊，纯矩形在封面上会像两块贴纸 */
        pause: '<rect x="7.2" y="5.2" width="3.4" height="13.6" rx="1.7"/>' +
               '<rect x="13.4" y="5.2" width="3.4" height="13.6" rx="1.7"/>',
        prev: 'M7 6a1 1 0 0 1 2 0v12a1 1 0 1 1-2 0V6zm10.6.7a1 1 0 0 1 1.5.8v10.8a1 1 0 0 1-1.5.8l-7.6-5.4a1 1 0 0 1 0-1.6l7.6-5.4z',
        next: 'M17 6a1 1 0 0 1 2 0v12a1 1 0 1 1-2 0V6zM5.9 6.7a1 1 0 0 1 1.5-.8l7.6 5.4a1 1 0 0 1 0 1.6l-7.6 5.4a1 1 0 0 1-1.5-.8V6.7z',
        /* —— 播放模式三态图标（V2.1.3）——
           用 stroke 画线，CSS 里对 [stroke] 的 path 单独豁免了全局 fill:currentColor，
           否则开放路径会被填成实心块。 */
        shuffle: '<path d="M3.5 7.2h2.9c.8 0 1.5.4 2 1l6.4 8c.5.6 1.2 1 2 1h3.6" stroke="currentColor" fill="none"/>' +
                 '<path d="M3.5 16.8h2.9c.8 0 1.5-.4 2-1l6.4-8c.5-.6 1.2-1 2-1h3.6" stroke="currentColor" fill="none"/>' +
                 '<path d="M17.9 4.1 20.4 6.4 17.9 8.7" stroke="currentColor" fill="none"/>' +
                 '<path d="M17.9 15.3 20.4 17.6 17.9 19.9" stroke="currentColor" fill="none"/>',
        sequence: '<path d="M4 6.2h9M4 12h9M4 17.8h6" stroke="currentColor" fill="none"/>' +
                  '<path d="M19 5.2v10.8" stroke="currentColor" fill="none"/>' +
                  '<path d="M16.4 13.4 19 16.1 21.6 13.4" stroke="currentColor" fill="none"/>',
        single: '<circle cx="12" cy="12" r="8.2" stroke="currentColor" fill="none"/>' +
                '<path d="M10.6 9.3 12.6 7.9v8.3" stroke="currentColor" fill="none"/>' +
                '<path d="M10.1 16.2h4.9" stroke="currentColor" fill="none"/>',
        /* —— 音量图标（V2.1.4）——
           实心喇叭 + 弧线声波；弧线用 stroke，CSS 对 path[stroke] 单独豁免 fill，
           否则开放弧线会被刷成实心块。mute 版把两条声波换成一把叉。 */
        volume: '<path d="M4.4 9.4h2.6l3.4-2.6a0.85 0.85 0 0 1 1.4 0.7v9a0.85 0.85 0 0 1-1.4 0.7L7 14.6H4.4a0.9 0.9 0 0 1-0.9-0.9v-3.4a0.9 0.9 0 0 1 0.9-0.9z"/>' +
                '<path d="M16.2 8.5a5.2 5.2 0 0 1 0 7" stroke="currentColor" fill="none"/>' +
                '<path d="M18.8 6.1a8.9 8.9 0 0 1 0 11.8" stroke="currentColor" fill="none"/>',
        mute: '<path d="M4.4 9.4h2.6l3.4-2.6a0.85 0.85 0 0 1 1.4 0.7v9a0.85 0.85 0 0 1-1.4 0.7L7 14.6H4.4a0.9 0.9 0 0 1-0.9-0.9v-3.4a0.9 0.9 0 0 1 0.9-0.9z"/>' +
              '<path d="M15.7 9.2 21.1 14.6M21.1 9.2 15.7 14.6" stroke="currentColor" fill="none"/>'
      };
      // d 以 '<' 开头时按原始图形插入（圆角矩形等），否则当作单条 path
      var svg = function (d) {
        var inner = d.charAt(0) === '<' ? d : '<path d="' + d + '"/>';
        return '<svg viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>';
      };
      var root = document.createElement('div');
      root.className = 'rj-pl';
      root.innerHTML =
        '<button type="button" class="rj-pl-disc" title="单击播放 / 暂停 · 双击展开">' +
          '<span class="rj-pl-art"></span>' +
          '<span class="rj-pl-shade"></span>' +
          '<span class="rj-pl-discbtn">' + svg(P.play) + '</span>' +
        '</button>' +
        '<canvas class="rj-pl-eq" aria-hidden="true"></canvas>' +
        '<div class="rj-pl-meta">' +
          '<div class="rj-pl-title">正在连接…</div>' +
          '<div class="rj-pl-line">' +
            '<span class="rj-pl-artist">RockJesus Station</span>' +
            '<span class="rj-pl-time">0:00 / 0:00</span>' +
          '</div>' +
          '<div class="rj-pl-bar"><span class="rj-pl-fill"><i class="rj-pl-thumb"></i></span></div>' +
        '</div>' +
        /* 右侧控制区（V2.1.4）：上排播放控制、下排音量，整体靠右对齐。
           meta 独占左侧剩下的宽度，歌名不再被一排控件挤成省略号。
           V2.1.5：播放列表常态展开，去掉列表开关按钮，上排只留 前/播/后/模式。 */
        '<div class="rj-pl-ctrl">' +
          '<div class="rj-pl-btns">' +
            '<button type="button" data-a="prev" title="上一首">' + svg(P.prev) + '</button>' +
            '<button type="button" data-a="toggle" class="rj-pl-main" title="播放 / 暂停">' + svg(P.play) + '</button>' +
            '<button type="button" data-a="next" title="下一首">' + svg(P.next) + '</button>' +
            '<button type="button" data-a="mode" class="rj-pl-mode" ' +
                 'title="随机播放 · 点击切换" aria-label="随机播放">' + svg(P.shuffle) + '</button>' +
          '</div>' +
          '<div class="rj-pl-volrow">' +
            '<span class="rj-pl-volicon" aria-hidden="true">' + svg(P.volume) + '</span>' +
            '<div class="rj-pl-vol" title="音量 · 拖动调节" role="slider" tabindex="0" ' +
                 'aria-label="音量" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">' +
              '<span class="rj-pl-vol-fill"></span>' +
            '</div>' +
            '<span class="rj-pl-volpct">100%</span>' +
          '</div>' +
        '</div>';
      body.insertBefore(root, body.firstChild);
      row = root;

      var disc = root.querySelector('.rj-pl-disc');
      var discBtn = root.querySelector('.rj-pl-discbtn');
      var elTitle = root.querySelector('.rj-pl-title');
      var elArtist = root.querySelector('.rj-pl-artist');
      var elTime = root.querySelector('.rj-pl-time');
      var elFill = root.querySelector('.rj-pl-fill');
      var elBar = root.querySelector('.rj-pl-bar');
      var mainBtn = root.querySelector('.rj-pl-main');

      // ============================================================
      //  音量滑块 V1.9.9
      //  默认拉满（RJ_VOL = 1），可拖动；拖动值同时写进 rjUserVol（本函数）
      //  和 rjGV（模块级），起播/淡入/切歌才会回到用户设定的音量而不是旧默认值。
      // ============================================================
      var elVol = root.querySelector('.rj-pl-vol');
      var elVolIcon = root.querySelector('.rj-pl-volicon');
      var elVolPct = root.querySelector('.rj-pl-volpct');
      var volMuted = null;              // null = 图标还没画过，首次一定要渲染
      var volApply = function (v, persist) {
        v = Math.max(0, Math.min(1, v));
        rjUserVol = v;
        rjGV = v;
        var a = ap.audio;
        if (a) {
          a.muted = v <= 0.001;      // 只有真拖到 0 才静音
          a.volume = v;
        }
        if (elVol) {
          var f = elVol.querySelector('.rj-pl-vol-fill');
          if (f) f.style.width = (v * 100) + '%';
          elVol.setAttribute('aria-valuenow', String(Math.round(v * 100)));
        }
        // 喇叭图标只在「有声 / 静音」翻转时重画，拖动过程中不重建 DOM
        var muted = v <= 0.001;
        if (elVolIcon && muted !== volMuted) {
          volMuted = muted;
          elVolIcon.innerHTML = svg(muted ? P.mute : P.volume);
          elVolIcon.classList.toggle('is-mute', muted);
        }
        if (elVolPct) elVolPct.textContent = String(Math.round(v * 100)) + '%';
        if (persist) { try { localStorage.setItem('rjVol', String(v)); } catch (e) {} }
      };
      if (elVol) {
        volApply(rjGV, false);
        var volDrag = false;
        var volAt = function (e) {
          var r = elVol.getBoundingClientRect();
          return r.width ? (e.clientX - r.left) / r.width : 0;
        };
        elVol.addEventListener('pointerdown', function (e) {
          // 必须阻止冒泡：document 上的 pointerdown 是「解静音并起播」，
          // 它会把音量写回 rjGV，正在拖的滑块会被立刻拉回去
          e.stopPropagation();
          volDrag = true;
          try { elVol.setPointerCapture(e.pointerId); } catch (err) {}
          volApply(volAt(e), true);
        });
        elVol.addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });
        elVol.addEventListener('pointermove', function (e) {
          if (!volDrag) return;
          e.stopPropagation();
          volApply(volAt(e), false);
        });
        elVol.addEventListener('pointerup', function (e) {
          if (!volDrag) return;
          volDrag = false;
          volApply(volAt(e), true);
        });
        elVol.addEventListener('pointercancel', function () {
          if (volDrag) { volDrag = false; volApply(rjGV, true); }
        });
        elVol.addEventListener('keydown', function (e) {
          var step = (e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 0.05 :
                     (e.key === 'ArrowLeft' || e.key === 'ArrowDown') ? -0.05 : 0;
          if (!step) return;
          e.preventDefault();
          volApply(rjGV + step, true);
        });
      }

      // ============================================================
      //  播放模式三态（V2.1.3）
      //  随机 → 顺序 → 单曲循环，单按钮循环切换，选择存 localStorage。
      //  APlayer 1.10.1 的 list.next() / handleEnded 读的是实例上的 order / loop，
      //  所以运行时直接改 ap.order / ap.loop 就生效；options 一并写，兜住只读
      //  options 的实现差异。改属性不会打断当前正在播的歌。
      // ============================================================
      var MODES = {
        random:   { order: 'random', loop: 'all', label: '随机播放', icon: P.shuffle },
        sequence: { order: 'list',   loop: 'all', label: '顺序播放', icon: P.sequence },
        single:   { order: 'list',   loop: 'one', label: '单曲循环', icon: P.single }
      };
      var modeOrder = ['random', 'sequence', 'single'];
      var modeBtn = root.querySelector('[data-a="mode"]');
      try {
        var savedMode = localStorage.getItem('rjPlayMode');
        if (savedMode && MODES[savedMode]) rjPlayMode = savedMode;
      } catch (e) {}

      function applyMode(m, persist) {
        var cfg = MODES[m] || MODES.random;
        rjPlayMode = MODES[m] ? m : 'random';
        try {
          ap.order = cfg.order;
          ap.loop = cfg.loop;
          if (ap.options) { ap.options.order = cfg.order; ap.options.loop = cfg.loop; }
        } catch (e) {}
        if (modeBtn) {
          modeBtn.innerHTML = svg(cfg.icon);
          modeBtn.title = cfg.label + ' · 点击切换';
          modeBtn.setAttribute('aria-label', cfg.label);
          modeBtn.classList.toggle('is-random', rjPlayMode === 'random');
          modeBtn.classList.toggle('is-single', rjPlayMode === 'single');
        }
        if (persist) { try { localStorage.setItem('rjPlayMode', rjPlayMode); } catch (e) {} }
      }
      applyMode(rjPlayMode, false);

      if (modeBtn) {
        modeBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var i = modeOrder.indexOf(rjPlayMode);
          var next = modeOrder[(i + 1) % modeOrder.length];
          applyMode(next, true);
          showTip('♪ ' + MODES[next].label);
        });
      }

      // ============================================================
      //  折叠态律动（V1.9.10 修正）
      //  只有同源音频才接 Web Audio 读 FFT。网易云外链没有 CORS，接进去会被浏览器
      //  把输出置零（进度照走、音量 100%、完全没有声音），所以这类源一律不接。
      //  拿不到真实频谱就退回合成节拍 —— 出声永远优先于律动。
      // ============================================================
      var EQ_N = 36;                 // 环上柱子数
      var VIZ = 104;                 // 画布逻辑尺寸（CSS 侧同值，圆盘 66 → 环在圆盘外 1~15px）
      var DPR = Math.min(2, window.devicePixelRatio || 1);
      var eqEl = root.querySelector('.rj-pl-eq');
      var eq2d = eqEl && eqEl.getContext ? eqEl.getContext('2d') : null;
      if (eq2d) { eqEl.width = Math.round(VIZ * DPR); eqEl.height = Math.round(VIZ * DPR); }
      var viz = { tried: false, actx: null, an: null, data: null, raf: 0, fix: false, smooth: [] };
      for (var vi = 0; vi < EQ_N; vi++) viz.smooth.push(0);

      // 只有「同源」或 data:/blob: 的音频才拿得到未污染的采样。
      // 歌单音源是网易云外链（music.163.com → CDN），响应没有 Access-Control-Allow-Origin；
      // 只要把它接进 createMediaElementSource，浏览器就按 CORS 规则把音频输出全部置零，
      // 控制台报 “MediaElementAudioSource outputs zeroes due to CORS access restrictions”，
      // 现象正是「进度在走、音量 100%、未静音，但完全没有声音」。
      // 而且一个 audio 元素只能接一次、接上后无法回退，所以必须先判断再决定接不接。
      // QQ 音乐 CDN（ws/dl/isure/aqqmusic.stream.qqmusic.qq.com）实测回 Access-Control-Allow-Origin: *，
      // 配合 crossOrigin='anonymous' 可直接接 AnalyserNode 读真实频谱，不需要任何音频代理。
      // aqqmusic.tc.qq.com 是 Meting 中转 302 后落到的真实直链域名（M500<mid>.mp3），同样给 CORS。
      var CORS_AUDIO_HOST = /^([a-z0-9-_.]+\.(stream\.qqmusic\.qq\.com|qqmusic\.qq\.com)|aqqmusic\.tc\.qq\.com)$/i;
      function canTapAudio(u) {
        if (!u) return false;
        if (/^data:|^blob:/.test(u)) return true;
        try {
          var o = new URL(u, location.href);
          if (o.origin === location.origin) return true;
          // 只放行「确定给 CORS 的第三方音频源」。网易云外链不在白名单里：
          // 把它接进 Web Audio 会被浏览器把输出置零，整首歌变哑。
          return CORS_AUDIO_HOST.test(o.hostname);
        } catch (e) { return false; }
      }

      function initViz() {
        var AC0 = window.AudioContext || window.webkitAudioContext;
        var au0 = ap.audio;
        var curSrc = (au0 && au0.src) || '';
        if (viz.an) return;                       // 已经接好，不重入
        if (viz.tried && viz.lastSrc === curSrc) return;  // 同一音源试过且没接上，别反复试
        viz.tried = true;
        viz.lastSrc = curSrc;
        var AC = AC0;
        var au = au0;
        if (!AC || !au || !eq2d) return;
        // 拿不到 CORS 的源一律不接：宁可只有合成节拍，也不能让整首歌哑掉
        if (!canTapAudio(au.src || '')) { viz.an = null; return; }
        try {
          if (!au.crossOrigin) au.crossOrigin = 'anonymous';
          var actx = new AC();
          var srcNode = actx.createMediaElementSource(au);
          var an = actx.createAnalyser();
          an.fftSize = 2048;              // 采样率可能是 44.1k~192k，用大窗保证 9kHz 内有足够 bin
          // 0.74 太黏：分析器自己就把瞬态抹平了，鼓点会慢半拍。降到 0.55，
          // 抖动交给 JS 侧的上升快/回落慢平滑去收拾（见 frame）
          an.smoothingTimeConstant = 0.55;
          an.minDecibels = -84;           // -88 → -84：略收动态范围，弱信号也能顶起柱子
                                  // （-80 太狠，鼓点后柱子会长时间贴顶，反而不像在跳）
          srcNode.connect(an);
          an.connect(actx.destination);   // 必须接回 destination，否则只剩分析、没有声音
          viz.actx = actx;
          viz.an = an;
          viz.data = new Uint8Array(an.frequencyBinCount);
          viz.binHz = actx.sampleRate / an.fftSize;   // 每个 bin 的频率宽度，映射要用
        } catch (e) {
          viz.an = null;
        }
      }

      // 极端兜底：万一某首源站没给 CORS 头，匿名跨域会直接加载失败；
      // 清掉 crossOrigin 重载一次 —— 宁可没有律动，也不能没有声音
      if (ap.audio) {
        ap.audio.addEventListener('error', function () {
          if (viz.fix) return;
          var au = ap.audio;
          if (!au || !au.crossOrigin) return;
          if (canTapAudio(au.src || '')) return;  // 本来就是 CORS 源，问题不在跨域，别乱清
          viz.fix = true;
          viz.an = null;
          try { au.removeAttribute('crossOrigin'); au.load(); } catch (e) {}
        });
      }

      // 频谱 → 36 根柱子（对数采样，前后镜像，视觉上左右对称）
      // 按频率(40Hz~9kHz)映射而非写死 bin 序号：采样率可能是 44.1k~192k，
      // 写死 maxBin=56 在 192kHz 下只有 7kHz 内有效，bin 24+ 全是超声波空数据
      // —— 这正是"环下半圈（高频段）完全不动"的根因。
      // 等响度补偿：音乐能量集中在低频，把高频段抬 0.7→3.0 倍。
      // F_LO 40 → 100：40~100Hz（次低频）实测跳幅只有 0.2px，纯粹占着柱子不动。
      // 抬到 100Hz 后 12 点方向能吃到底鼓基频，柱长才真的跟着鼓点走。
      var F_LO = 100, F_HI = 6500;
      function sampleBars(d) {
        var binHz = viz.binHz || 187.5;
        var lo = Math.max(1, Math.floor(F_LO / binHz));
        var hi = Math.min(d.length - 1, Math.ceil(F_HI / binHz));
        if (hi <= lo) hi = lo + 1;
        var half = EQ_N / 2;
        var tmp = [];
        for (var i = 0; i < half; i++) {
          // 指数 1.7 → 1.0 → 0.6。前两档都试过：只要上半圈有 8 根以上柱子落在
          // 40~300Hz，它们就必然是"静止"的 —— 那个频段的能量波动实测不到 1%，
          // 是噪声级，靠收窄归一化窗口也放不出来（收太窄就只剩抖）。
          // 0.6 让 18 根柱子在第 6 根就爬到 600Hz，上半圈能吃到鼓点/贝斯泛音/人声基频。
          var t0 = Math.pow(i / (half - 1), 0.6);
          var t1 = Math.pow((i + 1) / (half - 1), 0.6);
          var b0 = Math.min(hi, Math.floor(lo * Math.pow(hi / lo, t0)));
          var b1 = Math.max(b0 + 1, Math.min(hi, Math.ceil(lo * Math.pow(hi / lo, t1))));
          var sum = 0, n = 0;
          for (var j = b0; j <= b1; j++) { sum += d[j]; n++; }
          var w = 0.7 + 3.5 * Math.pow(i / (half - 1), 1.15);   // 上限 3.0 → 4.2：
          // 高频（镲片/擦片）本来就稀疏短促，不抬足会显得下半圈一直很弱
          tmp.push(n ? ((sum / n) / 255) * w : 0);
        }
        var out = [];
        for (var k = 0; k < EQ_N; k++) {
          out.push(k < half ? tmp[k] : tmp[EQ_N - 1 - k]);
        }
        return out;
      }

      // 动态整形 V2：全局包络 + 每频段 AGC 混合
      // 教训：只用 per-band AGC（v1.8.10）会把每根柱子都归一化到"自己的"包络，
      // 结果 36 根永远一样高 —— 一直在动，但看不出起伏、跟不上鼓点，
      // 这正是"律动不够同步"的根因。
      // 现在按频段混：低频以绝对能量为主（鼓点冲击真实可感），
      // 高频以 AGC 为主（弱信号也看得出摆动）。另加低频冲击检测 punch。
      // 每频段「相对自身近期均值」而非「相对自身历史峰值」：
      // 峰值包络（原来 2.3s 半衰期）只升不降，一个高峰就把该频段永久压住，
      // 实测慢歌 4.5s 内 36 根里有 21 根几乎不动。改成均值型 EMA（≈0.58s），
      // 每根柱子永远能跟着自己这一段的节奏起伏，与整体音量无关。
      var vizMean = [];
      var prevBars = [];               // 频谱通量用：上一帧 bars（必须先于下面的初始化循环）
      for (var vmi = 0; vmi < EQ_N; vmi++) { vizMean.push(0); prevBars.push(0); }
      var MEAN_A = 0.035;              // EMA 系数：约 0.58s 时间常数
      var vizPeak = 0;                 // 全局慢包络：留住频段之间的相对差异
      var lowFast = 0, lowSlow = 0;    // 低频快/慢双包络 → 冲击检测
      var fluxMean = 0.02;             // 通量慢均值（onset 检测的基准）
      var beatEnv = 0;                 // 节拍脉冲的视觉包络（快攻慢放）
      var halfN = EQ_N / 2;

      function shape(bars) {
        var peak = 0, lowSum = 0, lowN = 0;
        for (var i = 0; i < EQ_N; i++) {
          if (bars[i] > peak) peak = bars[i];
          // 环是镜像的：0~2 与末 3 根都对应最低频
          if (i < 3 || i >= EQ_N - 3) { lowSum += bars[i]; lowN++; }
        }
        lowSum = lowN ? lowSum / lowN : 0;
        vizPeak = Math.max(peak, vizPeak * 0.978, 0.05);   // 约 1.4s 半衰期：包络留在高位，
                                                       // 鼓点一过 abs 立刻掉下来，不贴顶
        var gEnv = vizPeak;

        // 冲击：瞬时低频 ÷ 慢速均值，>0 表示正在打点（kick / 底鼓）
        lowFast += (lowSum - lowFast) * 0.42;
        lowSlow += (lowSum - lowSlow) * 0.052;
        var punch = lowSlow > 0.012 ? Math.max(0, (lowFast - lowSlow) / lowSlow) : 0;
        if (punch > 1.6) punch = 1.6;

        // 全局节拍脉冲：给 12 点附近「物理上就是平的」低频柱注入节奏。
        // 12 点那几根柱（100~330Hz）在 808/贝斯持续音的歌里（KILL BILL、旧绪难平
        // 实测跳幅 0.3~1.0px）电平就是一条直线 —— 低频自身的任何归一化都放不出动静。
        // 脉冲源用频谱通量（帧间正增量之和）：每次起音都有频段上跳，是标准 onset 信号。
        // 实测三个候选（600 帧）：总能量快慢包络差 p90 才 0.30、峰值/全局包络恒 ≈1，
        // 只有通量有完整动态（归一化后 p50≈0.15 / p75≈0.45 / p90≈0.75 / 起音 1.4+）。
        var flux = 0;
        for (var fi = 0; fi < EQ_N; fi++) {
          var df = bars[fi] - prevBars[fi];
          if (df > 0) flux += df;
          prevBars[fi] = bars[fi];
        }
        fluxMean += (flux - fluxMean) * 0.04;   // ≈0.5s 慢均值：节奏变快变慢都跟得上
        var beat = fluxMean > 0.004 ? (flux / (fluxMean * 2.6) - 0.4) : 0;
        if (beat < 0) beat = 0; else if (beat > 1) beat = 1;
        // 视觉包络：快攻击、约 4 帧衰减（~65ms）。flux 本身逐帧抖动，
        // 直接用会像频闪；包络后是「嘭—收」的一次弹跳，和鼓点手感一致。
        beatEnv = beat > beatEnv ? beat : beatEnv * 0.86;

        var out = [];
        for (var k = 0; k < EQ_N; k++) {
          var raw = bars[k];
          var d = Math.abs(k - halfN + 0.5) / halfN;   // 0=低频 1=高频
          // 绝对分量：全局归一化，保留低频鼓点的真实起伏
          // 上限 0.95 → 0.60：raw/gEnv 对峰值频段常年贴 1，0.95 的封顶会把 mix 抬到 0.7~0.98，
          // 36 根柱全部顶在 44~49px（量程 2.2~16.7px），视觉上就是一圈等长的静态辐条。
          // 压到 0.60 后绝对分量只负责托底，起伏交给下面的 AGC 相对分量。
          var abs = Math.min(0.60, raw / gEnv);
          // 相对分量：raw ÷ 自身近期均值。1.0 = 刚好在平均水平，
          // 1.9 以上算强拍（映射到满格），0.45 以下算静音谷。
          var m0 = vizMean[k] || (raw > 0 ? raw : 0.02);
          var rel = raw / Math.max(0.015, m0);
          vizMean[k] = m0 + (raw - m0) * MEAN_A;
          // 归一化窗口随频段变化。低频（40~300Hz，贝斯持续音）能量本来就只波动
          // ±3%，用高频那套 ±145% 的宽窗口等于把起伏压没了 —— 实测 12 点方向
          // 跳幅 0.19~1.5px，而 6 点方向有 4~6px。低频改用窄窗口，
          // 让 ±6% 的起伏就能铺满柱长；高频端窗口保持原值（用户认可的下半圈）。
          var dd = Math.pow(d, 0.6);
          var span = 0.12 + (1.45 - 0.12) * dd;   // 低频 0.12，高频 1.45
          var mid = 0.94 + (0.45 - 0.94) * dd;    // rel=1 处两端都落在 ag≈0.4~0.5
          var ag = (rel - mid) / span;
          if (ag < 0) ag = 0; else if (ag > 1) ag = 1;
          // 低频段必须给 AGC 足够权重。abs = raw / 全局峰值包络，而低频 raw 常年
          // 贴着峰值、再被上面的 min(0.95) 裁一刀 → 长短几乎恒定。实测四首歌
          // 12 点方向跳幅只有 0.19~1.26px，而 6 点方向有 0.44~4.31px，
          // 这就是"上半圈看着不动、下半圈在跳"的全部原因。
          // 曲线不从 0.2 线性拉到 0.82，而是 0.55 → 0.82：高频端保持用户认可的原值不动。
          var w = 0.72 + 0.22 * d;
          var mix = abs * (1 - w) + ag * w;
          // 补偿：abs 封顶下调后整体会掉 5px 左右，按 d 反向补回，保持两端绝对长度大致不变。
          var gain = 1.35 + 0.42 * (1 - d);
          // 中心柱叠加全局节拍脉冲（见 shape 开头的说明）。
          // 权重 t（1=12点 0=6点，与配色同一定义）取平方：12 点=1、±45°≈0.37、±60°≈0.11、
          // 6 点=0 —— 脉冲集中在 12 点一带，又不至于和两侧自由区之间留一圈死环。
          // 注意 d 的方向与 t 相反（d=|k-17.5|/18，12 点 d≈0.97），
          // 第一版误用 (1-dd)^1.5 把脉冲全加到了 6 点，柱长纹丝不动就是这么来的。
          var tt = Math.abs(k - halfN) / halfN;
          var kickW = tt * tt;
          // 双向摆动：拍点弹起（+0.65×env）、拍间收拢（mix×0.72）。
          // 均值几乎不变、摆幅比单向注入大一倍，也不会把柱子整体顶到满格。
          var puls = mix * (1 - 0.28 * kickW * (1 - beatEnv)) + 0.65 * beatEnv * kickW;
          out.push(puls * gain * (1 + 0.12 * punch));
                                                      // 打点时整环亮一下
                                                      // 增益别太大，否则整环一起顶满
        }
        return { bars: out, punch: punch };
      }

      function drawEq(bars, glow, punch) {
        var R = VIZ / 2;
        eq2d.setTransform(DPR, 0, 0, DPR, 0, 0);
        eq2d.clearRect(0, 0, VIZ, VIZ);
        var r0 = 34.5;                      // 圆盘半径 33，环贴着外沿 1.5px 起步
        var maxLen = R - r0 - 3;            // 14.5px（原来 13.1）：留 3px 给辉光，否则柱子末端被画布硬切
        eq2d.lineCap = 'round';

        // 辉光克制一点：原来 blur 到 18px 会向内糊住唱片封面、向外让 36 根柱子连成一片。
        // 颜色改成每根柱子跟随自身色相（见循环内），不再统一用紫 ——
        // 统一紫辉光只给青色柱子描了边，紫柱子反而和辉光糊成一片。
        eq2d.shadowBlur = 5 + glow * 7;

        for (var i = 0; i < EQ_N; i++) {
          var v = bars[i];
          if (v > 1) v = 1;
          var a = (i / EQ_N) * Math.PI * 2 - Math.PI / 2;
          var len = 2.2 + Math.pow(v, 1.05) * maxLen; // gamma 略>1：压住中间值，只有真峰值才顶满，
                                                      // 峰谷对比拉大 → 看起来才像在跳
          var c = Math.cos(a), sn = Math.sin(a);
          // t：1 = 12 点（最低频，紫），0 = 6 点（最高频，青），左右对称
          var t = Math.abs(i - EQ_N / 2) / (EQ_N / 2);
          var hue = 264 - 76 * (1 - t);
          // 上/下半的柱子长度与跳动幅度实测是一致的（均长 11.4 vs 11.1，标准差 1.53 vs 1.61），
          // 「上半没效果」纯粹是配色问题：旧公式为补偿色相感知差异把紫端 L 抬了 10 个点，
          // HSL 明度 85%+ 的紫已经洗成淡紫白，36 根柱子连成一片静止的雾，看不出长短变化。
          // 现在两端 L 拉到同一水平（≈72~74%），紫端靠提高饱和度立住 ——
          // 青端数值几乎没动（-0.8%），保住用户已认可的下半圈观感。
          var light = 56 + v * 23 - 2 * t;
          var satur = 96 - 4 * t;
          var alpha = (0.5 + v * 0.48).toFixed(2);
          var col = 'hsla(' + hue.toFixed(0) + ', ' + satur.toFixed(0) + '%, ' + light.toFixed(0) + '%, ';
          eq2d.strokeStyle = col + alpha + ')';
          eq2d.shadowColor = col + (0.12 + glow * 0.26).toFixed(2) + ')';
          eq2d.lineWidth = 3.0;
          eq2d.beginPath();
          eq2d.moveTo(R + c * r0, R + sn * r0);
          eq2d.lineTo(R + c * (r0 + len), R + sn * (r0 + len));
          eq2d.stroke();
          // 亮芯：柱身中间一道近乎白的细丝，让柱子轮廓和长度在任何背景上都读得出来。
          // 只加在上半环（t 越大越强），下半环保持原本用户认可的青色表现，不整体泛白。
          // 强度 0.46 → 0.24：0.46 的白芯会把紫端整体漂白，反而抹平了长短对比。
          var core = (t - 0.3) / 0.45;
          core = core < 0 ? 0 : (core > 1 ? 1 : core);
          if (core > 0.01) {
            eq2d.shadowBlur = 0;
            eq2d.strokeStyle = 'hsla(' + hue.toFixed(0) + ', 96%, 96%, ' +
              ((0.05 + v * 0.24) * core).toFixed(2) + ')';
            eq2d.lineWidth = 1.1;
            eq2d.stroke();
            eq2d.shadowBlur = 5 + glow * 7;
          }
        }
        // 画出画布后把阴影状态复位，避免影响同 canvas 上的其他绘制
        eq2d.shadowBlur = 0;
        eq2d.shadowColor = 'transparent';
      }

      function frame(now) {
        viz.raf = requestAnimationFrame(frame);
        var au = ap.audio;
        if (!au || au.paused) return;
        var bars, low = 0, punch = 0, real = false;
        if (viz.an && viz.actx && viz.actx.state === 'running') {
          viz.an.getByteFrequencyData(viz.data);
          bars = sampleBars(viz.data);
          var sh = shape(bars);
          bars = sh.bars;
          punch = sh.punch;
          low = (bars[0] + bars[1] + bars[EQ_N - 1]) / 3;
          real = true;
        } else {
          // 合成节拍：约 92 BPM，kick 打点 + 慢速起伏，只在拿不到真实频谱时使用
          var t = now / 1000;
          var beat = 60 / 92;
          var kick = Math.exp(-((t % beat) / beat) * 6.5);
          var swell = 0.55 + 0.45 * Math.sin(t * 1.7);
          low = 0.2 + 0.5 * kick * swell;
          punch = Math.min(1.4, kick * 1.5);   // 合成路径也给出拍点冲击
          bars = [];
          for (var i = 0; i < EQ_N; i++) {
            bars.push(low * (0.4 + 0.6 * Math.abs(Math.sin(t * 2.1 + i * 0.72))));
          }
        }
        // 动态归一化（仅合成节拍路径）：真实频谱已经过 AGC，各频段都在 0~1，
        // 再按全局峰值归一化会把高频重新压扁，底部又会不动
        if (!real) {
          var peak = 0;
          for (var pi = 0; pi < EQ_N; pi++) { if (bars[pi] > peak) peak = bars[pi]; }
          if (peak > 0.1) {
            for (var pj = 0; pj < EQ_N; pj++) {
              bars[pj] = Math.min(1, Math.pow(bars[pj] / peak, 0.72) * 0.94);
            }
          }
        }
        // 平滑：上升更快、回落也加快（原来 0.55/0.16 太黏，鼓点被拖成慢动作）
        for (var s2 = 0; s2 < EQ_N; s2++) {
          var prev = viz.smooth[s2];
          var target = bars[s2];
          viz.smooth[s2] = target > prev ? prev + (target - prev) * 0.72 : prev + (target - prev) * 0.24;
        }
        drawEq(viz.smooth, Math.min(1, low * 1.05 + punch * 0.4), punch);
        // 圆盘脉动：4.5% → 8.5%，且把冲击算进去，底鼓落下时明显弹一下
        var beatScale = 1 + Math.min(0.085, low * 0.05 + punch * 0.05);
        root.style.setProperty('--rj-beat', beatScale.toFixed(4));
        root.style.setProperty('--rj-beat-glow', (0.16 + Math.min(0.46, low * 0.5 + punch * 0.26)).toFixed(3));
      }

      function startViz() {
        if (viz.raf) return;
        initViz();
        if (viz.actx && viz.actx.state === 'suspended') {
          try { viz.actx.resume(); } catch (e) {}
        }
        viz.raf = requestAnimationFrame(frame);
      }
      function stopViz() {
        if (viz.raf) { cancelAnimationFrame(viz.raf); viz.raf = 0; }
        root.style.setProperty('--rj-beat', '1');
        root.style.setProperty('--rj-beat-glow', '0');
        lowFast = lowSlow = vizPeak = 0;
        // 等 0.45s 透明度淡出结束再清画布，否则环会"啪"地瞬间消失
        setTimeout(function () {
          if (viz.raf) return;   // 期间又播了就不清
          if (eq2d) {
            eq2d.setTransform(DPR, 0, 0, DPR, 0, 0);
            eq2d.clearRect(0, 0, VIZ, VIZ);
          }
          for (var i = 0; i < EQ_N; i++) viz.smooth[i] = 0;
          for (var j = 0; j < EQ_N; j++) vizMean[j] = 0;
        }, 460);
      }
      function syncViz() {
        var on = isCollapsed() && ap.audio && !ap.audio.paused;
        if (on) startViz(); else stopViz();
      }
      vizSync = syncViz;

      container.classList.add('rj-pl-collapsed'); // 默认折叠，和旧版首屏一致

      function fmt(t) {
        t = Math.max(0, Math.floor(t || 0));
        var m = Math.floor(t / 60), s = t % 60;
        return m + ':' + (s < 10 ? '0' + s : s);
      }
      // listswitch 在 ap.list.index 被赋值「之前」触发（APlayer 内部先 trigger 再改 index），
      // 所以必须优先用事件载荷里的 index，否则换歌后曲名/歌手会慢一首
      function syncMeta(idx) {
        var i = typeof idx === 'number' ? idx : ap.list.index;
        var a = (ap.list.audios && ap.list.audios[i]) || curAudio();
        elTitle.textContent = (a && a.name) || '未选择曲目';
        elArtist.textContent = (a && a.artist) || 'RockJesus Station';
        elTitle.title = elTitle.textContent;
      }
      function syncPlayIcon() {
        var paused = !ap.audio || ap.audio.paused;
        var d = paused ? P.play : P.pause;
        discBtn.innerHTML = svg(d);
        mainBtn.innerHTML = svg(d);
        root.classList.toggle('rj-pl-playing', !paused);
        syncViz();
      }
      function syncProgress() {
        var au = ap.audio;
        if (!au) return;
        var d = au.duration || 0;
        if (!d) { var a = curAudio(); d = (a && a.duration) || 0; }
        var p = d ? Math.min(1, au.currentTime / d) : 0;
        elFill.style.width = (p * 100).toFixed(2) + '%';
        elTime.textContent = fmt(au.currentTime) + ' / ' + fmt(d);
      }
      // 进度条：点击或拖拽都能定位
      var dragging = false;
      function seekTo(e) {
        var au = ap.audio; if (!au) return;
        var r = elBar.getBoundingClientRect();
        if (!r.width) return;
        var p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        var d = au.duration || 0;
        if (d) { try { au.currentTime = p * d; } catch (err) {} }
        elFill.style.width = (p * 100).toFixed(2) + '%';
      }
      elBar.addEventListener('pointerdown', function (e) {
        dragging = true; elBar.classList.add('rj-pl-drag'); seekTo(e);
        e.stopPropagation(); e.preventDefault();
      });
      window.addEventListener('pointermove', function (e) { if (dragging) seekTo(e); });
      window.addEventListener('pointerup', function () {
        if (dragging) { dragging = false; elBar.classList.remove('rj-pl-drag'); }
      });

      function on(ev, fn) { try { ap.on(ev, fn); } catch (e) {} }
      // 圆盘：单击播放/暂停，双击展开/折叠。
      // 不用原生 dblclick —— 触屏浏览器根本不派发它，手机上双击只会连着来两次 click。
      // 这里按两记 click 的间隔自己判双击，桌面和触屏用同一套判定（原生 dblclick 也一并去掉，
      // 否则桌面上会 click×2 + dblclick 连着翻两次，等于没反应）。
      disc.addEventListener('click', function (e) {
        e.stopPropagation();
        var now = Date.now();
        if (now - lastTap < TAP_GAP) {           // 第二记 → 双击：立刻翻转折叠
          lastTap = 0;
          if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
          setCollapsed(!isCollapsed());
          return;
        }
        lastTap = now;
        if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
        singleTimer = setTimeout(function () {   // 单击：让过一个双击窗口再生效
          singleTimer = null;
          togglePlay();
        }, TAP_GAP);
      });
      mainBtn.addEventListener('click', function (e) { e.stopPropagation(); togglePlay(); });
      root.querySelector('[data-a="prev"]').addEventListener('click', function (e) {
        e.stopPropagation();
        if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
        rjSkip(-1);
      });
      root.querySelector('[data-a="next"]').addEventListener('click', function (e) {
        e.stopPropagation();
        if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
        rjSkip(1);
      });
      // 卡片空白处：单击播放/暂停（播放列表常显，不再提供开关手势）
      root.addEventListener('click', function (e) {
        if (isCollapsed() || isInteractive(e.target)) return;
        if (singleTimer) { clearTimeout(singleTimer); singleTimer = null; }
        singleTimer = setTimeout(function () { singleTimer = null; togglePlay(); }, 230);
      });
      // 点页面其它任何地方 → 自动折叠（用 pointerdown 捕获，菜单/皮肤点击也能立刻响应）
      document.addEventListener('pointerdown', function (e) {
        if (isCollapsed()) return;
        if (container.contains(e.target)) return;
        setCollapsed(true);
      }, true);

      on('listswitch', function (d) { syncMeta(d && d.index); });
      on('listswitch', function () { setTimeout(syncProgress, 60); });
      on('play', syncPlayIcon);
      on('pause', syncPlayIcon);
      on('ended', syncPlayIcon);
      on('loadedmetadata', syncProgress);
      if (ap.audio) ap.audio.addEventListener('timeupdate', syncProgress);
      if (!root.style.getPropertyValue('--rj-pl-cover')) {
        root.style.setProperty('--rj-pl-cover', 'url("' + SEED.cover + '")');
        // 初始态就是默认标签 → 直接标上「不旋转」，避免首帧转一下再停
        root.classList.add('rj-pl-default-art');
      }
      // APlayer 会按容器宽度自动挂 .aplayer-narrow，原生窄态会隐藏歌单与信息；
      // 折叠改由 rj-pl-collapsed 控制，这里持续摘掉原生窄态类
      function stripNarrow() {
        if (container.classList.contains('aplayer-narrow')) {
          container.classList.remove('aplayer-narrow');
        }
        if (container.classList.contains('aplayer-mini')) {
          container.classList.remove('aplayer-mini');
        }
      }
      stripNarrow();
      if (window.MutationObserver) {
        new MutationObserver(stripNarrow).observe(container, { attributes: true, attributeFilter: ['class'] });
      }
      syncMeta(); syncPlayIcon(); syncProgress();
      setCollapsed(true);   // 首屏折叠：圆盘形态 + 收起播放列表
    })();
  }

  function showTip(msg) {
    var t = document.getElementById('rj-tip');
    if (t) return;
    t = document.createElement('div');
    t.id = 'rj-tip';
    t.className = 'rj-tip';
    t.textContent = msg || '♪ 点击页面任意处开启音乐';
    document.body.appendChild(t);
    setTimeout(function () {
      t.classList.add('rj-tip-hide');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 700);
    }, 5000);
  }

  // —— 静音自动播放的常驻提示：打开网页音乐已自动播放（被浏览器静音），
  //    提示条一直停留，直到首次点击/按键恢复声音才消失 ——
  function showMutedTip() {
    if (document.getElementById('rj-muted-tip')) return;
    // 同一访客只提示一次：这条常驻在播放器上方的提示会压住左下角卡片，
    // 每次进站都弹一遍纯属打扰。第一次看过后记在 localStorage 里。
    // 每次会话只需提示一次：用 sessionStorage 而不是 localStorage。
    // 用 localStorage 时「同一访客永远只看到一次」，第二次进站连提示都没有，
    // 播放器呈暂停态却以为在播 —— 正是「已播放但没声音」的主要成因。
    var SEEN = 'rj-muted-tip-seen';
    try {
      if (sessionStorage.getItem(SEEN)) return;
      sessionStorage.setItem(SEEN, '1');
    } catch (e) { /* 隐私模式下拿不到 Storage，就每次显示 */ }
    var t = document.createElement('div');
    t.id = 'rj-muted-tip';
    t.className = 'rj-muted-tip';
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    // 不能写「已自动播放」：实测浏览器把静音起播也拒掉时 audio.paused 仍为 true，
    // 文案谎称在播会让用户一直等声音。
    t.textContent = '🔇 浏览器不允许自动出声 · 点这里开始播放';
    t.style.cursor = 'pointer';
    document.body.appendChild(t);
    // 点提示条本身就是一次明确交互，直接起播（比「点任意处」更不容易被忽略）
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      rjKickSound();
      hideMutedTip();
    });
    // 12 秒自动收起
    t.__rjTimer = setTimeout(hideMutedTip, 12000);
    // v1.8.8 起改贴播放器右侧、垂直居中：原来在导航栏下方，首屏看像一条孤立横幅，
    // 不像在解释「声音是从哪来的」；贴回播放器旁才看得出归属。
    // 播放器展开成列表或换位时跟随，右侧空间不够就自动缩宽，不越出视口。
    var place = function () {
      if (!t.parentNode) return;
      var pl = document.querySelector('.aplayer.aplayer-fixed') || document.querySelector('.aplayer');
      if (!pl) {
        // 播放器还没建出来：先落左下角，建好由下面的观察器重算
        t.style.left = '16px';
        t.style.top = 'auto';
        t.style.bottom = '100px';
        return;
      }
      var r = pl.getBoundingClientRect();
      var gap = 10;
      t.style.transform = 'none';   // 旧规则带 translateX(-50%)，光改 left 会被它再推半个身位
      var h = t.offsetHeight || 34;
      // 右侧放得下就贴右侧；放不下（手机展开态占满一行）改到播放器正上方
      var avail = window.innerWidth - (r.right + gap) - 16;
      if (avail >= 180) {
        t.style.width = Math.round(Math.min(328, avail)) + 'px';
        t.style.left = Math.round(r.right + gap) + 'px';
        t.style.top = Math.round(r.top + (r.height - h) / 2) + 'px';
      } else {
        t.style.width = Math.round(Math.min(328, window.innerWidth - r.left - 16)) + 'px';
        t.style.left = Math.round(r.left) + 'px';
        t.style.top = Math.round(r.top - h - gap) + 'px';
      }
      t.style.bottom = 'auto';
    };
    place();
    t.__rjPlace = place;
    (function () {
      if (!window.ResizeObserver) return;
      var ro = new ResizeObserver(place);
      var host = document.querySelector('.aplayer.aplayer-fixed') || document.querySelector('.aplayer');
      if (host) ro.observe(host);
      t.__rjRO = ro;
      // 展开/收拢只改 class，rect 要等尺寸动画走完才稳，这里再兜两次
      if (window.MutationObserver && host) {
        var mo = new MutationObserver(function () { setTimeout(place, 60); setTimeout(place, 320); });
        mo.observe(host, { attributes: true, attributeFilter: ['class'] });
        t.__rjMO = mo;
      }
    })();
    window.addEventListener('resize', place);
    setTimeout(place, 400);
    setTimeout(place, 1500);
  }
  function hideMutedTip() {
    var t = document.getElementById('rj-muted-tip');
    if (t) {
      if (t.__rjTimer) clearTimeout(t.__rjTimer);
      if (t.__rjRO) { try { t.__rjRO.disconnect(); } catch (e) {} }
      if (t.__rjMO) { try { t.__rjMO.disconnect(); } catch (e) {} }
      if (t.__rjPlace) window.removeEventListener('resize', t.__rjPlace);
      if (t.parentNode) t.parentNode.removeChild(t);
    }
  }

  // —— 淡入淡出工具（模块级）——
  // 自动播放走的是原生 audio.play()，不经过 ap.play() 的接管，
  // 所以这条路径必须单独做淡入 —— 否则「打开网站第一次听到音乐」永远是瞬起，
  // 也就成了「渐变没生效」的主因（2026-11-04 实测确认）。
  var RJ_FADE_FLOOR = 0.0001;
  // 首次进入 / 刷新页面：从 0 音量对数淡入，别让人一打开就被满音量砸一下。
  // 1.5s 是「明显听得出渐强、又不至于让人等声音」的折中；对数域等 dB 变化，听感才是匀速。
  var RJ_BOOT_FADE = 1500;
  // 首播渐入「独占音量曲线」：装饰层 ap.on('play') 里还有一条 520ms 淡入，
  // 两条同时写 audio.volume 会互相抢 —— 实测把 1.5s 渐入压成 0.5s，等于没渐入。
  // 这个锁打开期间，装饰层那条淡入让路。
  var rjBootFadeLock = false;
  // 淡入要等「真出声」再起步：preload:'none' 时 play() 可能先 resolve、音频还在缓冲，
  // 若按墙钟计时，等声音落地时早已淡到满音量 —— 等于没渐入。所以挂在 playing/timeupdate。
  // tok 用来作废旧淡入（切到静音起播、或另一次淡入接管时），避免两条曲线抢写 volume。
  function rjCancelFade(audio) {
    if (!audio) return;
    audio.__rjFadeTok = (audio.__rjFadeTok || 0) + 1;
    rjBootFadeLock = false;
  }
  function rjBootFadeIn(audio) {
    if (!audio) return;
    var tok = (audio.__rjFadeTok = (audio.__rjFadeTok || 0) + 1);
    rjBootFadeLock = true;
    var fired = false;
    function start() {
      if (fired || audio.__rjFadeTok !== tok) return;
      fired = true;
      audio.removeEventListener('playing', start);
      audio.removeEventListener('timeupdate', start);
      try { audio.volume = 0; } catch (e) {}
      rjFadeVolume(audio, rjGV, RJ_BOOT_FADE, function () {
        if (audio.__rjFadeTok === tok) rjBootFadeLock = false;
      }, tok);
    }
    // 先压到 0：play() 到出声之间哪怕有一帧，也不能是满音量
    try { audio.volume = 0; } catch (e) {}
    audio.addEventListener('playing', start);
    audio.addEventListener('timeupdate', start);
    if (!audio.paused && audio.currentTime > 0) start();  // 已经在响（如 muted 起播后解静音）
  }
  function rjFadeVolume(audio, target, ms, done, tok) {
    if (!audio) { if (done) done(); return; }
    var from = Math.max(0, Math.min(1, audio.volume));
    var to = Math.max(0, Math.min(1, target));
    if (ms <= 0 || Math.abs(to - from) < 0.005) { audio.volume = to; if (done) done(); return; }
    var lgFrom = Math.log(Math.max(from, RJ_FADE_FLOOR));
    var lgTo = Math.log(Math.max(to, RJ_FADE_FLOOR));
    var t0 = Date.now(), timer = null;
    (function step() {
      if (!audio) { return; }
      if (tok !== undefined && audio.__rjFadeTok !== tok) { if (timer) clearTimeout(timer); return; }  // 已被新淡入接管
      var k = Math.min(1, (Date.now() - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, Math.exp(lgFrom + (lgTo - lgFrom) * k)));
      if (k < 1) timer = setTimeout(step, 20);
      else { audio.volume = to; if (done) done(); }
    })();
    return function cancel() { if (timer) clearTimeout(timer); };
  }

  // —— 全局用户音量（模块级）——
  // decorate() 里的 rjUserVol 只活在那个函数的作用域里，而 rjKickSound / autoPlay
  // 是模块级函数，必须有一个双方都能读到的音量值，否则「点一下起播」永远淡入到旧默认值。
  var rjGV = 1;
  // 播放模式：random（随机）| sequence（顺序）| single（单曲循环）
  // 模块级而非 decorate 内部，因为切歌函数 rjSkip 也要读它来决定「下一首」怎么走。
  var rjPlayMode = 'random';
  try {
    var gv0 = parseFloat(localStorage.getItem('rjVol'));
    if (isFinite(gv0) && gv0 >= 0 && gv0 <= 1) rjGV = gv0;
  } catch (e) {}

  // —— 自动播放：先正常带声播放；被浏览器拦截时转"静音自动播放"（muted 自动播放始终被允许），
  //    首次点击/按键任意处即恢复音量 —— 实现"打开网站后自动播放，无需先点击" ——
  //    注：APlayer 1.10.1 的 play() 不返回 Promise，须直接驱动 audio 元素（UI 由 audio 事件自动同步）
  // —— 一次「确保真的在播」的动作：首次点击/按键时起播（v4.6.2 起被策略拦下就停在暂停态） ——
  // 这里解静音 + 必要时补一次 play；起播一律走 rjBootFadeIn，从 0 渐入。
  function rjKickSound() {
    try {
      var cur = (typeof liveAp !== 'undefined' && liveAp) ? liveAp : (window.aplayers || [])[0];
      var a = cur && cur.audio;
      if (!a) return;
      a.muted = false;
      // 解静音也走同一套渐入：用户只是点了一下页面，不该被满音量突然顶上
      rjBootFadeIn(a);
      if (a.paused) {
        try { if (cur.play) cur.play(); else a.play(); } catch (e) {}
      }
      document.body.setAttribute('data-rj-unmuted', JSON.stringify({ m: a.muted, v: a.volume }));
    } catch (e) {}
  }
  // 被自动播放策略拦下后：等用户第一次点击/按键自己开始播（不替他静音起播）
  function unmuteLater(ap) {
    var restore = function () {
      var cur = (typeof liveAp !== 'undefined' && liveAp) ? liveAp : ap;
      rjKickSound();
      hideMutedTip();
      document.removeEventListener('pointerdown', restore);
      document.removeEventListener('keydown', restore);
      document.removeEventListener('touchstart', restore);
    };
    document.addEventListener('pointerdown', restore);
    document.addEventListener('keydown', restore);
    document.addEventListener('touchstart', restore);
  }
  // v4.6.2：随机换曲会走 ap.list.switch()，等于给 audio 重新挂一次 src（一次新的 load）。
  // 换曲后立刻 play() 会被这次 load 打断（AbortError: interrupted by a new load request），
  // 表现是「进站没声音、控制台也不报 NotAllowedError」，极难察觉。
  // 所以等这一首真正 ready（canplay / loadeddata）再起播，最多等 1.2s；
  // 换曲前就已经在响的（热替换续播）直接起播，不多等。
  function rjPlayWhenReady(ap, silent) {
    var a = ap.audio;
    if (!a) return;
    if (!a.paused || a.readyState >= 2) { autoPlay(ap, silent); return; }
    var done = false, tm = null;
    function go() {
      if (done) return;
      done = true;
      a.removeEventListener('canplay', go);
      a.removeEventListener('loadeddata', go);
      if (tm) { clearTimeout(tm); tm = null; }
      autoPlay(ap, silent);
    }
    a.addEventListener('canplay', go);
    a.addEventListener('loadeddata', go);
    tm = setTimeout(go, 1200);
  }
  function autoPlay(ap, silent) {
    var a = ap.audio;
    if (!a) return;
    try {
      a.muted = false;
      // 首次起播一律从 0 音量淡入（等真出声才开始算）
      rjBootFadeIn(a);
      var p = a.play();
      if (p && p.catch) {
        p.catch(function () {
          try {
            // v4.6.2：被自动播放策略拦下时「暂停」，不做静音兜底起播。
            // 静音起播等于背地里放歌，用户一点击就被突然解静音；停在暂停态、给一条明确提示，
            // 等用户自己按下第一次点击再从头渐入，才符合「不要吓到人」。
            rjCancelFade(a);
            a.muted = false;
            a.volume = 0;                 // 后续起播从 0 开始，别留满音量
            try { ap.pause(); } catch (e1) {}
            try { a.pause(); } catch (e2) {}
            if (!silent) showMutedTip();
            unmuteLater(ap);
          } catch (e3) {
            if (!silent) showTip('♪ 点击页面任意处开启音乐');
          }
        });
      }
    } catch (e) {
      try { rjCancelFade(a); a.volume = 0; } catch (e2) {}
      if (!silent) showTip('♪ 点击页面任意处开启音乐');
    }
  }

  function readState() {
    try { return JSON.parse(localStorage.getItem('rjPlayerState')); } catch (e) { return null; }
  }

  // ============================================================
  //  歌单自动更新 V1.8.0
  //  每 10 分钟拉一次最新歌单（素材仓 cron 每 2h 刷新 vkey 数据），
  //  指纹有变就「热替换」：按「歌名+歌手」找回正在播的这首，同曲同进度续播，
  //  全程不丢播放状态。页面不用刷新就能吃到最新数据。
  // ============================================================
  var liveAp = null;      // 当前活跃实例（pjax 重建 / 热替换都会更新它）
  var liveList = [];      // 当前歌单（pjax 重建要用最新的，不能用 init 时的闭包快照）
  var liveSig = '';       // 当前歌单指纹
  function sigOf(list) {
    // 轻量指纹：数量 + 全体曲名长度滚动哈希 + 首尾曲名，足以识别素材仓刷新后的变化
    var h = 0;
    for (var i = 0; i < list.length; i++) {
      h = (h * 31 + String(list[i].name || '').length) & 0x7fffffff;
    }
    return list.length + '|' + h + '|' + ((list[0] || {}).name || '') + '|' + ((list[list.length - 1] || {}).name || '');
  }
  function hotSwap(nextList) {
    var ap = liveAp;
    if (!ap || !nextList.length) return;
    var wasPlaying = !!(ap.audio && !ap.audio.paused);
    var curTime = 0;
    try { curTime = (ap.audio && ap.audio.currentTime) || 0; } catch (e) {}
    var cur = (ap.list && ap.list.audios) ? ap.list.audios[ap.list.index] : null;
    var container = document.getElementById('site-player');
    var wasCollapsed = container ? container.classList.contains('rj-pl-collapsed') : true;
    // 在新列表里找回正在播的这首；找不到（版权下架）就从当前进度位置就近换一首
    var idx = -1;
    if (cur) {
      for (var i = 0; i < nextList.length; i++) {
        if (nextList[i].name === cur.name && nextList[i].artist === cur.artist) { idx = i; break; }
      }
    }
    // 把「同曲同进度」写进续播状态，交给 init 的续播逻辑执行（同一条路径，不重复造轮子）
    // v4.6.2：init 不再自己读 state.time（刷新一律从头播），所以这里必须显式带 resumeTime，
    // 否则热替换会把正在听的歌拽回 0 秒。
    var keepTime = (idx >= 0 && (wasPlaying || curTime > 3)) ? curTime : 0;
    try {
      localStorage.setItem('rjPlayerState', JSON.stringify({
        idx: idx,
        time: keepTime
      }));
    } catch (e) {}
    try { ap.destroy(); } catch (e) {}
    if (container) container.innerHTML = '';
    window.aplayers = (window.aplayers || []).filter(function (x) { return x !== ap; });
    liveAp = null;
    init(nextList, { silent: !wasPlaying, collapsed: wasCollapsed, resumeTime: keepTime });
  }
  function startAutoRefresh() {
    // 轮询体独立成函数：控制台可 window.__rjPlaylistPoll() 手动触发检查（测试/调试用）
    function pollOnce() {
      if (!liveAp) return Promise.resolve(); // 播放器还没起来
      return fetchPlaylist().then(function (data) {
        var nl = normalize(data && data.tracks);
        if (!nl.length) return;                    // 空数据不动现有列表
        // 过期的批次不进列表：退回种子曲，等下一次刷新拿到新 vkey 再换回来
        if (playlistExpired(data)) nl = [SEED];
        if (sigOf(nl) === liveSig) return;         // 没变化
        hotSwap(nl);
      }).catch(function () {});                    // 拉取失败保持现状，下个周期再试
    }
    window.__rjPlaylistPoll = pollOnce;
    setInterval(pollOnce, 10 * 60 * 1000);
  }

  function init(list, opts) {
    var container = document.getElementById('site-player');
    if (!container || !window.APlayer || !list.length) return;
    var ap = new APlayer({
      container: container,
      fixed: true,
      mini: true,
      autoplay: false,
      theme: '#a78bfa',
      loop: 'all',
      order: 'random',
      preload: 'none',
      volume: 1,
      mutex: true,
      listFolded: true,
      listMaxHeight: 260,
      audio: list
    });
    window.aplayers = window.aplayers || [];
    window.aplayers.push(ap); // pjax 只销毁非 fixed 实例
    liveAp = ap; liveList = list; liveSig = sigOf(list);

    // —— 律动前置：音频必须以匿名跨域方式加载 ——
    //    折叠态律动要接 Web Audio 读频谱，而不透明（无 CORS）资源接进 AudioContext
    //    会被浏览器强制静音。所以必须赶在 decorate（建壳）与首播之前设置；
    //    此时音频还没播，重新 load 一次不会打断任何播放。
    if (ap.audio) {
      try {
        // 网易云外链（music.163.com/song/media/outer）不返回 Access-Control-Allow-Origin，
        // 强设 anonymous 会让浏览器直接 ERR_FAILED、整首播不出声。凡是这类源一律不设，
        // 并且 initViz 里也不会把它接进 AudioContext（接了会被浏览器置零成静音），
        // 代价只是折叠态威力律动从「真实频谱」退回「合成节拍」，歌照常出声。
        var firstUrl = (list[0] && list[0].url) || '';
        if (!/music\.163\.com/.test(firstUrl) && !ap.audio.crossOrigin) {
          ap.audio.crossOrigin = 'anonymous';
        }
        if (ap.audio.src && ap.audio.paused) ap.audio.load();
      } catch (e) {}
    }

    decorate(ap, container, list);
    // 热替换时保留用户当前的折叠/展开状态（decorate 默认折叠）
    if (opts && opts.collapsed === false) {
      container.classList.remove('rj-pl-collapsed');
      try { ap.list.show(); } catch (e) {}
    }

    var saved = readState();
    // v4.6.2：刷新 / 首次进站不再续播上次进度、也不再沿用上次那首，一律随机 + 从头播。
    // 原因：续播会让人在毫无预期时听到「半句歌词突然响起」，配合满音量就是「吓一跳」。
    // 只有「没刷新页面的歌单热替换」（hotSwap）才按 opts.resumeTime 续上原位，
    // 否则每 10 分钟换一次歌单，正在听的歌就会被拽回 0 秒。
    var resumeTime = (opts && typeof opts.resumeTime === 'number' && isFinite(opts.resumeTime))
      ? Math.min(Math.max(opts.resumeTime, 0), 3600) : 0;

    // —— 打开：每次进站随机挑一首，从头播 ——
    //    v4.6.2：不再沿用上次听的那首（刷新也换歌）。只有「歌单热替换」会带 opts.resumeTime，
    //    那条路径必须找回正在听的那首并续上进度，否则每 10 分钟换歌单就把用户的歌拽回去。
    try {
      var bootIdx = -1;
      var savedIdx = (saved && typeof saved.idx === 'number') ? saved.idx : -1;
      var keepTrack = (opts && typeof opts.resumeTime === 'number' && isFinite(opts.resumeTime));
      if (keepTrack && savedIdx >= 0 && savedIdx < ap.list.audios.length && rjIsPlayable(ap, savedIdx)) {
        bootIdx = savedIdx;
      } else if (keepTrack && savedIdx >= 0 && savedIdx < ap.list.audios.length) {
        // 热替换前听的那首现在解析不出地址（版权/会员变动）→ 就近换一首能播的，不续进度
        bootIdx = rjFindPlayable(ap, savedIdx, 1);
        resumeTime = 0;
      }
      if (bootIdx < 0) bootIdx = rjRandomPlayable(ap);
      if (bootIdx >= 0) {
        var bootTrack = ap.list.audios[bootIdx];
        ap.list.switch(bootIdx);
        if (resumeTime > 3) {
          var resumeDone = false;
          ap.on('loadeddata', function () {
            if (resumeDone) return;
            if (!bootTrack || ap.list.audios[ap.list.index] !== bootTrack) return;
            resumeDone = true;
            try { ap.seek(resumeTime); } catch (e) {}
          });
        }
      }
      // 热替换且替换前处于暂停态时静默：只换列表/曲位，不替用户按下播放键
      if (!(opts && opts.silent)) rjPlayWhenReady(ap, false);
    } catch (e) {
      showTip('♪ 点击页面任意处开启音乐');
    }

    // 首次点击页面任意处 -> 开始播放（尊重浏览器自动播放策略兜底）
    var started = false;
    document.addEventListener('pointerdown', function () {
      if (started) return;
      started = true;
      // 记下这次"开声"点击：它已经让音乐开始播放，紧随其后的圆盘单击不能再 toggle
      // （否则首屏第一次点圆盘会「播一下立刻停」）
      container.__rjBootAt = Date.now();
      if (ap.audio && ap.audio.paused && ap.list.audios.length) {
        try { ap.play(); } catch (e) {}
      }
    }, true);

    // —— pjax 切换页面后若播放器被重建，用记忆状态自动续播 ——
    document.addEventListener('pjax:complete', function () {
      var c = document.getElementById('site-player');
      if (!c || c.querySelector('.aplayer-body')) return;
      // 用 liveList（热替换后的最新列表），不能用 init 时的闭包快照
      var list = liveList;
      // v4.6.2：站内翻页同样是「重新进一页」，随机换一首（不沿用上一页听的那首）
      var idx = rjRandomPlayable({ list: { audios: list } });
      if (idx < 0) {
        for (var q = 0; q < list.length; q++) { if (list[q].url) { idx = q; break; } }
      }
      if (idx < 0 || !list[idx]) return;
      var nap = new APlayer({
        container: c,
        fixed: true,
        mini: true,
        autoplay: false,
        theme: '#a78bfa',
        loop: 'all',
        order: 'random',
        preload: 'none',
        volume: 1,
        mutex: true,
        listFolded: true,
        listMaxHeight: 260,
        audio: list
      });
      window.aplayers.push(nap);
      decorate(nap, c, list);
      nap.list.switch(idx);
      // v4.6.2：pjax 后重建也随机换一首、从 0 秒播，不再 seek 回上次进度。
      // 站内翻页本来就是「重新进一页」，半句歌词突然接上同样是吓人的来源。
      rjPlayWhenReady(nap, true);
    });
  }

  // —— 右下角聊天按钮：改为豆包对话框（点击弹出豆包网页内嵌聊天）——
  //    pjax 切换文章页时 #rightside-config-show 内的 #chat_btn 会被替换成新页面原始按钮，
  //    因此豆包样式与交互改为函数 + 事件委托，并在 pjax:complete 后重新应用 ——
  function setupDoubao() {
    var btn = document.getElementById('chat_btn');
    if (!btn) return;
    if (btn.getAttribute('data-rj-doubao') === '1') return;
    btn.setAttribute('data-rj-doubao', '1');
    var DOUBAO_AVATAR = '/img/doubao-avatar.webp?v=2.1.8';
    btn.className = 'rj-doubao-btn';
    btn.innerHTML = '<img class="rj-doubao-avatar" src="' + DOUBAO_AVATAR + '" alt="豆包">';
    btn.setAttribute('aria-label', '和豆包聊天');
  }
  var rjPanel = null;
  function buildPanel() {
    if (rjPanel) return rjPanel;
    var DOUBAO_CHAT_URL = 'https://www.doubao.com/chat/';
    var DOUBAO_AVATAR = '/img/doubao-avatar.webp?v=2.1.8';
    rjPanel = document.createElement('div');
    rjPanel.id = 'rj-doubao-panel';
    rjPanel.innerHTML =
      '<div class="rj-doubao-head">' +
        '<img class="rj-doubao-head-avatar" src="' + DOUBAO_AVATAR + '" alt="">' +
        '<span>和豆包聊天</span>' +
        '<a class="rj-doubao-pop" href="' + DOUBAO_CHAT_URL + '" target="_blank" rel="noopener" title="在新窗口打开">↗</a>' +
        '<button class="rj-doubao-close" title="关闭">×</button>' +
      '</div>' +
      '<div class="rj-doubao-body">' +
        '<div class="rj-doubao-loading"><span class="rj-doubao-spin"></span><em>豆包加载中…</em></div>' +
        '<iframe class="rj-doubao-frame" data-src="' + DOUBAO_CHAT_URL + '" title="豆包 AI 对话" frameborder="0" allow="clipboard-write; microphone; autoplay; fullscreen"></iframe>' +
      '</div>';
    rjPanel.querySelector('.rj-doubao-close').addEventListener('click', closePanel);
    document.body.appendChild(rjPanel);
    return rjPanel;
  }
  // 内嵌 iframe 懒加载：首次展开时才请求豆包，避免拖慢首屏；加载完再撤掉骨架
  function mountFrame() {
    if (!rjPanel) return;
    var f = rjPanel.querySelector('.rj-doubao-frame');
    if (!f) return;
    if (!f.getAttribute('src')) {
      f.setAttribute('src', f.getAttribute('data-src'));
      var mark = function () { rjPanel.classList.add('rj-doubao-ready'); };
      f.addEventListener('load', mark);
      // 兜底：网络异常时也撤骨架，避免一直转圈
      setTimeout(mark, 15000);
    }
  }
  function closePanel() {
    if (rjPanel) rjPanel.classList.remove('rj-doubao-open');
    var b = document.getElementById('chat_btn');
    if (b) b.classList.remove('rj-doubao-active');
  }
  // 面板定位：看板娘可见时，弹窗挂到她头顶上方（底边距头顶 10px），
  // 右边缘与看板娘右边缘对齐；高度按剩余空间收缩，保证顶部不出屏。
  // 看板娘不可见（移动端 / 加载失败）时清掉内联样式，回退 CSS 默认位置。
  function placePanel() {
    if (!rjPanel) return;
    var miku = document.getElementById('live2d-widget');
    var vw = window.innerWidth, vh = window.innerHeight;
    var r = miku && vw >= 768 ? miku.getBoundingClientRect() : null;
    if (!r || !r.width || !r.height) {
      rjPanel.style.bottom = rjPanel.style.right = rjPanel.style.height = rjPanel.style.maxHeight = '';
      return;
    }
    var bottom = Math.round(vh - r.top + 10);
    var h = Math.min(580, vh - bottom - 64);
    if (h < 420) {
      // 屏幕偏矮：头顶放不下一个可用的对话高度，改挂到看板娘左侧（底部让 80px），
      // 既不压住她，也保证面板本身有足够高度
      rjPanel.style.bottom = '80px';
      rjPanel.style.right = Math.round(vw - r.left + 12) + 'px';
      rjPanel.style.height = rjPanel.style.maxHeight = Math.min(580, vh - 96) + 'px';
      return;
    }
    rjPanel.style.bottom = bottom + 'px';
    rjPanel.style.right = Math.max(12, Math.round(vw - r.right)) + 'px';
    rjPanel.style.height = rjPanel.style.maxHeight = h + 'px';
  }
  window.addEventListener('resize', function () {
    if (rjPanel && rjPanel.classList.contains('rj-doubao-open')) placePanel();
  });
  function rjToggle(btn) {
    var open = rjPanel && rjPanel.classList.contains('rj-doubao-open');
    if (open) {
      closePanel();
    } else {
      buildPanel().classList.add('rj-doubao-open');
      placePanel();
      mountFrame();
      if (btn) btn.classList.add('rj-doubao-active');
    }
  }
  // ESC 关闭
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closePanel();
  });
  // 捕获阶段截停：屏蔽 gitter 等对 #chat_btn 的默认触发，改由豆包弹窗接管（委托，实时找当前按钮）
  document.addEventListener('click', function (e) {
    var btn = document.getElementById('chat_btn');
    if (!btn) return;
    if (btn.contains(e.target)) {
      e.preventDefault();
      e.stopPropagation();
      rjToggle(btn);
    }
  }, true);
  // 点击面板外部关闭（看板娘的点击除外，否则打开动作冒泡后会被立即关闭）
  document.addEventListener('click', function (e) {
    if (!rjPanel || !rjPanel.classList.contains('rj-doubao-open')) return;
    var btn = document.getElementById('chat_btn');
    if (btn && btn.contains(e.target)) return;
    if (rjPanel.contains(e.target)) return;
    var miku = document.getElementById('live2d-widget');
    if (miku && (miku === e.target || miku.contains(e.target))) return;
    rjPanel.classList.remove('rj-doubao-open');
    if (btn) btn.classList.remove('rj-doubao-active');
  });
  setupDoubao();
  document.addEventListener('pjax:complete', function () { setupDoubao(); });

  // —— 看板娘（live2d 模型）点击 → 弹出豆包对话框 ——
  //    canvas 是 pointer-events:none，点击落在容器 #live2d-widget 上；
  //    容器由 L2Dwidget 脚本异步创建，轮询绑定一次即可（body 级元素，pjax 不销毁）。
  (function bindMikuDoubao() {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var miku = document.getElementById('live2d-widget');
      if (miku) {
        clearInterval(timer);
        miku.setAttribute('data-rj-miku-chat', '1');
        miku.addEventListener('click', function () { rjToggle(null); });
        return;
      }
      if (tries > 60) clearInterval(timer); // 30s 后放弃（组件被禁用等场景）
    }, 500);
  })();


  // ============ V12 全站增强：破图兜底 / 打赏二维码 / 人生信条 / 3D 旋转地球 ============
  // —— 破图兜底 V12.2 三层防红叉：事件捕获 + 逐图补挂 onerror + 全量扫描补救 ——
  //     ① 任意 img 加载失败 → 优雅紫渐变占位（消灭红叉/损坏图标）
  //     ② 不可靠外部源（vercel.app 的 GitHub stats / img.shields.io 徽章）→ 直接隐藏
  //        （国内网络超时且为装饰内容，隐藏比占位更干净；error 早于脚本注册时也能被扫描补救）
  function rjBrokenSvg() {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#312e81"/></linearGradient></defs>' +
      '<rect width="400" height="225" fill="url(#g)"/>' +
      '<circle cx="200" cy="112" r="30" fill="none" stroke="rgba(139,92,246,.55)" stroke-width="2"/>' +
      '<path d="M186 112 l10 10 l18 -22" stroke="#a78bfa" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>');
  }
  function rjIsExtUnreliable(src) {
    return (src || '').indexOf('vercel.app') >= 0 || (src || '').indexOf('img.shields.io') >= 0;
  }
  function rjHideBroken(img) {
    try {
      img.style.display = 'none';
      img.dataset.rjFallback = '2';
    } catch (e) {}
  }
  function rjReplaceBroken(img) {
    try {
      img.onerror = null;
      img.removeAttribute('onerror');
      img.src = rjBrokenSvg();
      img.dataset.rjFallback = '2';
    } catch (e) {}
  }
  function rjPatchBrokenImgs() {
    document.querySelectorAll('img').forEach(function (img) {
      if (!img || img.dataset.rjFallback) return;
      /* 打赏/加群二维码是「按需加载」：还没交互前故意没有 src，不适用破图兜底 */
      if (img.hasAttribute('data-rj-qr')) return;
      var src = img.getAttribute('src') || img.getAttribute('data-lazy-src') || '';
      if (rjIsExtUnreliable(src)) { rjHideBroken(img); return; }
      img.dataset.rjFallback = '1';
      img.onerror = function () {
        var s = this.getAttribute('src') || this.getAttribute('data-lazy-src') || '';
        if (rjIsExtUnreliable(s)) { rjHideBroken(this); return; }
        rjReplaceBroken(this);
      };
      if (img.complete && img.naturalWidth === 0) { rjReplaceBroken(img); }
    });
  }
  // 事件捕获兜底：覆盖脚本注册后发生的加载失败；不可靠外部源直接隐藏
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.rjFallback) {
      try {
        var src = t.getAttribute('src') || '';
        if (rjIsExtUnreliable(src)) { rjHideBroken(t); return; }
        rjReplaceBroken(t);
      } catch (err) {}
    }
  }, true);

  // 头像等 onerror 指向不存在的 4040.gif → 改为存在的 black.png；black.jpg 纯黑占位 → 隐藏
  function fixErrorImgRefs() {
    document.querySelectorAll('img[data-lazy-src*="4040.gif"], img[src*="4040.gif"]').forEach(function (img) {
      img.removeAttribute('onerror');
      var good = '/img/black.png';
      if (img.getAttribute('data-lazy-src')) img.setAttribute('data-lazy-src', good);
      else img.src = good;
    });
    document.querySelectorAll('img[data-lazy-src*="black.jpg"], img[src*="black.jpg"]').forEach(function (img) {
      img.style.display = 'none';
    });
  }

  // —— 打赏 / 加入我们菜单：悬停弹出可扫码二维码 ——
  function upgradeRewardMenus() {
    var menus = {
      '打赏': [['微信', 'wx.png'], ['支付宝', 'zfb.png'], ['赞赏', 'zsm.png']],
      '加入我们': [['QQ群', 'qq.png'], ['公众号', 'gzh.jpg']]
    };
    document.querySelectorAll('#nav .menus_item, #sidebar-menus .menus_item').forEach(function (item) {
      var a = item.querySelector('a.group');
      if (!a) return;
      var matched = null;
      Object.keys(menus).forEach(function (name) {
        if (a.textContent.indexOf(name) >= 0) matched = name;
      });
      if (!matched) return;
      var ul = item.querySelector('.menus_item_child');
      if (!ul || ul.classList.contains('rj-qr-menu')) return;
      var items = menus[matched];
      ul.classList.add('rj-qr-menu');
      ul.innerHTML = '';
      items.forEach(function (p) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        var href = '/img/' + p[1];
        link.className = 'site-page child rj-qr-item';
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener';
        var img = document.createElement('img');
        /* 二维码是 100–200 KB 的大图，只在首屏下拉菜单里挂着，用户不悬停根本看不到。
           2026-11-07：不再立刻 set src（下拉菜单在视口内会让 loading=lazy 失效，
           实测首屏白拉 qq/wx/zfb 共 372 KB），改为首次交互时再取。 */
        img.setAttribute('data-rj-qr', href);
        img.alt = p[0];
        img.loading = 'lazy';
        img.decoding = 'async';
        var span = document.createElement('span');
        span.textContent = p[0];
        link.appendChild(img);
        link.appendChild(span);
        li.appendChild(link);
        ul.appendChild(li);
      });
      /* 悬停就预取、点击必定取；touch 先取；侧栏菜单点开也算 */
      var hydrate = function () {
        ul.querySelectorAll('img[data-rj-qr]').forEach(function (im) {
          if (!im.getAttribute('src')) {
            im.removeAttribute('data-rj-fallback');   /* 解除破图标记，允许正常显示 */
            im.classList.remove('rj-hidden');
            im.style.display = '';
            im.setAttribute('src', im.getAttribute('data-rj-qr'));
          }
        });
      };
      ['mouseenter', 'focusin', 'touchstart', 'pointerdown'].forEach(function (ev) {
        item.addEventListener(ev, hydrate, { passive: true });
      });
    });
  }

  /* 打赏弹层：主题的 lazyload 只在滚动时把 data-lazy-src 写进 src，而弹层是从
     display:none 变为可见、不产生滚动事件 —— 展开后三张二维码一直是 1×1 占位
     gif（线上实测为三个空白方框）。这里在点击展开的同时手动替换 src。 */
  function hydrateRewardPanel() {
    document.querySelectorAll('#post .post-reward').forEach(function (rw) {
      var btn = rw.querySelector('.reward-button');
      if (!btn || btn.dataset.rjQr) return;
      btn.dataset.rjQr = '1';
      /* 预热：页面一打开就开始请求三张二维码，用户点开时直接命中缓存，
         避免弹层展开后还要现下 90KB 而出现的空白方框 */
      rw.querySelectorAll('img[data-lazy-src]').forEach(function (im) {
        var u = im.getAttribute('data-lazy-src');
        if (u) { var pre = new Image(); pre.decoding = 'async'; pre.src = u; }
      });
      btn.addEventListener('click', function () {
        rw.querySelectorAll('img[data-lazy-src]').forEach(function (im) {
          var cur = im.getAttribute('src') || '';
          if (!cur || cur.indexOf('data:image') === 0) {
            im.removeAttribute('data-rj-fallback');
            im.classList.remove('rj-hidden');
            im.style.display = '';
            im.setAttribute('src', im.getAttribute('data-lazy-src'));
          }
        });
      }, { passive: true });
    });
  }

  // —— 3D 旋转地球 + 访客国旗（Canvas 贴图球，IntersectionObserver 懒加载）——
  var rjGlobeDone = false;
  var rjCounted = false;   // 每次打开网站只统计一次（pjax 站内跳转不重复计）
  var rjGlobeStop = null;  // 旧地球实例的停止回调（pjax 重建时防止残留渲染循环）
  /* —— 云端计数通道 ——
   * 2026-11-04 安全修复：原先把 Upstash 可写 token 明文写在这里，随前端公开，
   * 任何人拿到即可读、写、清空整库（实测 FLUSHALL 可执行）。
   * 现在前端不再持有 token，改为请求同域 /api/stats，由 Cloudflare Worker 代持密钥。
   * 旧实现（本地增量 + 直接写 Upstash）用本地开关放行，方便回滚，验证稳定后删除。
   */
  // 2026-11-29 统计后端迁到 Cloudflare Worker + Durable Object（workers/stats-do）。
  // 原 Deno Deploy 应用（hot-emu-9529）在 11-21 后因额度用尽被平台暂停，接口 503，前端只能回落静态快照。
  // Worker 的 *.workers.dev 域名在境内被 DNS 污染（实测多个运营商解析到不同假 IP，TCP 超时），
  // 因此线上固定走 Netlify 中转站（_redirects 反代到 Worker，见 workers/stats-do/README.md）。
  // 本地 hexo s / 静态预览仍走同域（ALLOWED_ORIGINS 只含线上域名与本地端口）。
  var STATS_API = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? '/api/stats'
    : 'https://rockjesus-stats.netlify.app/api/stats';
  var USE_LEGACY_UPSTASH = false;
  var UPSTASH_URL = 'https://tight-wren-137459.upstash.io';
  var UPSTASH_TOKEN = '';   // 已移除，勿再写入
  function initGlobe() {
    var host = document.querySelector('.card-webinfo');
    if (!host || rjGlobeDone) return;
    rjGlobeDone = true;
    if (rjGlobeStop) { rjGlobeStop(); rjGlobeStop = null; }
    var oldBox = host.querySelector('#rj-globe');
    if (oldBox) oldBox.remove();
    var box = document.createElement('div');
    box.id = 'rj-globe';
    host.appendChild(box);
    var canvas = document.createElement('canvas');
    box.appendChild(canvas);
    var label = document.createElement('div');
    label.className = 'rj-globe-label';
    label.textContent = '🌐 定位中…';
    box.appendChild(label);
    var stats = document.createElement('div');
    stats.className = 'rj-globe-stats';
    stats.innerHTML = '<div class="rj-globe-stats-title">🌍 访客分布</div><div class="rj-globe-stats-flags"></div>';
    box.appendChild(stats);
    var ctx = canvas.getContext('2d');
    var W = 340, H = 236, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = canvas.clientWidth || 340;
      H = W - 4; // 正方形画布：完整显示左右顶格的球体
      canvas.style.height = H + 'px';
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    var cx = W / 2, cy = H / 2, R = W / 2 - 26;
    var lon = 0, visitor = null, flagImg = null, started = false, running = false;
    var historyVisits = [];
    var flagCache = {};
    var CC_POS = {
      CN: [35, 105], HK: [22.3, 114.2], MO: [22.2, 113.5], TW: [23.5, 121],
      US: [38, -97], CA: [56, -106], MX: [23.6, -102], BR: [-14, -51], AR: [-34, -64],
      GB: [53, -1], FR: [46.6, 2.4], DE: [51, 10], IT: [42.8, 12.8], ES: [40, -3.7],
      NL: [52.3, 4.9], BE: [50.5, 4.5], CH: [46.8, 8.2], SE: [62, 15], NO: [61, 8],
      DK: [56, 10], FI: [64, 26], PL: [52, 19], RU: [55, 37.6], UA: [49, 31],
      CZ: [49.8, 15.5], AT: [47.5, 14.5], PT: [39.6, -8], IE: [53.3, -7.5],
      GR: [39, 22], RO: [46, 25], HU: [47, 19], TR: [39, 35],
      JP: [36, 138], KR: [36.5, 127.5], KP: [40, 127], SG: [1.35, 103.8],
      MY: [3.9, 102], TH: [13.8, 100.5], VN: [14, 108], ID: [-2, 118],
      PH: [12.9, 121.8], IN: [22, 79], PK: [30, 69], BD: [24, 90], LK: [7.2, 80.6],
      MM: [21, 96], KH: [12.5, 105], LA: [18, 104], NP: [28, 84], IR: [32, 53],
      IQ: [33, 44], IL: [31.5, 34.8], SA: [24, 45], AE: [24, 54], QA: [25.5, 51.2],
      KW: [29.3, 47.5], OM: [21, 57], YE: [15, 48], JO: [31, 36], SY: [35, 38],
      LB: [33.8, 35.8], AU: [-25, 134], NZ: [-41, 174], PG: [-6, 147],
      EG: [26, 30], ZA: [-29, 24], NG: [9, 8], KE: [-1, 37.8], ET: [9, 40],
      GH: [7.8, -1], MA: [31.8, -7], DZ: [28, 2], TN: [34, 9], LY: [27, 17],
      SD: [15, 30], TZ: [-6, 35], UG: [1, 32.5], ZW: [-19, 29.7], CI: [7.5, -5.5],
      SN: [14, -14.5], CM: [5.5, 12.3]
    };
    function preloadFlag(cc) {
      if (!cc || !/^[A-Za-z]{2}$/.test(cc) || flagCache[cc]) return;
      var im = new Image();
      im.onload = function () { flagCache[cc] = im; };
      im.src = 'https://flagcdn.com/w20/' + cc.toLowerCase() + '.png';
    }
    // 赛博朋克数据光点（固定种子伪随机，青/洋红交替）
    // 五大洲轮廓：world-atlas TopoJSON 合并大陆岸线，霓虹描边投影到球面
    var landGeo = null;     // 合并后的陆地多边形（填充 + 海岸线）
    var borderGeo = null;   // topojson.mesh 全部弧段 = 国界 + 海岸线（国界细描边）
    var landRings = null;   // 预计算单位球坐标（每环 Float32Array，stride 3：[cosLat*sinLng, sinLat, cosLat*cosLng]）
    var borderRings = null; // 同上；避免每帧对 1.3 万点逐个做 sin/cos
    // 把经纬度环转成单位球坐标缓存：加载时算一次，之后每帧只做旋转矩阵乘法
    function buildRings(geo, isMultiPoly) {
      var rings = [], gi, pi, ri, ring, n, out, lat, lng, latR, cosLat;
      if (!geo) return null;
      for (gi = 0; gi < geo.length; gi++) {
        if (isMultiPoly) {
          for (pi = 0; pi < geo[gi].length; pi++) { rings.push(geo[gi][pi]); }
        } else {
          rings.push(geo[gi]);
        }
      }
      var res = [];
      for (ri = 0; ri < rings.length; ri++) {
        ring = rings[ri];
        n = ring.length;
        if (n < 2) continue;
        out = new Float32Array(n * 3);
        for (var i = 0; i < n; i++) {
          lng = ring[i][0]; lat = ring[i][1];
          latR = lat * Math.PI / 180;
          cosLat = Math.cos(latR);
          out[i * 3] = cosLat * Math.sin(lng * Math.PI / 180);
          out[i * 3 + 1] = Math.sin(latR);
          out[i * 3 + 2] = cosLat * Math.cos(lng * Math.PI / 180);
        }
        res.push(out);
      }
      return res;
    }
    function loadLand() {
      var s = document.createElement('script');
      s.src = '/js/topojson-client.min.js?v=110';
      s.onload = function () {
        if (!window.topojson) return;
        fetch('/data/countries-110m.json', { cache: 'no-cache' })
          .then(function (r) { return r.json(); })
          .then(function (topo) {
            try {
              var merged = topojson.merge(topo, [topo.objects.countries]);
              landGeo = merged && merged.coordinates;
              // 无 filter 的 mesh = 所有弧段：既是海岸线也是每一段国界，用来画全部国家轮廓
              var mesh = topojson.mesh(topo, topo.objects.countries);
              borderGeo = mesh && mesh.coordinates;
              // 缓存单位球坐标，把每帧的三角函数开销挪到加载时
              landRings = buildRings(landGeo, true);
              borderRings = buildRings(borderGeo, false);
              if ((landGeo && landGeo.length) || (borderGeo && borderGeo.length)) { drawLand(); }
            } catch (e) { landGeo = null; borderGeo = null; landRings = null; borderRings = null; }
          })
          .catch(function () { landGeo = null; borderGeo = null; landRings = null; borderRings = null; });
      };
      s.onerror = function () { landGeo = null; borderGeo = null; landRings = null; borderRings = null; };
      document.head.appendChild(s);
    }
    // 用缓存单位球坐标绘制：每帧只做 2 次乘法旋转，不再逐点三角函数
    // x = cx + R*(ux*cosLon - uz*sinLon)   y = cy - R*uy   z = uz*cosLon + ux*sinLon
    function strokeRings(rings, closeFill) {
      var cl = Math.cos(lon * Math.PI / 180), sl = Math.sin(lon * Math.PI / 180);
      var i, ring, n, ux, uy, uz, z, needMove, len = rings.length;
      for (var r = 0; r < len; r++) {
        ring = rings[r];
        n = ring.length / 3;
        needMove = true;
        for (i = 0; i < n; i++) {
          ux = ring[i * 3]; uy = ring[i * 3 + 1]; uz = ring[i * 3 + 2];
          z = uz * cl + ux * sl;
          if (z < 0) { needMove = true; continue; }   // 背面裁掉
          if (needMove) { ctx.moveTo(cx + R * (ux * cl - uz * sl), cy - R * uy); needMove = false; }
          else { ctx.lineTo(cx + R * (ux * cl - uz * sl), cy - R * uy); }
        }
      }
    }
    function drawLand() {
      var gi, pi, ri, ring, poly, needMove, li, line, lp;
      // 没有缓存时退化为逐点投影（老路径），保证任何情况下都能显示
      if (!landRings && !borderRings) {
        if (!landGeo && !borderGeo) return;
        landRings = buildRings(landGeo, true);
        borderRings = buildRings(borderGeo, false);
        if (!landRings && !borderRings) return;
      }
      // ① 陆地面（合并多边形）：极淡填充，先铺底
      if (landRings) {
        ctx.save();
        ctx.beginPath();
        strokeRings(landRings);
        ctx.fillStyle = 'rgba(34,211,238,.07)';
        ctx.fill();
        // ② 海岸线：霓虹发光描边（与国界区分层次）
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = 'rgba(125,240,255,.92)';
        ctx.shadowColor = 'rgba(34,211,238,.95)';
        ctx.shadowBlur = 9;
        ctx.stroke();
        ctx.restore();
      }
      // ③ 全部国家轮廓：mesh 的每段弧（含国界与海岸线），细线、低亮度、不加发光
      if (borderRings) {
        ctx.save();
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(147,235,255,.46)';
        ctx.beginPath();
        strokeRings(borderRings);
        ctx.stroke();
        ctx.restore();
      }
    }
    function flagEmoji(cc) {
      if (!cc || !/^[A-Za-z]{2}$/.test(cc)) return '🌍';
      return String.fromCodePoint.apply(null, cc.toUpperCase().split('').map(function (c) { return 127397 + c.charCodeAt(0); }));
    }
    function recordVisit(v) {
      if (!v || !/^[A-Za-z]{2}$/.test(v.cc) || rjCounted) return;
      rjCounted = true; // 每次打开网站统计一次
      sessionVisits[v.cc] = (sessionVisits[v.cc] || 0) + 1;
      refreshVisits();
      incrCloud(v.cc);
    }
    // —— 云端持久化：/data/visitors.json（GitHub Pages 公开累计基准）∪ 本地增量 ——
    var cloudVisits = null;
    var sessionVisits = {};
    // 每次访问 +1：优先走 /api/stats 计数（服务端代持密钥），失败回落旧通道
    function incrCloud(cc) {
      if (!USE_LEGACY_UPSTASH) {
        fetchStats({ incr: cc })
          .then(function (d) {
            if (!d || !d.visits) throw new Error('bad');
            cloudVisits = pickVisits(d.visits);
            // 会话内已显示过的值不回退（并发 INCR 下读可能略旧）
            for (var s in sessionVisits) {
              if (Object.prototype.hasOwnProperty.call(sessionVisits, s) &&
                  sessionVisits[s] > (cloudVisits[s] || 0) && /^[A-Za-z]{2}$/.test(s)) {
                cloudVisits[s] = sessionVisits[s];
              }
            }
            refreshVisits();
          })
          .catch(function () {
            // 统计接口不可用 → 回落 /data/visitors.json 基准，最多补一次会话新增国家
            if (cloudVisits && !(cc in cloudVisits)) pushCloud();
          });
        return;
      }
      fetch(UPSTASH_URL + '/incr/visits_' + cc, { headers: { 'Authorization': 'Bearer ' + UPSTASH_TOKEN }, cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('incr'); return r.json(); })
        .then(function (j) {
          var n = parseInt(j && j.result, 10);
          if (n > 0) {
            if (!cloudVisits) cloudVisits = {};
            cloudVisits[cc] = Math.max(cloudVisits[cc] || 0, n);
            refreshVisits();
          }
        })
        .catch(function () {
          // Upstash 不可用 → 回落旧通道：新国家并入 /data/visitors.json 基准
          if (cloudVisits && !(cc in cloudVisits)) pushCloud();
        });
    }
    /* 只保留两位国家码的计数，过滤掉服务端可能带出的其他字段 */
    function pickVisits(o) {
      var d = {};
      for (var k in o) {
        if (Object.prototype.hasOwnProperty.call(o, k) && /^[A-Za-z]{2}$/.test(k)) {
          var n = parseInt(o[k], 10);
          if (n > 0) d[k] = n;
        }
      }
      return d;
    }
    function mergeVisits() {
      var m = {};
      if (cloudVisits) {
        for (var k in cloudVisits) {
          if (Object.prototype.hasOwnProperty.call(cloudVisits, k) && /^[A-Za-z]{2}$/.test(k)) m[k] = cloudVisits[k];
        }
      }
      // 会话内新增国家：即时并入显示（云端基准更新后由发布同步覆盖）
      for (var s in sessionVisits) {
        if (Object.prototype.hasOwnProperty.call(sessionVisits, s) && /^[A-Za-z]{2}$/.test(s)) {
          if (!(s in m)) m[s] = sessionVisits[s];
        }
      }
      return Object.keys(m).map(function (k) { return { cc: k, n: m[k] }; })
        .sort(function (a, b) { return (b.n || 0) - (a.n || 0); }).slice(0, 24);
    }
    function refreshVisits() {
      historyVisits = mergeVisits();
      historyVisits.forEach(function (x) { preloadFlag(x.cc); });
      renderStats(historyVisits);
    }
    function loadCloudVisits() {
      if (!USE_LEGACY_UPSTASH) {
        fetchStats({})
          .then(function (d) {
            if (!d || !d.visits) throw new Error('bad');
            var v = pickVisits(d.visits);
            // 会话内已计过的值不回退（INCR 是并发的，读可能略旧）
            if (cloudVisits) {
              for (var c in cloudVisits) {
                if (cloudVisits[c] > (v[c] || 0)) v[c] = cloudVisits[c];
              }
            }
            cloudVisits = v;
            refreshVisits();
          })
          .catch(function () {
            fetch('/data/visitors.json?v=' + Math.floor(Date.now() / 86400000), { cache: 'no-store' })
              .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
              .then(function (d) { cloudVisits = (d && typeof d === 'object') ? d : null; refreshVisits(); })
              .catch(function () {});
          });
        return;
      }
      var H = { 'Authorization': 'Bearer ' + UPSTASH_TOKEN };
      Promise.all([
        fetch(UPSTASH_URL + '/keys/visits_*', { headers: H, cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return { result: [] }; }),
        fetch(UPSTASH_URL + '/get/visits', { headers: H, cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return { result: null }; })
      ]).then(function (rs) {
        var ks = (rs[0].result || []).filter(function (k) { return /^visits_[A-Za-z]{2}$/.test(k); });
        var legacy = null;
        try { legacy = JSON.parse(rs[1].result); } catch (e) {}
        if (!ks.length) {
          // 尚无按国家键 → 沿用旧格式基准
          cloudVisits = (legacy && typeof legacy === 'object') ? legacy : null;
          refreshVisits();
          if (cloudVisits) return;
          throw new Error('empty');
        }
        return fetch(UPSTASH_URL + '/mget/' + ks.map(encodeURIComponent).join('/'), { headers: H, cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (mj) {
            var d = {};
            var vals = mj.result || [];
            ks.forEach(function (k, i) {
              var n = parseInt(vals[i], 10);
              if (n > 0) d[k.slice(7)] = n;
            });
            // 兼容旧格式键（老版本客户端仍可能写入）
            if (legacy) for (var c in legacy) if (/^[A-Za-z]{2}$/.test(c) && legacy[c] > (d[c] || 0)) d[c] = legacy[c];
            // 合并本会话已 INCR 的瞬时结果，避免竞态覆盖
            if (cloudVisits) for (var c2 in cloudVisits) if (cloudVisits[c2] > (d[c2] || 0)) d[c2] = cloudVisits[c2];
            cloudVisits = d;
            refreshVisits();
          });
      }).catch(function () {
        fetch('/data/visitors.json?v=' + Math.floor(Date.now() / 86400000), { cache: 'no-store' })
          .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
          .then(function (d) { cloudVisits = (d && typeof d === 'object') ? d : null; refreshVisits(); })
          .catch(function () {});
      });
    }
    // —— 新国家自动并入云端：合并当前云端基准与会话新增，写回 kvdb（跨设备立即生效）——
    // 旧通道写回：仅 USE_LEGACY_UPSTASH 时启用（新通道由服务端 INCR，无需前端写）
    function pushCloud() {
      if (!USE_LEGACY_UPSTASH) return;
      if (!cloudVisits) return;
      var m = {};
      for (var k in cloudVisits) if (Object.prototype.hasOwnProperty.call(cloudVisits, k)) m[k] = cloudVisits[k];
      for (var s in sessionVisits) if (Object.prototype.hasOwnProperty.call(sessionVisits, s)) m[s] = (m[s] || 0) + sessionVisits[s];
      var body = JSON.stringify(m);
      fetch(UPSTASH_URL + '/set/visits/' + encodeURIComponent(body), {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + UPSTASH_TOKEN },
        cache: 'no-store'
      }).then(function (r) {
        if (r.ok) { cloudVisits = m; refreshVisits(); }
      }).catch(function () {});
    }
    function renderStats(arr) {
      var wrap = box.querySelector('.rj-globe-stats-flags');
      if (!wrap) return;
      if (!arr || !arr.length) { wrap.innerHTML = '<span class="rj-globe-stat-item">等待第一位访客…</span>'; return; }
      var h = '';
      arr.forEach(function (x) {
        var f = /^[A-Za-z]{2}$/.test(x.cc) ? 'https://flagcdn.com/w20/' + x.cc.toLowerCase() + '.png' : '';
        h += '<span class="rj-globe-stat-item">' + (f ? '<img class="rj-globe-flag" src="' + f + '" alt="' + x.cc + '">' : flagEmoji(x.cc)) + ' ×' + x.n + '</span>';
      });
      wrap.innerHTML = h;
    }
    function applyVisitor(d) {
      visitor = {
        cc: ((d && (d.country || d.country_code)) || '').toUpperCase(),
        city: (d && d.city) || '',
        lat: parseFloat(d && d.loc ? d.loc.split(',')[0] : (d && d.latitude != null ? d.latitude : NaN)),
        lon: parseFloat(d && d.loc ? d.loc.split(',')[1] : (d && d.longitude != null ? d.longitude : NaN))
      };
      label.textContent = '🌐 当前访客 · ' + flagEmoji(visitor.cc) + ' ' + (visitor.city || visitor.cc || '世界各地');
      recordVisit(visitor);
      flagImg = null;
      if (/^[A-Za-z]{2}$/.test(visitor.cc)) {
        var fi = new Image();
        fi.crossOrigin = 'anonymous';
        fi.onload = function () { flagImg = fi; };
        fi.src = 'https://flagcdn.com/w40/' + visitor.cc.toLowerCase() + '.png';
      }
    }
    function locate() {
      fetch('https://ipinfo.io/json', { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('ipinfo'); return r.json(); })
        .then(applyVisitor)
        .catch(function () {
          // 备用定位源：ipinfo 失败（限流/被墙）时保证访客仍被统计
          fetch('https://ipapi.co/json/', { cache: 'no-store' })
            .then(function (r) { if (!r.ok) throw new Error('ipapi'); return r.json(); })
            .then(applyVisitor)
            .catch(function () {
              label.textContent = '🌐 欢迎来自世界各地的访客';
              refreshVisits();
            });
        });
    }
    // 球面投影（含旋转 lon），返回屏幕坐标与深度 z（正面 z>0）
    function proj(latDeg, lngDeg) {
      var latR = latDeg * Math.PI / 180;
      var lr = (((lngDeg - lon + 540) % 360) - 180) * Math.PI / 180;
      return {
        x: cx + R * Math.cos(latR) * Math.sin(lr),
        y: cy - R * Math.sin(latR),
        z: Math.cos(latR) * Math.cos(lr)
      };
    }
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      lon += 0.26;
      if (lon >= 360) lon -= 360;
      var tt = Date.now() / 1000;
      // 球体暗底（深空色）
      var g0 = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.15, cx, cy, R);
      g0.addColorStop(0, 'rgba(16,32,66,.92)');
      g0.addColorStop(1, 'rgba(4,8,18,.97)');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = g0; ctx.fill();
      // 五大洲霓虹轮廓（合并大陆岸线，青蓝描边 + 极淡填充）
      if (landGeo) { drawLand(); }
      // 全息扫描带 + 高光（球内）
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
      var sy = cy - R + (2 * R * ((tt * 0.35) % 1));
      var sg = ctx.createLinearGradient(0, sy - 14, 0, sy + 14);
      sg.addColorStop(0, 'rgba(34,211,238,0)');
      sg.addColorStop(0.5, 'rgba(34,211,238,.22)');
      sg.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(cx - R, sy - 14, R * 2, 28);
      var hg = ctx.createRadialGradient(cx + R * 0.32, cy - R * 0.45, R * 0.06, cx, cy, R * 1.02);
      hg.addColorStop(0, 'rgba(165,243,252,.28)');
      hg.addColorStop(0.4, 'rgba(165,243,252,.06)');
      hg.addColorStop(1, 'rgba(4,8,18,0)');
      ctx.fillStyle = hg;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();
      // 历史访客国旗落位（按国家中心点投影，仅正面显示）
      for (var hq = 0; hq < historyVisits.length; hq++) {
        var hv = historyVisits[hq];
        if (!hv || !/^[A-Za-z]{2}$/.test(hv.cc)) continue;
        if (visitor && hv.cc === visitor.cc) continue;
        var hpos = CC_POS[hv.cc];
        if (!hpos) continue;
        var hp = proj(hpos[0], hpos[1]);
        if (hp.z < 0.05) continue;
        ctx.fillStyle = 'rgba(34,211,238,.6)';
        ctx.beginPath(); ctx.arc(hp.x, hp.y, 2, 0, Math.PI * 2); ctx.fill();
        var fim = flagCache[hv.cc];
        if (fim && fim.width) { ctx.drawImage(fim, hp.x - 7, hp.y - 13, 14, 10); }
        else { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(flagEmoji(hv.cc), hp.x, hp.y - 2); }
      }
      // 访客定位：脉冲圈 + 洋红点 + 国旗（仅正面显示，转背面时为淡光点）
      if (visitor && !isNaN(visitor.lat) && !isNaN(visitor.lon)) {
        var vp = proj(visitor.lat, visitor.lon);
        if (vp.z > 0.05) {
          var vz = Math.max(0.05, vp.z);
          ctx.strokeStyle = 'rgba(232,121,249,' + (0.4 + 0.3 * vz) + ')';
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(vp.x, vp.y, 4 + 2.5 * Math.sin(tt * 3.2), 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(vp.x, vp.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(232,121,249,.95)'; ctx.fill();
          if (flagImg && flagImg.width) ctx.drawImage(flagImg, vp.x - 10, vp.y - 26, 20, 14);
          else { ctx.fillStyle = '#fff'; ctx.font = '11px monospace'; ctx.textAlign = 'center'; ctx.fillText(visitor.cc, vp.x, vp.y - 10); }
        } else {
          ctx.beginPath(); ctx.arc(vp.x, vp.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(232,121,249,.45)'; ctx.fill();
        }
      }
      // 外光晕（青→紫）
      var halo = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.3);
      halo.addColorStop(0, 'rgba(34,211,238,.14)');
      halo.addColorStop(0.55, 'rgba(168,85,247,.10)');
      halo.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
      // 卫星轨道环（球外环绕，青色 + 洋红双环带光点）
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.45 + tt * 0.12);
      ctx.strokeStyle = 'rgba(34,211,238,.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, R + 15, (R + 15) * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
      var sa = (tt * 0.9) % (Math.PI * 2);
      ctx.fillStyle = 'rgba(103,232,249,.95)';
      ctx.beginPath(); ctx.arc(Math.cos(sa) * (R + 15), Math.sin(sa) * (R + 15) * 0.36, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(1.35);
      ctx.strokeStyle = 'rgba(232,121,249,.42)';
      ctx.beginPath(); ctx.ellipse(0, 0, R + 22, (R + 22) * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
      var sb = ((tt * 0.6) + 2) % (Math.PI * 2);
      ctx.fillStyle = 'rgba(249,168,212,.9)';
      ctx.beginPath(); ctx.arc(Math.cos(sb) * (R + 22), Math.sin(sb) * (R + 22) * 0.3, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      requestAnimationFrame(draw);
    }
    function start() {
      if (started) return;
      started = true;
      running = true;
      rjGlobeStop = function () { running = false; };
      locate();
      loadLand();
      refreshVisits();
      loadCloudVisits();
      requestAnimationFrame(draw);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { io.disconnect(); start(); }
        });
      }, { rootMargin: '240px' });
      io.observe(box);
    } else {
      start();
    }
    window.addEventListener('resize', function () { resize(); cx = W / 2; cy = H / 2; R = W / 2 - 26; });
  }

  // —— 导航徽标：外星人头像 × 额头苹果（实拍位图，透明背景）——
  //   源图黑底发光，抠图只留中间主体（黑银头骨 + 眼部高光 + 白苹果）；
  //   WebP 主用 23KB，PNG 仅在 WebP 解码失败时兜底，避免首屏开销
  var RJ_LOGO_WEBP = '/img/brand/alien-head.webp';
  var RJ_LOGO_PNG = '/img/brand/alien-head.png';
  function initLogo() {
    var host = document.getElementById('site-name');
    if (!host) return;
    // 站名文字先单独包一层 span：渐变字要靠 background-clip: text，
    // 直接挂在这个 inline-flex 容器上时 WebKit 的裁剪不稳定（整块底色或文字隐身）。
    // 普通 inline 盒子才是各浏览器都稳的路径。logo 之后插到最前面，顺序不变。
    if (!host.querySelector('.rj-brand-text')) {
      var text = document.createElement('span');
      text.className = 'rj-brand-text';
      var moved = false;
      Array.prototype.slice.call(host.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && String(n.nodeValue).trim()) {
          text.appendChild(n);
          moved = true;
        }
      });
      if (moved) host.appendChild(text);
    }
    if (host.querySelector('.rj-logo-wrap')) return;
    var wrap = document.createElement('span');
    wrap.className = 'rj-logo-wrap';
    var img = document.createElement('img');
    img.className = 'rj-logo-img';
    img.src = RJ_LOGO_WEBP;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.decoding = 'async';
    img.width = 376;
    img.height = 512;
    img.addEventListener('error', function () {
      if (img.getAttribute('data-fb')) return;
      img.setAttribute('data-fb', '1');
      img.src = RJ_LOGO_PNG;
    });
    wrap.appendChild(img);
    host.insertBefore(wrap, host.firstChild);
  }

  // —— 站点统计（Upstash 原子计数，替代失效的不蒜子 busuanzi）——
  var rjPvPath = null;      // 文章阅读量：每次进入该文章（含 pjax 跳转）计一次
  /* 统一入口：读写都走 /api/stats，前端不接触任何密钥。
   * incr 有值 -> 服务端对该路径 +1 并返回最新值；无值 -> 只读。 */
  function fetchStats(params) {
    var qs = [];
    if (params && params.incr) qs.push('incr=' + encodeURIComponent(params.incr));
    if (params && params.pv) qs.push('pv=' + encodeURIComponent(params.pv));
    return fetch(STATS_API + (qs.length ? '?' + qs.join('&') : ''), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('stats'); return r.json(); });
  }
  function rjUpstash(key, isIncr) {
    if (!USE_LEGACY_UPSTASH) {
      // key 形如 pv_<encoded path>
      var p = key.slice(3);
      try { p = decodeURIComponent(p); } catch (e) {}
      return fetchStats(isIncr ? { pv: p } : {})
        .then(function (d) {
          var n = d && d.pv && parseInt(d.pv[p], 10);
          if (!(n > 0)) throw new Error('value');
          return n;
        });
    }
    return fetch(UPSTASH_URL + (isIncr ? '/incr/' : '/get/') + key, {
      headers: { 'Authorization': 'Bearer ' + UPSTASH_TOKEN },
      cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) throw new Error('upstash');
      return r.json();
    }).then(function (j) {
      var n = parseInt(j && j.result, 10);
      if (!(n > 0)) throw new Error('value');
      return n;
    });
  }
  function rjFmt(n) { return n >= 100000 ? (n / 1000).toFixed(1) + 'k' : String(n); }
  function rjFill(id, val) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = val;
  }
  function ensurePagePv() {
    if (document.getElementById('rj-page-pv')) return;
    var line = document.querySelector('#post-info .meta-secondline');
    if (!line) return;
    var sep = document.createElement('span');
    sep.className = 'post-meta-separator';
    sep.textContent = '|';
    var box = document.createElement('span');
    box.className = 'post-meta-pv-cv';
    box.innerHTML = '<i class="far fa-eye fa-fw post-meta-icon"></i><span class="post-meta-label">阅读量:</span><span id="rj-page-pv"><i class="fa-solid fa-spinner fa-spin"></i></span>';
    line.appendChild(sep);
    line.appendChild(box);
  }
  function rjStats() {
    ensurePagePv();
    var failed = function (id) { rjFill(id, '—'); };
    // 文章阅读量：同一会话内每篇只计一次，之后只读。
    // 原来只靠 rjPvPath 做「同一页不重复计」，但刷新一次、从目录再点进来一次
    // 都会重新 +1（pjax 会重置 rjPvPath），阅读量涨得比真实读者快。
    // 用 sessionStorage 按路径记已计过的，刷新/站内往返都不再写。
    if (document.getElementById('rj-page-pv')) {
      var path = location.pathname;
      var counted = false;
      try { counted = sessionStorage.getItem('rj_pv_' + path) === '1'; } catch (e) {}
      var needIncr = !counted;
      if (needIncr) {
        try { sessionStorage.setItem('rj_pv_' + path, '1'); } catch (e) {}
      }
      // 计数模式：首次进入本页 → 服务端 +1 并返回最新值；
      // 之后进入 → 只读，避免重复计数。
      rjPvPath = path;
      readPagePv(path, needIncr)
        .then(function (n) { rjFill('rj-page-pv', rjFmt(n)); })
        .catch(function () { failed('rj-page-pv'); });
    }
  }
  /* 单一入口：incr 时带 pv=<path>，只读时带 pv=<path>&only=1。
   * 返回 { pv: { "<path>": n } }，取 d.pv[path]。 */
  function readPagePv(path, incr) {
    var qs = 'pv=' + encodeURIComponent(path) + (incr ? '' : '&only=1');
    return fetch(STATS_API + '?' + qs, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('stats'); return r.json(); })
      .then(function (d) {
        var n = d && d.pv && parseInt(d.pv[path], 10);
        if (!(n >= 0)) throw new Error('value');
        return n;
      });
  }

  // —— 组装执行 ——
  function rjV12Run() {
    fixErrorImgRefs();
    upgradeRewardMenus();
    hydrateRewardPanel();
    initLogo();
    initGlobe();
    rjStats();
    rjPatchBrokenImgs();
    setTimeout(rjPatchBrokenImgs, 1500);
    setTimeout(rjPatchBrokenImgs, 4000);
    setTimeout(rjPatchBrokenImgs, 8000);
    setTimeout(rjPatchBrokenImgs, 15000);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', rjV12Run);
  } else {
    rjV12Run();
  }
  document.addEventListener('pjax:complete', function () {
    fixErrorImgRefs();
    upgradeRewardMenus();
    hydrateRewardPanel();
    rjGlobeDone = false;
    initLogo();
    initGlobe();
    rjStats();
    rjPatchBrokenImgs();
    setTimeout(rjPatchBrokenImgs, 1500);
  });

  function load() {
    // 歌单开始拉的一刻告诉后面排队的人（gtag 就等这个信号，确保排在音乐之后）
    try { document.dispatchEvent(new CustomEvent('rj:player-start')); } catch (e) {}
    ensureAplayer(function () {
      fetchPlaylist()
        .then(function (data) {
          var list = normalize(data && data.tracks); // 已过滤：只留可播曲目
          // 过期的批次直接不装机：vkey 失效时 754 首全是 403，装进去只会让用户
          // 一首首空跳。改为只播种子曲 + 顶部提示，等 6 小时一轮的刷新把新 vkey 拿到。
          if (playlistExpired(data)) {
            if (list.length) showTip('歌单直链已过期，先播备用曲，等待定时刷新');
            list = [];
          }
          // 兜底：整份歌单一条直链都没有（vkey 全局过期）→ 退回种子曲，播放器不至于是死的
          init(list.length ? list : [SEED]);
          try { document.dispatchEvent(new CustomEvent('rj:player-ready')); } catch (e) {}
          // 列表就绪后空闲时探一下当前曲目能否真的取到音频（见 rjPreflight）
          rjWhenIdle(function () {
            if (window.__rjPreflight) window.__rjPreflight(0);
          });
        })
        .catch(function () {
          init([SEED]);
          try { document.dispatchEvent(new CustomEvent('rj:player-ready')); } catch (e) {}
        });
    });
  }

  // —— 加载优先级：首屏视频 > 播放器音乐 > 其它 ——
  // 首屏视频下载的那 2~5s 几乎占满带宽；歌单有 364KB（gzip 125KB），原来
  // load + idle 就起跑，正好和视频撞在一起，把视频拖慢一倍。
  // 现在改成「首屏视频 canplay 之后」才开始拉歌单（rj-enhance 在 canplay 时
  // 派发 rj:hero-ready）。三条兜底，保证播放器不会因为视频失败而永远不出来：
  //   1) 没有首屏视频的页面（文章页 / 关于页）load 后 600ms 直接排队；
  //   2) 视频 12s 内还没就绪（慢网 / 解码失败 / 被拦）直接排队；
  //   3) 用户一动手（点 / 触 / 按键）就先给音乐。
  var rjPlStarted = false;
  function loadOnce() {
    if (rjPlStarted) return;
    rjPlStarted = true;
    load();
  }
  function rjWhenIdle(fn) {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 2500 });
    else window.setTimeout(fn, 1200);
  }
  function rjAfterHero() { rjWhenIdle(loadOnce); }
  document.addEventListener('rj:hero-ready', rjAfterHero);
  if (document.readyState === 'complete') {
    setTimeout(function () {
      if (!document.querySelector('.rj-hero-video')) rjAfterHero();
    }, 600);
  } else {
    window.addEventListener('load', function () {
      setTimeout(function () {
        if (!document.querySelector('.rj-hero-video')) rjAfterHero();
      }, 600);
    }, { once: true });
  }
  window.setTimeout(rjAfterHero, 12000);
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (evt) {
    window.addEventListener(evt, loadOnce, { once: true, capture: true, passive: true });
  });
  startAutoRefresh();
})();
