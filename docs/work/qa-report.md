# NEXDAN website: independent QA and audit

- **Audited:** commit `53f47d8` (main). It is live at https://nexdansa.netlify.app: the live `/en/`, `/en/contact/`, `/.well-known/security.txt` and the `/demo` redirect match the local build.
- **Date:** 1 December 2026.
- **Auditor:** QA agent. I changed nothing in the repo and made no commits.

## How this was tested

- **Build:** `npx astro build --outDir /tmp/build-qa` (32 pages). The project's own checks pass on that build: `forbidden-names`, `deploy-check`, `seo-check`, and `npm audit --omit=dev` with 0 vulnerabilities.
- **Server:** `scripts/netlify_server.py` on ports 4331 and 4332, with the production headers and redirects from `netlify.toml`.
- **Screenshots:** every page (15 page types, plus the 404, in both languages) at 360, 768, 1280 and 1920. Each page was scrolled through so the visuals played, then captured full page. `content-visibility` was forced to visible only in the test, because the site's `content-visibility:auto` leaves off-screen sections blank in a full-page capture.
  - Raw captures: `/tmp/claude-0/-home-claude/a5c78ab1-0436-559d-a464-376e03b43ac8/scratchpad/qa/shots/`
  - Contact sheets: `.../scratchpad/qa/t360/`, `.../qa/t768/`, `.../qa/t1280/`, `.../qa/t1920/`
  - Functional captures: `.../qa/func/`
- **Automated checks per page, every width and language:** horizontal overflow, elements outside the viewport, clipped text, broken images, missing alt text, console errors and failed requests.
- **Functional tests (Playwright):**
  - keyboard: Tab order, the dropdown (Enter, Tab, Escape, outside click), skip link
  - the mobile menu
  - both calculators with edge inputs
  - FAQ by click and by keyboard
  - the reason-code search and filters
  - the form in both languages: validation, Arabic-Indic phone digits, `?interest=` and referrer pre-fill, `?n=` carry-over, honeypot, and the POST action (intercepted locally, never sent to the live site)
  - the thanks-page tailoring
  - reduced motion and no-JS rendering
  - focus rings
  - axe-core on 30 pages at 1280 and 360
- **Lighthouse (mobile):** six pages, run against the local server. That server has no Brotli or HTTP/2, so live scores should be higher. Reports: `.../scratchpad/qa/lh/`
- **Sources:**
  - All 17 external source URLs were extracted.
  - 9 were opened and compared with the claim on the page: Argaam, Dovepress (Alumran et al.), KPMG, MoH 20 Jun 2026, NPHIES introduction, the NPHIES Adjudication Reason code system, SFDA MDS-G27, Vision 2030 HSTP, Al Tamimi and Clyde & Co.
  - The site's 71-code table was diffed against the official NPHIES code system: all 71 codes and their English wording match, and no unofficial code appears anywhere.
- **Could not verify:**
  - Whether `nexdan.sa` resolves, and whether the `info@nexdan.sa` mailbox exists. WebFetch permission timed out and the shell cannot reach DNS.
  - Live response headers: WebFetch does not expose them. Headers were checked against `netlify.toml` through the local simulator. Real proof the CSP holds: the browser blocked axe-core's inline injection with a `script-src 'self'` violation until the test context bypassed the CSP.

## What passed (no action needed)

- **Brand boundary:**
  - Finova appears only on `/about/` and `/en/about/`: page text, alt text and Person JSON-LD.
  - It is absent from the footer, `llms.txt`, `llms-full.txt`, all 28 OG images (checked visually), JSON-LD on other pages and the sitemap.
  - There is no Awaaz Labs, Layla, Ordium or QualiCall, in any spelling, in either script.
