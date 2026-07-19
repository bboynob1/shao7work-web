# SQ.work

This is an Astro-based personal website for portfolio projects, notes, documentation, and blog posts.

## Site

- Website: https://www.shao7.work
- GitHub: https://github.com/bboynob1
- Email: 992383398@qq.com

## Stack

- Astro
- TypeScript
- Sass
- MD / MDX

## Development

```bash
pnpm install
pnpm dev
```

Common commands:

| Command | Description |
| :-- | :-- |
| `pnpm dev` | Start local development server |
| `pnpm build` | Run checks and build the static site |
| `pnpm preview` | Preview production build locally |

## Content

| Content | Location |
| :-- | :-- |
| Site config, navigation, SEO, social links | `src/data/content.ts` |
| Home cards | `src/data/home.json` |
| Project list | `src/data/project.ts` |
| About page | `src/pages/about.astro` |
| Blog posts | `src/content/blog/` |
| Project detail pages | `src/pages/detail/` |

See `WEBSITE_CUSTOMIZATION_GUIDE.md` for the customization guide.
