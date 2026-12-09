# NEXDAN SEO, AEO and GEO notes (SEO agent, 30 November 2026)

Build used for every check: `npx astro build --outDir /tmp/build-seo`. Nothing is committed.

Re-run the checks any time:

```
npx astro build --outDir /tmp/build-seo
node scripts/seo-check.mjs /tmp/build-seo            # add --outline for heading outlines
```

## What I changed

### Head tags (`src/layouts/Base.astro`)
- **hreflang** is now `ar-SA` / `en` / `x-default` (→ Arabic), per research section C. It is emitted only on indexable pages. Thanks pages no longer carry hreflang, and their canonical was already off.
- **robots meta** on every page:
  - indexable pages: `index, follow, max-image-preview:large, max-snippet:-1`
  - thanks, 404 and the style guide: `noindex, follow`
- **New `ogTitle` prop.** `PageView` passes each page's `meta.ogTitle`, so social titles use the copy's ogTitle instead of the SERP title.
- **Twitter tags added:** `twitter:title`, `twitter:description`, `twitter:image` and `twitter:image:alt`.
- **Also added:** `og:image:type`, and a localised `og:site_name`.
- **og:image** defaults to `/og/<lang>/<page-key-in-kebab>.jpg`. Thanks, 404 and the style guide use the home card.
- **Unchanged:** `<html lang dir>`, canonical (self, absolute, trailing slash), `theme-color` #ffffff.

### Structured data
- **Base graph on every indexable page:** Organization → WebSite → WebPage (+ BreadcrumbList).
  - Organization:
    - `@id https://nexdan.sa/#organization`
    - `logo` is an ImageObject (`/#logo`, 541×176 WebP)
    - `description` = `site[lang].orgDescription`
    - `contactPoint` is email only
    - `areaServed` SA
    - `sameAs` is **omitted** rather than an empty or fake list
  - WebSite: `alternateName` [نيكسدان, Next Digital Advancement Network], `inLanguage` [ar-SA, en].
  - WebPage:
    - `inLanguage` ar-SA/en
    - `primaryImageOfPage` = the OG card
    - `mainEntity` → the page's Service, Article or ItemList (automatic)
    - `hasPart` → its FAQPage
- **`src/lib/schema.ts` helpers:**
  - `serviceLd`: provider, brand, audience and `mainEntityOfPage`
  - `catalogLd`: Service + OfferCatalog
  - `itemListLd`
  - `articleLd`: author/publisher = the Organization, image, `about`, `citation` = the guide's source list, `dateModified` from `article.lastReviewed`
  - `faqLd`: with `@id`, built from the same items the page renders
  - `personLd`
- **View changes (JSON-LD lines only):**

  | View | Change |
  |---|---|
  | `Agents` | Service named after the ogTitle → **ItemList** of the 4 linked agent services |
  | `Solutions` | Service named after the ogTitle → **Service "NEXDAN business solutions" + OfferCatalog** of the 4 visible solution areas |
  | `FollowUp` | Adds the second service, **NEXDAN Call Review** (`#call-review`) |
  | `About` | **Person ×3**: names and roles exactly as displayed, `worksFor` #organization, no credentials |
  | `Guides` | **ItemList** of guides |
  | `Guide` | Article uses `lastReviewed` (was hard-coded), the per-page image and citations |

- **Validation:**
  - All 28 indexable pages parse.
  - Every `@id` reference resolves inside its page.
  - Every type and property was checked against the schema.org vocabulary (v29.3 JSON-LD from the schemaorg GitHub repo): **0 issues**.
  - No AggregateRating, Review or HowTo anywhere.
  - I could not reach Google's Rich Results Test or validator.schema.org from this machine. Run them after launch (checklist below).

### Crawl files
- **`astro.config.mjs`:** the sitemap locales are now `ar-SA` and `en`, plus x-default. That gives 28 URLs with 84 `xhtml:link` alternates. 404, thanks and the style guide are excluded.
- **`src/pages/robots.txt.ts`** replaces `public/robots.txt` (deleted).
  - It has a single `User-agent: *` / `Allow: /` rule (research C: no named allowlist), plus `Sitemap: https://nexdan.sa/sitemap-index.xml` built from `siteUrl`, and a pointer to llms.txt.
  - A comment lists the AI search and citation bots this covers, and how to opt out of training-only crawlers later without losing citations.
