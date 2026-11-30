// SEO check over a built site (no dependencies). Usage:
//   npx astro build --outDir /tmp/build-seo && node scripts/seo-check.mjs /tmp/build-seo
// Reports, per page: title, description, canonical, robots, hreflang, og:image, <html lang dir>,
// H1 count, heading outline jumps, images without alt, JSON-LD parse and @id references.
// Site-wide: broken internal links and #anchors, orphan pages, duplicate titles/descriptions,
// hreflang reciprocity, sitemap vs indexable pages, and the crawl files.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';
const SITE = (process.env.SITE_URL || 'https://nexdan.sa').trim().replace(/\/+$/, ''); // same default as astro.config.mjs
const out = [];
const problems = [];
const warn = (page, msg) => problems.push(`${page}: ${msg}`);

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(root);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const urlOf = (f) => '/' + relative(root, f).replace(/index\.html$/, '').replace(/\.html$/, '');

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
};
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (html) => decode(html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());

const pages = {};
for (const f of htmlFiles) {
  const url = urlOf(f);
  const html = readFileSync(f, 'utf8');
  const head = html.split('</head>')[0];
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const meta = (k) => { const t = metas.find((x) => attr(x, 'name') === k || attr(x, 'property') === k); return t ? decode(attr(t, 'content')) : undefined; };
  const links = [...head.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
  const body = html.slice(html.indexOf('<body'));
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const headings = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ level: +m[1], text: text(m[2]) }));
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const hrefs = [...body.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)].map((m) => decode(m[1]));
  const ld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  pages[url] = {
    url, f,
    title: text(head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    description: meta('description'),
    robots: meta('robots'),
    canonical: links.filter((l) => attr(l, 'rel') === 'canonical').map((l) => attr(l, 'href')),
    hreflang: Object.fromEntries(links.filter((l) => attr(l, 'rel') === 'alternate' && attr(l, 'hreflang')).map((l) => [attr(l, 'hreflang'), attr(l, 'href')])),
    ogImage: meta('og:image'), ogUrl: meta('og:url'), ogTitle: meta('og:title'), twImage: meta('twitter:image'),
    lang: attr(htmlTag, 'lang'), dir: attr(htmlTag, 'dir'),
    headings, imgs, hrefs, ids, ld,
  };
}

const noindex = (p) => /noindex/.test(p.robots ?? '');
const indexable = Object.values(pages).filter((p) => !noindex(p));
const toLocal = (h) => h.startsWith(SITE) ? h.slice(SITE.length) || '/' : h;
const exists = (path) => {
  const clean = path.split('#')[0].split('?')[0];
  if (pages[clean]) return true;
  const p = join(root, clean);
  return existsSync(p) && statSync(p).isFile();
};

