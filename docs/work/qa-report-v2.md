# NEXDAN website v2: independent QA and audit

- **Audited:** commit `3dec6fb` (main), local build `npx astro build --outDir /tmp/build-qa2` (44 pages), plus a second build with `SITE_URL=https://nexdan-sa.netlify.app` (`/tmp/build-qa2-site`) for canonical, hreflang, sitemap and llms checks.
- **Live:** https://nexdan-sa.netlify.app serves v2. Checked with WebFetch: `/en/` (cache-busted) has the v2 hero, the track record, the pilot with its disclosure and the single Finova line; `/en/solutions/iot/` exists; `llms.txt` lists the netlify.app URLs. (A first un-busted fetch of `/en/` returned v1 from WebFetch's cache.)
- **Date:** 2 December 2026. **Auditor:** QA agent. I changed nothing in the repo and made no commits.
- **Evidence folder** (all screenshots, logs, Lighthouse JSON): `/tmp/claude-0/-home-claude/a5c78ab1-0436-559d-a464-376e03b43ac8/scratchpad/qa2/`. Below, `shots/` means `.../qa2/shots/`.

## How this was tested

- **Screenshots:** every page (43, both languages) at 360, 768 and 1440, captured viewport by viewport while scrolling (0.9 s per step, 1.5 s on home) so the `content-visibility` sections and the play-once visuals render. Raw: `shots/<page>-<width>-NN.jpg`; contact sheets: `shots/sheet-<page>-<width>-0.jpg`.
- **Hero motion:** frames at 0, 1, 2, 4 and 8 s at 1440 and 360 in both languages (`shots/x-hero-*.png`, sheets `shots/heroframes-*.jpg`), a 5 s requestAnimationFrame trace, and a chip-clipping probe at 1024, 1280, 1440 and 1920.
- **Filled state:** a scratch copy with test values in `company` and a fully filled Dr Wisam profile (`/tmp/build-qa2-filled`, served on :4392) to test the WhatsApp button and float, the footer company block, the SCFHS badge, links and Person `sameAs` (`shots/fill-*.png`). Nothing in the repo was touched.
- **Automated per page:** status, title, description, robots, canonical, hreflang, OG image, H1 count, JSON-LD parse and types, FAQ JSON-LD vs visible text, duplicate ids, console errors, CSP violations, failed requests, horizontal overflow at 360/768/1440 (`meta.json`).
- **Functional (Playwright, `func.log`):** keyboard through all three desktop dropdowns (Enter, Tab in, Tab out, Escape, outside click, one-open-at-a-time), no-JS menus, the mobile menu at 360 (Escape, scroll, tap targets), every header and footer link and hash, the language switch on all 42 pages, the testimonial carousel and the journey scroller by keyboard (1440 and 360), FAQ, both calculators with Arabic digits, `-5e3`, empty and huge values, the form (empty submit, bad email, `?interest=` for all six values plus a bogus one), both thanks pages, 20 redirects and the 404. Nothing was submitted, locally or live.
- **Accessibility:** axe-core 4.10 (WCAG 2.1 AA + best practice) on 13 pages after the visuals played; reduced-motion emulation; focus styles.
- **Lighthouse 12.8 mobile:** 8 pages on the header-faithful local server (no compression), then 3 pages on a compressing server (`npx serve`) to approximate Netlify. JSON in `qa2/lh/`.
- **Stats:** 4 spot-checked against their sources (see 2.6). Three source URLs were blocked by the WebFetch permission prompt (not answered): `portal.nphies.sa/ig/CodeSystem-adjudication-reason.html`, the KPMG Wave 25 article, and `vision2030.gov.sa/.../health-sector-transformation-program`. `finovasolutions.tech/about/` was blocked too, so the Finova figures were checked against the Finova repo instead.
- **`npm run check`:** passes (lockfile, astro check, build, seo-check, names self-test, forbidden-names, deploy-check).

## What passed (no action needed)

