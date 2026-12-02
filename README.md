# 一丁的文字簿

个人博客（纯静态站点，无构建步骤）。

GitHub 仓库：https://github.com/oneding/yiding-blog

## 本地预览

直接用浏览器打开 `index.html`，或：

    python -m http.server 8000

## 发布到 Vercel

1. 把本仓库导入 Vercel（New Project → Import Git Repository）。
2. Framework Preset 选 **Other**（纯静态，无需任何配置），直接 Deploy。

## 如何新增一篇文章

本仓库只放构建产物（纯静态 HTML），生成脚本与 markdown 源文留在本机工作区，不随仓库发布。

1. 在工作区按 `maugham1919/part*.md` 的约定写好 markdown（`# 书名`、`## ——副标题`、`> 题记`、`## 第X章`、`:: 考辨卡片` 等语法）。
2. 打开本机 `blog/build_blog.py`，在 `ARTICLES` 列表里加一条（slug、日期、tag、md 路径），**放在列表最前面**（首页按此顺序排列，新文章在前）。
3. 运行 `python blog/build_blog.py`，把重新生成的 `blog/site/` 内容提交并推送，Vercel 会自动重新部署。