// Per-page checks
for (const p of Object.values(pages)) {
  const ni = noindex(p);
  if (!p.title) warn(p.url, 'no <title>');
  if (!p.description) warn(p.url, 'no meta description');
  if (!ni) {
    if (p.title.length > 65) warn(p.url, `title ${p.title.length} chars`);
    if (p.description && (p.description.length < 100 || p.description.length > 165)) warn(p.url, `description ${p.description.length} chars`);
    if (p.canonical.length !== 1) warn(p.url, `${p.canonical.length} canonical tags`);
    else if (p.canonical[0] !== SITE + p.url) warn(p.url, `canonical ${p.canonical[0]} is not self`);
    if (p.ogUrl && p.canonical[0] && p.ogUrl !== p.canonical[0]) warn(p.url, 'og:url differs from canonical');
    if (!p.ld.length) warn(p.url, 'no JSON-LD');
  }
  if (!p.lang || !p.dir) warn(p.url, '<html> lacks lang or dir');
  if ((p.lang?.startsWith('ar') && p.dir !== 'rtl') || (p.lang?.startsWith('en') && p.dir !== 'ltr')) warn(p.url, `lang ${p.lang} with dir ${p.dir}`);
  const h1 = p.headings.filter((h) => h.level === 1).length;
  // The style guide is an internal, noindex specimen page that shows every heading style.
  if (h1 !== 1 && p.url !== '/styleguide/') warn(p.url, `${h1} <h1>`);
  p.headings.reduce((prev, h) => { if (h.level > prev + 1) warn(p.url, `heading jumps h${prev}→h${h.level} at "${h.text.slice(0, 50)}"`); return h.level; }, 0);
  for (const img of p.imgs) if (attr(img, 'alt') === undefined) warn(p.url, `img without alt: ${attr(img, 'src')}`);
  if (p.ogImage) { const l = toLocal(p.ogImage); if (!exists(l)) warn(p.url, `og:image missing: ${p.ogImage}`); }
  else if (!ni) warn(p.url, 'no og:image');
  // JSON-LD
  for (const block of p.ld) {
    let data;
    try { data = JSON.parse(block); } catch (e) { warn(p.url, `JSON-LD does not parse: ${e.message}`); continue; }
    const graph = data['@graph'] ?? [data];
    const defined = new Set(graph.map((n) => n['@id']).filter(Boolean));
    const refs = [];
    const visit = (v, top) => {
      if (Array.isArray(v)) return v.forEach((x) => visit(x));
      if (v && typeof v === 'object') {
        if (!top && v['@id'] && Object.keys(v).length === 1) refs.push(v['@id']);
        if (!top && v['@id'] && Object.keys(v).length > 1) defined.add(v['@id']);
        for (const [k, x] of Object.entries(v)) if (k !== '@id') visit(x);
      }
    };
    graph.forEach((n) => visit(n, true));
    for (const r of refs) if (!defined.has(r)) warn(p.url, `JSON-LD @id reference not defined on the page: ${r}`);
    const types = graph.map((n) => [].concat(n['@type']).join('+'));
    p.types = types;
    for (const bad of ['AggregateRating', 'Review', 'HowTo']) if (block.includes(`"${bad}"`)) warn(p.url, `JSON-LD contains ${bad}`);
  }
}

// Links, anchors, orphans
const inbound = Object.fromEntries(Object.keys(pages).map((u) => [u, new Set()]));
const broken = [];
for (const p of Object.values(pages)) {
  for (const raw of p.hrefs) {
    if (/^(mailto:|tel:|javascript:)/.test(raw)) continue;
    if (/^https?:/.test(raw) && !raw.startsWith(SITE)) continue;
    let h = toLocal(raw);
    if (h.startsWith('#')) { if (h.length > 1 && !p.ids.has(h.slice(1))) broken.push(`${p.url} → ${raw} (no such id)`); continue; }
    if (!h.startsWith('/')) h = new URL(h, SITE + p.url).pathname;
    const [path, hash] = h.split('#');
    if (!exists(path)) { broken.push(`${p.url} → ${raw}`); continue; }
    if (pages[path]) {
      if (path !== p.url) inbound[path].add(p.url);
      if (hash && !pages[path].ids.has(decodeURIComponent(hash))) broken.push(`${p.url} → ${raw} (no such id)`);
    }
  }
}
const orphans = indexable.filter((p) => p.url !== '/' && inbound[p.url].size === 0).map((p) => p.url);

// Duplicates
const dup = (key) => {
  const m = {};
  for (const p of indexable) (m[p[key]] ??= []).push(p.url);
  return Object.entries(m).filter(([, v]) => v.length > 1);
};

// Hreflang reciprocity
for (const p of indexable) {
  const hl = p.hreflang;
  if (!Object.keys(hl).length) { warn(p.url, 'no hreflang'); continue; }
  if (!Object.values(hl).includes(SITE + p.url)) warn(p.url, 'hreflang set has no self-reference');
  for (const [code, href] of Object.entries(hl)) {
    const target = pages[toLocal(href)];
    if (!target) { warn(p.url, `hreflang ${code} → missing page ${href}`); continue; }
    if (noindex(target)) warn(p.url, `hreflang ${code} → noindex page`);
    if (!Object.values(target.hreflang).includes(SITE + p.url)) warn(p.url, `hreflang ${code} → ${href} does not link back`);
  }
}