- **Finova boundary:** in rendered HTML, Finova appears only on `/about/`, `/en/about/`, both Astafa pages and once on each home page (the attribution line). It is absent from the nav, hero, product pages, footer, `llms.txt`, `llms-full.txt`, every JSON-LD block outside About/Astafa, and the OG images I opened (home, Astafa, Dr Wisam, IoT). No Awaaz Labs, Layla, Ordium or QualiCall anywhere.
- **Testimonials are verbatim:** all four English quotes match `finova-website/components/premium/voices.tsx` word for word, apart from the bracketed brand names: "[The team]", "[The team’s voice agent]", "[The team’s]". Names, role and company match. Arabic carries «ترجمة عن الإنجليزية». The heading is "In the words of the team’s clients" / «ماذا قال عملاء الفريق». Nothing anywhere calls them NEXDAN's clients (I grepped for "our clients", «عملاؤنا» and similar).
- **The pilot:** set as plain text with no quotation marks ("Dr Wisam reports…" / «ويقول د. وسام إن…»). The disclosure is visible on all four placements: home, AI hub, follow-up and Dr Wisam's page, in both languages.
- **Sirius case and figures:** "around 400 clinics", 20 → about 50 checks a day, 26 projects in four regions and 7+ agents all match the Finova repo (`app/customers/sirius-solutions/page.tsx`, `lib/about.ts`).
- **SEO structure:**
  - Titles (22–58 characters) and descriptions are unique, with one H1 on every page.
  - With `SITE_URL` set, every canonical and hreflang points at `https://nexdan-sa.netlify.app` and is self-referencing and reciprocal (43 pages, 0 errors).
  - JSON-LD parses on every page, and the FAQPage text equals the visible FAQ.
  - Person schema is on all six founder pages, with no `sameAs` while no links exist. In the filled test, `sameAs` held exactly the LinkedIn and ORCID URLs given.
  - The sitemap has 40 URLs, including all six founder pages and the solution pages. robots.txt points at the right sitemap.
  - Every page has its own OG image in each language (20 + 20).
- **Menus:**
  - Every dropdown is reachable by Tab, opens with Enter, closes with Escape (focus returns to the summary) and closes when focus or the pointer leaves. Only one is open at a time.
  - Without JS, every `<details>` still opens.
  - At 360 the menu panel scrolls, has no tap target under 44 px, closes with Escape and does not overflow.
- **WhatsApp and company details (filled test):**
  - The button shows in the header and the mobile menu, and the float shows bottom inline-end, mirrored in RTL.
  - None of these render, and there is no `wa.me` link, while `company.whatsapp` is empty (local and live).
  - The footer shows the legal name, CR, city, address and phone only when they are set.
- **Founder pages:** handle empty data well: initials avatar, role and one "more details coming soon" line. In the filled test, specialty, classification, the SCFHS badge with its verification note, LinkedIn, ORCID, focus, education and experience all render correctly.
- **Functionality:**
  - Language switch maps to the equivalent page on all 42 pages.
  - Carousel: ARIA tabs, arrows mirrored in RTL, Home/End, inactive panels `inert` and `aria-hidden`, no autoplay.
  - Journey scroller: Prev/Next follow RTL, and focusing a card scrolls it into view.
  - Calculators accept Arabic-Indic digits and clamp values.
  - Form: validation messages in the page's language, focus moves to the first invalid field, and `?interest=` pre-fills and relabels the button.
  - Thanks pages render, all 20 redirects return 301 to the right target, and unknown paths return the bilingual 404 with status 404.
- **Motion:**
  - The hero runs at 60 fps: 301 frames in 5 s, none over 34 ms, max 17 ms, at 1440 in both languages.
  - The flagship moments resolve correctly ("Ready to submit"; the WhatsApp confirmation slides in).
  - Under reduced motion, 0 animations run on home, claims or IoT, and the final states show.
- **Quality checks:**
  - axe: 0 violations on 13 pages.
  - No console errors, CSP violations or failed requests on any page at any width.
  - No horizontal overflow on any indexable page at 360, 768 or 1440 (only the noindex style guide overflows by 3 px at 360).
- **Performance:**
  - Lighthouse mobile with compression: 97 on `/`, `/claims/` and `/solutions/software/`, with CLS 0 everywhere.
  - On the uncompressed local server the scores are 85–99. The difference is text compression alone (Lighthouse "uses-text-compression": 201 KiB), which Netlify provides.
  - Accessibility, Best Practices and SEO score 100, except one transient contrast hit on `/en/solutions/software/` (see L13).

---

## Critical

