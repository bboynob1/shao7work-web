# Astro 个人网站模板修改说明

这份文档用于把当前 Astro 静态模板改成你自己的个人网站。格式按“功能 - 代码位置 - 如何使用/修改”整理，后续新增作品、博客、详情页、头像、SEO、导航、特效时可以直接按这里找文件。

## 一、最常改的个人信息

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 网站名称、站点地址 | `.env`、`.env.example` | 修改 `PUBLIC_SITE_NAME` 和 `PUBLIC_SITE_URL`。`PUBLIC_SITE_URL` 用完整线上地址，例如 `https://example.com/`；`PUBLIC_SITE_NAME` 用你的站点名。改完后重启 `pnpm dev`。 |
| 导航头像 | `src/data/content.ts` 中 `nav.avatar`；图片在 `public/assets/author.png` | 替换 `public/assets/author.png`，或把 `nav.avatar` 改成新的 public 路径，例如 `/assets/avatar.png`。public 下的资源用 `/assets/...` 这种绝对路径访问。 |
| 导航菜单 | `src/data/content.ts` 中 `nav.items` | 增删数组项即可。`label` 是显示文字，`href` 是跳转路径，`target: '_self'` 当前页打开，`target: '_blank'` 新窗口打开。 |
| 页脚版权 | `src/data/content.ts` 中 `footerText`；渲染组件 `src/components/Footer.astro` | 把 `SQ` 改成你的名字、昵称或品牌名，例如 `` `© ${new Date().getFullYear()} 你的名字. All Rights Reserved.` ``。 |
| 首页/博客/关于/项目 SEO | `src/data/content.ts` 中 `homeTdk`、`blogTdk`、`aboutTdk`、`projectTdk`、`notFoundTdk` | 修改每个对象里的 `title`、`description`、`keywords`。这些值会传给 `src/components/MainHead.astro`，用于 `<title>`、description、keywords。 |
| 页面顶部标签和副标题 | `src/data/content.ts` 中 `pageTag`、`pageDescription` | `pageTag` 是页面头部的小标签，例如 `PORTFOLIO`；`pageDescription` 是页面大标题下面的说明文字。 |
| 社交链接 | `src/data/content.ts` 中 `socialLinks`；渲染组件 `src/components/Social.astro` | 修改每个链接的 `name`、`url`、`icon`。如果不想展示某个平台，删除对应对象即可。RSS 链接不需要时也可以删除。 |
| 关于页正文 | `src/pages/about.astro` | 页面标题、个人介绍、联系方式、关于我段落都在这个文件里。把原模板作者信息替换成你的姓名、职业方向、技术栈、联系邮箱等。 |
| 关于页照片 | `src/pages/about.astro` 引入 `src/assets/portrait.jpg` | 直接替换 `src/assets/portrait.jpg`，或新增图片后修改 `import myPortrait from "../assets/portrait.jpg";`。这里使用 Astro 的 `<Image />`，图片需要放在 `src/assets/`。 |
| 联系按钮邮箱 | `src/pages/about.astro` 中 `mailto:hello@uiineed.com` | 改成你的邮箱，例如 `mailto:yourname@example.com`。按钮文字也在同一段里修改。 |
| RSS 标题和描述 | `src/pages/rss.xml.js` | 把 `title: 'Ricocc Blog Template Astro'` 和 `description: 'Astro Blog Template by Ricocc'` 改成你的博客名称和简介。 |
| package 项目信息 | `package.json` | 可把 `name`、`author`、`website`、`repository` 改成你自己的项目元信息。这不影响页面展示，但影响项目描述。 |

## 二、首页作品卡片

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 首页作品数据 | `src/data/home.json` | 每个对象就是一张首页卡片。新增作品时复制一个对象，修改 `id`、`cover`、`title`、`desc`、`url`、`detail`、`category`、`tag`、`date`。 |
| 首页卡片渲染 | `src/components/Cards.astro` | 一般不需要改。它读取 `src/data/home.json`，并按日期/标题/分类交给 `public/plugins/shuffle.js` 做筛选和布局。 |
| 首页卡片封面 | `public/assets/cover/` | `home.json` 里的 `cover` 写 `/assets/cover/文件名.jpg`。因为图片在 public 目录，路径从网站根目录开始。 |
| 首页筛选分类 | `src/data/content.ts` 中 `filterItems`；组件 `src/components/Filter.astro` | `content` 是按钮文字，`dataGroup` 是分类值。它必须和 `home.json` 中项目的 `category` 对应。多个分类用英文逗号，例如 `"web,recommend"`。 |
| 首页标题文字 | `src/pages/index.astro` | `<SectionHeader>...</SectionHeader>` 里的文本是首页主标题。现在这里还是模板文字，需要改成你的定位，例如“Unity & Python 开发”或“作品与技术笔记”。 |
| 首页卡片详情跳转 | `src/data/home.json` 中 `detail` | 如果是站内详情页，写 `/detail/xxx/`，并在 `src/pages/detail/` 下创建对应 `.astro` 文件；如果是外部链接，也可以直接写完整 URL。 |
| 首页卡片在线地址 | `src/data/home.json` 中 `url` | 右下角外链按钮使用这个字段。没有在线地址时可以留空或删除字段。 |

