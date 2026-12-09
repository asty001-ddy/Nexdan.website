# NEXDAN performance pass (perf agent, 30 Nov – 1 Dec 2026)

## Results

Lighthouse 12.8.2, mobile preset (simulated Moto G Power, slow 4G), Chromium 1243. Pages were served by a local server that applies the `netlify.toml` headers (CSP included) and gzip, like Netlify.

- **Before:** today's content with every perf change reverted (fontsource CSS, `boot.js`, the old logos and headers).
- **After:** the current tree.

Both columns use the same copy and components, so the difference is the perf work only. Each figure is the median of 3 runs. Times are in milliseconds. Scores are Performance / Accessibility / Best practices / SEO.

| Page | Before scores | After scores | LCP before → after | FCP before → after | TBT before → after | CLS before → after | Bytes before → after |
|---|---|---|---|---|---|---|---|
| `/` | 93/100/100/100 | **97**/100/100/100 | 2855 → 2509 | 2253 → 917 | 62 → 33 | 0.001 → 0 | 324 → 237 KB |
| `/en/` | 96/100/100/100 | **99**/100/100/100 | 2367 → **1876** | 1805 → 1201 | 43 → 54 | 0 → 0 | 232 → 148 KB |
| `/claims/` | 91/100/100/100 | **96**/100/100/100 | 3049 → 2629 | 2405 → 1353 | 28 → 73 | 0.001 → 0 | 335 → 281 KB |
| `/en/claims/` | 97/100/100/100 | **99**/100/100/100 | 2328 → **1879** | 1803 → 1204 | 32 → 56 | 0.001 → 0 | 243 → 159 KB |
| `/ai-agents/receptionist/` | 93/100/100/100 | **97**/100/100/100 | 2778 → 2635 | 2252 → 1356 | 0 → 14 | **0.032 → 0** | 331 → 277 KB |
| `/en/ai-agents/receptionist/` | 97/100/100/100 | **99**/100/100/100 | 2328 → **1876** | 1803 → 1205 | 12 → 45 | 0 → 0 | 239 → 155 KB |
| `/guides/nphies-claim-rejections/` | 92/100/100/100 | **97**/100/100/100 | 2929 → 2628 | 2403 → 1202 | 56 → 13 | 0 → 0 | 332 → 278 KB |
| `/en/guides/nphies-claim-rejections/` | 95/100/100/100 | **99**/100/100/100 | 2479 → **1877** | 1954 → 1202 | 111 → 50 | 0 → 0 | 239 → 155 KB |
| `/contact/` | 92/100/100/100 | **98**/100/100/100 | 2858 → 2286 | 2255 → 904 | 69 → 0 | **0.038 → 0** | 314 → 226 KB |
| `/en/contact/` | 97/100/100/100 | **99**/100/100/100 | 2252 → **1802** | 1802 → 1202 | 32 → 27 | 0 → 0 | 222 → 138 KB |

### Targets

| Target | Status |
|---|---|
| Performance ≥ 95 on all 10 pages | **Met.** Range is 96–99. |
| Accessibility, Best practices, SEO at 100 | **Met** on all 10 pages. |
| CLS 0 | **Met** on all 10 pages. Before, the Arabic receptionist page was 0.032 and Arabic contact was 0.038. |
| TBT < 100 ms | **Met.** Every page is between 0 and 73 ms. |
| LCP < 2.0 s | **Met on English** (1.80–1.88 s). **Not met on Arabic** (2.29–2.64 s). The cause and the options are under "Left open". |
| No render-blocking requests | **Met.** There are none: the CSS is inline, `boot.js` is gone and `site.js` is `defer`. |
| No third-party requests | **Met.** 770 requests across every page at 390 and 1280 were all same-origin. |
| Zero CSP console errors | **Met.** Every page was checked (30 pages and 404) at 390 and 1280 under the production CSP, with the page scrolled through and every `<details>` opened. There were no console errors, CSP violations or failed requests. |

Across runs, TBT varies by roughly ±40 ms. Every run stayed under 100 ms.

## What changed and why

### 1. Fonts

These files are new: `src/styles/fonts.css`, `src/assets/fonts/*` and `scripts/subset-fonts.py`. `Base.astro` changed only in its font imports and preloads.