### C1. "Our co-founders are Saudi doctors" is untrue: one of the three co-founders is the technical partner
- **Pages:** `/about/` + `/en/about/` (story), `/saudi-ai/` + `/en/saudi-ai/` (feature row, FAQ table, founder note), and `llms-full.txt`.
- **Evidence:**
  - `about.ts:129`: "Our co-founders, who are Saudi doctors, saw claims come back rejected…". Arabic `about.ts:42`: «رأى شركاؤنا المؤسسون، وهم أطباء سعوديون…».
  - `saudi-ai.ts:198`: "Our co-founders are Saudi doctors…" / `:69` «شركاؤنا المؤسسون أطباء سعوديون».
  - `saudi-ai.ts:239`: "A Saudi company whose co-founders are Saudi doctors." / `:110`.
  - The founder note at `saudi-ai.ts:243-250` is written in a doctor's first person ("From inside the clinic, we saw…") and signed "NEXDAN’s co-founders" / «الشركاء المؤسسون لنيكسدان».
  - The same About page shows three founder cards, one of them Astafa Ali, "Co-founder and technical partner" (`shots/sheet-about-1440-0.jpg`). The site's own nav text gets it right: «أطباء سعوديون وشريك تقني» / "Saudi doctors and a technical partner".
- **Why it matters:** trust in the founders is the reviewer's first point. A buyer who reads the About page sees a contradiction about who founded the company.
- **Fix:**
  - Change the AR and EN pairs to "Two of our co-founders are Saudi doctors" / «اثنان من الشركاء المؤسسين طبيبان سعوديان».
  - Make the FAQ answer "A Saudi company co-founded by two Saudi doctors and a technical partner." / «شركة سعودية أسّسها طبيبان سعوديان مع شريك تقني».
  - Re-sign the founder note "Dr Wisam and Dr Abdul Rahman, co-founders" / «د. وسام ود. عبدالرحمن، الشريكان المؤسسان», or rewrite it in the company's voice.
  - Rebuild llms-full.

## High

### H1. Hero map chips are cut off by the screen edge in Arabic at common laptop widths
- **Page:** `/` (Arabic, the default page) at 1024–1440. English is affected at 1024.
- **Evidence:**
  - Probe (`chipclip.cjs`) results for `/`:
    - 1280: IoT chip at x −74 to 79 and booking chip at −59 to 135;
    - 1440: IoT chip −19 to 135 and booking chip −3 to 191;
    - 1024: IoT chip −51 to 103 and booking chip −39 to 155.
  - For `/en/` at 1024: note chip at 834 to 1061 (viewport 1024).
  - At 1280 the western coast, Tabuk and «المدينة المنورة» are also cropped.
  - Screenshots: `shots/x-hero-ar-1280-12s.png`, `shots/x-hero-ar-8000-left.png` («ثلاجة اللقاحات · 4.2°م» is cut mid-word).
- **Why:** the map bleeds to the inline-end edge, and `.hero-map { overflow: clip }` crops anything past the viewport. The chips over the western cities (Madinah, Jeddah) sit at the edge in RTL.
- **Fix:**
  - In `visuals/HeroMap.astro`, clamp each chip inside the stage: compute the chip's inline offset in site.js and limit it to `[8px, stageWidth − chipWidth − 8px]`, or flip chips over western cities to open toward the map's centre in RTL (`.chip[data-side=in]`).
  - Below 1600px, stop the bleed: give `.hm-stage` `margin-inline-end: 0` and scale the map to the column, so the whole Kingdom stays visible.
  - Re-run the probe at 1024/1280/1440/1920 in both languages.

### H2. Pictogram icon tiles are still on six page types (owner: "Don't use vector icons")
- **Pages and evidence:**
  - `sections/SRisk.astro:14` renders a 52 px shield "seal" in a white disc (`iconSvg('shield', 26)`) on `/claims/`, `/ai-agents/receptionist/` and `/solutions/software/`, both languages. Visible at `shots/en_solutions_software-1440-04.jpg`, above "A free Wave 25 readiness check".
  - `sections/SProse.astro:45` renders `.c-ic` `iconSvg('shield', 20)` on `/trust/`, `/privacy/` and `/guides/nphies-claim-rejections/`, both languages.
  - CLAUDE.md now says "No icon tiles (v2)", yet these two survived.