- **No official programme name:** no "صنع في السعودية", "Saudi Made" or "Made in Saudi". The site uses the allowed «سعودية الصنع والهوية».
- **Contact placeholders:** the only email is `info@nexdan.sa`, and there is no phone or WhatsApp number. The only numbers are format examples in validation messages (see L4).
- **No invented proof:** no clients, logos, testimonials, ratings or certifications. Trust says plainly "We currently hold no certification or accreditation from any regulator."
- **Statistics:** every one carries a visible source link (`rel="noopener"` and `target="_blank"` on all 136 external links). The 9 sources I opened support the figures, with one wording nuance (M4).
- **SEO structure:**
  - Unique titles and descriptions (120–162 characters) and exactly one H1 on every indexable page.
  - Self-canonicals, and hreflang ar-SA / en / x-default that is reciprocal on every pair.
  - JSON-LD parses on every page, and the visible FAQ text equals the FAQPage JSON-LD text in both languages.
  - The sitemap has no noindex pages; `robots.txt`, `llms.txt`, `llms-full.txt` and `security.txt` are present; there is an OG image per page and per language.
- **Parity:** Arabic and English have identical structure on every page: same counts of H1/H2/H3, links, external sources, details, tables, forms and inputs.
- **Language switch:** it maps to the equivalent page on all 15 page pairs. It is a quiet "EN" / "ع" in the header plus "English" / "العربية" in the footer.
- **Layout:** no horizontal overflow, clipped content, broken image or console error at 360, 768, 1280 or 1920, in either language.
- **Header and navigation:**
  - Skip link first in the Tab order.
  - The dropdown opens with Enter, Tab moves into it, and Escape closes it and returns focus to the summary. An outside click closes it, and hover does not open it.
  - The mobile menu opens, shows the current page, closes with Escape and locks body scroll. Its CTA carries the page's `?interest=`.
- **Form:**
  - **Validation:** messages appear in the page's language (four required fields), with a summary alert and focus on the first invalid field.
  - **Input handling:** Arabic-Indic phone digits are normalised (٠٥٠١٢٣٤٥٦٧ becomes 0501234567).
  - **Pre-fill:** `?interest=` pre-selects the choice and changes the button label, and a bogus value is ignored. The referrer path is captured as `source`. `?n=` writes the calculator figure into the message.
  - **Honeypot:** visually hidden, `aria-hidden` and `tabindex=-1`.
  - **Submission:** the POST goes to `/contact/thanks/` or `/en/contact/thanks/` with `form-name=demo-request`, and the thanks page tailors "what to prepare" to the choice.
- **Redirects:** all 22 rules behave as documented (`/ar/*` → `/`, `/demo` → `/contact/` and so on). Unknown paths return a real 404.
- **Motion and access:**
  - Reduced motion shows the final states with no running animations. No-JS shows all content.
  - Focus rings are visible everywhere: oasis on light, gold on the ink band.
  - axe-core finds no violations once the animations have finished. The only hits were mid-animation contrast on the claims journey's "Rejected" branch, and the final colours pass.
- **Lighthouse (mobile, local):** Accessibility, Best practices and SEO are 100 on all six pages. CLS is 0 everywhere and TBT is 50 ms or less.

---

## Critical

### C1. The AI agents "direct emergencies", which contradicts the no-triage rule on the same page

- **Pages:** `/ai-agents/receptionist/` (FAQ "What happens if a patient asks a medical question?", both languages) and `/ai-agents/` ("When the agent hands the conversation to your team" notes, both languages). The home FAQ's "urgent situation" wording is related.
- **Evidence:**
  - Receptionist FAQ (`src/i18n/pages/receptionist.ts:319`): "The agent does not answer medical questions, assess symptoms **or decide how urgent a case is**. … After hours, it records a callback request and **directs emergencies to the nearest emergency department**."
  - Agents hub (`src/i18n/pages/ai-agents.ts:244`): "After hours, the agent records the request … and directs emergencies to the nearest emergency department."
  - Home FAQ: "Any medical question **or urgent situation** is passed straight to a member of the clinic team."