**Faces we no longer ship.** The fontsource CSS added faces nobody uses:
- Cyrillic-ext was inlined as **base64 into every page** (about 11 KB, poorly compressible).
- Latin-ext and Vietnamese faces.
- A `.woff` fallback for every face.

The site now declares only Arabic and Latin, in woff2 only. Only the 400, 500 and 600 weights are imported, and each downloads only when text uses it.

**Arabic subsetting.** The Arabic files are cut to the core Arabic block (U+0600–06FF) plus joiners and a few ligatures. Urdu, Persian, Arabic Extended and presentation-form code points are gone. Shaping and hinting are kept.

| Face | Before | After |
|---|---|---|
| Plex Arabic 400 | 42.8 KB | 31.3 KB |
| Plex Arabic 500 | 45.3 KB | 33.2 KB |
| Plex Arabic 600 | 45.7 KB | 33.6 KB |
| Alexandria Arabic | 31.3 KB | 28.8 KB |

Full-page renders of six Arabic pages with the subsets and with the fontsource originals are **pixel-identical**.

**Label fonts for English pages.** English pages show Arabic only in the language switch ("ع" in the header, "العربية" in the footer). That used to pull in about 60 KB of full Arabic faces. Two label subsets now cover those words:
- `NX Label Display`: 5.8 KB
- `NX Label`: 4.0 KB

They render pixel-identical to the full faces. **If the switch label text changes**, update `LABEL_TEXT` in the script and re-run it.

**Font bytes per page:**

| Page | Before | After |
|---|---|---|
| Arabic home | 255 KB in 8 files | 184 KB in 7 files |
| English home | 165 KB in 6 files | 97 KB in 5 files |

**Preloads.** Arabic text takes its spaces, digits and «» from the Latin faces through unicode-range. So when the Latin files arrived late, the Arabic hero re-wrapped: that was the whole of the old CLS.

| Pages | Preloaded faces |
|---|---|
| Arabic | Alexandria Arabic and Latin; Plex Arabic and Latin, weights 400 and 500 |
| English | Alexandria Latin; Plex Latin 400 and 500 |

**Fallback metrics.** `font-display: swap` is kept. The preloads were enough to bring CLS to 0, so size-adjust/ascent-override fallbacks were not needed.

That 0 is measured in this test environment. On a slow real connection a swap can still re-wrap text. Metric-matched Arabic fallbacks would need the metrics of each platform's Arabic system font, and Segoe UI, SF Arabic and Geeza Pro are not available here. I left them out rather than guess.

**Re-running the subsets.** `pip install fonttools brotli`, then `python3 scripts/subset-fonts.py`. Output is deterministic.

### 2. `boot.js` removed, with the same behaviour

`boot.js` was a render-blocking script that added `html.live-ready` so visuals did not flash their end state. That gate is now CSS. Each visual's start frame sits inside:

```css
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) { … }
```

This is in place from the first paint, and there is no script and no inline code. It applies to `ClaimAudit`, `ClaimJourney`, `CallTranscript`, `DocDraft`, `ReminderTimeline`, `EinvoiceFlow`, `FlagStack` and `NetworkMap`. The CRO agent's new `HomeConsole` and `MoatStack` already follow the pattern.

**How each case behaves:**

| Situation | Result |
|---|---|
| JS disabled | The finished state shows. |
| Reduced motion | The finished state shows. |
| Browser without the `scripting` media feature (Safari < 17) | The finished state shows. |
| `site.js` fails to load | Visuals stay at frame 0. This was already true with `boot.js`. |

**Checks:**
- Computed styles of every node inside `[data-live]` were compared on 8 pages, with motion and with reduced motion: **0 differences** from the `boot.js` version.
- Every visual and digit roll still plays on scroll.

**Hash-based CSP (discussion only, not done).** The other way to keep a pre-paint script would be an inline script whitelisted by a `'sha256-…'` source in `script-src`. That costs no request, but every edit to the script needs a CSP update in `netlify.toml`. The CSS gate makes it unnecessary.

**Follow-up for the orchestrator.** The Motion line in `CLAUDE.md` still mentions `public/js/boot.js` marking `html.live-ready`. It should say that the start frames are gated by `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`. I did not edit `CLAUDE.md`. I updated the `README.md` file list.

### 3. Rendering work: `content-visibility`

This rule is in `global.css` (Layout section):

```css
main > .section:not(:first-child), .site-footer {
  content-visibility: auto;
  contain-intrinsic-size: auto 900px;
}
```