- **Fix:** delete the `.seal` span and its CSS in SRisk, and the `.c-ic` span in SProse. Replace each with a 3 px oasis inline-start rule (as Callout now does) or nothing. Then add `shield` to a deny-list in `forbidden-names.mjs` or a small lint so pictograms cannot return.

### H3. Patient follow-up page has no 997 emergency notice, although its agent calls and messages patients
- **Pages:** `/ai-agents/patient-follow-up/` + `/en/ai-agents/patient-follow-up/`.
- **Evidence:**
  - The page has 0 occurrences of 997, "emergency" or «طوارئ».
  - It shows "Phone call: The AI assistant called to confirm…" and post-visit messages, and only says "Any medical question goes to the clinic team."
  - The receptionist page and AI hub carry the notice. BRIEF-v2: "agents administrative only, with the 997 emergency notice."
- **Fix:**
  - In `patient-follow-up.ts`, add the same line used on the receptionist page to the reminder timeline caption and to the "Do follow-up messages include medical advice?" answer, in both languages: "Every call opens with a notice: in an emergency, call 997. Messages that mention urgent symptoms are passed to the clinic at once." / «تبدأ كل مكالمة بتنبيه: للحالات الطارئة اتصل على 997، وتُحوَّل الرسائل التي تذكر أعراضاً عاجلة إلى العيادة فوراً.»
  - Add the same to `llms-full`.

### H4. The LEAP 2026 figure cites a source that does not say it
- **Pages:** `/` + `/en/` (track record), `/about/astafa-ali/` + `/en/about/astafa-ali/` (linked).
- **Evidence:**
  - The figure reads "LEAP 2026 · Represented Pakistan’s AI ecosystem, Riyadh. Source: Technical partner’s website" (link to `https://finovasolutions.tech`).
  - The Finova repo at 9aa8643 mentions LEAP only as "Partnership with Address of Technology, Jeddah, and an MoU with Al Diwan" (`lib/about.ts:139`) and "formed through LEAP" (`app/partners/page.tsx:39`). Nothing says it represented Pakistan's AI ecosystem.
  - `proof.ts:52` admits it: "added on the owner's direct statement". A visible "Source:" that does not support the claim breaks the claim rules.
  - It is also the most dominant figure on the page (see M3), and "Pakistan’s AI ecosystem" sits awkwardly under a "Saudi-made" positioning.
- **Fix:**
  - Either link to a page that states it (a LEAP exhibitor list or a Pakistani government or P@SHA announcement), or reword it to what the cited source supports: "LEAP 2026, Riyadh · MoU with Al Diwan and a partnership with Address of Technology" (and the Arabic equivalent).
  - Or remove the figure.
  - The owner should decide whether "Pakistan" belongs on the NEXDAN home page at all.

### H5. Track-record figures on home have no source link (claim rule: "Every statistic carries a visible source link")
- **Pages:** `/` + `/en/`.
- **Evidence:**
  - `STrackRecord.astro` renders `Source: The technical partner’s published company profile` as plain text for 26, 7+, LEAP and the Sirius 20→50 case.
  - The comment in the file explains that this keeps the Finova domain off home. Live WebFetch shows no link.
- **Fix:** keep Finova's domain off home, but link each source label to the internal anchor on Astafa's page, where the linked sources already are: `href={href(lang,'founderAstafa') + '#partner-title'}`, labelled "Source: the technical partner's published profile (details)".

## Medium

### M1. The Finova attribution line sits under the pilot, so the pilot reads as a pre-NEXDAN Finova project
- **Page:** `/` + `/en/` track record.
- **Evidence:**
  - The order is figures, case, testimonials, pilot ("Dr Wisam’s clinic piloted Sara…"), then "Projects delivered by the team at Finova Solutions… before NEXDAN was founded." (`shots/sheet-home-ar-1440-0.jpg`, frame 8).
  - The pilot is a NEXDAN co-founder's clinic, not a Finova project from before NEXDAN.
- **Fix:** in `STrackRecord.astro`, move `<p class="attr">` directly under the testimonials grid (`.tr-grid`), and render the pilot after it as its own block with its own heading.
- **Owner confirmation needed:** whether "Sara" is the NEXDAN Follow-up/Reception product, or a Finova product of another name (content-notes already asks). On the follow-up page the pilot sits under "NEXDAN Follow-up" and implies it.