- **Why it matters:**
  - To "direct emergencies", the agent must first decide that a call is an emergency. That is triage.
  - The brief's claim rules (no triage) and the SFDA MDS-G27 boundary depend on exactly this line.
  - The receptionist answer contradicts itself in two consecutive sentences.
- **Fix (both languages, with JSON-LD following automatically):** replace it with a universal, non-assessing message. For example: "After hours, every call opens with the same notice: for an emergency, call 997 or go to the nearest emergency department. The agent then records a callback request; it does not assess what the caller describes."
  - Confirm 997 (Red Crescent) or 911 (unified number) with the owners.
  - Change "or urgent situation" on home to "Any medical question, or any mention of symptoms, is passed straight to a member of the clinic team."

---

## High

### H1. Link previews, canonicals and the contact address all depend on nexdan.sa, which is not live yet

- **Pages:** every page, both languages, plus `robots.txt`, the sitemap, `llms.txt` and `security.txt`.
- **Evidence:**
  - Live `/en/` has `canonical=https://nexdan.sa/en/` and `og:image=https://nexdan.sa/og/en/home.jpg`.
  - `deploy-notes.md` §5 says nexdan.sa "does not resolve yet".
  - When the owners paste `nexdansa.netlify.app/...` into WhatsApp, LinkedIn or email, the crawler fetches the og:image from nexdan.sa, so the preview has **no image** (and `og:url` points to a dead host).
  - Search engines see every canonical pointing at an unreachable host.
  - `info@nexdan.sa` is the form fallback, the `security.txt` contact, the privacy-rights channel and the "we reply within one working day" address. If MX is not set up, mail bounces.
- **Fix, either:**
  - **(a)** Connect nexdan.sa now (deploy-notes §5, steps 1–6), or
  - **(b)** Until then, set `SITE_URL=https://nexdansa.netlify.app` in Netlify environment variables and redeploy. Canonicals, OG, sitemap and `llms.txt` all follow; nothing in code changes. Unset it on domain go-live and enable the commented forced redirect.

  In both cases, confirm `info@nexdan.sa` receives mail. Send a test from Gmail and from an outside domain, and turn on Netlify form notifications to it.

### H2. Claims of existing coverage and operations that nothing on file supports

- **Pages:** `/saudi-ai/` and `/en/saudi-ai/`.
- **Evidence:**
  - `src/i18n/pages/saudi-ai.ts:46` / `:173`: «نخدم المنشآت الصحية والأعمال في مناطق المملكة كافة» / "We serve healthcare providers and businesses across every region of Saudi Arabia."
  - The map beside it draws a route network between 11 named cities. Screenshot: `.../scratchpad/qa/t1280/ar-saudi-ai-1280-0.png`. Together they read as an existing client footprint, which the brief's "no invented … user counts" rule forbids implying.
  - `saudi-ai.ts:68` / `:195`: «وفريقنا يعمل بتوقيت المملكة وأيام عملها» / "our team works Saudi hours and working days". The team that builds and runs the product is the technical partner's (About page). `content-notes.md` already lists this as unconfirmed.
- **Fix:**
  - Turn the first claim into a statement of intent: «نبني حلولنا لمنشآت المملكة في كل مناطقها» / "Built for providers and businesses in every region of the Kingdom."
  - Remove the route lines from the map, or caption it «المدن الرئيسية في المملكة، لا مواقع عملاء» / "Main cities, not client locations".
  - Change the hours claim to something that is true, such as «ودعمنا متاح بتوقيت المملكة وأيام عملها» / "support is available in Saudi hours", only if the owners confirm it. Otherwise delete the clause.

### H3. Founder authority, the main proof lever without testimonials, is thin