// Sitemap
const smFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
const smXml = smFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
const smUrls = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toLocal(m[1]));
const smSet = new Set(smUrls);
const notInSitemap = indexable.map((p) => p.url).filter((u) => !smSet.has(u));
const sitemapNoindex = smUrls.filter((u) => pages[u] && noindex(pages[u]));
const sitemapMissing = smUrls.filter((u) => !pages[u]);
const smAlternates = (smXml.match(/xhtml:link/g) ?? []).length;

// Crawl files
const crawl = {};
for (const f of ['robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml']) crawl[f] = existsSync(join(root, f));
const robots = crawl['robots.txt'] ? readFileSync(join(root, 'robots.txt'), 'utf8') : '';
if (!robots.split('\n').some((l) => l.trim() === `Sitemap: ${SITE}/sitemap-index.xml`)) problems.push(`robots.txt: no Sitemap line for ${SITE}/sitemap-index.xml`);
if (/Disallow:\s*\/\s*$/m.test(robots)) problems.push('robots.txt: contains Disallow: /');
if (crawl['llms.txt']) {
  const llms = readFileSync(join(root, 'llms.txt'), 'utf8');
  for (const u of [...llms.matchAll(/\]\((https:\/\/nexdan\.sa[^)]*)\)/g)].map((m) => toLocal(m[1]))) if (!exists(u)) problems.push(`llms.txt links to missing ${u}`);
}

// Report
const pad = (s, n) => (s + ' '.repeat(n)).slice(0, n);
out.push(`Pages: ${Object.keys(pages).length} HTML, ${indexable.length} indexable, sitemap ${smUrls.length} URLs with ${smAlternates} alternate links`);
out.push(`Crawl files: ${Object.entries(crawl).map(([k, v]) => `${k} ${v ? 'yes' : 'NO'}`).join(', ')}`);
out.push('');
out.push('Per page: url | h1 | headings | imgs | schema types');
for (const p of Object.values(pages).sort((a, b) => a.url.localeCompare(b.url))) {
  out.push(`${pad(p.url, 44)} ${noindex(p) ? 'noindex ' : ''}h1=${p.headings.filter((h) => h.level === 1).length} h2=${p.headings.filter((h) => h.level === 2).length} h3=${p.headings.filter((h) => h.level === 3).length} img=${p.imgs.length} | ${(p.types ?? []).join(', ')}`);
}
out.push('');
out.push(`Broken internal links/anchors: ${broken.length}`); broken.forEach((b) => out.push('  ' + b));
out.push(`Orphan indexable pages (no inbound link from another page): ${orphans.length ? orphans.join(', ') : 'none'}`);
out.push(`Duplicate titles: ${dup('title').length ? JSON.stringify(dup('title')) : 'none'}`);
out.push(`Duplicate descriptions: ${dup('description').length ? JSON.stringify(dup('description')) : 'none'}`);
out.push(`Indexable pages missing from sitemap: ${notInSitemap.length ? notInSitemap.join(', ') : 'none'}`);
out.push(`Noindex pages in sitemap: ${sitemapNoindex.length ? sitemapNoindex.join(', ') : 'none'}`);
out.push(`Sitemap URLs with no page: ${sitemapMissing.length ? sitemapMissing.join(', ') : 'none'}`);
out.push(`Other problems: ${problems.length}`); problems.forEach((x) => out.push('  ' + x));
if (process.argv.includes('--outline')) {
  out.push('', 'Heading outlines:');
  for (const p of Object.values(pages).sort((a, b) => a.url.localeCompare(b.url))) {
    out.push(`${p.url}  [${p.title}]`);
    p.headings.forEach((h) => out.push(`${'  '.repeat(h.level)}h${h.level} ${h.text}`));
  }
}
console.log(out.join('\n'));
process.exitCode = broken.length || problems.length ? 1 : 0;