### M2. The Sirius metric bars have no labels, and screen readers hear "20 50 about"
- **Page:** `/` + `/en/`.
- **Evidence:**
  - Two bars show "20" and "50", then "about" on its own line. Nothing says which bar is by hand and which is with the agent.
  - Text output is «عمليات التحقق من التأمين يومياً 20 50 تقريباً» / "Insurance verifications a day 20 50 about". Live WebFetch read it as "2050".
- **Fix:** add `metric.beforeLabel` / `afterLabel` ("By hand" / "With the voice agent", «يدوياً» / «مع الوكيل الصوتي») inside each `.bar` as text, and put the unit on the value: "about 20", "about 50".

### M3. The LEAP 2026 figure is misaligned in RTL and dwarfs the real numbers
- **Page:** `/` at 768 and 1440 (Arabic), `/en/` at all widths (size).
- **Evidence:**
  - "LEAP 2026" wraps to two lines at 5.5rem. In RTL it sits flush left in its column while "26" and "7+" sit flush right (`shots/sheet-home-ar-1440-0.jpg` frame 6, `shots/sheet-home-ar-768-0.jpg` row 2).
  - The cause: `.fv` has `dir="ltr"`, and once the text wraps the span fills the column and aligns left.
- **Fix:** when the value is not numeric, render it with `.fv.text { font-size: clamp(1.75rem, 1.2rem + 2vw, 2.75rem); text-align: start; }` and drop `dir="ltr"` (use `<bdi>` around the Latin text). This also resolves the visual dominance.

### M4. `llms.txt` and `llms-full.txt` miss the new pages
- **Evidence:**
  - Live `llms.txt` lists 35 URLs, with no founder pages.
  - `lib/llms.ts:131` `fullOrder` omits `software`, `it`, `iot` and all three founders, so `llms-full.txt` has no solution or founder content.
  - BRIEF-v2: "New pages must be added to routes.ts, the sitemap, llms.txt…".
- **Fix:**
  - Add a "Founders" group (`founderWisam`, `founderAbdulRahman`, `founderAstafa`) to `groups` in `llms.ts`.
  - Add `software`, `it` and `iot` to `fullOrder`, and add a `founders` renderer that prints name, role and any set specialty or SCFHS number.

### M5. The IT page claims experience and deployments NEXDAN does not yet have
- **Pages:** `/solutions/it/` + `/en/solutions/it/` (FAQ "Do you work with organisations outside healthcare?").
- **Evidence:** `it.ts:197`: "We deliver cloud, systems integration, security and support to organisations across sectors in the Kingdom. Our experience with healthcare systems, such as medical record integration and NPHIES, is especially useful…". Arabic `it.ts:98`: «وخبرتنا في الأنظمة الصحية، مثل ربط السجلات الطبية ومنصة نفيس». BRIEF-v2: "These are services, not existing deployments."
- **Fix:** "Yes. We offer cloud, systems integration, security and support to organisations in any sector. Because we build for healthcare first, we design around medical-record integration and NPHIES from the start." The Arabic should match.

### M6. Company details never reach the Organization schema or the contact page body
- **Pages:** all pages (schema); `/contact/` + `/en/contact/`.
- **Evidence:**
  - In the filled build, Organization JSON-LD still has only name, url, email, logo, areaServed and contactPoint: no `telephone`, `address`, `legalName` or CR identifier.
  - On `/contact/` the phone, city and WhatsApp appear only in the footer, not beside the form.
  - BRIEF-v2: "The contact page shows phone/WhatsApp/city when set. Organization schema gets them when set."
  - This is latent today, since `company` is empty.
- **Fix:**
  - In `lib/schema.ts`, read `company` and add, when set: `legalName`, `telephone`, `address: {PostalAddress, addressLocality: city, streetAddress, addressCountry: 'SA'}`, `identifier: {PropertyValue, propertyID: 'CR', value: cr}`, and `contactPoint.telephone`.
  - In `SForm.astro`'s aside, render phone (tel:), a WhatsApp button and the city when set.

### M7. The founder pages are thin and indexable today
- **Pages:** the six founder pages.
- **Evidence:**
  - `/about/dr-abdul-rahman/` has 73 words in `<main>` and `/en/about/dr-wisam/` has 139: an initials avatar, "Co-founder" and «سنضيف بقية التفاصيل قريباً».
  - Person schema carries only "د. عبدالرحمن" with no surname.
  - The OG cards read "Dr Wisam, co-founder of NEXDAN".