- **Pages:** `/about/` and `/en/about/` (Co-founders), plus the Person JSON-LD.
- **Evidence:**
  - The founders appear as "Dr Wisam, Co-founder" and "Dr Abdul Rahman, Co-founder", with initials avatars and no surname, specialty, licence or bio. Screenshot: `.../qa/t1280/en-about-1280-0.png`.
  - JSON-LD: `"name": "Dr Wisam"`.
  - The brief says the site "must convert without testimonials: rely on … founder authority (Saudi doctors)". An enterprise buyer or a hospital CFO will read first names only as a gap.
- **Fix:** with the founders' approval, show for each:
  - full name
  - specialty
  - SCFHS classification
  - years in practice
  - one sentence on what they saw (claims, front desk)
  - a LinkedIn link, also added as `sameAs` on the Person schema

  Add `founder` on the Organization schema. Until approved, at least add full names.

### H4. Product and security claims stated as fact today, with no owner sign-off on record

- **Pages:** `/trust/`, `/claims/`, the `/ai-agents/*` pages and `/contact/`, both languages.
- **Evidence:** `content-notes.md` ("Every one of these must be true before launch") lists, unconfirmed:
  - **Trust, under "Today":** "Encrypted connections, role-based access, and a log of every access", "We sign a data processing agreement with every client" and "Every agent introduces itself as an AI assistant".
  - **Claims:** "The platform keeps a record of every check and every correction" and "Within 5 working days of receiving a complete file".
  - **Receptionist:** "books and changes appointments directly in your schedule" and "Around the clock, in Arabic and English".
  - **Everywhere:** "We reply within one working day".

  No confirmation is recorded in any notes file. If any product is not yet built or running, the present tense describes it as a working product.
- **Fix:**
  - Get written owner confirmation for each line in `content-notes.md` ("Claims needing owner confirmation").
  - Move anything not yet true into Trust's "Working towards" column, or rephrase as "in the pilot, we…".
  - Record the sign-off date in `content-notes.md`.

### H5. Arabic FAQ answers carry extra sentences and extra commitments the English lacks

- **Pages:** about 40 FAQ answers across home, claims, contact, trust, solutions, saudi-ai, guide, ai-agents, receptionist, documentation and follow-up.
- **Evidence:** the Arabic answers are systematically one sentence longer. Examples:
  - **Home, "Is NEXDAN a Saudi company?":** the Arabic adds «والطبيبان الشريكان يحددان ما تحتاجه المنشآت الصحية في كل منتج».
  - **Home, medical-advice answer:** the Arabic adds «ويعرّف كل وكيل بنفسه بوصفه مساعداً ذكياً».
  - **Home, "change our system":** the Arabic adds «وإذا تعذّر الربط المباشر… نبدأ بملفات التصدير».
  - **Receptionist, WhatsApp answer:** the Arabic adds «وتظهر المحادثات كلها للمشرف في سجل واحد».
  - **Receptionist, AI-disclosure answer:** the Arabic adds «ونعتمد صيغة التعريف مع العيادة قبل التشغيل».
  - **Trust, ISO:** the Arabic adds «ونحدّث الصفحة عند أي تغيير».
  - **Claims, cost:** the Arabic adds «ونوضح في العرض ما يشمله السعر وما لا يشمله».
  - **Contact, "senior manager":** the Arabic adds «ونرحب بانضمام زملائك إلى المكالمة».

  The owners asked for "the same sections, claims and links". These are extra commitments in one language only, and they also go into the Arabic FAQPage JSON-LD.
- **Fix:** for each FAQ in `src/i18n/pages/*.ts`, either add the same sentence to the English (the English answers have room; most are 40–50 words) or drop it from the Arabic. Any added sentence that is a commitment goes on the H4 sign-off list.

---

## Medium

### M1. Calculators: Arabic-Indic digits silently give zero, and the shown input can disagree with the result