- **`src/pages/llms.txt.ts`** and **`src/pages/llms-full.txt.ts`** are generated at build time by `src/lib/llms.ts` from `site.ts` and `pages/*.ts`.
  - `llms.txt` (llmstxt.org format) contains:
    - the H1 "NEXDAN (نيكسدان)";
    - the entity description in English (blockquote) and Arabic;
    - key facts in both languages, all taken from the copy: name and expansion, product names, administrative-only scope, "we hold no certification" (from the Trust caption), languages and contact;
    - link sections: Products and services / Guides / Company and trust / Optional, with each page in English then Arabic.
  - `llms-full.txt` (≈170 KB) holds the 11 main pages as Markdown in both languages, including all FAQs, sourced stats with links, and the full 71-code table. It skips CTAs, the form, the illustrative screens and the team/partner blocks, so Finova stays on the About page only.
- **`netlify.toml`:** I added one `[[headers]]` block for `/*.txt` (`text/plain; charset=utf-8`, 1-hour cache), so the Arabic in llms.txt renders correctly. **Perf agent:** please keep it if you restructure the headers.

### OG images
- **`scripts/og-images.mjs`** (committed script, Playwright) reads each built page's `og:title`, `lang` and `og:image` path. It writes 28 cards, 1200×630 JPEG, 37–65 KB each (cap 120 KB), to `public/og/{ar,en}/*.jpg`.
- `public/og.jpg` is overwritten with the Arabic home card, for old shares.
- **Design:**
  - white ground, the colour logo, and the ogTitle in Alexandria 600 ink (auto-fit, up to 3 lines);
  - a Najd-sand band with the dune contours, carrying the site tagline and "nexdan.sa" with a small gold dot;
  - RTL for Arabic;
  - no eyebrow labels, gradients or glows.
- **Re-run after changing any ogTitle:**

  ```
  npx astro build --outDir /tmp/build-og
  node scripts/og-images.mjs /tmp/build-og
  ```

  Playwright is used from the global install. It is not a project dependency, so Netlify's build is unaffected.
- The tagline in the card is hard-coded to match `site.ts` `tagline` (both languages). Update both together.

### On-page AEO/GEO and internal links
- **Related pages:** `src/i18n/related.ts` (bilingual, identical keys, one map) plus `src/components/sections/SRelated.astro`. `PageView` renders up to 3 link cards after the page's last section.
  - **claims** → guide, documentation, trust
  - **guide** → claims, documentation, trust
  - **agents hub** → claims, trust, why NEXDAN
  - **receptionist** → follow-up, documentation, trust
  - **documentation** → guide, receptionist, trust
  - **follow-up** → receptionist, documentation, trust
  - **solutions** → claims, why NEXDAN, trust
  - **why NEXDAN** → claims, agents, about
  - **trust** → claims, receptionist, documentation
  - **about** → claims, agents, guide
  - **guides** → claims, documentation
  - **privacy** → trust, contact
  - Home, contact and thanks get none.
  - Whole cards are links; hover is on fine pointers only; RTL arrows mirror; no horizontal overflow at 390.
  - **CRO agent:** the block sits *after* the closing CTA band. If you would rather it sat before the CTA band, move `<SRelated>` in `PageView.astro`. It is one line, so no data change is needed.
- **Copy edits (both languages):**
  - Home FAQ heading: «أسئلة شائعة» → «أسئلة شائعة عن نيكسدان» / "Common questions" → "Common questions about NEXDAN".
  - Claims hero lead (Arabic) now says «منصة نفيس (NPHIES)». Before this, the Arabic claims page never used the Latin name that people also search.
- **Checked, no change needed:**
  - Every indexable page has one H1.
  - The guide, Trust and the FAQ H2s are question-shaped. The other H2s state the claim.
  - Arabic titles lead with the Saudi query from research C.
  - Entity naming is consistent: NEXDAN/نيكسدان only, no variant spellings. The product names match content-notes.
  - Finova appears only on `/about/` and `/en/about/` (built HTML and both llms files checked).