- **Fix (until the owner sends names and data):** add `noindex` to founder pages whose person has no `specialty` and no bio (a computed `robots` in `Founder.astro`), and exclude them from the sitemap via the sitemap `filter`. Remove both once the data arrives.

### M8. The hero on phones hides the map below the fold, and the English desktop H1 runs to six lines
- **Pages:** `/` + `/en/` at 360; `/en/` at 1280–1440.
- **Evidence:**
  - At 360 the first screen is headline, lead and two full-width buttons. The map starts at about y 460 and its chip is below the fold (`shots/heroframes-ar-360.jpg`).
  - At 1440 the English H1 "Smarter healthcare across the Kingdom: protected revenue, more time for patients" takes six lines at 17ch (`shots/fill-en-1440-top.png`).
- **Fix:**
  - On phones, put the CTAs side by side (`.actions { display:flex; flex-wrap:nowrap }`, `.btn-sm`) or move the secondary CTA under the map, so the map shows above the fold.
  - For the English H1, widen `max-inline-size` to 22ch, or shorten it to "Smarter healthcare across the Kingdom" with the rest as the lead.

### M9. Orphan word in the journey heading on phones
- **Page:** `/` at 360 (Arabic); English is tight.
- **Evidence:** «الذكاء / الاصطناعي / في / رحلة المريض» runs to four lines with «في» alone, because the heading shares its row with the Prev/Next buttons (`shots/home-ar-360-06.jpg`).
- **Fix:** in `SJourney.astro`, below 600px stack the head (`flex-direction: column; align-items: flex-start`) and put the buttons under the heading.

### M10. Owner decision: disclosure on the testimonials
- **Page:** `/` + `/en/`.
- The pilot carries a co-founder disclosure, but the testimonials carry none. If any testimonial giver has a personal or ownership connection to the team behind NEXDAN (beyond being a client), add a one-line disclosure under that quote, as is done for the pilot. Owner to confirm.

### M11. Digit-roll strips leak into page text
- **Pages:** `/` + `/en/` and every page with `[data-count]`.
- **Evidence:**
  - After the roll, `innerText` of the figure reads "26 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 projects in four regions".
  - The strips are `aria-hidden`, but they are visible text to copy-paste, to JS-rendering crawlers and to AI summarisers.
- **Fix:** in `site.js` `prepRoll`, after the roll's `transitionend`, replace `.roll` with a plain text node of the final value. Or render the strip digits with CSS `content` (`.strip::before { content: '0\A 1\A …' }`) so they are not DOM text.

### M12. The solution pages' header CTA does not pre-select "solutions"
- **Pages:** `/solutions/software|it|iot/` (+ en), `/ai-agents/`.
- **Evidence:** `lib/links.ts` `pageInterest` has no entry for `software`, `it`, `iot` or `agents`. The header "Request a demo" on IoT goes to `/contact/` with nothing selected.
- **Fix:** add `software: 'solutions', it: 'solutions', iot: 'solutions'` to `pageInterest`. Optionally add `agents: 'receptionist'`.

## Low

- **L1. RTL bidi of units in Arabic sensor UIs.**
  - Pages: `/solutions/iot/`, the home solutions tile, the hero chip.
  - Evidence: `SensorDashboard.astro:28` `<span dir="ltr">{value}<small>{unit}</small></span>` puts «م°» on the right of "8.6", so it reads unit-first in RTL (`shots/x-iot-bidi.png`).
  - Fix: use `dir="auto"` (or `<bdi>` for the number only) so it reads «8.6 °م».
- **L2. The claims flagship shows a red tick on the flagged MRI line before the fix.**
  - Page: `/` + `/en/`.
  - Evidence: `SFlagshipClaims.astro:95` colours the check icon red (`shots/en-1440-02.jpg`).
  - Fix: render `alert` (or `x`) for `state === 'flag'` and swap to `check` when `sc-flag-mark` ends.
- **L3. The claims-page scan light hides the line it passes.**
  - Page: `/claims/` at 360.
  - Evidence: an opaque teal bar covers «رنين مغناطيسي للركبة» mid-scan, and the bar is 5 px wider than the card on each side (`shots/claims-360-05.jpg`).
  - Fix: make the light `mix-blend-mode: multiply` with alpha ≤ 0.25, and use `inset-inline: 0` inside the card.
