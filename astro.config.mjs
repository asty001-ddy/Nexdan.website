// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Arabic is the default language (served at /), English lives under /en/.
export default defineConfig({
  site: 'https://nexdan.sa', // TODO: replace with the final domain
  // Inline the page CSS: one request fewer before first paint. Measured against 'auto' (three
  // shared external stylesheets) on 30 Nov 2026: 'always' had the better cold-load FCP/LCP on
  // every tested page (see nexdan-work/perf-notes.md).
  build: { inlineStylesheets: 'always' },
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
      // The style guide and thank-you pages are noindex, so they stay out of the sitemap.
      filter: (page) => !page.includes('/404') && !page.includes('/styleguide') && !page.includes('/contact/thanks'),
      // Add x-default (Arabic) so the sitemap agrees with the <link> tags.
      serialize(item) {
        const ar = item.links?.find((l) => l.lang === 'ar-SA');
        // Copy the array: the integration shares one links array between twin pages.
        if (ar) item.links = [...item.links.filter((l) => l.lang !== 'x-default'), { lang: 'x-default', url: ar.url }];
        return item;
      },
    }),
  ],
});
