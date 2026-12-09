# NEXDAN design system: phase A notes (design agent)

The style guide is at `/styleguide/` (noindex and kept out of the sitemap). It shows every component twice: an English block (`#sg-en`, LTR) and an Arabic block (`#sg-ar`, RTL). Placeholder data lives in `src/components/styleguide/samples.ts`. Use it as a reference for each component's data shape.

Build used for checks: `npx astro build --outDir /tmp/build-design`. The `--outDir` flag works.

## Direction: "noon in the Kingdom"

The ground is white and calm. Deep ink comes from the logo navy. The one living accent is an oasis green. Najd sand is the warm neutral. The logo gold appears only as small marks. Depth comes from layered surfaces: a product screen floats on a sand "stage" over wind-shaped dune contours. There are no glows, gradients-as-decoration or orbs.

This deliberately avoids Finova's look: no navy-to-cyan, no cyan/magenta, no glow orbs, no dark page. It also avoids the generic AI looks: no cream with terracotta, no near-black with neon, no violet.

The one memorable thing on each page should be a product visual on a stage, or the Saudi map. Everything around it stays quiet.

## Palette

| Name | Token | Hex | Role and reasoning |
|---|---|---|---|
| Paper | `--paper` | #FFFFFF | Page ground everywhere (owner: white, premium, calm). |
| Limestone | `--limestone` | #F5F6F3 | Cool light section ("mist"). A slightly green-grey stone, so it sits with the oasis accent and is not a blue-grey SaaS tint. |
| Limestone 2 | `--limestone-2` | #ECEEE9 | Wells on limestone. |
| Najd sand | `--sand` | #F6F0E7 | Warm sections, the stage behind product screens, the CTA band, the calculator result. The Saudi landscape cue. Use sparingly so the site never reads as cream. |
| Sand 2 | `--sand-2` | #ECE2D2 | Lines and wells on sand. |
| Ink | `--ink` | #0C1B33 | Text and the primary button. Lifted from the logo navy (#011535), so the logo and the type are one family. |
| Ink 2 | `--ink-2` | #1B2C4B | Primary hover. |
| Slate | `--slate` | #4F5B73 | Secondary text: 6.6:1 on paper, 5.9:1 on sand. |
| Slate 2 | `--slate-2` | #6B768B | Captions on paper only (4.6:1). Not on #FBFBFA or tints. |
| Line / Line 2 | `--line` / `--line-2` | #E3E6EA / #C9CFD8 | Hairlines / control borders. |
| Oasis | `--oasis` | #1E6B5C | The accent: state ("passed"), data, focus ring, icons in tiles (6.0:1 on paper). A palm-and-water green, desaturated and darker than flag green (#006C35), so it never reads as the flag. |
| Oasis deep / tint / bright | `--oasis-deep` / `--oasis-tint` / `--oasis-bright` | #154E43 / #E5F0EC / #6FC2AD | Text on tints / accent wash / accent on the ink band. |
| Logo gold | `--gold` | #C49A46 | Marks only: map hubs, the key node ring in the claim journey, the dot in the "Illustrative example" tag. Never body text on light. |
| Gold text / on ink | `--gold-text` / `--gold-on-ink` | #8A6416 / #E2BD6E | If gold must be text on light (5.4:1); the focus ring on ink. |
| Night | `--night` | #0A1628 | The one dark band per page, at most. |
| Night 2 / line / fog | `--night-2` / `--night-line` / `--fog` | #12223B / #24365A / #AAB5C8 | Surface, lines and secondary text on night (fog is 8.4:1). |
| Warn / tint | `--warn` / `--warn-tint` | #9A5B07 / #FBF0DC | Status. |
| Fail / tint | `--fail` / `--fail-tint` | #B0281F / #FCEBE8 | Status. Used only for flags in product visuals. |

**Semantic tokens** (`--bg`, `--fg`, `--fg-muted`, `--fg-faint`, `--rule`, `--surface`, `--surface-2`, `--accent`, `--link`, `--btn-bg`, `--btn-fg`, `--focus`, `--texture`) are re-pointed by each `.tone-*` class. Components therefore adapt to white, mist, sand and ink grounds without variants. Phase B should style with the semantic tokens, not the raw palette.

The old tokens (`--night`, `--navy-raised`, `--mist`, `--white` and so on) remain only as a "Legacy" alias block at the bottom of the `:root` and in `global.css` so the old home builds. **Delete the legacy block in phase B** once `Home.astro`, `Moat`, `Products`, `Solutions`, `Ambition` and `About` are retired.

## Type system

- **Display:** Alexandria Variable (OFL, Mohamed Gaber; `@fontsource-variable/alexandria`). It has matched Arabic and Latin and a contemporary geometric, Kufi-influenced character. Its wide Latin caps echo the logo's "NEXDAN" letterforms. In the Arabic specimens it reads Saudi-contemporary (wayfinding and Vision 2030 signage feel) without being calligraphic kitsch. I compared it against Readex Pro, Noto Kufi Arabic, Kufam, Reem Kufi and Plex 600 in rendered specimens.
- **Body and UI:** IBM Plex Sans Arabic 400/500/600 (kept from before).
- **Weights:**
  - Display and H1 are 600.
  - H2 to H4 are 500 (Charles Liu: 600 is rare).
  - Body is 400; UI is 500.
  - No light weights.
- **Scale** (major third, 17px body; Arabic body is 18px because Arabic reads smaller):
  - `--fs-xs` 13
  - `--fs-sm` 15
  - `--fs-base` 17
  - `--fs-lead` 18 to 21
  - `--fs-h4` 19
  - `--fs-h3` 21 to 25
  - `--fs-h2` 30 to 46
  - `--fs-h1` 36 to 64
  - `--fs-display` 40 to 88
- **Arabic:**
  - Letter-spacing is always 0.
  - Line height is 1.38 to 1.5 on headings and 1.85 on body.
  - There is no italic and no uppercase anywhere.
- **Numbers:** Western digits in both languages (`Intl.NumberFormat('en-US')`) and `tabular-nums` in figures. IDs and phone numbers carry `dir="ltr"`.
- **Font weight on the wire:**
  - Alexandria is one variable file per script (32 KB Arabic, 32 KB Latin).
  - Plex is about 44 KB per weight for Arabic.
  - Unicode-range means a page downloads only the scripts it uses.
- **Preloads** (`Base.astro`): Arabic pages preload `alexandria-arabic-wght` and `plex-arabic-400`. English pages preload `alexandria-latin-wght` and `plex-latin-400`.
- **Option for perf:** drop Plex 600 and set `strong` to 500.

## Spacing, radii, elevation

- **Space:** 4px base, `--s-1` (4) to `--s-10` (128). `--section` is 72 to 136. `--max` is 1240 and `--narrow` is 760. `--gutter` is 16 to 40 (16 at phone width).
- **Radii are a hierarchy**, with the outer radius larger than the inner one:
  - `--r-xs` 6: tags and chips
  - `--r-sm` 10: buttons and inputs
  - `--r-md` 14: cards
  - `--r-lg` 20: panels and screens
  - `--r-xl` 28: stages and the CTA band
  - `--r-pill`: choice chips and map chips only
- **Elevation:** layered and ink-tinted, never a coloured glow.
  - `--sh-1`: clickable cards at rest, controls
  - `--sh-2`: hover on clickable cards, floating chips, nodes
  - `--sh-3`: product screens (they float)
  - `--sh-pop`: dropdown
- Static cards have no shadow. They use a hairline (`inset 0 0 0 1px var(--rule)`) or a tone step.

## Background variants

Use the `<Section tone texture>` props, or the classes `tone-*` plus `tex tex-*`.

| Variant | What | When |
|---|---|---|
| `tone="white"` | Paper | Default |
| `tone="mist"` | Limestone | Alternate sections, forms, tables |
| `tone="sand"` | Najd sand | Statistics, warm "proof" moments; at most 1 or 2 per page |
| `tone="ink"` | Night, with white buttons and a gold focus ring | **At most one band per page** (or the ink CTA band) |
| `texture: grid` | 56px survey grid that fades out from the top inline-end corner | Inner-page heroes, technical sections |
| `texture: dunes` | Wind-shaped dune contour lines (`public/textures/contours-ink.svg` / `-light.svg`, generated for NEXDAN from a warped sine field) | Statement hero, sand sections, CTA band |
| `texture: grain` | Ink noise at 5% | Large flat fields, the ink band |
| `texture: light` | One very soft warm "noon light" from the top and a faint oasis light low down (it mirrors in RTL) | The split hero |

