# SQ.work

这是一个基于 Astro 的个人网站项目，用于展示个人作品、项目记录、学习笔记和博客文章。

## 站点信息

- 网站地址：https://www.shao7.work
- GitHub：https://github.com/bboynob1
- 联系邮箱：992383398@qq.com

## 技术栈

- Astro
- TypeScript
- Sass
- MD / MDX

## 本地运行

```bash
pnpm install
pnpm dev
```

常用命令：

| 命令 | 说明 |
| :-- | :-- |
| `pnpm dev` | 启动本地开发服务 |
| `pnpm build` | 类型检查并构建静态站点 |
| `pnpm preview` | 本地预览生产构建 |

## 内容位置

| 内容 | 文件位置 |
| :-- | :-- |
| 站点基础信息、导航、SEO、社交链接 | `src/data/content.ts` |
| 首页作品卡片 | `src/data/home.json` |
| 项目列表 | `src/data/project.ts` |
| 关于页 | `src/pages/about.astro` |
| 博客文章 | `src/content/blog/` |
| 项目详情页 | `src/pages/detail/` |

更多修改说明见 `WEBSITE_CUSTOMIZATION_GUIDE.md`。
