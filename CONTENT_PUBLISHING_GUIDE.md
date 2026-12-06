# 网站内容发布流程

这份文档说明两件事：

1. 如何发布首页作品卡片，并让卡片跳转到站内文章/详情页。
2. 如何发布博客文章。
3. 如何在首页卡片和项目页面嵌入 Bilibili 播放器。

完成修改后，只需要提交并推送到 GitHub 的 `main` 分支，GitHub Actions 会自动构建并部署到服务器。

```bash
git add .
git commit -m "Update website content"
git push
```

## 一、发布首页作品卡片

首页卡片数据在：

```text
src/data/home.json
```

每个对象就是首页的一张卡片。新增作品时，在数组里复制一份对象并修改字段。

### 图片卡片模板

```json
{
  "id": "my-work-001",
  "cover": "/assets/cover/my-work-cover.jpg",
  "title": "作品标题",
  "desc": "作品的一句话介绍。",
  "url": "",
  "detail": "/detail/my-work-001/",
  "category": "recommend,project",
  "tag": "Project",
  "date": "2026-08-05",
  "mark": true
}
```

字段说明：

| 字段 | 说明 |
| :-- | :-- |
| `id` | 唯一标识，不要和其他卡片重复 |
| `cover` | 首页卡片封面图，图片放在 `public/assets/cover/` |
| `title` | 卡片标题 |
| `desc` | 卡片简介 |
| `url` | 外部链接，没有就留空字符串 |
| `detail` | 点击卡片/标题后跳转的站内详情页 |
| `category` | 分类，多个分类用英文逗号分隔 |
| `tag` | 卡片左上角标签 |
| `date` | 日期，用于排序和展示 |
| `mark` | 是否显示“推荐”标签 |

### 跳转到站内详情页

如果卡片的 `detail` 写：

```json
"detail": "/detail/my-work-001/"
```

就需要创建对应文件：

```text
src/pages/detail/my-work-001.astro
```

可以复制现有模板：

```text
src/pages/detail/template.astro
```

复制后改文件名、标题、描述、正文内容即可。

## 二、首页卡片播放 Bilibili 视频

首页卡片支持两种媒体：

- 默认图片：使用 `cover`
- Bilibili 播放器：使用 `mediaType` 和 `mediaSrc`

### Bilibili 视频卡片模板

```json
{
  "id": "my-video-work",
  "cover": "/assets/cover/my-video-cover.jpg",
  "mediaType": "bilibili",
  "mediaSrc": "https://player.bilibili.com/player.html?bvid=BVxxxxxxx&page=1&high_quality=1&danmaku=0",
  "title": "视频作品标题",
  "desc": "这个卡片会在封面位置播放 Bilibili 视频。",
  "url": "",
  "detail": "/detail/my-video-work/",
  "category": "recommend,project",
  "tag": "Video",
  "date": "2026-08-05",
  "mark": true
}
```

注意：

- `mediaType` 必须是 `"bilibili"`。
- `mediaSrc` 填 Bilibili iframe 播放器地址，不是普通视频页面地址。
- `cover` 可以保留，作为以后改回图片卡片时使用。

### 如何获取 Bilibili 播放器地址

如果视频 BV 号是：

```text
BV1xxxxxxx
```

可以使用：

```text
https://player.bilibili.com/player.html?bvid=BV1xxxxxxx&page=1&high_quality=1&danmaku=0
```

常用参数：

| 参数 | 说明 |
| :-- | :-- |
| `bvid` | Bilibili 视频 BV 号 |
| `page` | 分 P 视频的页码，普通视频通常是 `1` |
| `high_quality=1` | 优先高清 |
| `danmaku=0` | 默认关闭弹幕 |

## 三、发布项目页作品

项目页数据在：

```text
src/data/project.ts
```

新增项目时，在 `projectItems` 数组中添加一个对象。

### 图片项目模板

```ts
{
  title: '项目标题',
  title_en: 'Project Title',
  description: '项目简介。',
  date: '2026-08-05',
  detail: '/detail/my-work-001/',
  url: '',
  cover: ['cover/cover-todo.jpg'],
  tags: ['PROJECT', 'UNITY'],
}
```

项目页图片放在：

```text
src/assets/projects/
```

`cover` 字段写相对 `src/assets/projects/` 的路径。

### Bilibili 视频项目模板

```ts
{
  title: '视频项目标题',
  title_en: 'Video Project',
  description: '项目简介。',
  date: '2026-08-05',
  detail: '/detail/my-video-work/',
  url: '',
  videos: [
    {
      type: 'bilibili',
      src: 'https://player.bilibili.com/player.html?bvid=BVxxxxxxx&page=1&high_quality=1&danmaku=0',
      title: '视频标题',
    },
  ],
  cover: ['cover/cover-todo.jpg'],
  tags: ['VIDEO', 'PROJECT'],
}
```

说明：

- `videos` 会在项目页的图片区域上方显示播放器。
- `cover` 可以继续保留，用于展示项目截图。
- 如果只想展示视频，可以删除 `cover` 字段或设为空数组。

## 四、发布博客文章

博客目录：

```text
src/content/blog/
```

新增一篇普通 Markdown 文章：

```text
src/content/blog/my-first-post.md
```

文章模板：

```md
---
title: 文章标题
description: 文章摘要，会用于列表、RSS 和 SEO 描述。
publishDate: 2026-08-05
read: 5
tags:
  - Astro
  - Unity
---

这里写文章正文。

## 小标题

正文内容。
```

如果文章有图片，推荐使用文件夹结构：

```text
src/content/blog/my-first-post/
  index.mdx
  cover.png
```

然后在文章里引用：

```md
![图片说明](./cover.png)
```

## 五、作品卡片跳转到博客文章

博客文章的访问路径由文件名决定。

例如：

```text
src/content/blog/my-first-post.md
```

构建后的路径是：

```text
/blog/my-first-post/
```

所以首页卡片可以这样跳转到博客文章：

```json
{
  "id": "blog-card-001",
  "cover": "/assets/cover/my-blog-cover.jpg",
  "title": "博客文章卡片",
  "desc": "点击后进入博客文章。",
  "url": "",
  "detail": "/blog/my-first-post/",
  "category": "note",
  "tag": "Blog",
  "date": "2026-08-05",
  "mark": false
}
```

## 六、发布后的检查

提交并推送：

```bash
git add .
git commit -m "Add new work and article"
git push
```

然后检查：

1. GitHub 仓库 `Actions` 页面，确认 `Deploy Astro site` 是绿色。
2. 打开 `https://www.shao7.work`，确认首页卡片出现。
3. 点击卡片，确认能跳转到文章或详情页。
4. 如果使用视频，确认播放器能加载。

如果页面没变化，先按 `Ctrl + F5` 强制刷新。
