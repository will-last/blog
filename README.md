# will-last/blog

基于 Hugo（v0.162+）+ Simple Style 主题的个人静态博客。

## 本地常用命令

在项目根目录（含 `package.json` 的目录）运行：

| 命令 | 作用 |
| --- | --- |
| `npm run server` | 启动本地预览（http://localhost:1313），自动给无头部 md 补元数据 |
| `npm run draft` | 启动预览并包含草稿（`-D`） |
| `npm run fix-meta` | 单独执行一次元数据自动补全（扫描 `content/posts/*.md`） |
| `npm run new -- posts/my-post.md` | 用 Hugo 模板新建文章（生成后把 `draft = true` 改为 `false`） |
| `npm run build` | 自动补元数据 + 正式编译到 `public/` |

## 文章存放约定

- 直接写好但**没有元标签**的 `.md` 丢进 `content/posts/`，执行 `npm run build` 或 `npm run server` 时会自动补写 `title`（取首行 `# 标题` 或文件名）、`date`、`draft: false`、`tags: []`。
- 文章 URL 规则：`/:year/:month/:day/:contentbasename/`（由文件名决定，建议文件名用英文或拼音）。
- 预览请通过 `hugo server` 访问，不要直接双击 `public/index.html`（模板含 `<base href>`）。

## 目录说明

- `hugo.toml`：站点标题、菜单、永久链接、页脚版权等全局配置。
- `content/`：Markdown 源文件。
- `static/css/main.css`：站点自定义样式（覆盖主题样式）。
- `layouts/_default/`：覆盖主题的栏目页 / 列表页模板。
- `themes/simple-style/`：内置的 Simple Style 主题副本。