**Rule** (Charles Liu's "22 backgrounds"): one texture per section, except ink + grain. Never stack grid + dunes. `.stage` (and `.stage-mist`) is the layered slab that goes behind a product screen. It is a sand slab with dunes masked toward one corner. Everything turns off under `prefers-reduced-transparency`.

## Components (src/components/ui/)

All take plain props and no copy is hard-coded. Shell strings ("Illustrative example", "Source", form labels) come from `src/i18n/shell.ts`.

| Component | Props | Notes |
|---|---|---|
| `Button.astro` | `href?`, `variant: primary \| secondary \| quiet`, `size: sm \| md \| lg`, `arrow?`, `type?` | One primary per view. 0.97 press scale; hover only on fine pointers; the arrow mirrors in RTL (`:dir(rtl)`). |
| `Section.astro` | `tone`, `texture[]`, `width: wide \| narrow \| full`, `pad: default \| tight \| none`, `id`, `title?`, `lead?`, `level`, `align`, `label?`; slot `head` | The heading id is `${id}-title`, which feeds `aria-labelledby`. |
| `Hero.astro` | `variant: split \| statement \| compact`, `lang`, `title`, `lead?`, `primary?`, `secondary?`, `crumbs?`, `center?`; slots: default (e.g. a risk-reversal line), `visual`, `aside` | **split:** copy at the start, visual at the end (put the visual in a `.stage`). **statement:** display headline, then lead and action in a row, then a full-width visual. **compact:** limestone + grid, breadcrumb, h2-size title, optional aside. The `h1` always has `id="page-title"`. |
| `Card.astro` | `title`, `text?`, `icon?`, `href?`, `tone: plain \| tint \| raised`, `level`, `meta?` | With `href`, the whole card is a link with hover. Without it, the card has no hover and no arrow. |
| `Bento.astro` + `BentoTile.astro` | Tile: `span: 2 \| 3 \| 4 \| 6`, `rows: 1 \| 2`, `tone: paper \| mist \| sand \| ink \| oasis`, `title?`, `text?`, `href?`, `media: top \| bottom`; slot = visual | The research notes warn that bento is a default. **Use it once at most (agents hub), with real visuals in the big tile.** |
| `Stat.astro` | `lang`, `value`, `prefix?`, `suffix?`, `decimals?`, `group?` (false for years), `label`, `source {label, href}`, `size: md \| lg` | The source is always visible. Digits roll once in view (see Motion). |
| `Faq.astro` | `items [{q, a(html)}]`, `jsonLd?`, `id` | `<details>`; animated height via `::details-content` + `interpolate-size` where supported. `jsonLd` emits FAQPage from the same items. |
| `CtaBand.astro` | `title`, `text?`, `primary`, `secondary?`, `note?` (risk reversal), `tone: sand \| ink \| mist` | Sand is the default. Ink counts as the page's one dark band. |
| `CompareTable.astro` | `lang`, `caption`, `columns[]` (first may be ''), `rows [{label, values (bool \| string)[]}]`, `highlight` (column index), `rowHeader?` | A scroll region on mobile. `true` renders a check plus "Yes" for screen readers. |
| `Steps.astro` | `items [{title, text?, meta?}]`, `layout: vertical \| horizontal`, `level` | **Sequences only.** Numbered. |
| `Tabs.astro` | `label`, `tabs [{id, label}]`, `idPrefix`; one named slot per tab id | Without JS, all panels stack with labels. With JS: ARIA tabs, arrow keys mirrored in RTL, Home/End, a 200ms indicator, and the `#panel-id` hash opens a tab. |
| `Breadcrumb.astro` | `lang`, `items [{label, href}]` (Home is added) | Pass the same trail to `Base` `breadcrumbs` for the JSON-LD. |
| `Callout.astro` | `tone: note \| source \| caution \| promise`, `title?`, `icon?`; slot | `role="note"`. Tinted fill plus icon, never a coloured border stripe. |
| `Field.astro` | `id`, `name`, `label`, `as: input \| textarea \| select`, `type`, `required`, `optionalLabel`, `hint`, `error`, `autocomplete`, `inputmode`, `dir`, `options` | Errors show only after interaction (`:user-invalid`). |
| `DemoForm.astro` | `lang`, `interest?`, `formName='demo-request'` | Netlify Forms: `name`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, hidden `form-name`, hidden `language`, `action` = `/contact/thanks/` or `/en/contact/thanks/`. Fields: name, organisation, email (ltr), phone (optional, ltr), interest (radio chips), message (optional), consent (required). A mailto fallback sits under the button. |

**Site shell** (`src/components/site/`):

- `Header.astro` (`lang`, `current`, `otherHref`):
  - The nav follows the BRIEF. "AI agents" is a `<details>` disclosure with descriptions and an overview link.
  - The language switch is a quiet "EN" / "ع" link.
  - The primary CTA is "Request a demo".
  - Below 1080px there is a `<details>` menu with a full-screen panel.
  - The header is sticky, solid white and never animates.
- `Footer.astro` (`lang`, `credit?`, `otherHref`):
  - Products / Company / Contact columns, legal row, quiet language link.
  - The `credit` prop shows "Technical partner: Finova Solutions" (off by default; the orchestrator decides).

**Layout** `src/layouts/Base.astro`:

- Props:
  - `lang`, `title`, `description`
  - `page` (RouteKey from `src/i18n/routes.ts`; sets the canonical and the ar/en/x-default hreflang)
  - `paths?`, `alternates?`, `noindex?`
  - `ogImage?`, `ogImageAlt?`, `ogType?`
  - `breadcrumbs?` (BreadcrumbList)
  - `jsonLd?` (extra nodes merged into one `@graph` with Organization, WebSite and WebPage)
  - `shell?` (false = no header or footer; used by the old home only), `current?`, `footerCredit?`
- Slot: `head`.
- Loads `/js/boot.js` (tiny, blocking) and `/js/site.js` (defer). Both are external, so the CSP is fine.

**i18n additions:**

- `src/i18n/routes.ts`: every page with its ar and en path, plus `href(lang, key)`.
- `src/i18n/shell.ts`: nav, footer, form, page names and shared labels, in both languages. The content agent may merge this into `content.ts` or rewrite its strings. Nav labels follow the BRIEF.

## Product visual aids (src/components/visuals/ and NetworkMap)

All are labelled "Illustrative example" / "مثال توضيحي", carry `data-live`, play once in view, and show their finished state without JS or under reduced motion.

| Component | Data shape | Plays |
|---|---|---|
| `ClaimAudit` | `lang, title, claim {id, payer, amount, labels {payer, amount}}, lines [{text, status: ok\|warn\|fail, note?}], statusLabels {ok, warn, fail}, summary, action` | A sweep passes over the lines; each line resolves from pending to its status in order; the summary rises. |
| `ClaimJourney` | `label, steps [{label, sub?, icon, key?}], caption?` | The track fills from the inline start (vertical on mobile); each node lights up as the fill reaches it; the key node is ink with a gold ring. |
| `CallTranscript` | `lang, title, status, agent, caller, lines [{who: agent\|caller, text}], outcome {label, detail?}` | Turns appear about every 650ms while the waveform moves, then it stops. Never loops. |
| `DocDraft` | `lang, title, source?: string[], sourceLabel?, sections [{heading, text}], status, actions {edit, approve}` | Each section is "written" in with a `clip-path` reveal from the inline start (direction-aware); the approve and edit buttons appear last. The copy must keep the doctor as the decision-maker. |
| `ReminderTimeline` | `lang, title?, items [{when, channel, text, state: done\|next\|planned, icon?}]` | The rail fills to the `next` item; done items tick in order. |
| `RoiCalculator` | `lang, labels {title, claims, value, rate, preventable, rejected, protected, year, currency, note}, defaults? {claims, value, rate, preventable}, id?` | Live recalculation in `site.js` (`[data-roi]`) from the visitor's inputs only. Server-rendered results for the defaults. The `note` must say the defaults are examples. |
| `NetworkMap` (restyled light) | `lang, label, jeddah, riyadh, chips?: [{text, x, y, icon?}] (x/y in % of the map), uid?` | Routes draw from Jeddah, then Riyadh; the hubs breathe 3 times then stop; chips appear. Geography never mirrors. |
| `ResidencyDiagram` | `label, region, nodes [{icon, label, sub?}], controls: string[], external? {icon, label, sub?, link}` | A packet travels each connector once, then the controls pop in. **Region copy must stay "Designed for hosting inside the Kingdom".** |
| `EinvoiceFlow` | `lang, label, invoice {title, number, lines [{label, amount}], totalLabel, total, vatNote?}, steps [{icon, label, sub?}], stamp` | The QR fills in, the "Cleared" stamp lands and the steps tick. The QR is a decorative pattern, not a real code; `vatNote` should say so. |

Icons are in `src/components/icons.ts` (`iconSvg(name, size, class)`). There are 40 line icons with a 1.6 stroke, drawn for the site, including building, rules, network, coins, phone, calendar, bell, clock, mic, pen, server, lock, pin, receipt, qr, mail and globe.

## Motion rules

- The curves are `--ease-out` (0.23, 1, 0.32, 1), `--ease-in-out` (0.77, 0, 0.175, 1) and `--ease-drawer`. `ease-in` is never used.
- **Durations:**
  - Press: 140ms
  - UI (hover, colour, tab indicator): 200ms
  - Panels (accordion height): 280ms
  - Explanatory product visuals: up to about 1.5s per sequence (Charles Liu's rule for calm and trust brands)
- **Frequency decides:**
  - Navigation, dropdown and mobile menu do not animate.
  - Hover is limited to colour or shadow plus a 3 to 4px arrow nudge, on fine pointers only.
  - Clickable cards press at 0.99 scale; buttons press at 0.97.
- **One-time moments:**
  - `[data-live]` visuals play once when 30% visible (IntersectionObserver, then unobserve).
  - `[data-count]` figures do a **per-digit roll**: each digit rolls from 0 to its value with a 70ms stagger. A hidden glyph keeps the width and baseline, so CLS is 0. Screen readers get the full value once.
  - No scroll-reveal on sections. No looping animation anywhere.
- **No flash of the end state:** `boot.js` adds `html.live-ready` before first paint only when motion is allowed. Visuals start from frame 0 only under `.live-ready`.
- **Reduced motion:**
  - `boot.js` and `site.js` never add `live-ready`, so every visual is static and complete.
  - A global rule cuts transition and animation durations to 0.01ms.
  - Press scale is disabled.
- Only `transform`, `opacity` and `clip-path` are animated. The exceptions are the accordion `block-size`, which is native, and `stroke-dashoffset` on the map.

## Inspiration sources (adapted, not copied)

| Source | What I adapted | Licence |
|---|---|---|
| Emil Kowalski, https://emilkowal.ski/ui/great-animations, https://emilkowal.ski/ui/you-dont-need-animations, and his `emil-design-eng` skill (in github.com/boraoztunc/skills, LICENSE-emilkowalski) | Easing curves, durations, 0.97 press, hover gating, frequency rule, `clip-path` reveal (DocDraft), transitions over keyframes for UI | Guidance only |
| Charles Liu skills, https://github.com/LemonFace0309/charles-skills (via research.md §E) | Per-digit number roll, one texture layer, weights 400 to 500, timing table, "frequency of use decides animation" | Guidance only |
| Chrome for Developers, accordion guide: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/accordion | `::details-content` + `interpolate-size` animated FAQ | Docs |
| 21st.dev Magic UI number ticker (Dillion Verma): https://21st.dev/@dillionverma/components/number-ticker; Daniel Petho's basic ticker: https://21st.dev/@danielpetho/components/basic-number-ticker | The idea of a one-time digit roll in view, rebuilt in vanilla JS | MIT (no code copied) |
| engineered.at, "animated radio tab toggles": https://engineered.at/articles/animated-radio-tab-toggles; 21st.dev "select tab with border indicator": https://21st.dev/@reuno-ui/components/tabs-2/select-tab-with-border-indicator | A sliding "glider" behind the selected tab in a segmented tablist | Pattern only |
| Uiverse.io (0x-Sarthak button, MIT), previously in the old `.cta` | Press and arrow-nudge behaviour kept; the disc-fill effect dropped as too busy for calm | MIT |
| 21st.dev waveform loader / signal bars: https://21st.dev/@su2491251/components/waveform-loader (from research.md) | `scaleY` bar waveform that plays only during the transcript | Pattern only |
| beautiful-shadows skill (boraoztunc/skills), Josh Comeau's "Designing shadows" | Layered, low-alpha, ink-tinted elevation scale | Guidance only |
| IzzeddinAlbzour/claude-skill-design-arsenal `references/rtl.md` | Arabic tracking 0, line-height, mirror and don't-mirror list, bidi isolation for IDs, Western digits | Guidance only |
| Dribbble healthcare dashboards (e.g. https://dribbble.com/shots/23170969-Health-Care-Professionals-Dashboard) | Light, status-tagged claim list density for ClaimAudit | Reference only |
| Saudi landscape (Rub' al Khali dune fields), my own | The dune-contour texture, generated in Python (warped sine field, skimage contours) and saved as 14 KB SVGs | Ours |

## Checks done (3 rounds)

**Screenshots:**

- `/styleguide/` at 1440 and 390 (dsf 1), both blocks.
- Element shots of the Arabic tabs after ArrowLeft, form error and focus states, the open dropdown with a focus ring, the open mobile menu in Arabic, and the reduced-motion state.

**Fixed along the way:**

- A `.stage` class collision in the journey.
- Horizontal overflow at 390 (an absolutely positioned visually-hidden span escaping the table scroller; fixed with `position: relative`).
- The e-invoice stamp overlapping text.
- The RTL range fill, replaced by a custom track filled from the inline start.
- The year formatted "2,030" (new `group={false}`).
- A blue glow on the ink band, removed.
- Steps misaligned in the horizontal layout.
- The nav current underline.

**Results:**

- **Overflow:** none at 320 or 390 (`scrollWidth == clientWidth`).
- **axe (wcag2a/aa + best-practice):** 0 violations on `/404`. On `/styleguide/` the only remaining item is `landmark-unique`, caused by the guide rendering two headers and two heroes on one page. Real pages will not have it.
- **Contrast:** all text tokens pass AA; the "Illustrative example" tag now uses slate.
- **Reduced motion:** no `live-ready`; figures show final values; visuals finished.
- **Console errors:** none.

## What phase B must know

1. **Use the components.** Give each page its own rhythm, per BRIEF:
   - Home: `Hero statement` + `NetworkMap`.
   - Claims: `Hero split` + `ClaimAudit` on a `.stage`, then `ClaimJourney`, `RoiCalculator`, `CompareTable`, `Faq` and an ink `CtaBand`.
   - Agents hub: the one `Bento`.
   - Receptionist: `CallTranscript`.
   - Documentation: `DocDraft`.
   - Follow-up: `ReminderTimeline`.
   - Solutions: `EinvoiceFlow`.
   - Trust: `ResidencyDiagram` + `Hero compact` with aside.
   - About, contact, legal, thanks and 404: `Hero compact`.
   - Don't repeat the same section stack on two pages.
2. **Base usage:** `<Base lang="ar" page="claims" title description breadcrumbs={[...]} jsonLd={...}>`. `page` must be a key in `routes.ts`.
3. **Pages to create:** `/contact/thanks/` and `/en/contact/thanks/` (with `noindex`). The form posts there. They are already excluded from the sitemap in `astro.config.mjs`. Netlify detects the form from the static HTML of `/contact/`.
4. **Retire the old home components** (`Home`, `Moat`, `Products`, `Solutions`, `Ambition`, `About`), then delete the legacy token block in `global.css` and the legacy `.cta` / `.text-link` / `.ambition` bits in `site.js`. **The old components still name Awaaz Labs, Layla and QualiCall,** which the BRIEF forbids, so they must go.
5. **Statistics:** only `Stat` with a real `source`. Pass `group={false}` for years.
6. **Copy to provide per visual:** see the data shapes above. Keep "Designed for hosting inside the Kingdom" and "for the doctor to review" phrasing (claim rules).
7. `shell.ts` holds nav and form copy; the content agent should review it. The nav wording follows the BRIEF exactly.
8. **Fonts:** headings use `--font-display` (Alexandria). Don't set Plex on headings. Don't add letter-spacing to anything Arabic.
9. **Fixed id:** `Hero` uses a fixed `id="page-title"`. Use one Hero per page.
10. **`boot.js` is render-blocking by design** (it is under 300 bytes). The perf agent can choose to cache it long. If `site.js` ever fails to load on a motion-allowed browser, `[data-live]` visuals would stay at frame 0. Keep `site.js` same-origin.
11. **Logo:** the header uses the colour logo at 36px. Replace it with the SVG master when it arrives.
12. **Possible future options:** a Plex 600 drop (perf), and a sticky first column for `CompareTable` on mobile (the research suggestion; currently the whole table scrolls).

---

# Phase B: pages built (design agent, 30 Nov 2026)

This section supersedes phase A notes where they differ. In particular:
- `shell.ts` and `content.ts` are gone.
- The legacy tokens are deleted.
- The styleguide now renders the real page copy.

## Architecture

- **Copy:** only from `src/i18n/site.ts` and `src/i18n/pages/*.ts` (the content agent's files).
  - Header, footer, form, breadcrumbs and labels read `site.ts`. It is the one source of shell copy.
  - `Base.astro` puts `site[lang].orgDescription` into Organization schema, so the Arabic review agent's edit flows through.
  - No llms.txt exists yet. Whoever adds it should generate it from `site.ts`.
- **Renderer:** `src/components/PageView.astro` maps each section `kind` to a component in `src/components/sections/`:

  | Kind | Component |
  |---|---|
  | problem | SProblem |
  | mechanism | SMechanism |
  | feature-bento | SFeatures |
  | stat-with-source | SStats |
  | comparison | SComparison |
  | offer-stack | SOffer |
  | risk-reversal | SRisk |
  | founder-note | SFounder |
  | faq | SFaq |
  | cta-band | SCta |
  | prose | SProse |
  | team | STeam |
  | name-meaning | SNameMeaning |
  | partner | SPartner |
  | form | SForm |
  | link-list | SLinkList |
  | visual-aid | SVisual (dispatches to `src/components/visuals/`) |

- **Rhythm:** each page has a view in `src/views/<Page>.astro`. The view picks:
  - the hero variant;
  - per-section options keyed by section id: tone, texture, layout, columns, icons, slab;
  - JSON-LD nodes.
- **Routes:** `src/pages/**/index.astro` are two-line wrappers, `<View lang="ar|en" />`. Arabic is at `/` and English under `/en/`.
- **New helpers:**
  - `src/lib/links.ts` (`ctaHref`)
  - `src/lib/formula.ts` (calculator arithmetic, no eval)
  - `src/lib/schema.ts` (Service and Article nodes)
- **New components:**

  | Component | What it is |
  |---|---|
  | `visuals/EscalationFlow` | request → decision → agent / staff, plus rules; no animation |
  | `visuals/ReasonCodeTable` | all 71 codes in the HTML, grouped. Search plus group filter buttons via `site.js [data-codes]`, `aria-pressed` and a live count. Codes are `dir=ltr translate=no` |
  | `visuals/FlagStack` | claims hero: the audit's flags as layered cards, labelled illustrative |
  | `sections/DocHeader` | guide and privacy header: dates, author, key points with cites, table of contents |
  | Hero `focus` variant | title at the start, lead and actions at the end |

- **Visuals re-wired to the copy types:**
  - **ClaimAudit:** header grid, diagnosis chips, lines table with dx, amount and result. Each flag shows its code, official title and fix. It also shows claim-level flags and the summary.
  - **ClaimJourney:** vertical stage list with actor and text; the NEXDAN stage has a gold ring; the rejected branch is shown inline.
  - **CallTranscript:** context row, and a third style for `event` lines. The scope note goes in the caption.
  - **DocDraft:** each field shows its state: drafted, missing (amber with note) or doctor decides.
  - **ReminderTimeline:** when, channel, message and outcome.
  - **ResidencyDiagram:** zones, flows, the "outside the Kingdom" exception kept visible, and the note.
  - **EinvoiceFlow:** steps with actor, the note, and an illustrative invoice taken from the home door preview copy.
  - **NetworkMap:** labels the 10 cities from the copy. There is no hub city, because the copy claims no base. Chips are removed, so nothing reads as live activity.
- **Calculator:** generic, driven by the copy's `inputs` and `outputs`.
  - Formulas run in `site.js` and on the server for the defaults.
  - It shows only the clinic's own current position. The last output is set large.
  - There is no "protected" or "saved" figure.
  - The example note and the disclaimer come from the copy.
- **Form:** one Netlify form name `demo-request` for both languages, with:
  - a hidden `language` field;
  - `data-netlify`, a hidden `form-name` and the `bot-field` honeypot;
  - `action` set to `/contact/thanks/` or `/en/contact/thanks/`.

  Fields:
  - required: name, organisation, role, email, interest (select with stable values);
  - optional: phone (pattern `05…` / `+9665…`) and message;
  - also: the privacy line with link, and a mailto fallback with subject.
- **Removed:**
  - Home, Moat, Products, Solutions, Ambition and About (the old components)
  - `content.ts`, `shell.ts`, `styleguide/samples.ts`
  - the legacy token block and legacy `.cta` / `.text-link` / copy-button JS
- **Styleguide:** `/styleguide/` (noindex, out of the sitemap) renders every component from real page copy. The team block was left out, so Finova appears only on About.

## Page by page (hero · section stack · signature)

| Page | Hero | Stack and grounds | Signature |
|---|---|---|---|
| Home | statement (dunes) | doors **Bento** (claims full width, agents and solutions half width), Saudi points as a 4-column list on limestone + grid, how we start (horizontal steps), FAQ (sticky heading), sand CTA | the three doors with illustrative previews |
| Claims | split + FlagStack | problem, evidence (lead stat, sand + dunes), audit screen on sand slab, mechanism on limestone + grid, check-to-code table (codes as LTR chips), journey (split, limestone), calculator, offer list, free-review promise panel, FAQ on limestone, **ink** CTA | audit screen |
| AI agents | focus | problem, four agents as linked rows (heading beside), escalation diagram on sand + dunes, scope table (`#scope`, for the Trust link), pilot steps beside heading on limestone, FAQ, sand CTA | escalation flow |
| Receptionist | focus | call transcript on a slab beside its heading (`#call`), problem on limestone, capabilities as a 3-column list, missed-calls calculator, after-hours pilot panel, FAQ, **ink** CTA | call transcript |
| Documentation | statement | problem, draft panel on sand slab, mechanism beside heading on limestone, roles table, evidence (sand), FAQ, **ink** CTA | documentation draft |
| Follow-up | focus | reminder timeline on a limestone slab beside its heading, problem on limestone, capabilities as 2-column cards, call-review standards table, FAQ, sand CTA | reminder timeline |
| Solutions | statement | Wave 25 evidence (lead stat, sand), e-invoicing flow with illustrative invoice (`#flow`), four solution cards on limestone + grid, readiness-check panel, delivery steps, FAQ, **ink** CTA | e-invoicing flow |
| Why NEXDAN | statement | Saudi map on a limestone slab with the four points beside it, Vision 2030 stats (sand), vendor questions as Q&A pairs, founders' note on the **ink** band, FAQ, sand CTA | Saudi map |
| Trust | compact | residency diagram, four question-led prose sections (alternating limestone and white, heading beside answer), commitments table on sand, FAQ, **ink** CTA | data residency |
| About | statement | story (heading beside), NEXDAN letters on sand, values as a 4-column list, co-founders (initials avatars), partner panel (the only Finova mention), sand CTA | name meaning |
| Contact | compact | form card with sticky aside on limestone + grid, next steps, FAQ | the form |
| Thanks (noindex) | compact, centred | next steps, link cards | |
| Guides | compact | link card with "last reviewed" | |
| Guide | DocHeader (key points + contents) | prose at reading width, the 71-code table on limestone, evidence (sand), checklist (side layout, limestone), FAQ, sand CTA, source list | reason-code table |
| Privacy | DocHeader (last updated) | 9 prose sections at reading width | |
| 404 | custom | Arabic h1, text and link cards, then the English block | |

Every page has one ink band at most. Bento is used once on the whole site, on the home page.

## Head and structured data per page

- **Every page:**
  - `title` and `description` from `meta`;
  - canonical;
  - ar/en/x-default hreflang from `routes.ts`;
  - `og:*`;
  - BreadcrumbList on every page except home (parents: agents for the three agent pages, guides for the guide, contact for thanks).
- **JSON-LD nodes, merged with Organization, WebSite and WebPage:**

  | Page | Nodes |
  |---|---|
  | claims, receptionist, documentation, follow-up | **Service** (name from `productName`) |
  | agents, solutions | **Service** (`ogTitle` as name) |
  | guide | **Article** (dateModified 2026-11-30, author "The NEXDAN team") |
  | about | WebPage type **AboutPage** |
  | contact | WebPage type **ContactPage** |
  | guides | WebPage type **CollectionPage** |
  | every page with a visible FAQ | **FAQPage**, built from the same items |

- thanks and 404 are `noindex`. The sitemap has 28 URLs and excludes thanks, styleguide and 404.
- For the SEO agent:
  - FAQPage is a separate node next to WebPage.
  - Agents and solutions have no `productName`, so their Service name is the `ogTitle`.
  - The agents `serviceType` string is hard-coded in `src/views/Agents.astro`, as the orchestrator gave it. Move it into the copy if wanted.

## Verification (3 rounds)

- **Screenshots** of all 30 pages at 1440 and 390, Arabic and English, after scrolling so every `[data-live]` visual finished.
- **Fixed during the rounds:**
  - the statement hero had no bottom padding without a visual;
  - Arabic h1 sizes ran to 5 lines;
  - the doors tile had empty space;
  - split visuals had no slab;
  - the 3-column list wrapped 4+1;
  - number-input spinners and the unit overlapped the digits in RTL;
  - "1 فبراير 2027" was split as a number;
  - the NEXDAN letters were misaligned in RTL;
  - the journey class clashed with `.stage`;
  - a long English word overflowed the statement hero at 390;
  - buttons and CTA headings overflowed at 320;
  - axe findings: table regions duplicated landmark names, the contact aside sat inside main, source links lacked contrast on limestone, and the draft panel skipped a heading level.
- **Final state:**
  - **Overflow:** none at 320px on every page in both languages; none at 390 or 1440.
  - **Console errors:** none.
  - **axe** (WCAG A/AA + best practice): 0 violations on every page sampled, a mix of Arabic and English: home, claims, agents, documentation, follow-up, receptionist, solutions, trust, about, Saudi AI, contact, guides, guide, thanks, privacy and 404.
  - **Reduced motion:** visuals and figures render finished.
  - **Code table:** the filter works (for example "preauth" + BE gives 2 codes).
  - **Brands:** in the built HTML, "Finova" appears only in `/about/` and `/en/about/`. "Awaaz", "Layla", "ليلى", "Ordium" and "QualiCall" appear nowhere.
- **«+31 مليون»:** the figure renders as an LTR-isolated run (`<bdi dir="ltr">+31</bdi>`), with «مليون» after it in RTL order. The plus stays attached to the left of the digits as typed, and the word reads after the number. Symbol suffixes (%, M+) stay inside the run.

## Copy notes (spotted while building; not edited unless trivial)

1. **Agents hub, English secondary CTA:** "Hear a sample booking call" became "Read a sample booking call", because `#call` is a written transcript (orchestrator request). The Arabic was already right.
2. **Buttons with no copy:** DocDraft's "Edit / Approve and sign" (تعديل / اعتماد وتوقيع) are not in the copy files. I used the content agent's proposed labels from content-notes.md. Consider adding them to `documentation.ts`.
3. **Residency boundary label:** there is no field for it. It reuses the home page's own item title, "Designed for hosting in the Kingdom" / «مصمم للاستضافة داخل المملكة» (home `saudi-ai` item 3). Consider adding a `region` field to `DataResidencyData`.
4. **E-invoice card:** it reuses the home door preview lines (INV-2026-0192 · SAR 11,500 / "returned cleared") with the illustrative tag. The flow section itself is factual (`label: null`).
5. **About, name meaning:** the `text` already contains the full name, so the full name is not printed twice. Where `meaning` equals `word` (English "Digital", "Network"), the meaning line is hidden.
6. **Solutions stat:** the value "1 فبراير 2027" / "1 February 2027" is a date, so it prints as text, not as a rolled number. A short label value might suit the stat format better.
7. **Saudi-AI map:** with no base city, all 10 cities are labelled equally. At 390px the Arabic city labels are small (about 9px effective). They are readable but tight; drop the less important cities on mobile if the owner prefers.

---

# Phase C: polish loops

Three full rounds over all 30 pages (Arabic and English) at 1440 and 390, built to `/tmp/build-design`. Screenshots were taken after scrolling, so the visuals had played, with `content-visibility` forced visible. They were tiled into sheets and read. The 404 page, the mobile menu, keyboard focus and the header at 320, 360 and 390 were checked separately.

## Per-page CSS (perf agent's open item)

**Before.** `PageView.astro` imported every section component, and `SVisual.astro` imported every visual. Every page therefore inlined the CSS of all of them.

**After.**
- Each view in `src/views/` imports only the sections and visuals its page renders. It passes them to PageView as `parts` (by section kind) and `visuals` (by visual name).
- Layout-specific components are passed in too: Bento and BentoTile for the doors layout, Card for the grid layout, and the moat diagram. SFeatures no longer imports them.
- PageView throws at build time if a section kind or visual has no component, so a missing import cannot ship silently.
- CLAUDE.md now states the rule.

**Verification:**
- With the `<style>` blocks removed, the HTML of every page is identical to before (0 diffs).
- Full-page screenshots at 1440 and 390 with reduced motion were pixel-identical on all 30 pages.

**Inline CSS per page, gzipped bytes** (the English pages match):

| Page | Before | After | Saved |
|---|---|---|---|
| `/` | 20,539 | 11,321 | 9,218 |
| `/claims/` | 19,891 | 12,719 | 7,172 |
| `/ai-agents/` | 19,607 | 10,291 | 9,316 |
| `/ai-agents/receptionist/` | 19,607 | 10,849 | 8,758 |
| `/ai-agents/documentation/` | 19,607 | 10,365 | 9,242 |
| `/ai-agents/patient-follow-up/` | 19,607 | 10,349 | 9,258 |
| `/solutions/` | 19,607 | 10,821 | 8,786 |
| `/saudi-ai/` | 19,607 | 9,704 | 9,903 |
| `/trust/` | 19,607 | 9,845 | 9,762 |
| `/about/` | 19,607 | 9,360 | 10,247 |
| `/contact/` | 19,607 | 8,663 | 10,944 |
| `/contact/thanks/` | 19,710 | 8,367 | 11,343 |
| `/guides/` | 19,607 | 7,921 | 11,686 |
| `/guides/nphies-claim-rejections/` | 20,037 | 10,168 | 9,869 |
| `/privacy/` | 19,957 | 8,468 | 11,489 |
| `/404.html` | 6,835 | 6,835 | 0 |
| `/styleguide/` | 20,130 | 20,041 | 89 (it shows every component) |

The polish fixes below added a few hundred bytes back.

## Polish fixes (before → after)

1. **Gap before the closing CTA band.**
   - Before: after a white section the gap doubled, because the section's bottom padding was added to the band's own top padding (about 260px at 1440).
   - After: `section.tone-white + .cta-anchor > .cta-wrap` drops the top padding, so the gap is about 130px.
   - The band's own padding is now `clamp(56px, 7vw, 104px)` instead of `--section`. This also tightens the gap down to "Related pages" (136 → 101px).
2. **CTA band buttons.**
   - Before: two buttons that wrapped stacked at different widths, floating at the start of the actions column.
   - After: on desktop the actions column aligns to the band's end edge. Wrapped buttons fill their row (`fit-content` cluster with `flex: 1 1 auto`), so the stack reads as one block. Buttons that fit on one line keep their natural width.
3. **Hero buttons on phones:** the same treatment. The primary and secondary buttons now stack at one width instead of 155px over 180px.
4. **Phone header overflow (bug).** At 360 and 390 the menu button ran past the 16px gutter: at 360 in Arabic it went 11px off-screen. Logo, language, "Request a demo" and menu did not fit.
   - Below 1080px: bar gap 12px, actions gap 4px, language link 36px wide (still 44px tall).
   - Up to 420px: logo 30px, menu button 40px wide.
   - All four now sit inside the gutters at 360 and 390. The demo button stays visible, per the CRO brief. At 320 it hides as before.
5. **Thanks page (bug).** The "what to prepare" card touched the "What happens now" heading: the card section had no bottom padding, and the same-tone rule removed the next section's top padding. The card section now has bottom padding too.
6. **FAQ side headings.**
   - Before: long headings broke into three lines at 1440, with a one-word middle line («أسئلة عن الذكاء / الاصطناعي / في العيادات»).
   - After: columns go from 0.7fr/1.3fr to 1fr/1.1fr and `max-inline-size` from 16ch to 20ch. Arabic FAQ headings are now all 1–2 lines; three English ones stay at 3 balanced lines.
7. **Focus hero** (agents hub, receptionist, documentation, follow-up).
   - Before: titles ran to 5 lines, for example «تذكير المرضى بمواعيدهم…».
   - After: the title column goes from 1.25fr to 1.35fr, `max-inline-size` is 20ch, and the size tops out at 3.4rem. Arabic titles are now 3–4 lines.
8. **Hero note:** the note under the hero actions uses `text-wrap: balance`, so the last line is no longer a short tail («دون أي التزام»).
9. **About, "What the name means" (English).** NEX sat higher than D, A and N, because only NEX has a meaning line and the parts were bottom-aligned. The parts now stretch to the row height with `auto auto 1fr` rows: letters on one line, rules level.
10. **404:** the large "404" was in logo gold, which is for small marks only. It is now oasis.
11. **Press feedback** (Emil Kowalski): the related-page cards and the agents-hub rows were the only clickable cards without `:active` feedback. They now scale to 0.99 and 0.995, and the feedback is off under reduced motion.

Checked and left as they are:
- Hover is defined only inside `(hover: hover) and (pointer: fine)` and only on links.
- Focus rings show on the nav, the details summary and the buttons.
- The mobile menu is a `<details>` panel with 56px rows and the demo button.
- The footer is fine at both widths.
- The HomeConsole hero visual reads well at 390.
- Section grounds vary on every page. There is one ink band per page.

## Deployment agent requests (done)

- **`Field.astro`:** the `type` prop is now `HTMLAttributes<'input'>['type']` (imported from `astro/types`). `npm run check` passes all six steps: lockfile, astro check, build, seo-check, forbidden-names and deploy-check.
- **Style guide forms:**
  - `DemoForm` has a `specimen` prop. With it, the form drops `name`, `method`, `action`, `data-netlify`, `netlify-honeypot` and the hidden `form-name` field, and is marked `data-specimen`. `SForm` passes the prop through, and the style guide uses it.
  - `site.js` stops a specimen submit after validation, so it never posts.
  - In the built HTML, `data-netlify` appears only in `/contact/` and `/en/contact/`, and deploy-check finds 2 Netlify forms.

## Verification (final)

- **Overflow:** none at 320, 390 or 1440 on any page. No console errors.
- **axe** (WCAG A/AA + best practice): 0 violations on 17 sampled pages in both languages, including 404, thanks, guides and privacy. The style guide reports only `landmark-unique`, because it shows two copies of each specimen. That is expected on a noindex page.
- **Lighthouse 12** (mobile preset, 3 runs, median). The local Netlify-like server used the perf agent's header file, because `netlify.toml` is being changed by the deployment agent.

| Page | Score | LCP (ms) | CLS | Page weight |
|---|---|---|---|---|
| `/` | 98 | 2332 | 0 | 228 KB (was 237 KB) |
| `/en/` | 99 | 1877 | 0 | 140 KB |
| `/claims/` | 96 | 2627 | 0 | 275 KB |
| `/en/claims/` | 99 | 1879 | 0 | 152 KB |
| `/ai-agents/receptionist/` | 97 | 2580 | 0 | 269 KB |
| `/en/ai-agents/receptionist/` | 99 | 1876 | 0 | 147 KB |
| `/guides/nphies-claim-rejections/` | 97 | 2626 | 0 | 268 KB |
| `/en/guides/nphies-claim-rejections/` | 99 | 1876 | 0 | 145 KB |
| `/contact/` | 99 | 2262 | 0 | 215 KB |
| `/en/contact/` | 99 | 1811 | 0 | 127 KB |

  - Accessibility, Best practices and SEO are 100 on every page.
  - Every score is at or above the perf-notes level, and CLS stays 0.
- **Files not touched:** `netlify.toml` and `astro.config.mjs`.

## Copy changes

None. No copy was edited in phase C.

## Phase C, QA follow-up (qa-report.md code and visual items)

- **M1, calculators** (`RoiCalculator.astro`, `site.js` §4):
  - **Inputs:** number fields are `type="text" inputmode="numeric" dir="ltr"`, with `data-min`/`data-max` and a length cap.
  - **Sanitising:** as the visitor types, Arabic-Indic (٠–٩) and Persian (۰–۹) digits become Latin, and everything else (minus, "e", separators, letters) is dropped. So "1e4" shows and computes as 14, and "-5" as 5.
  - **Clamping:** a value above the maximum is set to the maximum at once.
  - **Hint:** an empty, low or clamped value shows a one-line hint under the field (`aria-describedby`; `aria-invalid` when empty or low). The hint uses the optional copy field `rangeHint` ("{min}", "{max}"), and falls back to the bare range, e.g. "50 – 200,000 claims".
  - **Tested** on claims (Arabic) and receptionist (English):

    | Typed | Field shows | Result |
    |---|---|---|
    | 0 | 0 | 0, hint shown |
    | (empty) | empty | 0, hint shown |
    | 999999999 | 200000 | computed on 200000, hint shown |
    | -5 | 5 | computed on 5 |
    | 1e4 | 14 | computed on 14 |
    | ١٥٠٠ | 1500 | 150 / 432,000 |
    | ۲۰۰ | 200 | computed on 200 |
    | 12,500 | 12500 | computed on 12500 |
    | abc | empty | hint shown |

    In every case the field shows the value that is computed.
- **M2:** the home BE-1-4 line rendered green. The flag rule was outranked by `.pl + .pl`; it is now `.pl + .pl.flag, .pl.flag { color: var(--fail) }`, and the line computes red.
- **M3, source titles:**
  - `src/lib/bidi.ts` and `ui/Mixed.astro` isolate every Latin run inside Arabic text in `<bdi dir="ltr">`, together with the parentheses around it.
  - They are used for source titles in `Cite`, `Stat` and the HomeConsole caption.
  - English text is untouched.
- **M3, stat affixes:**
  - On Arabic pages a leading symbol ("+") now sits just outside the number's LTR isolate, so it is drawn on the reading-start side and stays attached (`.fig` nowrap).
  - Words before or after the number (from `value`, or from the new optional `prefix` field on `Stat`) sit outside the isolate in reading order.
  - The Arabic home and Saudi AI stats now use `prefix: 'أكثر من'` and read «أكثر من 13 مليون» and «أكثر من 31 مليون» (data from content-notes "QA pass"). English stays "13M+" and "31M+".
- **L1:** SFeatures appends `#hash` to item links. The agents hub's call-review link now goes to `/ai-agents/patient-follow-up/#call-review`, and the anchor exists.
- **L2:** the claim journey's key node now shows "4" in the gold-ringed node, with the check icon beside the stage name, so the sequence reads 1–7.
- **L3, code search:** ة/ه, أ/إ/آ→ا, ى/ي, diacritics, tatweel, Arabic digits, spaces, hyphens and dots are normalised on both sides. «الموافقه» finds 4, "BE 1 4" and "be14" find 1. The count word «رمزاً» is copy, so I passed it to the content agent.
- **L5, contact:** with the next steps shown, the aside no longer repeats the response-time row or the email row. Step 1 gives the reply time, the form ends with the email fallback, and the footer keeps both.
- **L6, About values:** now a plain two-column list without icon tiles, with the heading and mission beside it. The home ink band keeps its list because it pairs with the diagram.
- **H2, Saudi map:** the route lines are removed (coordinator request). Only cities and labels remain, appearing east to west, and the "for orientation only" caption is in the copy. `ROUTES` in `sa-map.ts` is now unused.
- **Out of scope, noted:**
  - **M10, logo:** 2x variants at 60/72px came out larger than the existing 80px file (5.1 KB); the real fix is the SVG master.
  - **M10, `site.js` minification:** a build-pipeline change for the deployment agent.
  - **L8, `/en/404`:** needs a `netlify.toml` redirect, which belongs to the deployment agent.
- **Checks:**
  - `npm run check`: all six steps ok.
  - axe: 0 violations on 7 changed pages.
  - Screenshots at 360 and 1440, Arabic and English: home, claims, agents, receptionist, Saudi AI, About, contact and guide. No overflow and no console errors.

---

# v2: visionary rebuild (BRIEF-v2)

## Critique of the live home before v2 (design:design-critique, own screenshots at 1440 and 390)

- **First impression (2 seconds):** a well-made insurance and agents landing page. The eye lands on a long headline and a product console. Nothing says "Saudi health-tech company with a vision". The map the owner liked was gone from the hero.
- **Usability:** clear CTAs and good nav, but four doors and a ten-item console compete for attention. The brand promise sits behind dense copy.
- **Visual hierarchy:** text first, then visuals. Icon tiles (lucide-style) appeared in the features, the moat, cards and callouts, and read as generic AI.
- **Consistency:** good, but restrained to the point of plain. The owner's word was "basic".
- **Accessibility:** passed (axe 0, contrast OK).
- **Priorities:**
  1. Put the Kingdom map back as a living centrepiece.
  2. Replace every icon tile with real UI fragments.
  3. Cut the words.
  4. Add proof: the team, the case, the testimonials and the founders.

## Who visits and what they need in 5 seconds (design:user-research, lightweight; from BRIEF, BRIEF-v2 and CRO notes)

| Visitor | What they need to see at once | Answered by |
|---|---|---|
| Clinic or hospital owner or medical director | A serious Saudi company, led by doctors, aligned with Vision 2030, doing AI for healthcare | Hero headline, map, founders |
| Revenue cycle or claims manager | Fewer rejections, before NPHIES | The claim chip in the hero, the claims flagship, the BE-1-4 ticker |
| Operations or front desk lead | Calls and WhatsApp answered, bookings made | The assistant flagship |
| IT or procurement | Hosting in the Kingdom, PDPL, integrations, real people and company details | Moat band, Trust, IT page, footer company block |
| Partner or investor | Breadth (software, IT, IoT), track record | Solutions band, track record |

What builds trust in KSA is personal: faces, names, a WhatsApp number and a city. The founder cards, founder pages, company block and WhatsApp float are built for that, and render only when the data exists.

## Design plan, then the review against the brief

- **Palette:**
  - Kept: paper #FFFFFF, ink #0C1B33, oasis #1E6B5C, sand #F6F0E7, limestone, night #0A1628 for the one band, and gold #C49A46 for the city cores and the founder ring only.
  - **Extension:** teal #2A9D8F (`--teal`), with an oasis-to-teal data gradient (`--data-grad`). It is used only inside data visuals: map arcs, the travelling light, sparklines, the scan light, figure rules and the case bar.
  - **Why:** the owner asked for "fluid, innovative". One extra hue gives live data a voice without leaving the white identity. There is no navy-to-cyan, no glow orbs and no neon.
- **Type:** Alexandria display and IBM Plex Sans Arabic body, unchanged. Hero headlines are sized so Arabic runs to 3–4 lines.
- **Layout concept:**
  ```
  [ headline · line · 2 CTAs ][        LIVING MAP (bleeds to edge)         ]
  [                            ][  chips appear over cities, then resolve   ]
  [ ---------- capability marquee (links to every solution page) --------- ]
  [ 3 outcomes as UI fragments ]  [ claim scan | copy ]  [ copy | call→WA ]
  [ journey scroller → → → → ]  [ ink band: Saudi AI glass stack + figure ]
  [ team behind NEXDAN: figures · case card · carousel · pilot ]  [ 3 solution tiles ]
  [ founders ]  [ FAQ ]  [ CTA ]
  ```
- **Principles:**
  - Spend the boldness in one place: the map.
  - Everything else is a quiet, disciplined UI fragment.
  - No icons.
  - One continuous animation (the map); the rest plays once.
  - Every section has a different structure.
- **Review against defaults:** my first instinct, a big gradient hero with three stat cards and an icon bento, is the SaaS-card default, so I dropped it. The map, real product fragments and the dark glass stack are specific to this brief: Saudi, healthcare and its product moments.

## What was built

- **Nav (`site/Header.astro`):**
  - **AI mega-menu:** a 2×2 grid. Each item carries a live MiniUi preview: the claim line clears, the waveform turns into a booked slot, note fields fill in, a WhatsApp bubble with reply chips. "All AI solutions" closes the panel.
  - **Solutions panel:** three columns with the invoice+QR, status-panel and sparkline previews.
  - **About dropdown:** About, Founders (#founders), then each founder with an initials avatar.
  - **Language and WhatsApp:** a quiet language link; the WhatsApp button shows only when `company.whatsapp` is set (desktop; phones get the float).
  - **Behaviour:** everything is `<details>`, so it works without JS. site.js adds Escape with focus returned to the summary, outside click, focus-out and one-open-at-a-time. Panels open with a 140ms opacity/scale. The mobile menu lists the groups with small previews.
- **Home hero, `visuals/HeroMap.astro` (the memorable thing):**
  - **Layers:** a soft sand pool with a fading survey grid, the land (dot matrix and coast), ten arcs, pulsing cities and floating chips.
  - **Arcs** draw in sequence (oasis to teal), then a light travels along each.
  - **Chips** appear in turn over their city. Each starts with a "working" bar, then resolves into its status pill (BE-1-4 caught, booked, ready, in range, cleared), and its city lights up. After all five, one chip re-runs every few seconds.
  - **Pausing:** the loop pauses off screen and in a hidden tab.
  - **Parallax:** the plate, land and chips move at different depths on scroll (`--py`, clamped to ±60px).
  - **Phones** show one chip at a time at the foot of the map, so no chip leaves the map.
  - **Caption:** one small illustrative caption.
  - **Without motion:** reduced motion and no-JS show the arcs drawn and every chip resolved.
- **Home sections (`src/components/home/`):**
  - **Outcomes:** claim ticker, mini note with a "missing" field, calendar filling.
  - **Claims flagship:** a light sweeps the claim line by line, the BE-1-4 issue opens, then the fix lands and the status turns "Ready to submit".
  - **Assistant flagship:** a live waveform, the lines arriving in turn, then a WhatsApp confirmation sliding in, with the 997 notice under the call.
  - **Journey:** a scroll-snap scroller of UI cards with a rail, numbered (a real sequence), with prev/next buttons that follow RTL.
  - **Saudi AI band:** the page's one ink band, a layered glass stack (foundation first, rising into place) with a light running up it.
  - **Track record:**
    - Figures roll once.
    - The Sirius case card has a 20→50 bar.
    - The testimonial carousel uses ARIA tabs, crossfades with no layout shift and shows the "translated" note in Arabic.
    - The pilot slot renders only when permitted, with its disclosure and no quotation marks.
    - The single attribution line is the only Finova mention.
    - The figures' and case's sources are named in text without links: their URLs are on the partner's domain and the home page may name the partner once. The linked sources are on Astafa's page.
  - **Solutions band:** spotlight/tilt tiles with the invoice+QR, status and live sensor mocks.
  - **Founders strip.**
- **Capability marquee:** links to every AI and solution page. It pauses on hover and focus, runs the other way in RTL and wraps statically under reduced motion.
- **New components:**
  - `ui/MiniUi`: eight live previews.
  - `ui/SolutionUi`: md and lg.
  - `ui/Testimonials`.
  - `ui/FounderCard`: initials or photo, specialty, an SCFHS badge only with a number, LinkedIn only with a URL; the whole card links to the founder page.
  - `ui/PilotProof`.
  - `ui/Marquee`.
  - `site/WhatsAppFloat`: only when set; inline-end corner, safe-area aware; tucks away over forms, the CTA band and the footer.
  - `visuals/IntegrationMap`: animated beams into a hub.
  - `visuals/SensorDashboard`: dark live panel; the out-of-range sensor turns amber; an alert slides in.
  - `sections/SSolutionTiles`: a bento of live UI tiles, with the optional pilot.
- **Pages and views:** every page has its own rhythm and signature, with no repeats.

  | Page | Hero | Signature |
  |---|---|---|
  | AI hub | Split, a collage of the four AI fragments | Bento tiles, the pilot, the escalation flow on sand |
  | Solutions hub | Statement | Three large live tiles on a limestone grid, ink CTA |
  | `/solutions/software/` | Split, large invoice + QR mock | Wave 25 figures on sand, the e-invoicing flow, ink CTA |
  | `/solutions/it/` | Split, status panel | Integration map on a limestone grid, sand CTA |
  | `/solutions/iot/` | Split, live sensor graph | Dark sensor dashboard on white, steps on limestone |
  | About | (unchanged) | Founders grid at #founders |
  | Founder pages (×3) | Profile header on sand, large initials or photo with a gold ring, then facts, SCFHS badge and links, each only when present | Role text and a quiet "more details soon" line until bios exist. Astafa: partner, figures with linked sources, attribution. Dr Wisam: the pilot. Then the other founders and a CTA. Person JSON-LD with `sameAs` only from given links |
- **Icon tiles removed site-wide:**
  - **Gone:** Card and SFeatures icon tiles (list, rows, grid), Callout icons (replaced by a tone-coloured inline-start rule), and the pictograms in EscalationFlow (now state dots), EinvoiceFlow (step numerals, since it is a sequence), Residency, ReminderTimeline, DocDraft (recording and pending dots), CallTranscript, ClaimAudit, ClaimJourney, SOffer and the SForm aside.
  - **Kept:** chevrons, arrows, close/menu, the WhatsApp glyph, and check/alert marks inside product UIs.
  - **Deleted:** HomeConsole and MoatStack (the old home).
- **Footer:** five columns, plus the company block (legal name, CR, city, address, phone, WhatsApp), each shown only when set.
- **Data:** old page files were replaced by the v2 files and renamed to their normal names (home, ai-agents, solutions, about). `llms.txt` lists the new solution pages. The style guide shows every new piece except the track record, which may name the partner only on the home page.
- **forbidden-names:** Finova is allowed on About, Astafa's founder pages and once on each home page; never in the nav, hero, product pages or footer. `--self-test` covers the rule and `npm run check` runs it.

## Pattern sources (rebuilt in vanilla HTML, CSS and SVG; no code copied)

| Pattern | Source | Where it is used |
|---|---|---|
| Map and globe arcs with a travelling light | Aceternity UI "World Map" / "Globe", Magic UI "Globe" | HeroMap, rebuilt as SVG paths with dash animation |
| Animated beam | Magic UI "Animated Beam" | IntegrationMap: CSS gradient running along fixed rails |
| Number ticker | Magic UI "Number Ticker" | The existing per-digit roll (Charles Liu), reused for the figures |
| Marquee | Magic UI "Marquee" | Capability marquee: CSS-only, two copies, the duplicate hidden from assistive tech |
| Spotlight card / 3D card | Aceternity UI "Card Spotlight" / "3D Card Effect", 21st.dev spotlight cards | `[data-spot]`, `[data-tilt]`, at most 3° tilt, fine pointers only |
| Timeline / horizontal scroll | Aceternity UI "Timeline", 21st.dev scroll-snap carousels | Journey scroller |
| Testimonials | Finova's own `voices.tsx` (one grid cell, crossfade) | Rebuilt with ARIA tabs |

Motion principles follow Emil Kowalski and Rauno Freiberg (research.md §E): ease-out, UI under 300ms, motion that answers an action, one orchestrated moment. Transforms and opacity only.

## Hero animation sequence (checked at 1440, Arabic; frames in the scratchpad `hf-*.png`)

| Time | Arabic, 1440 | Phone, 390 |
|---|---|---|
| 0 s | Map, land and city labels visible; the h1 painted (it is the LCP and is never hidden); lead and buttons rising in | Same |
| 1 s | First arcs drawn (Riyadh–Jeddah, Jeddah–Madinah); lead and buttons in place | Same |
| 2 s | Most arcs drawn; the first chip (claim, Riyadh) in its working state | One chip at the foot of the map |
| 4 s | The claim resolved to «رُصد BE-1-4»; the booking chip (Jeddah) working; sparks travelling; cities pulsing | One chip at the foot of the map |
| 9 s | Four or five chips resolved; the active one highlighted with its city lit | One chip at the foot of the map |

## Verification (3 rounds)

- **Screenshots:** every changed page at 1440 and 390 in both languages (home, AI hub, solutions hub, software, IT, IoT, About, the three founder pages, follow-up, Trust), after the visuals played. Rounds 1–3 fixed:
  - the global `.stage` and `.card` class clashes (the hero showed a boxed sand slab; the journey cards took Card styles);
  - the map plate softened into a pool;
  - chips leaving the map on phones;
  - giant tick marks in chips (an over-broad svg rule);
  - Arabic and English hero h1 running to 5–7 lines;
  - the boxed hub hero replaced by a collage;
  - the founder h1 aligned left in RTL;
  - sparkline dashes broken by `vector-effect`;
  - the small hero mocks on the solution pages (now an lg size);
  - the footer's fifth column wrapping;
  - the pilot as a nested `aside` (now a group);
  - a figure with `role="tabpanel"` (now a div).
- **Overflow:** none at 320, 390 or 1440 on all 44 pages.
- **Console and CSP:** no console errors, CSP violations, failed requests or third-party requests (10 pages, 390 and 1280).
- **axe:** 0 violations on the 11 changed pages. The style guide reports only the expected `landmark-unique`.
- **Lighthouse mobile** (local, headers from the perf agent's file, since `netlify.toml` changed format):

  | Page | Performance | CLS | Accessibility, Best practices, SEO |
  |---|---|---|---|
  | `/` | 97 | 0 | 100 |
  | `/en/` | 99 | 0 | 100 |
  | `/ai-agents/` | 97 | 0 | 100 |
  | `/claims/` | 96 | 0 | 100 |
  | `/solutions/iot/` | 97 | 0 | 100 |
  | `/about/astafa-ali/` | 99 | 0 | 100 |

  The h1 is the LCP element everywhere.
- **`npm run check`:** all steps pass except forbidden-names, which fails only on the copy item below.

## Copy issues and requests (not edited by me)

1. **`proof.ts` LEAP figure source label:** «Finova Solutions، finovasolutions.tech» / "Finova Solutions, finovasolutions.tech" is a second visible Finova mention on the home page, so forbidden-names fails. Requested in content-notes.md: a generic label such as "The technical partner's website".
2. **Hero chips:** the brief's "claim caught, then fixed" needs a resolved line. HeroMap accepts an optional `resolved` string per chip (shown with a tick after the status); add it to `MapChip` in the copy if wanted.
3. **Calculator `rangeHint`** (from the QA pass) is still unfilled; the hint shows the bare range.
4. **Home word count:** the content agent measured about 306 Arabic / 367 English words. Most of the excess is proof the owner asked for; the journey step texts could be trimmed first.

## v2 QA fixes (qa-report-v2.md, code and design items)

- **H1, hero map:**
  - **Chip clipping:** chips are now anchored to the map's own left or right edge, at most 46% of the map wide, so none can leave it. The map no longer bleeds past the column.
  - **Layout:** below 1100px the hero is one column with the map centred (up to 720px). On phones (≤760px) the map sits between the line and the buttons and starts about 310px from the top.
  - **Position probe** at 1024, 1280, 1440, 1920, 390 and 360, both languages: 0 chips outside the viewport.
  - **Headings:** the H1 sets at 1–2 lines in both languages, with the shorter copy and a 22ch measure at up to 3rem.
  - **Chip placement:** the Riyadh chip moved below its city, so it no longer covers the Riyadh and Dammam labels.
- **H2:** SRisk's shield is now a short oasis-to-teal rule. SProse's callout icon is gone; the callout uses an inline-start oasis rule.
- **Pilot placement:** the attribution line sits directly under the figures, case and testimonials. The pilot follows as its own block, after more space.
- **LEAP figure:** a word value now renders smaller (`.fv.text`), isolated with `<bdi>`, and aligned to the reading start. The same applies on Astafa's page.
- **Sirius bars:** each bar is a list item carrying its visible label from the data (`beforeLabel` / `afterLabel`); the fills are aria-hidden.
- **Digit roll:**
  - The 0–9 strip is CSS generated content, so it is not page text.
  - When the roll ends, the figure is replaced by its plain value.
  - `innerText` now reads "26 projects in four regions".
- **Founder pages:**
  - They are noindex until the person has a bio (`src/lib/founders.ts`).
  - In that state they stay out of the sitemap (filter in `astro.config.mjs`) and out of `llms.txt`.
  - A founder becomes indexable and is listed once their bio is filled.
  - `llms-full.txt` now includes software, IT and IoT, plus text renderers for the v2 home kinds. The track record is left out because it names the partner.
- **Company details:**
  - The Organization JSON-LD gains `legalName`, `telephone`, `PostalAddress` and a CR `identifier` (PropertyValue), plus the phone on `contactPoint`, each only when set.
  - The contact form aside shows phone, city and a WhatsApp button when set.
  - Verified in a scratch copy with filled data; screenshots are `fill-*.png` in the scratchpad. The repository was not changed for that test.
- **Anchor:** Astafa's partner section is `id="track-record"`, and the home sources link to it.
- **Other code items:**
  - M9: the journey head stacks on phones.
  - L4: the scroller buttons hide when all cards fit.
  - M12: the software, IT and IoT pages pre-select "solutions" in the header CTA.
  - L1: sensor values are isolated with `<bdi>`, so the unit follows in RTL.
  - L2: the flagged MRI line shows an alert mark until the fix, then the check.
  - L3: the claims-page scan light is translucent (multiply) and stays inside the card.
  - L5: the hero wash sits under the map on phones.
  - L6: the language switch keeps `?interest=` on the contact pages.
  - L8: the Service JSON-LD `name` is the short label.
  - L11: the ticker text may run to two lines.
  - L12: the pilot result is set in normal weight and ink.
  - L13: the e-invoice steps animate only their marker, so the text never drops below contrast.
  - L14: on phones `main` gets 88px of end padding when the WhatsApp float exists.
  - Arabic quotes now use «».
- **Not changed (noted):**
  - L7: the sitemap already has hreflang i18n.
  - L9: the OG card host should follow the final domain; I did not regenerate with the netlify.app host.
  - Mega-menu CSS weight: about 77 KB of unused inline CSS. It is fine with compression; move the MiniUi CSS to a shared file if the live score drops.
- **Checks:**
  - `npm run check`: every step passes.
  - axe: 0 violations on 6 pages.
  - 320px: no overflow on all pages.

## Poster hero (home, 2 Dec 2026)

The partner asked for the home hero to look like their brand poster (`docs/brand-reference/hero-map-poster.jpg`, a 1188 × 2576 phone screenshot).

- **Dark band.** The hero is now the home page's one ink band: `--night` with a deeper navy (no cyan) glowing softly behind the map (`.hm-stage::before`). The h1 is white and the lead is white at 86%. The primary CTA is the white ink-band button and the secondary has a light outline. The header is unchanged.
- **Vision 2030 band (SMoat)** moved to sand. Its plates are now paper with a shadow, the foundation plate is solid oasis green, and the vertical beam is gone (it crossed the text on a light ground). CLAUDE.md says the home hero counts as the ink band.
- **Picture.**
  - `docs/brand-reference/hero-map-source.jpg` is the map cut from the poster: rows 495 to 1450, the full width, 1188 × 955.
  - `HeroMap.astro` imports it, and the build (`astro:assets` with the sharp that Astro already ships) writes AVIF and WebP at 560, 840 and 1120 px. Widths above the source's own width are dropped, so nothing is upscaled. Sizes: AVIF 25, 40 and 55 KB; WebP 33, 51 and 69 KB.
  - The original JPEG is not copied to `dist`.
  - The picture is a `<picture>` with `width`/`height` 1188 × 955, `fetchpriority="high"` and `loading="eager"`. It is the LCP element.
- **Feathering.**
  - It is a CSS mask: an SVG data URI built by `maskSvg()` in `src/components/visuals/hero-map-art.ts`. The outline polygon is grown by its glow (44 px stroke) and blurred, plus a soft ellipse that keeps Jeddah's tower, fountain and corniche, which spill past the outline on purpose.
  - Within the mask, the frame's edges fade out, and so do the poster's own text (the gold heading at the top right and the letters at the east edge).
  - The JPEG itself stays a plain rectangle, so it compresses well and can be swapped.
- **Swapping in the partner's high-res original is a one-file change.**
  - Replace `docs/brand-reference/hero-map-source.jpg` with the same crop of the original: the map with its glow, the same framing, aspect 1188:955 (for example 2376 × 1910).
  - The overlay, mask and chip spots are all in frame units (viewBox 1188 × 955), so they still line up.
  - The build makes the sizes again (it adds a 1680 px size once the source is that wide).
  - Only a different framing would need the points in `hero-map-art.ts` traced again.
- **Light layer** (SVG over the picture, traced by measuring the crop; `hero-map-art.ts`):
  - 14 nodes on the poster's light points breathe (3.6 s, staggered).
  - A light runs along three arcs in turn: north to Riyadh, Riyadh to the west, then to the south-west (6.6 s cycle).
  - A faint dash of light runs along the two outline runs (14 s).
  - The active chip's node glows harder and pings.
  - All of it runs only with `.is-live`, pauses with `.is-paused` (off screen or tab hidden; site.js 8a), and is gated by the scripting and reduced-motion media query. The still frame is the picture with steady node glows.
- **Chips.**
  - They are dark glass (night at 80%, blur) with a thin gold inner edge, and only one shows at a time while live. The still frame (no JS, reduced motion) shows two: the Riyadh chip in the sky at the top right and the Jeddah chip on the sea at the bottom left.
  - Spots are anchored to the frame edges, and chips are capped at 36% of the frame width.
  - The probe checks every chip against the Kaaba, the Prophet's Mosque and Kingdom Centre at 360, 390, 768, 1024, 1280, 1440 and 1920 in both languages: no overlap, nothing outside the viewport or the frame.
  - On phones (640 px and below) the chips drop into a row fully under the picture, with no overlap. All five share one grid cell, so the row is as tall as the tallest chip from the first paint and nothing shifts.
- **Checks:**
  - Lighthouse mobile, median of 3: home ar 95 (LCP 2.9 s, CLS 0); en 98 (LCP 2.1 s, CLS 0).
  - axe: 0 violations on `/` and `/en/`.
  - No overflow at 320.
  - CSP: no violations. The mask is a data URI, which `img-src data:` allows.
  - `npm run check` passes.