**Why.** The guide page spent about 370 ms of layout at 4× CPU before any interaction, mostly on off-screen text, and again on every font swap.

**Checks:**
- Full-page renders of all 30 pages, at 390 and 1280, with and without the rule: same page heights, with sub-pixel antialiasing differences only.
- No content overflows a contained section and gets clipped. The only boxes outside a section are already clipped or hidden: digit-roll strips, table scrollers, closed FAQ answers and the honeypot field.
- IntersectionObserver and the play-once visuals still fire.
- Lighthouse accessibility stays at 100. The content stays in the DOM and the accessibility tree, and find-in-page still reaches it.

### 4. CSS: `inlineStylesheets: 'always'` (kept)

I measured `'auto'` on the same build. It produced three shared external stylesheets:
- `Base` 28 KB
- `SVisual` 84 KB
- `PageView` 5 KB

That is about 22 KB gzipped in total, and all three block rendering. It was worse on every page:
- Arabic performance: 88–96 with `'auto'`, against 91–97 with `'always'`.
- English performance: 95–98 with `'auto'`, against 99.
- LCP: about 150–250 ms later with `'auto'`.

**Inline CSS per page is still 127 KB raw, about 20 KB gzipped.** The reason is that `SVisual.astro` and `PageView.astro` import every visual and section component, so every page carries the CSS of all of them. Lighthouse puts about 15 KB gzipped of it as unused per page. It reports 0 ms metric savings because the CSS is inline. See "Left open".

**HTML per page.** The base64 fonts are gone, so the HTML is about 8.5 KB smaller gzipped. For example, Arabic home went from 39.3 to 30.8 KB gzipped, and Arabic claims from 43.6 to 35.2 KB.

### 5. Images

**Header and footer logos.** These were re-encoded as 256-colour lossless WebP at the same size (246×80, used at 2× density). Composited on white and on ink, the mean difference is about 1/255.

| Logo | Before | After |
|---|---|---|
| `nexdan-logo-color-80.webp` | 12.7 KB | 5.1 KB |
| `nexdan-logo-white-80.webp` | 5.0 KB | 1.3 KB |
| `finova-logo.webp` | 6.8 KB | 3.9 KB |

The 541 px masters are unchanged. Organization schema uses them.

**Dune texture.** This is the home LCP image: a CSS background on the statement hero. `Hero.astro` (statement variant only) now emits:

```html
<link rel="preload" as="image" href="/textures/contours-ink.svg" fetchpriority="high">
```

That clears Lighthouse's LCP-discovery insight. The texture SVGs are 14 KB raw and 7 KB gzipped, and they are plain integer paths with nothing left to strip.

**Other images:**
- Every `<img>` already had `width` and `height`, and the footer logo is `loading="lazy"`.
- There are no other raster images on the pages.
- The OG images from the SEO agent are 1200×630 JPEGs of 50–67 KB. They are fine for crawlers, and visitors never download them.

### 6. `netlify.toml`

The SEO agent's `/*.txt` block is unchanged.

| Path | Cache-Control | Why |
|---|---|---|
| HTML | Netlify default: `max-age=0, must-revalidate` with ETag | Every visit revalidates, so a deploy goes live at once and pages never mix old and new assets. |
| `/_astro/*` (hashed fonts) | `public, max-age=31536000, immutable` | Hashed names never change content. |
| `/js/*` | `public, max-age=31536000, immutable` | `Base.astro` now loads `/js/site.js?v=<sha256 of the file>`, computed at build, so a changed `site.js` gets a new URL in fresh HTML. |
| `/brand/*`, `/textures/*`, `/favicon-*`, `/apple-touch-icon.png` | `public, max-age=604800, stale-while-revalidate=604800` | Fixed names: a file replaced in place reaches returning visitors within a week. |
| `/og/*` | `public, max-age=86400, stale-while-revalidate=604800` | Link-preview crawlers cache on their side anyway. |

**CSP changes:**
- `font-src` is now `'self'`. The `data:` source was removed because no font is inlined any more: `astro.config.mjs` sets `vite.build.assetsInlineLimit` so `.woff2` is never inlined, including the 4.0 KB label font.
- `img-src 'self' data:` stays, for the grain texture and the select chevron.
- `style-src 'unsafe-inline'` stays, because Astro inlines the CSS.
- `form-action 'self'` covers the Netlify Forms POST.