- **Pages:** `/claims/` and `/ai-agents/receptionist/`, both languages.
- **Evidence** (Playwright typing into the `type="number"` fields; screenshot `.../qa/func/calc-arabic-digits.png`):
  - **Arabic-Indic digits:** typing «١٥٠٠» on an Arabic keyboard is rejected by the browser, so the value is `""` and every result shows **0** with no message. This is the default digit set on many Saudi phones (iOS and Android with Arabic numerals).
  - **Huge values:** "999999999" stays in the field, but results are computed on the silent max of 200,000 (shown: 20,000 claims and 57,600,000 SAR a year).
  - **Negative values:** "-5" stays in the field but is computed as 5 (the minus is stripped).
  - **Exponents:** "1e4" stays in the field but is computed as **14** (the "e" is stripped; the browser reads it as 10,000).
  - **Below the minimum:** "0" (min 50) gives all zeros, which is acceptable.
- **Fix:**
  - In `src/components/visuals/RoiCalculator.astro`, use `type="text" inputmode="numeric"` with `dir="ltr"` for the number fields.
  - In `public/js/site.js` §4, run `toLatinDigits()` (already defined in §6) before parsing.
  - On `change`/`blur`, write the clamped value back into the field and show a one-line hint ("Maximum 200,000"), so the field always shows what is being computed.

### M2. The home page shows a rejection in "passed" green (CSS specificity bug)

- **Pages:** `/` and `/en/`, card "Claims checked before submission", the line "BE-1-4 · Prior authorisation not obtained".
- **Evidence:**
  - Screenshot `.../qa/t360/en-home-360-0.png`, third column.
  - In `src/components/sections/SFeatures.astro:159-160`, Astro's scoping turns `.pl + .pl` into `.pl[data-cid] + .pl[data-cid]` (specificity 0,4,0), which beats `.pl.flag[data-cid]` (0,3,0). So the flag line gets `--oasis-deep` instead of `--fail`.
- **Fix:** change line 159 to `.pl + .pl:not(.flag) { … }`, or raise `.pl.flag` to `.pl + .pl.flag, .pl.flag { color: var(--fail); }`.

### M3. Bidi errors in Arabic source lines and stat prefixes

- **Pages:** Arabic pages at 360 px: `/claims/`, `/` and `/saudi-ai/`.
- **Evidence** (`.../qa/t360/ar-claims-360-0.png`, `.../qa/t360/ar-home-360-0.png`):
  - «المصدر: دليل تنفيذ نفيس: رموز أسباب القرار (Adjudication Reason)» wraps with the parentheses mis-placed: one line ends "Adjudication)" and the next starts "(Reason".
  - «العمران وآخرون، Risk Management and Healthcare Policy، أبريل 2026» renders as "Risk Management and مجلة ،العمران…" with the Arabic comma on the wrong side of "Policy".
  - Stats render as «13 + مليون» and «31 + مليون», with the plus sign between the number and the unit.
- **Fix:**
  - In `src/components/sections/Cite.astro` and `src/components/ui/Stat.astro`, wrap every Latin run inside Arabic text in `<bdi dir="ltr">…</bdi>`. Simplest: source titles stored in Latin get `<bdi>` automatically.
  - For prefixes, put the "+" inside the LTR number span («+13 مليون») or write «أكثر من 13 مليون».

### M4. Sehhaty figure: "users" where the source says people who benefited

- **Pages:** `/saudi-ai/` and `/en/saudi-ai/`.
- **Evidence:**
  - The page says "31 M+ users of the Sehhaty app" / «31 مليون+ مستخدم لتطبيق صحتي».
  - The MoH release of 20 Jun 2026 says "More than 31 million people have **benefited** from the Sehhaty app."
- **Fix:** "31M+ people have benefited from the Sehhaty app" / «أكثر من 31 مليون مستفيد من تطبيق صحتي».

### M5. Product names are inconsistent and two exist only in metadata