- **L4. Journey Prev/Next buttons are shown disabled at 1440, where all four cards fit.**
  - Fix: hide `.scroller-nav` when `scrollWidth <= clientWidth` (site.js already measures this).
- **L5. The hero wash reads as a soft teal smudge on phones.**
  - Page: `/` at 360.
  - Evidence: `shots/x-hero-ar-360-0.png`. `SHeroMap.astro:39` `::before` is 70% wide and 120% tall.
  - Fix: below 760px use `inset: auto 0 0 0; block-size: 60%`, centred under the map, or drop it.
- **L6. The language switch drops `?interest=`.**
  - Evidence: `/contact/?interest=receptionist` → EN link `/en/contact/`.
  - Fix: in site.js, append `location.search` to `.lang-link` on the contact pages.
- **L7. The sitemap has no `xhtml:link` alternates.**
  - The HTML hreflang is correct, so this is optional.
  - Fix: `@astrojs/sitemap` `i18n: { defaultLocale: 'ar', locales: { ar: 'ar-SA', en: 'en' } }`.
- **L8. The Service JSON-LD `name` on the solution pages is the full H1 sentence.**
  - Example: "IT solutions: cloud, systems integration, security and support for your organisation".
  - Fix: use the short label ("IT solutions" / «حلول تقنية المعلومات») and keep the sentence as `description`.
- **L9. The OG cards print "nexdan.sa", but the site and canonicals are on nexdan-sa.netlify.app.**
  - The cards are also text-only (no map), so the shared link does not carry the visionary look.
  - Fix: pass `SITE_URL`'s host to `scripts/og-images.mjs`. Consider the map silhouette on the home and AI hub cards.
- **L10. Copy that is out of date or awkward.**
  - The 404 page still says «الوكلاء الأذكياء» / "AI agents" (the nav now says «الذكاء الاصطناعي»).
  - Astafa's Arabic page uses the Latin "Astafa Ali" in its title and H1 (owner TODO).
  - Arabic quotes use “ ” where «» is the house style elsewhere: set `blockquote:lang(ar) { quotes: '«' '»'; }`.
- **L11. Text is truncated in an outcome ticker at 360.**
  - Evidence: "Prior authorisation missi…" (EN).
  - Fix: allow two lines (`-webkit-line-clamp: 2`) or shorten to "Prior auth missing".
- **L12. The pilot's result line is bold oasis green, styled like a measured outcome.**
  - It is self-reported. Fix: set `.p-res` to normal weight in `--fg`.
