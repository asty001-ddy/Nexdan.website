// Per-page social cards (1200×630 JPEG, under ~120 KB) for every indexable page in both languages.
// The cards are committed in public/og/ (the deploy build has no browser), so re-run this after
// changing a page's ogTitle in src/i18n:
//
//   npx astro build --outDir /tmp/build-og && node scripts/og-images.mjs /tmp/build-og
//
// It reads each built page's og:title, <html lang> and og:image path (Base.astro decides the
// path: /og/<lang>/<page>.jpg), renders the card with Playwright and writes it to public/og/.
// Brand: white ground, ink type (Alexandria), the colour logo, and a Najd-sand band with the
// dune contours, per nexdan-work/design-notes.md. No eyebrow labels, glows or gradients.
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// Playwright is not a project dependency: use a global install (require honours NODE_PATH),
// e.g. `npm i -g playwright && npx playwright install chromium`.
const { chromium } = createRequire(import.meta.url)('playwright');

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = resolve(process.argv[2] ?? join(repo, 'dist'));
const SITE = 'https://nexdan.sa';
const nm = (p) => pathToFileURL(join(repo, 'node_modules', p)).href;
const pub = (p) => pathToFileURL(join(repo, 'public', p)).href;

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (html, prop) => { const m = html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`)); return m ? decode(m[1]) : undefined; };

// One card per og:image path; skip noindex pages (they reuse the home card).
const cards = new Map();
for (const f of walk(buildDir).filter((x) => x.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  const img = meta(html, 'og:image');
  if (!img?.startsWith(SITE + '/og/')) continue;
  const lang = html.match(/<html[^>]+lang="([^"]+)"/)?.[1] ?? 'ar';
  cards.set(img.slice(SITE.length), { title: meta(html, 'og:title'), lang });
}

const tagline = { ar: 'ذكاء اصطناعي سعودي للمنشآت الصحية والأعمال', en: 'Saudi AI for healthcare providers and business' };
const template = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${nm('@fontsource-variable/alexandria/wght.css')}">
<link rel="stylesheet" href="${nm('@fontsource/ibm-plex-sans-arabic/400.css')}">
<link rel="stylesheet" href="${nm('@fontsource/ibm-plex-sans-arabic/500.css')}">
<style>
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; }
  body { background: #fff; color: #0C1B33; font-family: 'IBM Plex Sans Arabic', sans-serif; position: relative; overflow: hidden; }
  .card { position: absolute; inset: 0; display: grid; grid-template-rows: auto 1fr 148px; }
  .top { padding: 56px 72px 0; }
  .top img { height: 66px; display: block; }
  .mid { padding: 0 72px; display: flex; align-items: center; }
  h1 { font-family: 'Alexandria Variable', sans-serif; font-weight: 620; color: #0C1B33; max-width: 1000px; line-height: 1.18; letter-spacing: -0.015em; text-wrap: balance; }
  [dir=rtl] h1 { letter-spacing: 0; line-height: 1.42; font-weight: 600; }
  .band { position: relative; background: #F6F0E7; border-top: 1px solid #ECE2D2; display: flex; align-items: center; justify-content: space-between; gap: 32px; padding: 0 72px; }
  .band::before { content: ''; position: absolute; inset: 0; background: url('${pub('textures/contours-light.svg')}') center / cover no-repeat; opacity: 0.55; }
  .band > * { position: relative; }
  .tag { font-size: 27px; color: #4F5B73; font-weight: 500; }
  .dom { font-size: 27px; font-weight: 500; color: #0C1B33; display: flex; align-items: center; gap: 14px; direction: ltr; }
  .dom i { width: 12px; height: 12px; border-radius: 50%; background: #C49A46; display: block; }
</style></head><body><div class="card" id="card">
  <div class="top"><img src="${pub('brand/nexdan-logo-color.webp')}" alt=""></div>
  <div class="mid"><h1 id="t"></h1></div>
  <div class="band"><span class="tag" id="tag"></span><span class="dom"><i></i>nexdan.sa</span></div>
</div></body></html>`;

const tmp = join(tmpdir(), 'nexdan-og');
mkdirSync(tmp, { recursive: true });
const tplPath = join(tmp, 'card.html');
writeFileSync(tplPath, template);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(tplPath).href);
await page.evaluate(() => document.fonts.ready);
const results = [];
for (const [path, { title, lang }] of cards) {
  await page.evaluate(({ title, lang, tag }) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('tag').textContent = tag;
    const h = document.getElementById('t');
    h.textContent = title;
    // Largest size that fits in three lines inside the middle area.
    const box = h.parentElement;
    for (let size = 68; size >= 36; size -= 2) {
      h.style.fontSize = size + 'px';
      const lh = parseFloat(getComputedStyle(h).lineHeight);
      if (h.scrollHeight <= Math.min(box.clientHeight - 24, lh * 3 + 2)) break;
    }
  }, { title, lang, tag: tagline[lang.startsWith('ar') ? 'ar' : 'en'] });
  await page.evaluate(() => document.fonts.ready);
  const out = join(repo, 'public', path);
  mkdirSync(dirname(out), { recursive: true });
  let quality = 86;
  let buf;
  do { buf = await page.screenshot({ type: 'jpeg', quality }); quality -= 6; } while (buf.length > 120_000 && quality > 50);
  writeFileSync(out, buf);
  results.push(`${path}  ${(buf.length / 1024).toFixed(0)} KB  ${title}`);
}
await browser.close();
// Legacy fallback path used by older shares: the Arabic home card.
copyFileSync(join(repo, 'public/og/ar/home.jpg'), join(repo, 'public/og.jpg'));
console.log(results.join('\n'));