- **Pages:** site-wide, plus JSON-LD and `llms.txt`.
- **Evidence:**
  - The claims product is called "NEXDAN Claims" (hero), "Claims check" (breadcrumb and nav), "Pre-submission claims check" (footer and related cards), "claims platform" (FAQ) and "Claims checked before submission" (home).
  - "NEXDAN Follow-up" / «نيكسدان للمتابعة» and "NEXDAN Call Review" / «نيكسدان لجودة المكالمات» appear in `llms.txt` and the follow-up page's Service JSON-LD, but **never on any page**. Schema names that are not visible weaken entity matching.
  - The brief's gap #3 asks for consistent entity naming.
- **Fix:**
  - Pick one public name per product and one descriptive label, for example "NEXDAN Claims, the pre-submission claims check".
  - Use the name once in each product page's hero lede (the receptionist and documentation pages already do this).
  - Add "NEXDAN Follow-up" and "NEXDAN Call Review" to the follow-up page lede and its call-review section, or drop them from the schema and `llms.txt`.

### M6. No legal identity anywhere, and the privacy notice names no data controller

- **Pages:** `/privacy/` and `/en/privacy/`, plus the footer.
- **Evidence:** no legal entity name, Commercial Registration number or address appears anywhere. The privacy notice says "NEXDAN" only. `content-notes.md` marks it "DRAFT FOR LAWYER REVIEW" (CR number, retention, transfer wording).
- **Fix:**
  - Add the registered entity name, CR number and city to the privacy notice's opening and to the footer's legal line.
  - Have the notice reviewed before treating it as final.

### M7. No way to measure conversion

- **Pages:** site-wide.
- **Evidence:**
  - There is no analytics and no Search Console. Privacy says "no … third-party tracking tools".
  - The site was built for SEO and CRO (Corey Haines `page-cro` and `seo-audit` both assume measurement), but nobody will know which page or calculator produces requests.
- **Fix:**
  - Turn on Netlify form notifications now.
  - Add cookieless first-party analytics (Netlify Analytics is server-side and needs no CSP change; or self-hosted Umami/Plausible on a CSP-allowed origin). Update the privacy notice to match.
  - Register Search Console once the domain is live (seo-notes post-launch list).

### M8. The risk reversal is hollow in places (Hormozi value equation)

- **Pages:** `/claims/` and `/en/claims/` (offer and FAQ).
- **Evidence:**
  - "If you find nothing useful in it, you owe us nothing" sits on an offer that is already free, so it reverses no risk.
  - "If the measure is not met, the subscription is not renewed" describes the buyer's default right, not a guarantee.
- **Fix (owner decision):**
  - Either make the reversal real, for example: "If the one-branch pilot misses the measure we agreed in advance, you pay nothing for the pilot."
  - Or delete the empty sentence and lead with what the buyer keeps ("You keep the rejection map whatever you decide").

### M9. The pillar guide has no named expert

- **Pages:** `/guides/nphies-claim-rejections/` and the English version.
- **Evidence:**
  - "Written by: The NEXDAN team". The Article JSON-LD author is the Organization.
  - This is a health and finance (YMYL) topic, where named, qualified authorship is a main quality signal. `content-notes.md` already holds `reviewer: null` pending a co-founder.
- **Fix:** once a doctor co-founder agrees, render "Reviewed by Dr … (specialty)" with the review date, and add `reviewedBy` / `author` Person to the Article schema.

### M10. Arabic pages load slower than English pages (local Lighthouse)

- **Evidence** (mobile, local, no compression):

  | Page | Performance | LCP |
  |---|---|---|
  | `/` | 93 | 3.1 s |
  | `/claims/` | 91 | 3.3 s |
  | `/contact/` | 96 | — |
  | `/en/` | 97 | 2.5 s |
  | `/en/claims/` | 96 | 2.5 s |
  | `/en/contact/` | 99 | — |

  - On the Arabic pages, the LCP element is the hero (the Arabic display font).
  - The logo `nexdan-logo-color-80.webp` is 246×80 but displayed at 92×30 (about 4.6 KB wasted on every page).
  - `site.js` is unminified (19 KB, about 6 KB saving).
