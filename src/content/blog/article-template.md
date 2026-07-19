---
title: 博客文章模板
description: 这里填写文章摘要，会用于列表、RSS 和 SEO 描述。
publishDate: 2026-07-18
read: 5
tags:
  - Template
---

这是一篇保留用的博客模板。新增文章时，可以复制这个文件并改名。

## 写作主题

这里填写文章正文。你可以记录学习笔记、项目复盘、开发经验或任何想长期保存的内容。

## 常用格式

无序列表：

- 第一项
- 第二项
- 第三项

代码块：

```ts
const message = 'Hello Astro';
console.log(message);
```

引用：

> 这里可以放一段引用、备注或重点提醒。

## 图片

如果文章需要图片，推荐新建文件夹：

```text
src/content/blog/my-post/
  index.mdx
  cover.png
```

然后在文章里使用：

```md
![图片说明](./cover.png)
```