- **L13. Transient contrast failure during the e-invoice flow.**
  - Evidence: Lighthouse flagged "Invoice issued" at 2.5:1 (#9ea4ad on white) on `/en/solutions/software/` while the flow was animating. axe after the animation passed.
  - Fix: start pending steps at `--fg-muted` (≥ 4.5:1) and animate only the marker.
- **L14. The WhatsApp float covers content at 360 (filled test).**
  - It overlaps the SCFHS badge note on founder pages (`shots/fill-_about_dr-wisam_360-0.png`). It does not cover any CTA.
  - Fix: add `padding-block-end: 88px` to `main` on phones when the float exists.
- **L15. Home copy length.**
  - Visible non-UI copy, excluding the FAQ: about 248 AR / 274 EN words.
  - The track-record section alone is 279/316 words, because all four quotes are in the DOM.
  - On target in Arabic and slightly over in English. Trimming the case line or the intro gets English under 250.

---

## Owner inputs still blocking the proof the reviewer asked for

These are not bugs, but the site cannot answer the reviewer's points 1–3 until they arrive:
- full names, specialties, SCFHS numbers, photos and LinkedIn for both doctors;
- `company`: legal name, CR, city, phone and WhatsApp;
- a verbatim pilot quote from Dr Wisam, and confirmation of what "Sara" is;
- a real source for the LEAP line;
- whether `info@nexdan.sa` and `nexdan.sa` are live.

## 2.6 Stats spot-check

| Stat (page) | Source | Result |
|---|---|---|
| 47.3% documentation-related, 86.2% without CDI, 203 claims (claims, documentation, guide) | Dovepress, Alumran et al., 11 Apr 2026 | Matches. The article itself is inconsistent on the period (2023, against Jan 2023 to Dec 2024); the site does not state a period. |
| SAR 187,500 and 1 Feb 2027 (software) | ZATCA Wave 25 news page (KPMG URL blocked) | Matches ZATCA: "exceeded (SAR 187,500) during 2022–2025", integrate "by no later than February 1, 2027". |
| More than 31 million (Sehhaty) and 241 facilities (Saudi AI) | MoH, 20 Jun 2026 | Matches: "More than 31 million people have benefited from the Sehhaty app"; "241 connected healthcare facilities" (SEHA Virtual Hospital). |
| 26 projects in four regions, 7+ agents (home, Astafa) | Finova repo `lib/about.ts` (live page blocked) | Matches. |
| LEAP 2026 "represented Pakistan's AI ecosystem" | finovasolutions.tech | Not supported by the source (H4). |
| 71 codes, 100% unified record | NPHIES IG, Vision 2030 | Not re-checked: fetch blocked. They were verified in round 1 (qa-report.md). |

## Lighthouse (mobile)

| Page | Local, uncompressed: Perf / A11y / BP / SEO | LCP | With compression: Perf |
|---|---|---|---|
| `/` | 85 / 100 / 100 / 100 | 3.8 s | 97 (LCP 2.5 s) |
| `/en/` | 94 / 100 / 100 / 100 | 2.9 s | |
| `/claims/` | 88 / 100 / 100 / 100 | 3.6 s | 97 |
| `/en/claims/` | 94 / 100 / 100 / 100 | 2.8 s | |
| `/solutions/software/` | 89 / 100 / 100 / 100 | 3.5 s | 97 |
| `/en/solutions/software/` | 94 / 96 / 100 / 100 | 2.8 s | |
| `/about/dr-wisam/` | 95 / 100 / 100 / 100 | 2.9 s | |
| `/en/about/astafa-ali/` | 99 / 100 / 100 / 100 | 2.1 s | |

- CLS is 0 on every page, and the H1 is the LCP element.
- The Arabic home is 222 KB of HTML (37 KB gzipped), with 1,465 DOM nodes and about 77 KB of unused inline CSS (mostly the mega-menu MiniUi previews repeated on every page).
- It is fine with compression, but it is the first thing to trim if the live score dips below 90: lazy-render the mega-menu previews, or move the shared header CSS into one cached file.

## Top 10 fixes

1. **C1:** correct "our co-founders are Saudi doctors" on About, Saudi AI and llms-full, and re-sign the founder note.
2. **H1:** keep the hero chips and the whole map inside the viewport in Arabic at 1024–1440.
3. **H2:** remove the shield icon tiles from SRisk and SProse (claims, receptionist, software, trust, privacy, guide).
4. **H3:** add the 997 notice to the patient follow-up page.
5. **H4:** source or reword the LEAP 2026 figure.
6. **H5:** link the home track-record sources to Astafa's page.
7. **M1:** move the Finova attribution above the pilot so the pilot is not read as a Finova project, and confirm what "Sara" is.
8. **M2 + M3:** label the Sirius before/after bars and fix the LEAP figure's size and RTL alignment.
9. **M4 + M5:** add founder and solution pages to llms.txt and llms-full, and remove the IT page's "our experience… NPHIES" claim.
10. **M6 + M7:** wire `company` into the Organization schema and the contact page, and noindex empty founder pages until their data arrives.

## Verdict

v2 is a large step up and mostly meets the owner's brief.
- **What works:** a living Saudi map hero, AI and Solutions mega-menus with UI previews, product moments in place of icon tiles, smooth 60 fps motion that respects reduced motion, and a clean proof section with verbatim, bracketed quotes and a disclosed pilot.
- **Technical health:** strong (axe 0, CLS 0, no CSP errors, 97 with compression, `npm run check` green).
- **Before clients see it:**
  - fix the false "co-founders are Saudi doctors" line (C1);
  - fix the clipped hero in the default Arabic view on laptops (H1);
  - remove the two remaining icon tiles (H2);
  - add the 997 notice to follow-up (H3);
  - source or reword the LEAP claim (H4).
- **What still limits trust:** the empty founder and company data, which the owner has to supply.
- **Overall:** not ready to show until C1 and H1–H4 are fixed. After those, it is presentable.
