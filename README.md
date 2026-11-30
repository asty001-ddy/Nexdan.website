# NEXDAN website

Company website for **NEXDAN — Next Digital Advancement Network** (نيكسدان), built by Finova Solutions for its Saudi partners.

The site is bilingual. Arabic is the default language and is served right to left at `/`. English is served at `/en/`.

## Tech stack

- [Astro](https://astro.build) 7, static output
- Fonts: Alexandria (headings) and IBM Plex Sans Arabic (body), both with matching Arabic and Latin, self-hosted through Fontsource (OFL)
- Hero map: Saudi Arabia from Natural Earth 1:50m (public domain), in `src/components/sa-map.ts`
- No client-side framework; plain CSS with brand tokens in `src/styles/global.css`

## Getting started

Requires Node.js 22.23.4 or later.

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
  i18n/site.ts             Shared copy (nav, footer, form, labels) and offer terms, Arabic and English
  i18n/pages/*.ts          One file per page: { ar, en } with meta, h1 and ordered sections
  i18n/types.ts            Shapes for every section kind and visual
  i18n/routes.ts           Every page's Arabic and English path
  views/*.astro            One view per page: hero variant and per-section layout
  components/PageView.astro    Maps each section kind to its component
  components/sections/     Section components (problem, mechanism, features, stats, prose, faq...)
  components/visuals/      Product visuals (claims audit, journey, transcript, draft, timeline, calculator...)
  components/ui/           Design-system primitives (Hero, Button, Card, Bento, Stat, Faq, form fields...)
  components/site/         Header and Footer
  layouts/Base.astro       <html> shell: lang/dir, SEO tags, hreflang, JSON-LD, fonts, site.js
  pages/                   Thin route files (Arabic at /, English under /en/), 404, styleguide
  styles/global.css        Design tokens and shared styles
public/                    Static files: brand/, textures/, js/boot.js, js/site.js, favicons, og.jpg, robots.txt
```

## Editing content

Change text in `src/i18n/pages/<page>.ts` or `src/i18n/site.ts`. Every key exists in both `ar` and `en`; update both together so the two languages stay in step. Offer numbers (free review sample, turnaround, pilot length) live in `terms` in `site.ts`.

## Brand

White ground, deep ink from the logo navy, an oasis green accent, Najd sand for warm surfaces and the logo gold for small marks only. Headings in Alexandria, body in IBM Plex Sans Arabic. Every token and component is shown at `/styleguide/`; the reasoning is in the design notes kept with the project handoff. Use CSS logical properties (`margin-inline`, `padding-inline-start`, `border-inline-start`) rather than left/right, so layouts flip correctly between Arabic and English.

## Plans

- [30-day SEO plan](docs/seo-30-day-plan.md): Jeddah first, then Riyadh and the whole Kingdom; Arabic first.

## Open items

- Final domain (`site` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`)
- Official logo files (SVG) to replace the redrawn mark in `src/components/Logo.astro` and the favicon
- Confirmed contact email (placeholder `info@nexdan.sa`, `contactEmail` in `src/i18n/site.ts`)
- Social profile links and office address for the structured data in `Base.astro`

## Deployment

The build output in `dist/` is a static site and can be hosted on Netlify, Vercel, Cloudflare Pages or GitHub Pages.

## Ownership

© NEXDAN. All rights reserved. Developed by Finova Solutions (Private) Limited.
