// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { thinFounderPaths } from './src/lib/founders.ts';

// The public origin used for canonicals, hreflang, og:url, JSON-LD @ids, the sitemap, robots.txt
// and llms.txt. Defaults to the production domain. Set SITE_URL in the Netlify UI (or the shell)
// only to switch domains without a code change, e.g. SITE_URL=https://www.nexdan.sa.
// Do NOT point it at Netlify's own `URL` variable: before the domain is connected that is the
// netlify.app address, and canonicals must always name the real domain.
const SITE = (process.env.SITE_URL || 'https://nexdan.sa').trim().replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+$/i.test(SITE)) throw new Error(`SITE_URL must be an https origin without a path, got "${SITE}"`);

// Arabic is the default language (served at /), English lives under /en/.
export default defineConfig({
  site: SITE,
  // One URL per page: every page is a folder (claims/index.html) served at /claims/. Netlify
  // 301s /claims to /claims/ on its own, and every internal link, canonical and sitemap entry
  // already ends in a slash. 'always' makes `astro dev` flag a link without one.
  trailingSlash: 'always',
  // Inline the page CSS: one request fewer before first paint. Measured against 'auto' (three
  // shared external stylesheets) on 30 Nov 2026: 'always' had the better cold-load FCP/LCP on
  // every tested page (see nexdan-work/perf-notes.md).
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: {
    build: {
      // Never inline fonts as base64 into the page CSS (it would ship on every page, uncached, and
      // need data: in the CSP's font-src). Other small assets keep Vite's default 4 KB rule.
      assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    },
  },
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Lists both languages with hreflang alternates matching the <link> tags in Base.astro
    // (ar-SA, en, x-default → Arabic; research section C).
    sitemap({
      i18n: { defaultLocale: 'ar', locales: { ar: 'ar-SA', en: 'en' } },
      // The style guide and thank-you pages are noindex, so they stay out of the sitemap; so do
      // founder pages whose bio is not filled yet (src/lib/founders.ts; they are noindex too).
      filter: (page) => !page.includes('/404') && !page.includes('/styleguide') && !page.includes('/contact/thanks')
        && !thinFounderPaths().some((p) => new URL(page).pathname === p),
      // Add x-default (Arabic) so the sitemap agrees with the <link> tags.
      serialize(item) {
        const ar = item.links?.find((l) => l.lang === 'ar-SA');
        // Copy the array: the integration shares one links array between twin pages.
        if (ar) item.links = [...(item.links ?? []).filter((l) => l.lang !== 'x-default'), { lang: 'x-default', url: ar.url }];
        return item;
      },
    }),
  ],
});
