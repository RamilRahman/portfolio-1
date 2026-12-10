# Ramil Rahman portfolio

Next.js (App Router), React and TypeScript. Content will live in this repository and be edited through Pages CMS. See `docs/` for the development plan decisions and the edit-requests log.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
```

## Status

Milestone 1 (foundation) is complete: tokens, self-hosted fonts, header, footer, theme and colour-grade controls, ambient background, fade page transition, placeholder routes, 404 page and favicon.
Milestone 2 (content and pages) is complete: zod-validated content in `content/`, all pages, Netlify Forms contact form, `.pages.yml`, sitemap, robots and `llms.txt`.
Milestone 3 (interactions) is complete: hero dot grid, scroll reveals, sticky horizontal project track, Work and Writing filters, Work Grid/Index views.
Next: responsive validation on real devices, then deploy to Netlify and connect the ramil.in domain.

## Structure

- `app/` routes, layout, fonts
- `components/` header, footer, ambient background, theme controls
- `styles/` tokens, base and chrome CSS ported from the approved prototype
- `content/` settings, projects, articles and experience (edited through Pages CMS)
- `lib/content.ts` loaders and zod schemas; drafts are never rendered, linked or put in the sitemap
- `docs/EDIT-REQUESTS.md` log of every requested change

## Notes

- Fonts are self-hosted from `app/fonts` through `next/font/local`, so no request goes to Google at runtime.
- TypeScript is pinned to version 5 because Next.js 15 does not support TypeScript 7.
- The `@` import alias is set in both `tsconfig.json` and `next.config.mjs`.