### 7. `site.js`

- No long tasks come from the script itself. It runs about 57 ms at 4× CPU on the guide page.
- The page's long tasks were layout, which item 3 addresses.
- IntersectionObserver work is already lazy: it observes, plays once, then unobserves.
- I removed the `live-ready` class toggle, which is no longer needed.
- I did not refactor the CRO agent's form code. It only binds listeners at load.

### 8. Files I touched

- `src/layouts/Base.astro` (fonts, preloads, `site.js` version; I removed the `boot.js` tag)
- `src/styles/fonts.css` (new)
- `src/assets/fonts/*` (new)
- `scripts/subset-fonts.py` (new)
- `src/styles/global.css` (`content-visibility` rule, motion comment)
- The visual components and `NetworkMap.astro` (start-frame gate)
- `src/components/ui/Hero.astro` (texture preload)
- `src/components/site/Header.astro` and `Footer.astro` (label font family on the switch links only)
- `public/js/site.js` (removed the `live-ready` line)
- `public/js/boot.js` (deleted)
- `public/brand/*-80.webp` and `finova-logo.webp`
- `astro.config.mjs` (comment and `vite.build.assetsInlineLimit`; the sitemap section is untouched)
- `netlify.toml` (caching blocks and `font-src`)
- `README.md` (file list)

## Left open

### Arabic LCP is 2.3–2.6 s, over the 2.0 s target

**Cause.** The LCP is the Alexandria h1, and Lighthouse's simulation counts every font file that finishes before it. An Arabic page needs both families, 3 Plex weights and both scripts, which is about 184 KB of fonts. English needs about 97 KB. The bytes come from the type system itself, not from waste.

**Options, measured:**
- **Unhinted fonts.** Run `python3 scripts/subset-fonts.py --unhinted`. This brings Plex down about 25% (for example, Arabic 400 from 31 to 23 KB). Measured on 5 Arabic pages: LCP 2.10–2.35 s and performance 98–99.
  - Text looks the same on phones and Macs.
  - On Windows at small sizes it can look slightly softer.
  - I did not apply it, because it is a rendering change.
- **Drop Plex 600 and set `strong` and the 600 labels to 500.** The design notes list this as an option. It saves about 54 KB (Arabic 600 plus Latin 600) on pages that use 600 above the fold. It is a design change, so it is the owner's call.
- **Combine both.** This is the only route I can see to under 2.0 s on Arabic in the simulation.

### Shared CSS on every page

About 15 KB gzipped of each page's inline CSS belongs to visuals that the page doesn't render.

**Fix:** stop `SVisual.astro` and `PageView.astro` importing every visual statically. For example:
- each view passes the one component it needs; or
- give each page a thin wrapper per visual.

This belongs to the design and CRO components. It needs about 30 page-level changes and a visual regression run, so I did not do it during parallel work.

### Real-device font swap

CLS is 0 here because the preloads land before first paint. On a slow real connection a swap can still re-wrap text. If field data (CrUX) shows CLS, the next step is metric-matched Arabic fallbacks, which need the metrics of each platform's system Arabic font.

### Other notes

- **`dom-size`** is flagged on claims and the guide: 71 reason codes in the HTML, kept on purpose for crawlers. `content-visibility` takes most of the cost.
- **`cache-insight`** still lists the texture and the logo because of their 1-week cache. That is deliberate: they have fixed names. Fingerprint them if a year-long cache is wanted.

## How to re-measure

The scripts are in the perf agent's scratchpad (`/tmp/claude-0/-home-claude/a5c78ab1-0436-559d-a464-376e03b43ac8/scratchpad/perf/`):

| Script | What it does |
|---|---|
| `serve.py <dir> <port> <netlify.toml>` | Netlify-like server: headers, gzip, pretty URLs, 404 |
| `lh.sh <port> <label> [runs]` | Lighthouse runs (override pages with `PAGES=`) |
| `summ.py` | Summarises the Lighthouse runs |
| `csp.cjs` | Console, CSP and third-party check |
| `frame0.cjs` | Start-frame equivalence |
| `live.cjs` | Checks that visuals play |
| `cvcheck.cjs` and `overflow.cjs` | `content-visibility` checks |

Builds used: `/tmp/build-perf` (after) and `/tmp/build-perf-base` (before, built from a reverted copy of the tree).