## Per-page keyword / title table

Titles are unchanged from the copy (content and Arabic-review agents). All are ≤ 59 characters; descriptions are 139–155 characters. Keywords are research section C's lists and are **not volume-verified**.

| Page | Arabic title | Primary Arabic query | English title | Primary English query |
|---|---|---|---|---|
| / | نيكسدان \| ذكاء اصطناعي سعودي للمنشآت الصحية | نيكسدان؛ ذكاء اصطناعي للقطاع الصحي في السعودية | NEXDAN \| Saudi AI for Healthcare Providers | NEXDAN Saudi; healthcare AI Saudi Arabia |
| /claims/ | تقليل رفض المطالبات الطبية قبل الرفع على نفيس \| نيكسدان | تقليل رفض المطالبات الطبية؛ مراجعة مطالبات نفيس | Reduce NPHIES Claim Rejections Before Submission \| NEXDAN | NPHIES claim rejections; reduce claim denials Saudi |
| /ai-agents/ | ذكاء اصطناعي للعيادات: وكلاء أذكياء للعمل الإداري \| نيكسدان | ذكاء اصطناعي للعيادات | AI for Clinics: Administrative AI Agents \| NEXDAN | AI for clinics Saudi Arabia |
| /ai-agents/receptionist/ | موظف استقبال ذكي للعيادات يحجز المواعيد \| نيكسدان | موظف استقبال ذكي للعيادات؛ حجز مواعيد بالذكاء الاصطناعي | AI Receptionist for Clinics in Saudi Arabia \| NEXDAN | AI receptionist for clinics Saudi |
| /ai-agents/documentation/ | توثيق طبي بالذكاء الاصطناعي يعتمده الطبيب \| نيكسدان | توثيق طبي بالذكاء الاصطناعي | AI Clinical Documentation, Approved by the Doctor \| NEXDAN | AI clinical documentation; AI medical scribe Saudi |
| /ai-agents/patient-follow-up/ | تذكير المرضى بالمواعيد عبر واتساب \| نيكسدان | تذكير المرضى بالمواعيد؛ رسائل تذكير واتساب للعيادات | Patient Appointment Reminders on WhatsApp \| NEXDAN | patient appointment reminders Saudi |
| /solutions/ | الفوترة الإلكترونية والربط مع فاتورة، الموجة 25 \| نيكسدان | الفوترة الإلكترونية؛ الربط مع فاتورة؛ الموجة 25 | ZATCA E-invoicing Integration, Wave 25 \| NEXDAN | ZATCA e-invoicing integration; wave 25 ZATCA |
| /saudi-ai/ | ذكاء اصطناعي سعودي للقطاع الصحي والأعمال \| نيكسدان | ذكاء اصطناعي سعودي | Saudi AI for Healthcare and Business \| NEXDAN | Saudi AI company; Arabic-first AI |
| /trust/ | الأمان والامتثال وحماية بيانات المرضى \| نيكسدان | حماية بيانات المرضى؛ الامتثال لنظام حماية البيانات | Security, Privacy and Compliance \| NEXDAN | PDPL compliance healthcare |
| /about/ | من نحن: شركة سعودية يقودها أطباء \| نيكسدان | نيكسدان من نحن | About NEXDAN: a Saudi Company Led by Doctors \| NEXDAN | about NEXDAN; NEXDAN founders |
| /contact/ | اطلب عرضاً تجريبياً أو مراجعة مجانية للمطالبات \| نيكسدان | طلب عرض تجريبي؛ مراجعة مجانية للمطالبات | Request a Demo or a Free Claims Review \| NEXDAN | request demo NEXDAN; free claims review |
| /guides/ | أدلة المطالبات الطبية ونفيس \| نيكسدان | أدلة المطالبات الطبية | Guides to Medical Claims and NPHIES \| NEXDAN | NPHIES guides |
| /guides/nphies-claim-rejections/ | أسباب رفض المطالبات في نفيس ورموزها الـ71 \| نيكسدان | أسباب رفض المطالبات في نفيس؛ رموز رفض نفيس | NPHIES Claim Rejection Codes: All 71 Explained \| NEXDAN | NPHIES rejection codes; why NPHIES claims get rejected |
| /privacy/ | إشعار الخصوصية \| نيكسدان | (legal) | Privacy Notice \| NEXDAN | (legal) |
| /contact/thanks/, /404, /styleguide/ | noindex, not in the sitemap | | | |

