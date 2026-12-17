# LeiBox 玻璃小岛（islands.js）

两处液态玻璃 UI，组件实现来自 LeiBox 的 `liquid-glass`（MIT，上游 bilalgursen/liquid-glass），
站点侧只负责喂数据与挂载：

| 位置 | 组件 | 挂载点 | 数据来源 |
|---|---|---|---|
| 顶栏导航 | GlassCard + GlassButton | `layout/includes/header/nav.pug` → `.lb-nav-host` | `source/_data/leibox_islands.yml` 的 `nav` |
| 评论区 | GlassCard + GlassButton | `layout/includes/third-party/comments/index.pug` → `.lb-comment-host` | 静态文案 + 锚点跳 `#post-comment` |

玻璃统一用**透明深色**档：`material="clear"` + `tint≈0.26` + `optics.tintColor=#07070f`，
再把宿主底色兜底成 `rgba(7,7,15,.34)`，避免组件自带的白底 fallback 在亮背景上发白。

- 每个小岛挂在自己的 shadow root 内，样式与主题 CSS 互不影响；Tailwind 产物随 bundle 内联。
- bundle 由 `leibox-site/islands/build.mjs`（esbuild，React 19 + Tailwind v4）产出：
  `cd leibox-site && node islands/build.mjs`，然后拷到 `static/leibox-islands/islands.js`。
- 不能放进 `source/`：压缩 JS 里的 CSS 字面量含整行 `---` 与 `{{`，会让 Hexo 的 front-matter
  和 Nunjucks 解析崩掉。所以放 `static/`，由 CI 的 `Copy LeiBox islands bundle` 步骤拷进 `public/`。
- 任一组件渲染失败时，小岛自行移除，原主题内容照旧（渐进增强）。
