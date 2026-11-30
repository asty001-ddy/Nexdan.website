// /robots.txt, generated so the Sitemap line follows siteUrl (https://nexdan.sa, a placeholder
// until the final domain is confirmed; change it in src/i18n/site.ts and astro.config.mjs).
//
// Policy (research.md section C, ai-seo skill): one `User-agent: *` rule that allows everything.
// It already covers search engines (Googlebot, Bingbot, YandexBot, Applebot) and AI search and
// citation crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot,
// Claude-User, Google-Extended, Applebot-Extended, Bytespider, CCBot...). Do not add a named
// allowlist: naming some bots silently drops the ones not named. To opt out of model training
// later, add a Disallow block for that crawler only (e.g. GPTBot, ClaudeBot, CCBot) and keep the
// search and user-fetch crawlers allowed, so the site can still be cited.
// Noindex pages (thanks, style guide, 404) stay crawlable so engines can see their noindex tag.
import type { APIRoute } from 'astro';
import { siteUrl } from '../i18n/site';

export const GET: APIRoute = () => {
  const body = [
    '# NEXDAN (نيكسدان). Search engines and AI assistants may crawl the whole site.',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', siteUrl).href}`,
    '',
    `# A summary for AI assistants: ${new URL('/llms.txt', siteUrl).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