- **Fix:**
  - Re-run PageSpeed Insights on the live URL; Netlify's compression will lift these.
  - If Arabic LCP is still above 2.5 s, preload only the Alexandria Arabic subset the H1 uses, and check `font-display`.
  - Serve a 2x logo at 184×60.
  - Minify `site.js` at build time.

---

## Low

1. **L1. The "About call review" link does not reach its section.**
   - **Page:** `/ai-agents/` (both languages).
   - **Evidence:** it goes to `/ai-agents/patient-follow-up/`, the top of that page, although `#call-review` exists there.
   - **Fix:** in `src/i18n/pages/ai-agents.ts:222`, point the link at the `#call-review` anchor.
2. **L2. The claim journey reads as if step 4 is missing.**
   - **Page:** `/claims/` (both languages).
   - **Evidence:** the steps are numbered 1, 2, 3, then a gold icon, then 5, 6, 7. Screenshot `.../qa/t360/ar-claims-360-1.png`.
   - **Fix:** show "4" inside the gold node (keep the icon beside it).
3. **L3. Reason-code search is too literal.**
   - **Page:** the guide (both languages).
   - **Evidence:** «الموافقه» (ه for ة) finds 0 against 4 for «الموافقة». "BE 1 4" finds 0. The count label is invariant («1 رمزاً», «4 رمزاً»).
   - **Fix:** normalise ة/ه, أ/إ/آ→ا and ى/ي, and strip spaces and hyphens in `site.js` §4b on both the query and `data-search`. Use «رمز / رموز / رمزاً» by count, or "النتائج: 4".
4. **L4. The validation examples use a possibly real phone number.**
   - **Page:** `/contact/` (both languages).
   - **Evidence:** the messages quote "0501234567 / +966501234567", which could be someone's real number.
   - **Fix:** use "05XXXXXXXX" as the placeholder already does.
5. **L5. The contact page repeats itself.**
   - **Page:** `/contact/` (both languages).
   - **Evidence:** "We reply within one working day" appears 4 times and the mailto 3 times in one view. Screenshot `.../qa/t768/ar-contact-0.png`.
   - **Fix:** keep it once in the steps and once in the footer ("subtract first", research.md §E).
6. **L6. Two layouts look like templates.**
   - **Evidence:**
     - About's "mission and values" and the home ink band use equal icon-tile cards (four on About, four in the ink band). research.md §E lists equal card rows as a default.
     - The OG images are text-only cards.
   - **Fix:** make the values a plain list with weight hierarchy. Optionally put each page's signature visual on its OG card.
7. **L7. Dialect in FAQ questions.**
   - **Pages:** Arabic FAQ questions on home, claims, receptionist and saudi-ai.
   - **Evidence:** «وش تقدم نيكسدان…», «وش يصير إذا…». This is a deliberate SEO choice (`arabic-review.md`).
   - **Fix:** owner taste check only. Hospital-level buyers may find «وش» too casual in an enterprise FAQ; «ماذا» keeps the search intent.
8. **L8. English visitors get the Arabic 404 first.**
   - **Evidence:** `/en/<missing>` serves the single bilingual `404.html` (`lang="ar"`, Arabic first).
   - **Fix:** build an `/en/404.html` and add `[[redirects]] from="/en/*" to="/en/404.html" status=404` after the existing rules.
9. **L9. The Organization schema is thin.**
   - **Evidence:** no `sameAs` (the brief asked for placeholders), `founder`, `legalName` or `address`.
   - **Fix:** add them when the LinkedIn page, CR number and founders' details exist.