首页卡片字段示例：

```json
{
  "id": "1",
  "cover": "/assets/cover/my-project.jpg",
  "title": "我的项目名称",
  "desc": "一句话介绍项目",
  "url": "https://example.com/",
  "detail": "/detail/my-project/",
  "category": "unity,recommend",
  "tag": "Unity",
  "date": "2026-07-18",
  "mark": true
}
```

## 三、项目列表页

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 项目列表数据 | `src/data/project.ts` | `projectItems` 数组控制 `/project` 页面。新增项目时复制一个对象，修改 `title`、`title_en`、`date`、`detail`、`url`、`cover`、`tags`。 |
| 项目列表渲染 | `src/components/ProjectList.astro` | 一般不需要改。它读取 `projectItems` 并自动倒序显示。 |
| 项目列表图片 | `src/assets/projects/` | `cover` 字段写相对 `src/assets/projects/` 的路径，例如 `cover: ['my-project/01.jpg', 'my-project/02.jpg']`。这里用 `import.meta.glob()` 和 Astro 图片优化，所以图片要放在 `src/assets/projects/`。 |
| 项目列表页标题 | `src/pages/project.astro` | `<SectionHeader>...</SectionHeader>` 中的文字是项目页标题；副标题来自 `src/data/content.ts` 的 `pageDescription.project`。 |
| 项目点击目标 | `src/data/project.ts` 中 `detail` | `detail` 是项目列表项点击后的地址。站内详情页写 `/detail/my-project/`；外部地址也可写完整 URL。 |

## 四、项目详情页

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 详情页目录 | `src/pages/detail/` | 每个 `.astro` 文件就是一个详情页，例如 `src/pages/detail/todo.astro` 对应 `/detail/todo/`。 |
| 新增详情页 | `src/pages/detail/my-project.astro` | 可以复制现有详情页作为起点，修改标题、描述、按钮、图片展示和正文内容。 |
| 详情页布局 | `src/layouts/DetailPostLayout.astro` | 控制详情页通用布局、导航、页脚和正文样式。一般不需要改。 |
| 详情页示例残留 | `src/pages/detail/todo.astro`、`src/pages/detail/tinklife.astro`、`src/pages/detail/free-3d-valentines-assets.astro` | 这些文件里还有 Rico、606、uiineed、示例项目链接等模板内容。保留示例时需要替换；不需要示例时可以删除对应文件，并同步删除 `home.json`、`project.ts` 中指向它们的数据。 |
| 详情页图片 | 通常在 `src/assets/projects/` 或 `public/assets/cover/` | 如果使用 Astro `<Image />`，优先放 `src/assets/`；如果只是普通 `<img src="/assets/...">`，放 `public/assets/`。 |

## 五、博客内容

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 博客文章目录 | `src/content/blog/` | 支持 `.md` 和 `.mdx`。直接在该目录新建 Markdown 文件，或新建文件夹并放 `index.mdx`。 |
| 博客内容配置 | `src/content.config.ts` | 定义博客 frontmatter 字段：`title`、`description`、`publishDate`、`read`、`tags`、`img`、`img_alt`。新增字段时需要同步改这里的 schema。 |
| 博客列表页 | `src/pages/blog.astro` | 自动读取 `src/content/blog/` 并按 `publishDate` 倒序显示。页面标题在这里，副标题在 `src/data/content.ts` 的 `pageDescription.blog`。 |
| 博客详情页路由 | `src/pages/blog/[...slug].astro` | 自动为每篇文章生成详情页。一般不需要改。这里的“Article”“更新时间”“min read”等文案可在此文件中汉化或调整。 |
| 博客列表项样式 | `src/components/PostPreview.astro` | 控制博客列表每篇文章的标题、日期和右侧箭头样式。 |
| 博客示例残留 | `src/content/blog/article-template.md`、`src/content/blog/chinese-article-template.md`、`src/content/blog/css-text-gradient-showcase-and-how-to-code/index.mdx` | 这些是模板示例文章。正式上线前建议删除、改名或替换成自己的文章。`index.mdx` 里还有 ricoui 的 CodePen 链接。 |

博客 frontmatter 示例：

