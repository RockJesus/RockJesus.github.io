# LeiBox 玻璃小岛（islands.js）

三处液态玻璃 UI，组件实现来自 LeiBox 的 `liquid-glass`（MIT，上游 bilalgursen/liquid-glass），
站点侧只负责喂数据与挂载：

| 位置 | 组件 | 挂载点 | 数据来源 |
|---|---|---|---|
| 顶栏导航 | GlassCard + GlassButton | `layout/includes/header/nav.pug` → `.lb-nav-host` | `source/_data/leibox_islands.yml` 的 `nav` |
| 首页文章卡 | GlassCard | `layout/index.pug` → `.lb-featured-host` | 最新 3 篇（标题/封面/摘要/日期/分类），挂载成功后收起列表里对应的 3 张原卡 |
| 评论区 | GlassCard + GlassButton | `layout/includes/third-party/comments/index.pug` → `.lb-comment-host` | 静态文案 + 锚点跳 `#post-comment` |

- 每个小岛挂在自己的 shadow root 内，样式与主题 CSS 互不影响；Tailwind 产物随 bundle 内联。
- bundle 由 `leibox-site/islands/build.mjs`（esbuild，React 19 + Tailwind v4）产出：
  `cd leibox-site && node islands/build.mjs`，然后拷到 `static/leibox-islands/islands.js`。
- 不能放进 `source/`：压缩 JS 里的 CSS 字面量含整行 `---` 与 `{{`，会让 Hexo 的 front-matter
  和 Nunjucks 解析崩掉。所以放 `static/`，由 CI 的 `Copy LeiBox islands bundle` 步骤拷进 `public/`。
- 任一组件渲染失败时，小岛自行移除，原主题内容照旧（渐进增强）。
