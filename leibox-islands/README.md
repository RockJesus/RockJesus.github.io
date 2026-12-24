# LeiBox 玻璃小岛（islands.js）

液态玻璃 UI，组件实现来自 LeiBox 的 `liquid-glass`（MIT，上游 bilalgursen/liquid-glass），
站点侧只负责喂数据与挂载。前三处是全站常驻小岛，第四处只作用于灯控台页：

| 位置 | 组件 | 挂载点 | 数据来源 |
|---|---|---|---|
| 顶栏主菜单 | GlassCard | `layout/includes/header/nav.pug` → `.lb-nav-host` | `_config.butterfly.yml` 的 `menu`（一级项在条上，二级项进玻璃下拉） |
| 移动端抽屉菜单 | GlassCard | `layout/includes/sidebar.pug` → `.lb-mobile-host` | 同上，一份数据两处渲染 |
| 评论区 | GlassCard + GlassButton | `layout/includes/third-party/comments/index.pug` → `.lb-comment-host` | Valine/LeanCloud REST：本篇条数 + 全站条数 + 最新一条；仅文章页挂载 |
| 灯控台面板 | GlassCard（垫在结构下面） | `/alienfx-deck/` 的 `.dock` 与 10 个 `.card` | 无数据，纯视觉层；`main.jsx` 的 `glassifyPanels()` 运行时插入 `.lb-panel-host` |

玻璃统一用**透明深色**档：`material="clear"` + `optics.tintColor=#07070f`，
顶栏与下拉为了压住亮封面用更高 tint（0.42 / 0.5），评论卡保持 0.26。
宿主底色兜底成 `rgba(7,7,15,.34)`，避免组件自带的白底 fallback 在亮背景上发白。

几个实现约束（踩过）：

- 顶栏 `#menus` 自带 `backdrop-filter`，会给 `position: fixed` 的后代造一个新包含块，
  下拉因此改成相对宿主的 `position: absolute`，并做右侧越界回收。
- 玻璃菜单挂载成功后才给 `html` 加 `.lb-nav-on`，用它收起主题原本那排菜单；
  组件没挂上时原菜单照旧（渐进增强）。
- 菜单图标只有 `svg:名字` 能进玻璃（shadow DOM 里用不了 FontAwesome），其余退化成圆点。
- 每个小岛挂在自己的 shadow root 内，样式与主题 CSS 互不影响；Tailwind 产物随 bundle 内联。
  整站 CSS（含 `!important`）穿透不了阴影边界，改面板/小岛外观必须改 bundle 内联样式。
  下拉 `.lb-drop` 与顶栏长条 `.lb-navwrap` 的青绿色来自 WebGL canvas 采样背景视频；主站 CSS 改不动它，
  需在 bundle 内处理。面板 `.lb-drop` 排除 `[data-glass-host][data-glass-ready]` 强制透明规则后垫中性深底；
  长条 `.lb-navwrap` 与搜索胶囊同属 `#menus`，宿主层铺一层中性半透灰稳定底（避免视频亮帧把长条带得过亮），
  只对 `canvas` 加 `filter: saturate() brightness() contrast()` 轻度去饱和，两层透出同一套中性玻璃。
  `dist/tw-min.css` 由 `islands/tw-min.css` 单独裁剪（`@import "tailwindcss" source(none)` +
  只 `@source` 小岛源码和 liquid-glass 目录），比整站那份小 44 KB。
- bundle 由 `leibox-site/islands/build.mjs`（esbuild，React 19 + Tailwind v4）产出：
  `cd leibox-site && node islands/build.mjs`，然后拷到 `static/leibox-islands/islands.js`。
  改了 `main.jsx` 用到的 class 要重跑一次 `tailwindcss -i islands/tw-min.css -o dist/tw-min.css --minify`。
- 不能放进 `source/`：压缩 JS 里的 CSS 字面量含整行 `---` 与 `{{`，会让 Hexo 的 front-matter
  和 Nunjucks 解析崩掉。所以放 `static/`，由 CI 的 `Copy LeiBox islands bundle` 步骤拷进 `public/`。
- 灯控台那层是"垫底"而非"替换"：`.lb-panel-host` 作为第一个子节点插进去，
  `absolute inset:0 / z-index:-1 / pointer-events:none`，父级加 `isolation:isolate` 才不会钻到页面背景后面；
  同时把父级自己的 `background / border-color / box-shadow / backdrop-filter` 让出来（`.afx-gl`），
  控件、事件、tab 切换逻辑一律不动。
- 玻璃圆角必须在宿主上写成实数再从组件继承：`GlassCard` 挂在 shadow root 的容器里，
  `border-radius:inherit` 会落到那个无圆角的容器上，表现为直角（踩过）。
- 吸顶条 tint 用 0.86 / blur 36：0.6~0.72 时文章大标题会从玻璃后透出来像叠字；内容卡 0.72 / blur 18。
  `baseGlass(tint, blur)` 的 blur 曾经只改签名没接进对象字面量，导致恒为 10px（踩过）。
- 色轮与滑块不是整组盖玻璃，而是量出「标签之后那排控件」的外框，在下面垫一条小胶囊
  （`PILL_GLASS` 0.42 / blur 12）。`dock` 压成 `is-min` 时会藏掉色块，胶囊几何靠
  `MutationObserver` 监听 `dock` 的 class 变化重算，窗口 resize 也重算。
- 折叠区（`<details>`）里的帧间隔 / 节奏同理垫胶囊，但 `details` 关着时子孙没有尺寸，
  改成监听 `toggle`、展开那一刻再挂载并量一次（`requestAnimationFrame` + 240ms 各补量一次，
  避开展开过渡）。`data-lb-glass` 兜重复挂载，反复开合不会叠层。
- 小按钮（`.rowact button` / `button.mini`）、数值胶囊（`.val.chip`）、勾选框走 CSS 玻璃：
  20~28px 高的元素看不出折射，用毛玻璃 + 顶缘高光 + 深投更实在，也省掉一堆 canvas。
  这些规则要 `!important`，因为文章片段的 `<style>` 在 `<body>` 里、天然晚于 `<head>`。
- 分段控件与格子同一套：灯效模式 / 灯控对象 / `#awEffects` 光效胶囊 / 灯带预设 `.bpick` /
  灯区小格 `.zchip` 都是 26~40px 的块，同样走 CSS 毛玻璃；选中态一律「玻璃底 + 紫环」而不是实心紫填充
  （11 枚小格连成一条紫墙会压掉里面的色点）。选中/悬停规则也得写 `!important`，
  否则片段里原来的实心渐变会把它们盖回去。
- 外壳 `.rj-afx-console` 从实心黑改成半透玻璃（0.74→0.82，blur 26）：外壳不透，里面那些玻璃卡就没东西可折射。
  手机（≤600px）外壳关掉 `backdrop-filter`，只留 0.8 半透——整块面板常驻一屏，实时模糊在窄屏只会换来电快、不换来观感。
- 手机端（≤700px）十张卡不挂 canvas，改给 `.card` 打上 `.afx-gl-css`（比外壳更亮的一层白雾 + 18px 毛玻璃）：
  窄屏里折射看不出来，十块 WebGL 反而拖滚动。灯区胶囊同理走 `.afx-gl-pill-css`。
- 隐藏 tab 里的卡片（如 `#zoneCard`）挂载时是 0×0，玻璃由 `ResizeObserver` 在切到该 tab 时补画，
  时间按机器算（headless 双倍像素下约 1~2s 才画出第一帧），验证脚本要轮询 `data-glass-ready`。
- 任一组件渲染失败时，小岛自行移除，原主题内容照旧。