```yaml
---
title: 我的第一篇文章
description: 文章摘要，会用于 SEO 和列表信息
publishDate: 2026-07-18
read: 5
tags:
  - Astro
  - Unity
img: /preview.jpg
img_alt: 预览图说明
---
```

如果文章有同目录图片，推荐结构：

```text
src/content/blog/my-first-post/
  index.mdx
  cover.png
```

在 `index.mdx` 中可用相对路径引用：

```md
![图片说明](./cover.png)
```

## 六、鼠标尾迹特效和特效开关

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 鼠标图片尾迹组件 | `src/effects/Effect.astro` | 这里创建全屏 `.train-1` 容器，加载 GSAP、图片预加载脚本，并执行 `new ImageTrail(document.querySelector('.effects'))`。 |
| 鼠标尾迹核心逻辑 | `public/plugins/effects/imageTrail.js` | 真正监听鼠标移动、生成图片跟随动画的代码在这里。一般不建议直接改插件逻辑。 |
| 特效开关按钮 | `src/effects/EffectSwitch.astro` | 顶部 `DESIGN / SKILL / NEED3D / OFF` 的循环切换按钮。状态存在 `localStorage.effectState`。 |
| 特效资源图片 | `public/assets/effects/3dicons/`、`public/assets/effects/logo/`、`public/assets/effects/need3d/` | 如果保留特效，可替换这些图片。`Effect.astro` 中 `images`、`logoImages`、`need3d` 三个数组决定加载哪些文件。 |
| 特效挂载位置 | `src/components/Nav.astro` | 导航组件导入并渲染 `<EffectSwitch />` 和 `<Effect />`。这就是为什么全站都有鼠标尾迹。 |
| 完全去掉鼠标尾迹 | `src/components/Nav.astro` | 删除或注释 `import Effect from "../effects/Effect.astro";`、`import EffectSwitch from "../effects/EffectSwitch.astro";`、`<EffectSwitch transition:persist/>`、`<Effect transition:persist/>`。这样全站不再加载尾迹和开关。 |
| 只默认关闭但保留开关 | `src/effects/EffectSwitch.astro`、`src/effects/Effect.astro` | 当前已有 `OFF` 状态，对应 state `3`。如果想默认关闭，把两个文件里 `getCurrentState()` 没有缓存时的 `return 0` 改为 `return 3`。 |
| 只删除开关但保留特效 | `src/components/Nav.astro` | 删除 `<EffectSwitch transition:persist/>` 和对应 import，保留 `<Effect transition:persist/>`。 |

推荐做法：如果你明确不需要鼠标尾迹，直接在 `src/components/Nav.astro` 完全移除 `Effect` 和 `EffectSwitch`，这样页面会少加载多个 JS 文件和图片资源。

## 七、GitHub Stars 模板残留

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| GitHub Star 按钮 | `src/components/GitHubStars.astro` | 当前固定为 `ricocc/public-portfolio-site`，会请求 GitHub API 获取 star 数。 |
| 桌面导航中的 Star 按钮 | `src/components/Nav.astro` | `<GitHubStars />` 在桌面导航列表里渲染。 |
| 移动导航中的 Star 按钮 | `src/components/NavMobile.astro` | `<GitHubStars />` 在移动菜单里渲染。 |
| 改成你的仓库 | `src/components/GitHubStars.astro` | 把 `const repo = 'ricocc/public-portfolio-site';` 改成你的 GitHub 仓库，例如 `yourname/your-repo`；把 `fallbackStars` 改成初始显示值。 |
| 不显示 Star 按钮 | `src/components/Nav.astro`、`src/components/NavMobile.astro` | 删除两个文件里的 `import GitHubStars...` 和 `<GitHubStars />`。 |

## 八、图片、图标、favicon 和公开资源

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| favicon | `public/favicon.png`、`public/assets/favicon.png`、`src/components/MainHead.astro` | 当前 head 使用 `/favicon.png`。替换 `public/favicon.png` 即可。 |
| Open Graph 图片 | `public/og.jpg` | 社交平台分享图通常放这里。如果后续要显式输出 og:image，可在 `src/components/MainHead.astro` 增加 meta。 |
| 首页封面图 | `public/assets/cover/` | 供 `src/data/home.json` 使用。 |
| 项目页优化图片 | `src/assets/projects/` | 供 `src/data/project.ts` 和 `src/components/ProjectImage.astro` 使用。 |
| 关于页头像/肖像 | `src/assets/portrait.jpg` | 供 `src/pages/about.astro` 使用。 |
| 导航圆形头像 | `public/assets/author.png` | 供 `src/data/content.ts` 的 `nav.avatar` 使用。 |
| 404 插图 | `public/assets/404-man.svg`、页面 `src/pages/404.astro` | 如需替换 404 页面视觉，改这两个位置。 |

