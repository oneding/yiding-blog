# 一丁的文字簿

个人博客（纯静态站点，无构建步骤）。参考 jamesclear.com 的版式：首页按分类列文章，另有"书架"推荐页与"案例集"页。

GitHub 仓库：https://github.com/oneding/yiding-blog

## 本地预览

直接用浏览器打开 `index.html`，或：

    python -m http.server 8000

## 发布到 Vercel

1. 把本仓库导入 Vercel（New Project → Import Git Repository）。
2. Framework Preset 选 **Other**（纯静态，无需任何配置），直接 Deploy。

## 如何新增一篇文章

本仓库只放构建产物（纯静态 HTML），生成脚本与 markdown 源文留在本机工作区，不随仓库发布。

1. 新写 md：按 `maugham1919/part*.md` 的约定（`# 书名`、`## ——副标题`、`> 题记`、`## 第X章`、`:: 考辨卡片`），加入 `build_blog.py` 的 `MD_ARTICLES`；已有成品 HTML 则加入 `RAW_POSTS`（图片需内嵌 base64，文件自包含）。
2. 运行 `python blog/build_blog.py`，把重新生成的 `blog/site/` 提交并推送，Vercel 会自动重新部署。