10. **L10. The study location is phrased more narrowly than the source.**
    - **Pages:** home, claims, documentation and guide.
    - **Evidence:** the pages say "two hospitals in the Eastern Province"; the paper says "Eastern Saudi Arabia" (Dammam).
    - **Fix:** "two public hospitals in eastern Saudi Arabia" / «مستشفيين حكوميين في شرق المملكة».
11. **L11. The documentation example rewrites the doctor's words.**
    - **Page:** `/ai-agents/documentation/`.
    - **Evidence:** the copy says "The assistant writes only what was said", but the example turns "the glands under the jaw are slightly enlarged" into "Mild submandibular lymphadenopathy" and "no pus" into "no exudate".
    - **Fix:** keep it (normal scribe register) but say "writes what was said, in clinical wording", or keep the doctor's phrasing in the example.
12. **L12. The guides hub lists a single guide.**
    - **Evidence:** a hub with one article is thin.
    - **Fix:** fine until the second pillar is written. Do not pad it.

## Arabic wording noted, not edited (for the Arabic reviewer)

- «13 + مليون» and «31 + مليون» (see M3).
- «رمزاً» used for every count (L3).
- «وش» in FAQ questions (L7).
- «نخدم المنشآت … في مناطق المملكة كافة» (H2).
- Otherwise the Arabic reads naturally, and the dialect transcripts (receptionist and documentation) sound Saudi. I found nothing machine-translated.

## English copy

- A spell-check of all English page text found no typos. The only unknown words were proper nouns and British spellings.
- British spelling is consistent: organisation, authorisation. The official NPHIES wording "Preauthorization" is quoted as is, which is correct.
- CTA labels are consistent:
  - "Request a demo" in the header and on general pages
  - "Request a free claims review" on claims pages
  - "Request a free readiness check" on solutions
  - "Talk to our team" on About and Trust

---

## Top 10 fixes, in priority order

1. **C1:** remove "directs emergencies" and "urgent situation" from the agent copy (receptionist FAQ, agents hub, home FAQ). Use a universal emergency-number notice instead.
2. **H1:** set `SITE_URL` to the netlify.app address until nexdan.sa is live (or connect the domain now), and confirm `info@nexdan.sa` receives mail. Without this, shared links have no preview image.
3. **H2:** remove or rephrase "We serve … every region" and the route-network map, and confirm or delete "our team works Saudi hours".
4. **H4:** get written owner sign-off for every present-tense capability and commitment (Trust "Today" column, 5-day turnaround, direct booking, 24/7, one-working-day reply), and move the rest to "Working towards".
5. **H3:** full names, specialties and credentials for both doctor co-founders on About and in the schema.
6. **H5:** bring the Arabic and English FAQ answers back to the same claims.
7. **M1:** calculators accept Arabic-Indic digits and show the value they actually compute.
8. **M2:** one-line CSS fix so the home BE-1-4 flag renders red, not green.
9. **M3:** wrap Latin runs in `<bdi>` in Arabic source lines, and fix the «+13 مليون» order.
10. **M5 + M4:** one public name per product, used on the page and in the schema; Sehhaty "users" becomes "people who benefited".

## Verdict

- **Close, but not yet.** Technically the site is in very good shape:
  - it builds clean and passes its own guards
  - no layout breaks at any width in either language
  - the form, navigation, accessibility, CSP, redirects and SEO plumbing all work
  - every statistic I checked is real and correctly sourced
  - the Finova/Awaaz boundary holds everywhere, including OG images and `llms.txt`
- **What stops me from saying "show it to clients today"** is a short list of content and claim issues, not engineering:
  - one sentence that contradicts the no-triage rule (C1)
  - two implied-traction claims (H2)
  - capability statements nobody has signed off (H4)
  - the bare founder section (H3)
  - link previews that will be blank on the netlify.app address (H1)
- C1, H1 (the environment variable) and H2 are about an hour of edits.
- H3 and H4 need the owners' input.
- Once C1 and H1–H5 are done, the site is ready to show clients. The Medium items can follow in the next pass.