## 九、全局样式和视觉主题

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| 全局样式入口 | `src/components/MainHead.astro` | 这里导入 `src/styles/layout.scss` 和 `src/styles/global.scss`，所以所有页面都会加载。 |
| 全局变量、颜色、字体 | `src/styles/global.scss` | 修改 CSS 变量、基础字体、背景色、主题色等。 |
| 栅格和布局工具类 | `src/styles/layout.scss` | 修改容器宽度、网格列、间距等通用布局。 |
| 暗色模式切换 | `src/components/ThemeToggle.astro`、`src/components/MainHead.astro` | `MainHead.astro` 根据 localStorage 和系统偏好设置 `theme-dark`；按钮组件负责切换。 |
| 导航样式 | `src/components/Nav.astro`、`src/components/NavMobile.astro` | 桌面导航和移动菜单样式分别在这两个文件的 `<style>` 中。 |
| 卡片样式 | `src/components/Cards.astro` | 首页作品卡片的样式在这个文件底部。 |
| 项目列表样式 | `src/components/ProjectList.astro` | `/project` 页面项目列表样式在这个文件底部。 |
| 博客文章样式 | `src/pages/blog/[...slug].astro`、`src/layouts/BlogPostLayout.astro` | 文章页自身样式在动态路由文件中，通用正文布局在 layout 中。 |

## 十、上线前模板残留清单

| 功能 | 代码位置 | 如何使用/修改 |
| :-- | :-- | :-- |
| README 原作者介绍 | `README.md`、`README_EN.md` | 这些文件仍是模板说明，里面有 ricoui、ricocc、Rico、ko-fi、赞赏码等内容。可以改成你自己的项目说明，或另存模板说明。 |
| 模板项目链接 | `src/data/project.ts`、`src/data/home.json`、`src/pages/detail/*.astro` | 示例项目链接包括 ricocc、606design、uiineed 等。上线前替换成你的项目，或删除示例。 |
| 模板社交链接 | `src/data/content.ts` 中 `socialLinks` | 当前有 GitHub、X、小红书、RSS。把 URL 改成你的账号。 |
| 模板 GitHub Star | `src/components/GitHubStars.astro`、`src/components/Nav.astro`、`src/components/NavMobile.astro` | 改成你的仓库或删除。 |
| 模板博客文章 | `src/content/blog/` | 删除示例文章，保留自己写的内容。 |
| 模板详情页 | `src/pages/detail/` | 删除不用的详情页，同时删除数据文件中指向它们的 `detail`。 |
| 模板赞赏图片 | `public/ricocc/zanshangma.jpg` | README 中引用，不影响网站页面。可删除 README 引用后再清理图片。 |
| 模板作者图片 | `public/wechat-rico.jpg`、`public/ricocc/` | 如果页面没有引用，可以清理；清理前建议用 `rg "wechat-rico|ricocc"` 搜索确认。 |

## 十一、推荐的修改顺序

1. 修改 `.env`：设置 `PUBLIC_SITE_NAME` 和 `PUBLIC_SITE_URL`。
2. 修改 `src/data/content.ts`：导航、头像、页脚、SEO、页面描述、分类、社交链接。
3. 修改 `src/pages/about.astro` 和 `src/assets/portrait.jpg`：替换成你的介绍和照片。
4. 修改或删除 `src/components/GitHubStars.astro` 以及导航中的 `<GitHubStars />`。
5. 按需移除 `src/components/Nav.astro` 中的 `<Effect />` 和 `<EffectSwitch />`，关闭鼠标尾迹。
6. 替换 `src/data/home.json` 和 `public/assets/cover/`，完成首页作品。
7. 替换 `src/data/project.ts` 和 `src/assets/projects/`，完成项目列表。
8. 删除或替换 `src/pages/detail/` 里的示例详情页。
9. 删除或替换 `src/content/blog/` 里的示例文章。
10. 修改 `src/pages/rss.xml.js` 和 `package.json` 的模板作者信息。
11. 运行 `pnpm build` 检查是否还有路径、类型或内容错误。

## 十二、常用命令

| 功能 | 命令 | 说明 |
| :-- | :-- | :-- |
| 安装依赖 | `pnpm install` | 首次运行项目时使用。 |
| 本地开发 | `pnpm dev` | 默认地址通常是 `http://localhost:4321`。 |
| 构建检查 | `pnpm build` | 会执行 `astro check` 和静态构建。上线前必须跑一次。 |
| 本地预览构建结果 | `pnpm preview` | 预览 `dist/` 中的生产构建。 |
| 搜索模板残留 | `rg "Rico|ricocc|ricoui|uiineed|606design|SQ"` | 改完后建议执行，确认没有漏掉原作者信息。 |