## Schema map

All `@id`s are absolute on https://nexdan.sa. Organization (`/#organization`) and WebSite (`/#website`) are on every indexable page; `#webpage` and `#breadcrumb` are per page. Home has no breadcrumb.

| Page (ar + en) | WebPage type | Main entity (`mainEntity`) | Also |
|---|---|---|---|
| / | WebPage | none | FAQPage `#faq` |
| /claims/ | WebPage | Service `#service` "نيكسدان للمطالبات / NEXDAN Claims" | FAQPage |
| /ai-agents/ | WebPage | ItemList `#list` of 4 Services (receptionist, documentation, follow-up, call review) | FAQPage |
| /ai-agents/receptionist/ | WebPage | Service "NEXDAN Reception" | FAQPage |
| /ai-agents/documentation/ | WebPage | Service "NEXDAN Notes" | FAQPage |
| /ai-agents/patient-follow-up/ | WebPage | Service "NEXDAN Follow-up" | Service `#call-review` "NEXDAN Call Review", FAQPage |
| /solutions/ | WebPage | Service "NEXDAN business solutions" + OfferCatalog (4) | FAQPage |
| /saudi-ai/ | WebPage | none | FAQPage |
| /trust/ | WebPage | none | FAQPage |
| /about/ | AboutPage (about = #organization) | none | Person ×3 (`/about/#person-1..3`, the same @id in both languages) |
| /contact/ | ContactPage | none | FAQPage |
| /guides/ | CollectionPage | ItemList (1 Article) | |
| /guides/nphies-claim-rejections/ | WebPage | Article `#article` (author and publisher #organization, datePublished, dateModified = lastReviewed, image, about, 9 citations from the source list) | FAQPage |
| /privacy/ | WebPage | none | |
| thanks, 404, styleguide | no JSON-LD (noindex) | | |

**When the owners confirm:**
- **Real profiles:** add their URLs as `sameAs` on the Organization in `Base.astro`: LinkedIn, X, the Saudi Business Center or CR listing, Google Business Profile, Crunchbase.
- **A medical reviewer for the guide:** add `reviewedBy` (Person) and `lastReviewed` to the guide's WebPage node. That is the place the reviewer belongs in schema.org; Article has no `reviewedBy`. Do this only when the reviewer line is shown on the page.
- **A square logo master:** point `logo` at a ≥512×512 PNG or SVG.

## Link check and technical results (`/tmp/build-seo`)

`scripts/seo-check.mjs` checks every HTML file, every `<a href>` and every `#anchor`.

- **Pages:** 32 HTML files; 28 indexable. The other 4 are both thanks pages, 404 and the style guide, all noindex.
- **Internal links and anchors:** 0 broken, including `#call`, `#scope`, `#flow` and `#form`.
- **Orphan pages:** none. Every indexable page has inbound links from other pages, besides the nav and footer.
- **Duplicate titles or descriptions:** none.
- **Canonicals:** self-referencing on all 28 indexable pages; none on noindex pages.
- **hreflang:** reciprocal and self-referencing on all 28; every target is indexable.
- **Sitemap:** 28 URLs, equal to the indexable set; no noindex URL; no URL without a page.
- **`<html lang dir>`:** correct on all pages (ar/rtl, en/ltr).
- **H1:** exactly one per page, except `/styleguide/` (9 H1s; noindex and internal, so I left it).
- **Heading levels:** no skipped levels on any page.
- **Image alt:** every `<img>` has an alt. Only 2 images per page (the header and footer logos); visuals are inline SVG/HTML.
- **og:image:** every indexable page points at an existing 1200×630 card.
- **robots.txt, sitemap-index.xml, llms.txt, llms-full.txt:** all present. Every link in llms.txt resolves.

**Heading outline notes:**
- The footer column titles render as H2 (Products, Company, Resources, Legal), and so does the new "Related pages" heading. This is harmless.
- In the guide's code table, each group H3 concatenates "BE", the name and the count with no spaces in the text ("BEBilling and contracts10"). A visually hidden separator, or `aria-label`, in `ReasonCodeTable.astro` would read better to crawlers and screen readers (design/CRO owner).

## Flags (copy owners)

1. **Home FAQ, first answer:** «أغلب المنشآت تبدأ بالمراجعة المجانية للمطالبات المرفوضة» / "Most organisations start with the free review". Before launch it implies an existing customer base. Suggest «يمكنكم البدء بالمراجعة المجانية…» / "You can start with the free review…".
2. **Trust FAQ "Do you have ISO 27001?":** it ends by pointing to "the commitments table on this page". It answers first, so it still works out of context, but the last sentence is not self-contained.
3. **Product names** (NEXDAN Claims, Reception, Notes, Follow-up, Call Review) now appear in schema and llms.txt as well as on the page. If the owners rename them, the change follows automatically from the copy files.
4. **Data residency and "built to understand Saudi dialect":** llms.txt repeats only what the pages say; it adds no new claims.

## Post-launch checklist for the owners

**Domain first:** replace the placeholder `https://nexdan.sa` in `src/i18n/site.ts` (`siteUrl`) and `astro.config.mjs` (`site`) if the final domain differs. robots.txt, llms.txt, the canonicals, hreflang, the sitemap and schema all follow. Then 301 `www` → apex and http → https in Netlify.

### Week 1
1. **Google Search Console:**
   - Add a **Domain property** for nexdan.sa and verify by DNS TXT. This needs no code; avoid the HTML-tag method, because the page head is generated.
   - Submit `https://nexdan.sa/sitemap-index.xml`.
   - Use URL Inspection → "Request indexing" for `/`, `/claims/`, `/guides/nphies-claim-rejections/`, `/ai-agents/receptionist/` and their `/en/` twins.
   - Check: Pages report (28 indexed, thanks/404 excluded as noindex), the hreflang errors section, and Enhancements (Breadcrumbs). There are no FAQ rich results by design, because Google retired them in 2026.
2. **Bing Webmaster Tools:**
   - Import from Search Console, or verify by DNS, and submit the sitemap.
   - Bing's index feeds ChatGPT search and Copilot (research C).
   - Turn on **IndexNow** in Bing Webmaster Tools if offered for Netlify, or ask the developer to add a post-deploy IndexNow ping.
3. **Validate structured data on the live URLs:**
   - Rich Results Test: https://search.google.com/test/rich-results
   - Schema Markup Validator: https://validator.schema.org
   - Test /, /claims/, /ai-agents/, /about/ and the guide in both languages.
4. **Social cards:**
   - LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/
   - X/Twitter: paste a link into a draft
   - WhatsApp: send a link to yourself; it caches, so test before sharing widely.
5. **Check the crawl files live:**
   - `https://nexdan.sa/robots.txt`, `/llms.txt` (the Arabic must display correctly) and `/sitemap-index.xml`
   - the response headers for `/contact/thanks/` (`noindex`).

### Month 1
6. **Google Business Profile:**
   - Create it only with a real, verifiable Saudi address, or as a service-area business if NEXDAN has no public office.
   - Category: "Software company" (secondary "Medical billing service" only if accurate).
   - Use the exact name "NEXDAN" / «نيكسدان», the same one-line description as `orgDescription`, and the website URL.
   - Phone: only once a real number exists. Do not invent one.
7. **Consistent profiles** (then add them all to `sameAs`): LinkedIn company page (Arabic and English description = `orgDescription`), X, Crunchbase, and the Saudi Business Center / Ministry of Commerce CR listing if public. Use exactly the same name, description, logo and URL everywhere (BRIEF gap 3).
8. **Saudi directories and associations** (research A/ai-seo: shortlists come from third-party consensus):
   - Monsha'at and the Saudi Business Center listings where eligible
   - Saudi Chambers / Riyadh Chamber member directory
   - SDAIA and Saudi AI ecosystem listings, if eligible
   - Saudi Health Council or health-tech accelerator programmes (e.g. the Ministry of Health's health-tech initiatives)
   - LEAP / Global Health Exhibition exhibitor pages if the owners exhibit
   - Arabic tech press: Wamda, Arageek, Unlimit, Sabq tech
   - G2 and Capterra profiles (no fake reviews; they start empty)

   Use the "directory-submissions" skill checklist. **Never list a certification or approval NEXDAN does not hold** (for example the CHI RCM approval).
9. **Earn mentions:**
   - a co-founder byline or interview in Saudi health or insurance media;
   - a talk or post explaining NPHIES rejection codes that links to the guide.

   Branded mentions correlate more strongly with AI Overview visibility than backlinks (research C, Ahrefs).

### Monthly
10. **Search Console:**
    - Queries report filtered to Saudi Arabia, split Arabic vs English.
    - Watch for «نفيس» spelling variants (نفيز، انفيس) and Saudi-dialect questions (وش، كيف أقلل…). Fold real ones into the FAQ wording; do not create new thin pages.
    - Refresh the guide's "آخر مراجعة / Last reviewed" date and `lastReviewed` in the copy whenever you re-check the sources. AI engines favour fresh pages (research C: 76% of ChatGPT's most-cited pages were updated within 30 days).
11. **AI-citation check:**
    - Run each prompt below in ChatGPT (search on), Perplexity, Google (AI Overview / AI Mode), Microsoft Copilot, Gemini and Claude, in a clean session with no account history.
    - Log for each: is NEXDAN mentioned (yes/no)? Is it cited with a link, and to which page? Is the description accurate? Which competitors appear?
    - Keep Arabic and English results separate (ai-seo skill).

    **Arabic prompts:**
    - وش أسباب رفض المطالبات الطبية في نفيس؟
    - كيف أقلل رفض المطالبات التأمينية في عيادتي في السعودية؟
    - ما معنى رمز الرفض BE-1-4 في نفيس؟
    - ما الفرق بين خطأ نفيس ورفض شركة التأمين؟
    - هل فيه شركة سعودية تراجع المطالبات الطبية قبل رفعها على نفيس؟
    - أبغى موظف استقبال ذكي لعيادتي يرد على المكالمات ويحجز المواعيد باللهجة السعودية
    - أفضل حلول الذكاء الاصطناعي للعيادات في السعودية
    - هل يعتبر مساعد التوثيق الطبي بالذكاء الاصطناعي جهازاً طبياً حسب هيئة الغذاء والدواء؟
    - كيف أستعد للموجة 25 من الفوترة الإلكترونية؟
    - وش هي شركة نيكسدان؟

    **English prompts:**
    - Why do NPHIES claims get rejected?
    - What are the NPHIES adjudication reason codes?
    - How can a clinic in Saudi Arabia reduce insurance claim rejections?
    - Is there a Saudi company that checks medical claims against NPHIES rules before submission?
    - Best AI receptionist for clinics in Saudi Arabia that speaks Saudi Arabic
    - AI medical scribe for Arabic-speaking doctors in Saudi Arabia
    - Does SFDA treat AI clinical documentation software as a medical device?
    - ZATCA e-invoicing Wave 25 deadline and requirements
    - What is NEXDAN (Saudi healthcare AI)?
    - NEXDAN vs Waseel for NPHIES claims

    If an answer misstates NEXDAN (for example by claiming a certification), fix the source it cites first: the site, llms.txt or a directory listing. Then re-check the next month.

## Files

**New:**
- `scripts/seo-check.mjs`
- `scripts/og-images.mjs`
- `src/lib/llms.ts`
- `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/robots.txt.ts`
- `src/i18n/related.ts`
- `src/components/sections/SRelated.astro`
- `public/og/{ar,en}/*.jpg` (28)

**Edited:**
- `src/layouts/Base.astro` (head and JSON-LD only)
- `src/components/PageView.astro` (ogTitle, FAQ node, related block)
- `src/lib/schema.ts`
- `src/views/{Agents,Solutions,FollowUp,About,Guides,Guide}.astro` (JSON-LD lines only)
- `src/i18n/pages/home.ts` (FAQ heading)
- `src/i18n/pages/claims.ts` (Arabic hero lead)
- `astro.config.mjs` (sitemap hreflang)
- `netlify.toml` (`/*.txt` header block)
- `public/og.jpg` (new card)

**Deleted:** `public/robots.txt` (now generated).
