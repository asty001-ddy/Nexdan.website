# NEXDAN website rebuild: research

Research agent output, 30 November 2026. Every fact has its source URL beside it. "Strong", "medium" and "weak" refer to the source. Where no credible source exists, this file says so; do not fill the gap.

Cloned reference material (read-only, on this machine):
- Corey Haines marketing skills: `/tmp/research/marketingskills/skills/` (key folders: `cro` (page + `references/form.md`), `copywriting`, `copy-editing`, `offers` (with `references/value-equation.md`, `guarantee-design.md`, `offer-anatomy.md`), `ai-seo`, `schema`, `seo-audit`, `site-architecture`, `programmatic-seo`, `marketing-psychology`, `lead-magnets`, `free-tools`, `popups`, `pricing`, `launch`, `directory-submissions`)
- Charles Liu's own skills (the "charles.unemployed" reels the owner sent): `/tmp/research/charles-skills/skills/design/` (`charles-ux-animation` = "20 principles of UX & animation", `charles-unslop` = "ways to unslop AI designs", plus `charles-polish`). Source: https://github.com/LemonFace0309/charles-skills
- Emil Kowalski skills: `/tmp/research/emilkowalski_skills/` (`ui-cheatsheet.md`, `skills/review-animations/STANDARDS.md`, `skills/emil-design-eng/SKILL.md`). Source: https://github.com/emilkowalski/skills
- Vercel Web Interface Guidelines (Rauno Freiberg et al.): `/tmp/research/vercel-labs_web-interface-guidelines/AGENTS.md`. Source: https://github.com/vercel-labs/web-interface-guidelines and https://vercel.com/design/guidelines
- Refero anti-AI-slop guide: `/tmp/research/anti-slop.md`. Source: https://raw.githubusercontent.com/referodesign/refero_skill/f78b4eccf112d7a179b92afeafdd7e8684560ac2/references/anti-ai-slop.md

---

## Top recommendations (read this first)

1. **Lead with the mechanism.** NEXDAN has no testimonials, so the claims page proves itself by showing the rule check. Show a real NPHIES adjudication reason code (for example `BE-1-4 Required preauthorization missing`) and the pre-submission check that catches it. There are 71 official codes in 5 groups, listed in section H (https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html).
2. **Do not publish any Saudi claim-rejection rate.** No credible KSA-wide figure exists. Use the peer-reviewed Eastern Province study (47.3% of rejected claims were documentation-related) and the official code list instead (section G).
3. **Make the free claims review the primary offer**, using the Hormozi risk-reversal pattern: "send us a sample of recently rejected claims and we map each one to its NPHIES reason code and the check that would have caught it". The owners must confirm the terms; they are proposals (section B).
4. **Write Arabic first, in Modern Standard Arabic (فصحى) with a light Saudi B2B register.** Use CHI vocabulary: مقدم الخدمة، الموافقة المسبقة، التحقق من الأهلية، المطالبات المرفوضة، نفيس. Keep Saudi colloquial words for FAQ questions and the receptionist page only (section F).
5. **Keep English slugs on both languages** (`/claims/` and `/en/claims/`). Set `hreflang` to `ar-SA`, `en` and `x-default` (pointing to `/`), and use self-referencing canonicals (section C).
6. **Use one entity everywhere:** "NEXDAN (نيكسدان)" with an identical one-line description in Organization schema, llms.txt, the footer, the About page and directory listings (section C).
7. **Ship FAQPage markup only for visible FAQs, and do not expect rich results.** Google retired FAQ rich results in 2026. The markup still helps non-Google engines parse the page (section C).
8. **Build one deep, sourced, dated, author-attributed pillar page:** `/guides/nphies-claim-rejections/`. Name a Saudi doctor as medical reviewer. The GEO study found quotes, statistics and cited sources lift AI visibility by +41%, +31% and +27% (section C, H).
9. **Use a 4-field demo form:** name, work email, organisation, and a "what do you want to start with" radio (claims review / AI receptionist / other). Phone and message are optional. Labels go above the fields, in one column, with inline errors and a response-time promise. Use Netlify Forms with a `/contact/thanks/` page and a mailto fallback (section D).
10. **Use calculators, not claims.** A rejection-cost calculator works from the visitor's own inputs, and every default value is labelled "مثال". ZIWO's Saudi voice-agent calculator shows the pattern, with its disclaimer (section D).
11. **Design direction:** white, calm and exact. Use one sharp accent for actions only, and no indigo, glow orbs or cards-by-default. Each page gets one moment: claim-status timeline, voice waveform, ledger-style rules table, or the Kingdom map (section E).
12. **Motion:** nothing animates on page load except the one hero moment. UI transitions take 150–250ms with a strong ease-out, numbers roll once and hover effects apply only on `(hover:hover) and (pointer:fine)` (section E).
13. **"Saudi-made" without the programme name.** Use local-presence proof: Saudi doctors as co-founders, Arabic-first, Saudi rules built in, designed for in-Kingdom hosting, SAR pricing. Phrases like "بنيت في قلب المنطقة" (Lucidya) and "اتساقها مع الثقافة والمتطلبات المحلية" (Unifonic) show the tone (section F).
14. **Own the gaps competitors leave open.** Foreign voice vendors (Edesy: India, INR pricing; Mawidi: Doha) make unsupported "MOH/CBAHI compliance" claims and have no Arabic proof. Saudi voice players (Sawt, ZIWO) are not healthcare-specific, and RCM vendors (Waseel) don't do voice. NEXDAN is the only one combining claims and front-desk AI under Saudi doctors (section I).
15. **AEO hygiene:** llms.txt, a robots policy that allows AI search bots, a "Last updated" date and named reviewer on the guide, statistics with inline source links, and 40–60 word answer blocks under question-shaped H2s. Submit to Bing Webmaster Tools as well as Google, because ChatGPT and Copilot use Bing's index (section C).

---

## A. Corey Haines marketing skills: checklists for this site

Full originals: `/tmp/research/marketingskills/skills/<name>/SKILL.md`. Note the folder names: `page-cro` and `form-cro` are now `cro` and `cro/references/form.md`, `popup-cro` is `popups`, and `schema-markup` is `schema`.

### cro (page CRO): `/tmp/research/marketingskills/skills/cro/SKILL.md`
- [ ] Can a visitor say what NEXDAN does within 5 seconds? The value proposition is the highest-impact lever.
- [ ] Use an outcome headline in the customer's words, e.g. "{Achieve outcome} without {pain}". Be specific: numbers, timeframes, concrete nouns.
- [ ] Have one primary CTA, visible without scrolling, with value-bearing copy. Avoid "Submit", "Learn more" and "Get started".
- [ ] Keep the CTA hierarchy logical (primary plus one secondary) and repeat the CTA at decision points.
- [ ] Place trust signals near CTAs and after benefit claims. With no logos or testimonials, use mechanism, regulation alignment and founders.
- [ ] Answer objections explicitly: price, "will it work for my clinic/HIS", implementation effort, and "what if it doesn't work".
- [ ] Remove friction: field count, unclear next step, mobile issues, load time.
- [ ] The homepage serves both "ready to talk" and "still researching" visitors with clear paths to the claims page, the AI agents page and the guide.

### form CRO: `/tmp/research/marketingskills/skills/cro/references/form.md`
- [ ] Every field costs completions. Around 3 fields is the baseline, 4–6 fields cut completions by about 10–25%, and 7 or more by 25–50% or more (skill's rule of thumb, not a study).
- [ ] Demo request: name, email and company are required. Phone is optional with a stated reason. One use-case question helps routing.
- [ ] Labels sit above fields and stay visible. Placeholders show examples. Use a single column.
- [ ] Validate on blur, not on every keystroke. Error messages are specific and sit next to the field. On submit, focus the first error and keep what the user typed.
- [ ] Button = action + what they get ("اطلب مراجعة مجانية لمطالباتك"), not "إرسال".
- [ ] Next to the form: a privacy line, the expected response time ("نرد خلال يوم عمل"), and what happens next.
- [ ] Use a multi-step form only for more than 5–6 fields. NEXDAN's form should stay single-step.
- [ ] Use the right input types: `type=email`, `inputmode=tel`, `autocomplete` attributes, and touch targets of 44px or more.

### copywriting: `/tmp/research/marketingskills/skills/copywriting/SKILL.md`
- [ ] Run every line through the three-question gate. Can the reader picture it? Can it be proven true or false? Could a competitor write the same sentence (the swap test)? If a line fails, rewrite it or flag it `[NEED: …]`.
- [ ] Never write the AI tells: "it's not X, it's Y", negation lists ("no X, no Y, no Z"), clauses piled onto the end of a sentence, self-answered questions ("The result? …"), stock openers, or em dashes in short copy.
- [ ] Claims must be supportable. When you decline a claim, name the evidence that would unlock it (for example, pilot data).
- [ ] Ration the punch: one or two punchy lines per page. Everything else is plain and declarative.
- [ ] Page skeleton: hero → problem → solution/benefits (3–5) → how it works (3–4 steps) → objections/FAQ → final CTA with risk reversal.
- [ ] Words to avoid: seamless, robust, powerful, unlock, streamline, innovative. Replace each with the fact it stands for.
- [ ] Prefer simple words, active voice and no exclamation marks.

### copy-editing: `/tmp/research/marketingskills/skills/copy-editing/SKILL.md`
Seven sweeps, in order: Clarity → Voice → So what → Prove it → Specificity → Emotion → Zero risk. For NEXDAN, the "Prove it" and "Zero risk" sweeps matter most. Every claim gets a source or a mechanism, and every CTA zone needs an answer to "what happens next / what if it doesn't work". The arabic-review agent should run these sweeps on the Arabic copy.

### popups (note only): `/tmp/research/marketingskills/skills/popups/SKILL.md`
**Avoid all popups, exit-intent modals and sticky promo bars.** They hurt trust with an enterprise healthcare audience and add CLS and INP risk. The pillar guide may have one inline CTA block at natural stopping points instead.

### seo-audit: `/tmp/research/marketingskills/skills/seo-audit/SKILL.md`
- [ ] Audit in priority order: crawlability and indexation → technical foundations → on-page → content quality → authority.
- [ ] XML sitemap lists only canonical, indexable URLs. Exclude `/contact/thanks/` and the 404 page.
- [ ] Every page carries a self-referencing canonical. Keep the trailing-slash policy consistent: Astro defaults to trailing slashes, and the sitemap uses them.
- [ ] Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1 (the brief asks for 0).
- [ ] Hreflang: self-reference plus reciprocal links, valid codes (`ar-SA`, `en`, `x-default`), and every target returns 200 and is canonical.
- [ ] HTTPS, HSTS, no mixed content, HTTP→HTTPS and www→apex redirects.
- [ ] Check schema with the Rich Results Test and validator.schema.org.

### ai-seo (AEO/GEO): `/tmp/research/marketingskills/skills/ai-seo/SKILL.md`
- [ ] Check the index first. Google Search Console covers AI Overviews and Gemini; **Bing Webmaster Tools** covers ChatGPT and Copilot; Brave covers Claude.
- [ ] Lead each section with a direct answer of about 40–60 words (a heuristic, not a measured optimum). Write H2s the way people phrase the question.
- [ ] Use tables for comparisons and numbered lists for processes. Each paragraph carries one idea.
- [ ] Add statistics with sources, named expert quotes, and "Last updated" dates. Avoid keyword stuffing, which scored −8% in the GEO study.
- [ ] robots.txt: one `User-agent: *` allow rule. Don't allowlist named bots, because that silently excludes others.
- [ ] Put proof in the HTML as text, not in images.
- [ ] Multilingual work: build Arabic prompts from native Saudi demand, not translated English. Report each language separately. See `references/multilingual-and-commerce.md`.
- [ ] Being cited is not the same as being recommended. Shortlists come from third-party consensus, so directory listings and consistent profiles matter. See the `directory-submissions` skill.

### schema: `/tmp/research/marketingskills/skills/schema/SKILL.md`
- [ ] Use JSON-LD in one `@graph` per page. Mark up only content that is visible on the page.
- [ ] Organization (name, url, logo, sameAs, contactPoint), WebSite (name, plus `alternateName` "نيكسدان"), BreadcrumbList, and Article (headline, image, datePublished, dateModified, author).
- [ ] FAQPage: allowed as semantic markup, but Google no longer shows FAQ rich results. Do not promise them (see section C).
- [ ] Do not use HowTo for rich results; Google retired it in 2023. WebSite SearchAction is also retired.
- [ ] Never add AggregateRating or Review, because NEXDAN has no reviews.

### site-architecture: `/tmp/research/marketingskills/skills/site-architecture/SKILL.md`
- [ ] Use 4–7 primary nav items, with the CTA at the end of the nav (on the left in RTL). The brief's nav has 5 items plus the CTA, which fits.
- [ ] Every important page is within 3 clicks of the homepage. Breadcrumbs go on second-level pages (`/ai-agents/receptionist/`) and the guide.
- [ ] URLs are readable, lowercase, hyphenated and short, with a consistent trailing slash.
- [ ] Footer groups: Products (Claims, AI agents, Solutions), Company (About, Why NEXDAN, Trust), Resources (Guide), Legal (Privacy).
- [ ] Use contextual internal links. The guide links to `/claims/` and `/contact/`, and every AI agent page links to its siblings and to `/trust/`.

### programmatic-seo: `/tmp/research/marketingskills/skills/programmatic-seo/SKILL.md`
**Do not run programmatic SEO now.** The skill's own rule is unique value per page and no doorway pages, and the brief bans thin pages. Edesy runs a pSEO farm of language × market × industry pages that are thin and repetitive, with empty FAQs (section I). The one future pSEO candidate is a glossary of NPHIES reason codes (one page per code group, with the official definition, a likely cause and a prevention check). Build it only after the pillar guide proves demand.

### marketing-psychology: `/tmp/research/marketingskills/skills/marketing-psychology/SKILL.md`
Principles that apply here:
- **Zero-price effect:** a free claims review is disproportionately attractive.
- **Status-quo bias:** "works with your current HIS/system, starts from an export file".
- **Loss aversion and present bias:** frame rejected claims as money already earned and not yet collected.
- **Pratfall effect:** a plain "what we don't do" line (no diagnosis, no medical advice) increases trust.
- **Paradox of choice:** one primary CTA.
- **Peak-end rule:** make the thank-you page useful by saying exactly what happens next and linking the guide.

### pricing (note): `/tmp/research/marketingskills/skills/pricing/SKILL.md`
Do not build a pricing page. Instead, say how pricing works without numbers: per branch or per claim volume, quoted after the review. For context, Waseel publishes SAR plans (1,499 and 1,999 SAR) (https://waseel.com/wrcm/) and Mawidi publishes USD plans ($79–$399 per branch) (https://www.g2.com/products/mawidi/reviews). If the owners agree later, a "starting from" figure in SAR would beat every foreign competitor on transparency.

### launch: `/tmp/research/marketingskills/skills/launch/SKILL.md`
- **Owned channels:** the site and the guide.
- **Rented channels:** LinkedIn (Arabic and English) for the founders, who are Saudi doctors and carry the most authority.
- **Borrowed channels:** Saudi health-insurance and RCM events, and podcasts.
- Launch with the pillar guide plus the free review offer, then complete directory profiles with the identical entity description.

### offers / lead-magnets / free-tools
`offers/references/*`, `lead-magnets/SKILL.md`, `free-tools/SKILL.md`. These are applied in section B.
- The best lead magnet is decision-stage and solves one problem: "رفض المطالبات: قائمة فحص قبل الرفع" (a pre-submission checklist mapped to NPHIES codes).
- A free tool (the rejection-cost calculator) should be email-optional.

---

## B. Alex Hormozi value proposition, applied to NEXDAN

Source: Alex Hormozi, *$100M Offers* (2021), as summarised in `/tmp/research/marketingskills/skills/offers/references/value-equation.md`, `offer-anatomy.md` and `guarantee-design.md`. The owner's preference is to use Hormozi's way of phrasing and positioning in a corporate, non-sales register, with no hype words and no fake scarcity. The skill bans these words: "game-changing", "revolutionary", "secret", "limited time" without a real limit, and "100% guaranteed" without stated conditions.

### The method in brief
**Value = (Dream outcome × Perceived likelihood) ÷ (Time delay × Effort & sacrifice).** Price is what the buyer compares value against; it is not the value itself.

The Grand Slam Offer steps:
1. Name the **dream outcome** one level above the surface ask: the buyer asks for "claims software" but wants "the full amount paid on first submission".
2. List every **problem** the buyer meets before, during and after getting that outcome.
3. Turn each problem into a **solution** ("how to …").
4. Choose a **delivery vehicle** for each: done-for-you, done-with-you, or software.
5. **Trim and stack.** Keep the high-value, low-cost items and bundle them into one named offer.
6. **Name it** using Hormozi's MAGIC pattern: a reason, the audience, the goal, a time interval, and a container word. For NEXDAN, keep it descriptive and Arabic-first.
7. Add **risk reversal** (a guarantee type that fits).
8. Add **scarcity or urgency only if real**, for example pilot capacity per month because the team is small.

The levers, from the skill:
- **Likelihood** comes from proof, a named methodology, guarantees, and "people like me".
- **Time delay** falls with a fast first win.
- **Effort** falls with done-for-you work and fewer decisions.

### Offer 1: Claims review platform (flagship)
- **Dream outcome:** claims accepted on first submission and cash in faster. Rework queues shrink, and disputes with insurers fall.
- **Perceived likelihood:** this offer's weakest lever, because there are no case studies. Raise it with:
  - **Mechanism transparency:** show the rule library mapped to the 71 official NPHIES adjudication reason codes (BE/CV/AD/SE/MN) and to the coding standards (ICD-10-AM/ACHI/ACS 10th edition, SBS V2).
  - **Founders:** Saudi doctors who know clinical documentation.
  - **A named method:** for example "فحص ما قبل الرفع" in 4 checks: eligibility, prior authorisation, coding consistency, documentation completeness. These map to NPHIES groups CV/BE/AD/SE.
  - **The free sample review itself**, which is proof made from the buyer's own data.
- **Time delay:** first findings within days of receiving a sample file (the owners must confirm the turnaround). Start from an Excel/CSV export of rejected claims, with no integration needed for the review.
- **Effort and sacrifice:** NEXDAN does the first review (done-for-you). The platform then runs before submission inside the existing workflow. Staff need no retraining on NPHIES codes because the platform names the code and the fix.

**Problems → solutions stack** (offer items; the content agent turns these into page sections):

| Problem the buyer has | Solution / stack item | Vehicle |
|---|---|---|
| "I don't know why we're rejected" | Rejection map: last month's rejections grouped by NPHIES reason code | Done for you (free review) |
| Missing pre-authorisation (BE-1-4), or a claim that conflicts with the authorisation (BE-1-5) | Pre-auth gap check before submission | Software |
| Patient not covered, or outside network or benefit limits (CV-1-1, CV-2-1, CV-3-x) | Eligibility and benefit check flag | Software |
| Diagnosis inconsistent with service, age or gender (AD-1-4, AD-3-5 to AD-3-8) | Coding consistency rules (ICD-10-AM ↔ SBS/ACHI) | Software |
| Missing vitals, chief complaint or treatment plan (SE-1-x) | Documentation completeness checklist per claim | Software |
| Submission window expired (AD-2-5) | Deadline tracker | Software |
| Team turnover / training | Short training session on the top 10 codes found in their data | Done with you |
| "Will it fit our HIS?" | Starts from export files; integration later | Process |

**Risk-reversal ideas** that invent nothing. All are proposals for the owners to approve.
1. **Free sample review (a zero-price offer).** "أرسل لنا عينة من مطالباتك المرفوضة مؤخراً، ونعيدها لك مصنفة حسب رمز سبب الرفض في نفيس مع الفحص الذي كان سيمنعها." State the sample size and turnaround only once the owners confirm them. Data handling: de-identified export, NDA on request, deleted after review (requires PDPL review).
2. **Paid pilot with an off-ramp.** One branch for a fixed period. If the agreed milestone isn't met (for example, a measured fall in a named rejection code group), there is no second month. This follows the skill's "productized service" guarantee pattern.
3. **Performance-based pricing**, a share of recovered or avoided rejections. This is the strongest option but harder to measure; offer it only if the owners want it.

Not allowed: "guaranteed X% fewer rejections", invented averages, or "NPHIES certified".

**Headline angles for claims** (Arabic first; for the content agent to refine):
- Outcome: "ارفع المطالبة مرة واحدة، واستلمها كاملة" (submit once, get paid in full).
- Mechanism: "كل مطالبة تُفحص على قواعد نفيس قبل أن تصل لشركة التأمين" (every claim is checked against NPHIES rules before it reaches the insurer).
- Loss frame: "المطالبة المرفوضة دخلٌ تحقق ولم يُحصَّل" (a rejected claim is earned revenue not yet collected).
- Specific code hook (for the guide and SEO): "BE-1-4: الموافقة المسبقة مفقودة. لماذا يتكرر هذا الرفض وكيف تمنعه".
- English: "Catch the rejection before the insurer does." / "Every claim checked against NPHIES rules before submission."

### Offer 2: Healthcare AI agents (administrative only)
- **Dream outcome:** every call answered and every appointment booked. Patients turn up, and doctors finish notes on time.
- **Likelihood:**
  - Built to understand Saudi dialect (stated as a design goal).
  - A live demo call or recorded sample.
  - A clear scope: booking, reminders and draft notes that the doctor reviews, with no diagnosis.
  - Human handoff rules shown as a diagram.
- **Time delay:** start with one use case (after-hours calls or reminders) on one branch.
- **Effort:** NEXDAN configures the clinic's schedule, FAQs and services. The clinic reviews the scripts and approves them.

Stack:
- Voice receptionist (calls + WhatsApp)
- Reminder and confirmation flow
- Draft visit notes for the doctor to review
- Weekly call quality review report
- Escalation to staff for anything clinical or urgent

**Risk reversal:**
- "Listen before you decide": a demo on the clinic's own service list.
- A pilot on after-hours calls only, so there is no risk to daytime operations.
- An off switch at any time, with calls forwarded to staff.

**Angles:**
- "موظف استقبال لا يغلق الخط" (a receptionist who never hangs up).
- "كل مكالمة تُجاب، وكل موعد يُسجَّل" (every call answered, every appointment recorded).
- "مسودة الملاحظة جاهزة، والقرار للطبيب" (the draft note is ready; the decision stays with the doctor).

### Offer 3: Business solutions
- **Dream outcome:** invoices accepted by ZATCA, and books and operations in one place.
- **Urgency is real here:** ZATCA Wave 25 brings taxpayers with revenue above SAR 187,500 into integration by 1 February 2027 (https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html). It is legitimate to say "if your revenue exceeded SAR 187,500 in any year from 2022 to 2025, you must integrate by 1 Feb 2027" with the source link.
- **Stack:**
  - E-invoicing readiness check
  - Fatoora integration
  - ERP/accounting setup
  - Workflow automation
- **Risk reversal:** a free readiness check against the wave criteria.

### Naming (proposals; the content agent decides)
Use descriptive, Arabic-first names: "نيكسدان للمطالبات" / "NEXDAN Claims", "مستقبِل نيكسدان" / "NEXDAN Receptionist", "مدوّن نيكسدان" / "NEXDAN Scribe". Never reuse Finova brand names.

---

## C. SEO, AEO and GEO

### What current authorities say
- **Google (AI features).** Generative AI features are "rooted in our core Search ranking and quality systems". Google says AI Overviews and AI Mode need no special markup, files or chunking, and that writing separate content for AI risks the scaled-content-abuse policy. Performance can be measured in Search Console. (Quoted via the ai-seo skill. Live page: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide; my direct fetch was blocked, so re-check it.)
- **Fan-out.** Google answers related sub-queries, so cover the whole topic cluster on one strong page (same skill).
- **Ahrefs, 2 March 2026:** only **37.9%** of AI Overview cited URLs also rank in the top 10, down from about 76% in July 2025. The sample was 863K SERPs and about 4M URLs. Coverage of sub-topics matters more than rank for the exact query. YouTube is the most-cited domain at 5.6%. (https://ahrefs.com/blog/ai-overview-citations-top-10)
- **Ahrefs statistics roundup** (https://ahrefs.com/blog/ai-seo-statistics), updated 10 November 2025:
  - Branded web mentions correlate most strongly with AI Overview visibility (0.664), against 0.218 for backlinks.
  - AI Overviews cut clicks by 34.5%.
  - AI-cited content is about 25.7% fresher than what organic results cite.
  - 76.4% of ChatGPT's most-cited pages were updated in the last 30 days.
  - AI visitors converted 23 times better than organic visitors on Ahrefs' own site.
- **Princeton/IIT "GEO" study** (Aggarwal et al., KDD 2024), visibility uplift by method:
  - Quotations: +41%
  - Statistics: +31%
  - Fluency: +28%
  - Cite sources: +27%
  - Technical terms: +18%
  - Keyword stuffing: −8%

  Citing sources helped lower-ranked pages most. (Table in `/tmp/research/marketingskills/skills/ai-seo/SKILL.md`)
- **Aleyda Solis, AI Search Optimization Checklist.** Twelve steps; for NEXDAN the important ones are:
  - Make pages retrievable and extractable (raw HTML, direct answers, self-contained tables).
  - Align the entity name and positioning across the site and third parties.
  - Create decision-support content.
  - Make commercial information machine-readable.
  - "Localize by market, not just by language."

  (https://www.aleydasolis.com/en/ai-search/ai-search-optimization-checklist)
- **Lily Ray, 18 June 2026:** "Citations and recommendations aren't the same thing". Self-promotional "best of" pages get cited while competitors get recommended. She also documents the boom and bust of scaled AI content across more than 220 sites. NEXDAN should publish no "best AI receptionist in Saudi" listicles. (https://www.searchenginejournal.com/author/lily-ray)
- **Kevin Indig (Growth Memo)** publishes AI Mode user-behaviour studies (https://www.growth-memo.com/p/what-our-ai-mode-user-behavior-study). Takeaway reported in the headline coverage: users in high-stakes categories verify brands through trusted sources, so the Trust page and founder credentials matter. I read only the titles, so treat this as directional.
- **Health/YMYL in AI search** (Search Engine Journal, 12 August 2026):
  - Use named authors with credentials and a medical reviewer.
  - Cite government bodies.
  - Answer first, in plain language.
  - Keep facts consistent site-wide.
  - Earn mentions from medical associations.

  (https://www.searchenginejournal.com/how-to-create-health-ymyl-content-that-performs-in-ai-search/584431/)
- **FAQ rich results:** Google dropped FAQ rich results for all sites in 2026 (https://www.seroundtable.com/google-drops-faq-rich-results-41298.html, https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/). The schema skill dates this to 7 May 2026. Keep the FAQ content and its markup for other engines; do not sell it as a SERP feature.
- **llms.txt** (https://llmstxt.org): Google does not need it. It is cheap and helps non-Google engines and agents. Contents:
  - H1 "NEXDAN (نيكسدان)"
  - The same one-sentence entity description
  - Links with one-line descriptions to `/claims/`, `/ai-agents/*`, `/solutions/`, `/trust/`, `/about/`, `/guides/nphies-claim-rejections/`, `/contact/`, and their `/en/` mirrors

### Arabic / Saudi SEO specifics
- **Registers** (RankRush KSA, https://rankrushksa.com/blog/seo/arabic-seo-saudi-search-2026/; agency opinion with unsourced numbers):
  - Most Saudi volume is in MSA.
  - Saudi dialect appears in fewer queries, but with higher purchase intent.
  - B2B and government-adjacent content should be MSA.
  - Arabizi has negligible search volume.

  **Recommendation:** write page copy in MSA. Use dialect phrasings in FAQ question wording and as secondary terms, e.g. "وش أسباب رفض المطالبات" alongside "ما أسباب رفض المطالبات".
- **Transliteration of NPHIES.** The official Arabic is **"نفيس"** (Al Watan uses "منصة نفيس", https://www.alwatan.com.sa/article/1118392). People also search "nphies" in Latin script. Use all three forms on the claims page and the guide: "منصة نفيس (NPHIES)", plus "nphies" in body text and alt text. Expect variants such as "نفيز" and "انفيس" in Search Console; fold them into the FAQ only when real queries appear.
- **Hreflang:** `ar-SA` for `/`, `en` (or `en-SA`) for `/en/`, and `x-default` → `/`. Make the links reciprocal and self-referencing (seo-audit skill; RankRush).
- **Slugs:** keep English slugs on Arabic pages (`/claims/`, not `/المطالبات/`). They share and link more cleanly, and the brief already fixes them. Put the Arabic keywords in the title, H1, first 100 words and alt text.
- **RTL:** use `<html lang="ar" dir="rtl">`, logical CSS properties, and Western digits (0–9) for figures, which is common in Saudi B2B copy. Write currency as "ريال" or "ر.س". Add `translate="no"` on "NEXDAN" and code identifiers (Vercel guidelines).
- **Keyword research reality.** I had no keyword-volume tool in this pass. The lists below are realistic phrasings, not volume-verified. Before final copy, validate them in Google Keyword Planner (location Saudi Arabia, Arabic), Google Trends (KSA) and Search Console after launch.

### Per-page schema plan
Use one `@graph` per page. The Organization `@id` is `https://nexdan.sa/#org`, reused everywhere.

| Page | Schema types | Notes |
|---|---|---|
| All pages | `Organization` (`@id`, name "NEXDAN", alternateName "نيكسدان", "Next Digital Advancement Network"; url, logo, email info@nexdan.sa, areaServed SA, sameAs [placeholders until profiles exist], founder [Person ×3 on About only]), `WebSite` (`@id #website`, name, alternateName, inLanguage ["ar-SA","en"]), `WebPage` (inLanguage, isPartOf #website, about #org) | Use the same description string as llms.txt and the footer. Do not add a phone. |
| / | + `WebPage` | No Service list needed on the homepage. |
| /claims/ | `WebPage` + `BreadcrumbList` + `Service` (serviceType "Medical insurance claims pre-submission review", provider #org, areaServed SA, audience MedicalAudience/BusinessAudience) or `SoftwareApplication` (applicationCategory "BusinessApplication", operatingSystem "Web", no offers/price) + `FAQPage` (visible FAQ only) | Prefer `Service`. Use `SoftwareApplication` only if the page presents it as software with screens. Never add AggregateRating. |
| /ai-agents/ | `WebPage` + `BreadcrumbList` + `ItemList` of the 3 agent pages | |
| /ai-agents/receptionist/, /documentation/, /patient-follow-up/ | `WebPage` + `BreadcrumbList` + `Service` + `FAQPage` | State in the description that the service is administrative only. |
| /solutions/ | `WebPage` + `BreadcrumbList` + `Service` ×4 (or `OfferCatalog`) | |
| /saudi-ai/ | `WebPage` (or `AboutPage`) + `BreadcrumbList` | |
| /trust/ | `WebPage` + `BreadcrumbList` + `FAQPage` | |
| /about/ | `AboutPage` + `BreadcrumbList` + `Person` ×3 (name, jobTitle "Co-founder", worksFor #org; credentials only as confirmed) | Finova appears here only, e.g. as `Organization` in a "technical partner" text. Do not add it to the main Organization's `parentOrganization`. |
| /contact/ | `ContactPage` + `BreadcrumbList` | contactPoint email only |
| /contact/thanks/ | none, `noindex` | |
| /guides/ | `CollectionPage` + `BreadcrumbList` | |
| /guides/nphies-claim-rejections/ | `Article` (headline, image, datePublished, dateModified, author Person/Organization, reviewedBy Person (Saudi doctor, as confirmed), publisher #org, inLanguage, citation [CHI/NPHIES URLs]) + `BreadcrumbList` + `FAQPage` | Mirror `dateModified` in a visible "آخر تحديث" line. |
| /privacy/ | `WebPage` | |

### Target keywords per page
These are realistic Saudi phrasings, not volume-verified. Validate them before use.

| Page | Arabic (primary first) | English |
|---|---|---|
| / | نيكسدان؛ حلول ذكاء اصطناعي للقطاع الصحي في السعودية؛ شركة تقنية صحية سعودية؛ حلول رقمية للمنشآت الصحية | NEXDAN Saudi; healthcare AI Saudi Arabia; Saudi health tech company |
| /claims/ | تقليل رفض المطالبات الطبية؛ مراجعة مطالبات نفيس؛ أسباب رفض المطالبات التأمينية؛ نظام إدارة المطالبات الطبية؛ تدقيق المطالبات قبل الرفع؛ المطالبات المرفوضة شركات التأمين؛ إدارة دورة الإيرادات الصحية (RCM)؛ ربط نفيس | NPHIES claim rejections; reduce claim denials Saudi Arabia; NPHIES claims review; pre-submission claim scrubbing KSA; RCM software Saudi |
| /ai-agents/ | ذكاء اصطناعي للعيادات؛ الذكاء الاصطناعي في القطاع الصحي السعودي؛ أتمتة العيادات؛ وكيل ذكاء اصطناعي للمستشفيات | AI for clinics Saudi Arabia; healthcare AI agents KSA |
| /ai-agents/receptionist/ | موظف استقبال ذكي للعيادات؛ حجز مواعيد بالذكاء الاصطناعي؛ الرد الآلي على مكالمات العيادة؛ بوت واتساب لحجز المواعيد؛ مساعد صوتي باللهجة السعودية؛ رد آلي للعيادات | AI receptionist for clinics Saudi; Arabic AI voice agent clinic; WhatsApp appointment booking bot Saudi |
| /ai-agents/documentation/ | توثيق طبي بالذكاء الاصطناعي؛ كتابة الملاحظات الطبية تلقائياً؛ تفريغ زيارة المريض؛ التوثيق السريري | AI clinical documentation Arabic; AI medical scribe Saudi Arabia |
| /ai-agents/patient-follow-up/ | تذكير المرضى بالمواعيد؛ تقليل عدم حضور المرضى للمواعيد؛ رسائل تذكير واتساب للعيادات؛ متابعة المرضى بعد الزيارة؛ تقييم جودة المكالمات | patient appointment reminders Saudi; reduce no-shows clinic KSA; call quality monitoring AI |
| /solutions/ | الفوترة الإلكترونية؛ الربط مع فاتورة؛ المرحلة الثانية الفوترة الإلكترونية؛ الموجة 25 هيئة الزكاة؛ نظام محاسبي متوافق مع هيئة الزكاة؛ أتمتة الأعمال؛ نظام ERP سعودي | ZATCA e-invoicing integration; Fatoora phase 2; wave 25 ZATCA; ERP Saudi Arabia; business automation KSA |
| /saudi-ai/ | ذكاء اصطناعي سعودي؛ حلول تقنية سعودية؛ ذكاء اصطناعي يفهم اللهجة السعودية؛ رؤية 2030 الذكاء الاصطناعي الصحي؛ استضافة البيانات داخل المملكة | Saudi AI company; Arabic-first AI; data residency Saudi Arabia; Vision 2030 health AI |
| /trust/ | نظام حماية البيانات الشخصية للمنشآت الصحية؛ الامتثال لنظام حماية البيانات؛ حماية بيانات المرضى؛ سياسة الخصوصية والأمان | PDPL compliance healthcare; patient data protection Saudi; SFDA software scope |
| /about/ | نيكسدان من نحن؛ مؤسسو نيكسدان | NEXDAN founders; about NEXDAN |
| /contact/ | طلب عرض تجريبي؛ مراجعة مجانية للمطالبات | request demo NEXDAN; free claims review |
| /guides/nphies-claim-rejections/ | أسباب رفض المطالبات في نفيس؛ رموز رفض نفيس؛ BE-1-4 الموافقة المسبقة؛ كيف أقلل رفض المطالبات الطبية؛ الفرق بين خطأ نفيس ورفض شركة التأمين؛ الترميز الطبي ICD-10-AM؛ نظام الفوترة السعودي SBS | NPHIES rejection codes; NPHIES adjudication reason codes; why NPHIES claims get rejected; SBS coding Saudi; ICD-10-AM ACHI Saudi |

---

## D. CRO for enterprise B2B and healthcare SaaS

### Benchmarks (use internally only; never put them on the site as NEXDAN's numbers)
- **First Page Sage**, lead conversion rates from SEO traffic, 2021–2025 data across 80+ clients (https://firstpagesage.com/reports/landing-page-conversion-rates-by-industry/, updated 23 December 2025):
  - B2B SaaS 1.1%
  - Medical device 1.5%
  - Commercial insurance 1.7%
  - Financial services 1.9%
- **Unbounce** Conversion Benchmark Report, 2024 data (https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/):
  - SaaS median 3.8%, against 6.6% across all industries.
  - Copy at a 5th–7th grade reading level converts at 12.9%, against 2.1% for professional-level copy.
  - Pages of 250–725 words do best.
  - **Implication:** keep the claims page's argument plain, and move depth to the guide.
- **Baymard form research** (https://baymard.com/blog/form-design):
  - Use one column (16% of benchmarked sites still use multi-column layouts).
  - Show fewer fields: forms of 10–15+ fields intimidate users, and typical cuts are 20–60%.
  - Labels go above fields; inline labels disappear as people type (https://baymard.com/blog/mobile-forms-avoid-inline-labels).
  - Validation must never reject valid input. This matters here for Arabic names and Saudi phone formats such as +966 5x and 05x.
- **Vercel Web Interface Guidelines** (form rules; `/tmp/research/vercel-labs_web-interface-guidelines/AGENTS.md`):
  - Keep submit enabled until the request starts, then show a spinner and keep the label.
  - Show errors inline and focus the first one.
  - Set input font size to 16px or more on mobile.
  - Never block paste.
  - Use `autocomplete` and the correct `type`/`inputmode`.
  - Use `aria-live` for validation messages.

### Demo / claims-review form spec (for the CRO agent)
- **Required:**
  - الاسم
  - البريد الإلكتروني للعمل
  - اسم المنشأة
  - "بماذا تريد أن نبدأ؟" (radios: مراجعة مجانية للمطالبات / موظف الاستقبال الذكي / التوثيق والمتابعة / حلول الأعمال)
- **Optional:**
  - رقم الجوال (with a line saying why we ask)
  - عدد الفروع (select)
  - رسالة
- **Beside the form:**
  - What happens next, in three short steps: we reply within 1 business day (the owners must confirm) → a 30-minute call → for the claims review, we explain how to export a de-identified sample.
  - A privacy line linking `/privacy/`.
  - The mailto fallback info@nexdan.sa.
- **Netlify Forms:** a hidden `form-name` field, a honeypot field (`netlify-honeypot`), `action="/contact/thanks/"`, and no inline JS. Enhancements go in `public/js/site.js`.
- **Thank-you page:** confirm receipt, state the response time, give one next step (read the guide), and set `noindex`. Per the peak-end rule, this is the last impression.

### CTA hierarchy
- **Primary everywhere:** "اطلب عرضاً تجريبياً" (Request a demo).
- **On /claims/**, the primary becomes "اطلب مراجعة مجانية لمطالباتك" (the offer converts better than the generic action).
- **Secondary:** a quiet text link, e.g. "اقرأ دليل أسباب الرفض" (read the rejections guide) or "اسمع مثالاً لمكالمة" (hear a sample call).
- **Avoid:** a third CTA, CTAs inside cards, and a sticky bar.

### Proof without testimonials (allowed)
1. **Mechanism transparency:**
   - The real NPHIES reason codes and the check that maps to each one.
   - A sample flagged claim screen, labelled "شاشة توضيحية" (illustrative screen).
   - Abridge shows the same pattern through "workflow stages": pre-visit, during the visit and post-visit (https://www.abridge.com/).
2. **Regulation alignment, worded exactly:**
   - "مبني حول قواعد نفيس" (built around NPHIES rules)
   - "يتبع متطلبات نظام حماية البيانات الشخصية" (follows PDPL requirements)
   - "مصمم للاستضافة داخل المملكة" (designed for hosting inside the Kingdom)

   Lean shows the regulated version of this: regulator-labelled cards and a "Trust and Compliance" nav group (https://leantech.me/ksa/en/company/about). NEXDAN has no licences to show, so use a "what we follow / what we don't do" table instead.
3. **Founder authority:** Saudi doctors with initials avatars and only confirmed credentials (SCFHS classification if they confirm it).
4. **Scope honesty:** Hippocratic AI's pattern is "do not diagnose or prescribe", agents that "support, and never replace, clinical teams", and escalation to a licensed human (https://hippocraticai.com/?p=11231). Adapt it as an escalation diagram on `/ai-agents/` and `/trust/`.
5. **Sourced public figures** with links under each figure (section G).
6. **The free review** as proof made from the buyer's own data.

### Calculators as lead magnets
- **Rejection-cost calculator** on /claims/. Inputs: claims per month, average claim value (SAR), rejection rate (%), share recovered after resubmission (%). Outputs: monthly value tied up, value lost.
- All defaults are marked "قيمة مثال" (example value).
- No email gate on the result; offer "send me the breakdown" as optional.
- Pattern: ZIWO's Saudi voice-agent ROI calculator shows example defaults and a disclaimer that results are not guaranteed (https://www.ziwo.io/sa/product/ai-voice-agent/).
- MedCodex uses a hypothetical (4,000 claims × 12% × SAR 1,800) without sourcing it (https://medcodexhealth.com/blog/nphies-claim-rejections-saudi-arabia-how-to-reduce). Do not copy that number.
- **Missed-calls calculator** on /ai-agents/receptionist/. Inputs: calls per day, % unanswered, booking rate, average visit value.

### Examples reviewed, with page patterns worth adapting
| Site | Pattern to adapt | URL |
|---|---|---|
| Abridge | Stats paired with named customers that link to evidence; outcome tabs by buyer concern; workflow told as pre/mid/post stages; an evidence library (whitepaper on hallucinations) mid-page; 4-item nav plus Contact | https://www.abridge.com/ |
| Hippocratic AI | Safety page in the top nav; "do not diagnose" scope statement; human escalation; benchmarks hub | https://hippocraticai.com/?p=11231 |
| Lean Technologies (KSA) | "Built on regulated foundations"; a Trust & Compliance nav group; jurisdiction disclaimer in the footer | https://leantech.me/ksa/en/company/about |
| ZIWO (KSA) | "Arabic-First AI Voice Agent, Hosted in KSA" as the title; an ROI calculator with labelled defaults and a disclaimer | https://www.ziwo.io/sa/product/ai-voice-agent/ |
| Waseel | Public SAR pricing tiers on an RCM page; a short positioning line ("NPHIES-Ready Revenue Cycle Management") | https://waseel.com/wrcm/ |
| Waystar (US) | Category framing ("denial prevention" vs "appeals"). Its press figures are unsourced company claims; don't reuse them | https://hitconsultant.net/2025/01/15/waystar-launches-altitudeai-to-combat-claim-denials-with-ai-powered-automation |
| Lucidya (KSA) | Arabic hero voice; "15 لهجة عربية" as a concrete dialect claim; a trust-centre button | https://www.lucidya.com/ar |
| Edesy (anti-pattern) | Unsourced stats, empty FAQ answers, compliance claims without evidence, INR pricing on a "Saudi" page | https://edesy.in/ai-voice-agent/solutions/healthcare-saudi-arabia |

Not reviewed in this pass, so don't cite them without checking: Ambience, Infinitus, Cedar, Notable, Foodics, Tabby homepages.

---

## E. Design expertise and inspiration

### Charles Liu: the originals behind the reels
Source: https://github.com/LemonFace0309/charles-skills (Instagram @charles.unemployed). Cloned at `/tmp/research/charles-skills/skills/design/`.

**"20 Principles of UX & Animation"** (`charles-ux-animation/SKILL.md`):
- [ ] **Frequency of use decides animation.**
  - Keyboard actions: none.
  - Things done many times a day: none, including hover highlights.
  - A few times a session (menu, modal, toast): animate within the timing table.
  - One-off moments: may be choreographed, up to 500ms per move and 2.5s in total.
- [ ] Ask whether the motion answers a question (where something came from, whether an action registered, what changed). If it doesn't, cut it.
- [ ] **Page load:** nothing plays an entrance just for being there.
- [ ] Respond within 400ms (the Doherty threshold). The pressed state shows on the same frame. Show a spinner only after 300ms and hold it for at least 500ms.
- [ ] **Timing table:**

  | Element | Duration |
  |---|---|
  | Press, hover, colour | 100–150ms |
  | Tooltip | 125ms |
  | Dropdown | 150–250ms |
  | Modal, drawer, toast | 200–300ms |
  | Move in place | 200–300ms |
  | Page or shared-element move | 300–400ms |

  Exits are 20–30% shorter than entrances.
- [ ] **Marketing pages for a calm/trust brand:** up to 1.5× the table, using `ease` (Charles's explicit rule for "calm, trust or luxury" brands).
- [ ] **Easing:** entering or leaving uses `cubic-bezier(0.32, 0.72, 0, 1)`. Gestures use a spring with no bounce.
- [ ] **Numbers that change:** a per-digit roll; only the changed digits move; direction follows the value; never count through every intermediate value; screen readers get the full text.
- [ ] Laws to apply: proximity, similarity, Fitts (hit areas), Hick (fewer choices), Jakob (familiar patterns), Tesler, progressive disclosure, prevent then recover from errors, peak-end.

**"Ways to unslop AI designs"** (`charles-unslop/SKILL.md`, adapted from heydamir/unslop, CC BY 4.0):
- [ ] **Write a direction first:** Product / Character (banned words: clean, modern, sleek, minimal, premium) / World / Moment / Signature, then one concept sentence.
  - NEXDAN suggestion: Character "exact, calm, quietly Saudi". World: the claim file, the clinic's front desk, the ledger. Signature: a small reason-code tag (e.g. `BE-1-4`) used consistently as a design element.
- [ ] **Subtract first:**
  - Delete dividers that spacing already does.
  - Delete subtitles that repeat the title.
  - Delete nested containers.
  - Where two mechanisms do one job, keep one.
- [ ] **Spacing:** a 4px grid; gaps inside a group are smaller than gaps between groups.
- [ ] **Colour:**
  - One neutral ramp tinted toward the world.
  - One accent covering a few percent of the screen.
  - No gradient text, glows, coloured shadows or blobs.
  - Success, warning and error are palette-derived hues, not stock colours.
  - 4.5:1 contrast.
- [ ] **Icons:** one line set at one size and stroke. No emoji. ✨ does not mean AI.
- [ ] **Copy:** passes the swap test; no exclamation marks; each change states what it compares to; fake proof deleted.
- [ ] **Type:**
  - Weights 400–500, with 600 rare; no 800–900 except one display line.
  - Sentence case, no tracked caps. This agrees with the CLAUDE.md ban on eyebrow labels.
  - `tabular-nums`.
- [ ] **Layout:**
  - Avoid the defaults: everything stacked and centred, three equal cards, bento grids, or a picture panel beside a form.
  - One primary action and one secondary.
- [ ] **Details:** inner radius = outer radius − padding; one depth cue per surface; no dotted dividers.
- [ ] **The moment:** each screen gets one source of richness: a behaviour, real content, proportion, type, or an object. It must be an idea that someone could describe without the styling.
- [ ] **Motion:** delete by default (pulses, shimmer, parallax, `transition: all`, `hover:scale` on cards, fade-in on every section).
- [ ] **Final audit:** swap in a competitor's name. If the page still fits, push harder.

**"22 Backgrounds to make designs less flat"** (closest equivalents: the texture table in `charles-unslop/SKILL.md` §8, plus `references/effects.md`):
- Grain or stipple: only to fix banding.
- Halftone dot grid
- Topographic lines: "worlds with terrain, routes, data". **Good fit for the Kingdom map.**
- Concentric rings: needs a focal object. **Fits the voice waveform origin.**
- Fluted glass: needs something behind it.
- Pixel or reaction-diffusion
- Glyph images: built from the product's own characters, e.g. digits and `%` for finance.
- Dithering
- Duotone

Rules: use at most one texture layer, only to fix a named problem, and stay within a palette of at most three hues from the "world".

**"20 design terms" / "AI animations":** there was no separate file in the repo. Use the `animation-vocabulary` skill from Emil Kowalski (`/tmp/research/emilkowalski_skills/skills/animation-vocabulary/`) as the closest equivalent.

### Emil Kowalski
Sources: https://emilkowal.ski/ui/great-animations, https://emilkowal.ski/ui/7-practical-animation-tips, https://emilkowal.ski/ui/you-dont-need-animations. Standards: `/tmp/research/emilkowalski_skills/skills/review-animations/STANDARDS.md`.
- [ ] **Frequency:** 100+ times a day → no animation; tens of times a day → reduce; occasional → standard; rare → may delight.
- [ ] Never use `ease-in` on UI. Strong curves:
  - `--ease-out: cubic-bezier(0.23,1,0.32,1)`
  - `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`
- [ ] UI motion stays under 300ms. Button press 100–160ms; dropdowns 150–250ms.
- [ ] Never animate from `scale(0)`; start from 0.95–0.97 plus opacity. Press feedback is `scale(0.97)` on `:active`.
- [ ] Animate only `transform` and `opacity`. Use transitions for things that can be interrupted. Use `@starting-style` for entries without JS.
- [ ] Stagger 30–80ms between items, and never block interaction.
- [ ] Gate hover behind `@media (hover:hover) and (pointer:fine)`.
- [ ] Reduced motion means gentler motion, not none: keep opacity and drop movement.
- [ ] **UI cheatsheet** (`/tmp/research/emilkowalski_skills/ui-cheatsheet.md`):
  - `tabular-nums`
  - −0.02em tracking on large headings
  - `max-width: 65ch` for body text
  - Eased gradient stops
  - `transform-origin` at the trigger

### Vercel / Rauno web interface guidelines (https://vercel.com/design/guidelines)
- [ ] Visible `:focus-visible` rings.
- [ ] Hit targets of 24px or more (44px on mobile). Mobile input font size of 16px or more.
- [ ] Links are `<a>`; no `div` with an onClick handler.
- [ ] If it looks clickable, it is clickable. This matches CLAUDE.md: no hover on cards that can't be clicked.
- [ ] No `transition: all`; animate only compositor properties; correct `transform-origin`.
- [ ] Autoplay motion longer than 5s needs pause controls.
- [ ] Skip link, `scroll-margin-top` on headings, hierarchical headings.
- [ ] Set image dimensions to prevent CLS. Preload the above-fold image and lazy-load the rest.
- [ ] Use `Intl.NumberFormat` and `Intl.DateTimeFormat`. Check locale `ar-SA` digits; you will probably want `numberingSystem: 'latn'`.
- [ ] Use `translate="no"` on brand names.

### Refactoring UI (Adam Wathan & Steve Schoger)
Book: https://refactoringui.com/. Their 7 practical tips: https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886.
- [ ] Start with too much white space, then remove.
- [ ] Build hierarchy with weight and colour, not only size.
- [ ] Don't put grey text on coloured backgrounds; use a tint of the background colour.
- [ ] Use fixed spacing and type scales.
- [ ] Use shadows to convey elevation, with two layers.
- [ ] Use fewer borders: separate with spacing, background tints or shadow.
- [ ] Labels are a last resort; let data speak.
- [ ] Not every button is a primary button.

### Josh Comeau
https://www.joshwcomeau.com/css/designing-shadows. Layered shadows that share one light source, with shadow colour matched to the background hue instead of black. Use them for the single elevated element on a white page (the claim card mock).

### Refero anti-slop checklist (`/tmp/research/anti-slop.md`)
- No indigo or violet.
- No cards by default; the card test: if removing border, shadow and background breaks nothing, it isn't a card.
- Light mode is the default.
- No autopilot "calm editorial serif plus cream". Important: "white premium calm" must not slide into cream and terracotta.
- No emoji icons.
- No decorative left accent stripes.
- Keep each token's role (gold or accent only for actions).
- No fake imagery; use an intentional placeholder instead.

### Inspiration for a white, premium, calm healthcare/fintech site
Prefer things you can build in plain HTML, CSS and vanilla JS.

| Element to adapt | Where | Reference URL | Build note |
|---|---|---|---|
| Claim-status timeline (submitted → validated → adjudicated → paid, with a rejected branch showing a reason code) | /claims/ hero moment | Healthcare dashboards on Dribbble: https://dribbble.com/shots/23170969-Health-Care-Professionals-Dashboard, https://dribbble.com/shots/20736279-Healthcare-Management-Dashboard | An `<ol>` with CSS grid. Steps fill once in view via `[data-live]`; one `clip-path` reveal at 300ms. |
| Illustrative product screen: flagged claim list with code tags | /claims/ | Abridge product framing: https://www.abridge.com/ | Static HTML table styled as a ledger (lines allowed because they help the eye track across a table). Caption "شاشة توضيحية". |
| Voice waveform | /ai-agents/receptionist/ | https://21st.dev/@su2491251/components/waveform-loader, https://21st.dev/@elements-/components/loader-signal-bars, pure-CSS visualiser https://dev.to/prahalad/pure-css-audio-visualizer-114d | 12–20 bars with `transform: scaleY()` keyframes. Plays only while the sample is "playing", never on loop at rest; static under reduced motion. |
| Number ticker (per-digit roll) | /saudi-ai/ statistics, calculator outputs | https://21st.dev/@danielpetho/components/basic-number-ticker, https://21st.dev/@dillionverma/components/number-ticker | Port to vanilla JS. Roll once, `tabular-nums`, `aria-hidden` digits plus visually hidden full text. |
| Kingdom map with topographic lines | /saudi-ai/ | Charles texture table, "topographic lines" (`/tmp/research/charles-skills/skills/design/charles-unslop/SKILL.md`) | Inline SVG of KSA. Draws once via `stroke-dashoffset`; city dots are the only accent. |
| Comparison table: "what the platform checks vs where NPHIES rejects" | /claims/, guide | Lean's regulator cards (https://leantech.me/ksa/en/company/about) for the trust grid | Semantic `<table>`, sticky first column on mobile. |
| Escalation diagram (AI → staff) | /ai-agents/, /trust/ | Hippocratic AI scope language (https://hippocraticai.com/?p=11231) | SVG flow with 3 nodes; no animation. |
| Accordion FAQ | all pages | Native `<details>/<summary>` | No JS. Animate the height only with `interpolate-size` where supported; otherwise none. |
| Tabs (Claims / Agents / Solutions) on the homepage | / | Abridge outcome tabs | Buttons with `role="tab"`; instant switch, no animation (used often). |
| Bento grid | **Avoid.** Charles lists bento as a default; at most one asymmetric 2-up | https://21st.dev/@erikvalencia1/components/animated-bento-grid (example of what not to copy as-is) | |

Galleries for further browsing (not reviewed shot by shot): Godly (https://godly.website), Land-book (https://land-book.com), Awwwards health category, maxibestof health (https://maxibestof.one/websites/health?page=1), and Uiverse (https://uiverse.io) for CSS-only toggles and loaders. Check each Uiverse element for `prefers-reduced-motion` support before using it.

---

## F. Saudi positioning

### Evidence on local preference (use carefully; most of it is consumer, not B2B)
- **PwC Voice of the Consumer 2025, KSA** (more than 1,000 consumers, published 1 September 2025; a food-focused survey):
  - 34% buy locally produced products.
  - Drivers: quality 51%, contribution to the local economy 43%.
  - 56% would still pick a cheaper import for similar products.

  (https://www.pwc.com/m1/en/publications/voice-of-the-consumer-2025-saudi-arabia-findings.html) **Medium source, food context.** Don't present it as a healthcare buyer preference.
- **PwC Middle East via Argaam, 22 February 2024:** almost 20% of Saudi consumers are ready to pay the same or slightly more for local and customised products, against 15% globally (https://www.argaam.com/en/article/articledetail/id/1707303). **Medium.**
- **Government procurement local preference** (the strongest B2B evidence):
  - Under the Regulations on Preference for Local Content (Council of Ministers Resolution 245, 26 November 2019), competing foreign products are evaluated as if priced 10% higher than national products.
  - LCGPA keeps a Mandatory List of national products.
  - A new Government Tenders and Procurement Law was approved on 5 August 2026.

  (Clyde & Co, September 2026: https://www.clydeco.com/en/insights/2026/09/local-content-in-saudi; regulation PDF: https://mof.gov.sa/en/docslibrary/RegulationsInstructions/Documents/Regulations%20on%20Preference%20for%20Local%20Content%20and%20Local%20SMEs%20and%20Companies%20Listed%20on%20the%20Capital%20Market%20in%20Business%20and%20Procurement%20Transactions2.pdf) **Strong.** Relevant if NEXDAN sells to government hospitals.
- **The official "Made in Saudi" programme**, for context only; do not use its name or logo on the site. 19,000 products in 180 countries and 3,700 registered companies, per Minister Bandar Alkhorayef on 15 December 2025 (https://www.argaam.com/en/article/articledetail/id/1866121).

### Vision 2030 health and AI context
- **HSTP objectives:**
  - Ease access to services
  - Improve value
  - Strengthen prevention
  - Traffic safety

  **KPIs:** unified digital medical record for 100% of the population; 88% service coverage target (2023) (https://www.vision2030.gov.sa/en/explore/programs/health-sector-transformation-program). **Strong.**
- **Health Sector Transformation Report 2025** (MOH news, 20 June 2026):
  - Life expectancy 79.7 years, against the 2030 target of 80.
  - 97.5% of population clusters covered by essential services.
  - Sehhaty used by more than 31 million people.
  - SEHA Virtual Hospital: 365,000+ beneficiaries across 241 facilities.

  (https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2026-06-20-001.aspx) **Strong.**
- **NSDAI (SDAIA), launched October 2020:**
  - $20bn in data and AI investment over 10 years
  - Up to 20,000 data and AI specialists
  - A top-15 AI ranking by 2030
  - 300 active startups

  (https://www.thenationalnews.com/business/technology/saudi-arabia-unveils-national-strategy-for-data-and-ai-1.1097271; strategy PDF https://wp.oecd.ai/app/uploads/2021/12/Saudi_Arabia_National_Strategy_for_Data_and_AI_2020.pdf) **Medium-strong.**
- **Saudi Arabic AI context:** STV's new AI fund made its first investment in Sawt, a Saudi Arabic voice AI company ($1M pre-seed, July 2025) (https://www.wamda.com/en/2025/07/sawt-raises-1-million-transform-voice-based-customer-service). This shows the "Arabic voice AI built in Saudi" category is real and funded.

### How Saudi tech companies write in Arabic: patterns and short examples
Verbatim snippets come from the cited pages. Paraphrased patterns are marked "pattern".
1. "مصمّمة خصيصًا لخدمة الأسواق والمجتمعات العربية" (Lucidya, https://www.lucidya.com/ar): "designed specifically for…", localisation stated as a design intent.
2. "بنيت في قلب المنطقة، وتتوسع لتخدم العالم" (Lucidya): local origin without the programme name. **Model for NEXDAN:** "صُممت في المملكة، للمملكة".
3. "قرّب المسافات مهما اختلفت اللهجات" (Lucidya): the dialect benefit as a human outcome.
4. Lucidya also gives a concrete dialect count, "15 لهجة عربية". Concrete beats vague, but NEXDAN may state its dialect claim only as a design goal: "بُني ليفهم اللهجة السعودية".
5. "تفاعل عنوانه الثقة" / "الدقة في كل خطوة" (Lucidya): short nominal headings with no verb, in an elevated MSA register.
6. "تحليلات موثوقة ونتائج مثبتة" (Lucidya): paired adjective–noun phrases.
7. "منصة سعودية رائدة لتجربة العملاء القائمة على الذكاء الاصطناعي" (Unifonic via Sabq, https://sabq.org/article/xlfkbah): "Saudi" used as a plain adjective. NEXDAN should avoid "رائدة" (leading) without proof.
8. "مدعومةً بتقنيات الذكاء الاصطناعي السيادي" (Unifonic): "sovereign AI", a current Saudi framing for in-Kingdom data and models. Usable as "ذكاء اصطناعي يبقى في المملكة" if it is true by design.
9. "اتساقها مع الثقافة والمتطلبات المحلية والبيانات الإقليمية" (Unifonic): the local-fit triad of culture, requirements and data.
10. "يُدمَج الذكاء الاصطناعي في صميم المنصة" (Unifonic): "in the core of" (في صميم).
11. "ذكاء مدمج في كل معاملة" (Mozn CEO via Sabq, https://sabq.org/article/men5bTD): "intelligence in every X". **NEXDAN:** "فحص ذكي لكل مطالبة".
12. "الامتثال التنظيمي على نطاق واسع" / "نهج ذكي قائم على المخاطر" (Mozn): enterprise compliance vocabulary.
13. "حماية المشتري. تسوّق بثقة، طلباتك بأمان مع تمارا" (Tamara, https://tamara.co/ar-bh/stores/niceone): reassurance phrasing, the "بثقة/بأمان" pair.
14. "تحتاج مساعدة؟ فريقنا معك خطوة بخطوة" (Tamara): the support promise "معك خطوة بخطوة". Fits NEXDAN's onboarding line.
15. "ابدأ الحين" / "ودك تعزز من نمو متجرك…؟" (Tamara): Gulf colloquial in B2C CTAs. **Not for NEXDAN's main copy;** acceptable in the receptionist demo or FAQ questions.
16. "اطلب عرضًا توضيحيًا" / "تحدث إلى خبرائنا" (Lucidya CTAs): standard Saudi B2B CTAs. The brief's "اطلب عرضاً تجريبياً" is equivalent.
17. "Built on regulated foundations" (Lean, https://leantech.me/ksa/en/company/about): the regulatory posture as a headline. Arabic pattern: "مبني على أسس تنظيمية واضحة" (only what is true).
18. Pattern: Saudi B2B pages say "المنشآت" or "المنشأة" for businesses and facilities (the official ZATCA/MHRSD register). Use "المنشآت الصحية" for clinic groups and hospitals.
19. Pattern: CHI vocabulary in health insurance:
    - مقدم الخدمة الصحية
    - شركة التأمين
    - المستفيد
    - الموافقة المسبقة
    - المطالبة
    - التحقق من الأهلية
    - منصة نفيس

    Use these terms exactly; buyers recognise them from CHI circulars.

### Saudi vs Levantine/Egyptian word choice
This is editorial guidance from working knowledge, not a sourced study; the arabic-review agent should confirm it.

| Use (Saudi/Gulf or neutral MSA) | Avoid (Levantine / Egyptian) | Note |
|---|---|---|
| جوال | موبايل، خلوي | "رقم الجوال" in forms |
| عميل / عملاء | زبون / زباين | زبون reads informal or retail |
| الحين (colloquial only) | هلّق، دلوقتي | Prefer MSA "الآن" in body copy |
| وش / ايش (colloquial) | شو، إيه | Use only in dialect FAQ phrasings |
| ودّك / تبي | بدّك، عايز | Same |
| زين | منيح، كويس | Same |
| مستوصف، مجمع طبي، مركز طبي | عيادة خاصة only | Saudis use these facility words; include them for SEO |
| ريال / ر.س | جنيه، ليرة | Obvious, but check every example |
| المنشأة | الشركة (fine), المحل | Official register |
| حضرتك → not used | حضرتك | Egyptian politeness marker; avoid |
| موعد / مواعيد | ميعاد | ميعاد is Egyptian |

### Expressing "Saudi-made" without the programme name
- **Usable:**
  - "سعودية الصنع والهوية"
  - "صُممت في المملكة للمملكة"
  - "حلول سعودية"
  - "بقيادة أطباء سعوديين"
  - "مصممة لقواعد نفيس ومجلس الضمان الصحي"
  - "مصممة للاستضافة داخل المملكة"
  - "عربية أولاً"
- **Avoid:**
  - "صنع في السعودية" (the programme name)
  - "معتمد" or "رائد" without proof
  - "سيادي" unless the architecture really keeps data and models in the Kingdom

---

## G. Citable facts table
For use on pages. Every one needs a visible source link under it.

| Fact (exact) | Date | Source | URL | Strength |
|---|---|---|---|---|
| Private health insurance beneficiaries exceed **13 million** (7.2M non-Saudi principal members + 1.4M dependents + 2M Saudi principal + 2.4M dependents) | Article dated 08/01/2025 (format ambiguous) | CHI, reported by Argaam | https://www.argaam.com/en/article/articledetail/id/1781050 | Medium (news citing CHI) |
| Beneficiaries projected to reach **22–24 million by 2030**; about 3M in 2010 | 28 Aug 2025 | Makkah newspaper, citing CHI | https://makkahnewspaper.com/article/1624408 | Medium |
| Insurers target **25 million beneficiaries by 2030**; 11.5M at end-2022; health insurance's GDP contribution projected at **SR61bn by 2030** | 4 Jan 2024 | Arab News | https://arabnews.com/node/2436286 | Medium |
| **80%** of health service providers registered on NPHIES (نفيس), launched April 2022 | 1 Jan 2023 | Al Watan | https://www.alwatan.com.sa/article/1118392 | Medium, dated; prefer a newer CHI figure if one is found |
| NPHIES first phase: **8 million transactions, 140 entities** (headline) | ~Jan 2022 | Sabq | https://sabq.org/article/MtF7p2Q | Weak (headline only, not read in full) |
| NPHIES reports **96% of authorization adjudications** finish within 30 minutes | Undated (live IG) | NPHIES Implementation Guide | https://portal.nphies.sa/ig/introduction.html | Strong (official) but undated; say "according to the NPHIES implementation guide" |
| NPHIES **validates but does not adjudicate**; invalid submissions are rejected by the platform before reaching the insurer | Live | NPHIES IG | https://portal.nphies.sa/ig/introduction.html | Strong |
| **71** official adjudication reason codes in 5 groups (BE 10, CV 26, AD 23, SE 10, MN 2) | Live | NPHIES CodeSystem | https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html | Strong |
| Insurer must respond to a coverage (approval) request within **60 minutes**, otherwise it is treated as approved; providers answer insurer queries within 30 minutes | 17 Dec 2019 | CHI statement via Sabq | https://sabq.org/article/EX2G7-j | Medium (check for a newer CHI circular) |
| ICD-10-AM / ACHI / ACS **10th edition** mandated from **1 Jan 2020**; **SBS V2** implemented **1 June 2023** | 11 Aug 2024 | Al Tamimi & Co | https://tamimi.com/news/saudi-billing-system-coding-standards-updates-from-chi | Strong-medium (law firm on CHI rules) |
| SBS contains **7,947 codes** (1,774 added to ACHI 10th ed., +30%), built from 36,299 re-coded records from 80 providers | Apr 2025 | Reka et al., *BMC Health Services Research* 25 | https://doaj.org/article/2e0c866f90c44054a413c3f577fb04b9 | Strong (peer-reviewed) |
| In 203 rejected claims at two Eastern Province public hospitals, **47.3%** were documentation-related; at the hospital without a CDI unit, **86.2%** were | Published 11 Apr 2026 (2023 data) | Alumran et al., *Risk Management and Healthcare Policy* 19 | https://www.dovepress.com/optimizing-health-insurance-claims-processing-the-role-of-clinical-doc-peer-reviewed-fulltext-article-RMHP | Strong but narrow; say "in one study of two hospitals" |
| **KSA-wide claim rejection or denial rate** | n/a | **No credible public source found.** Vendor blogs use hypotheticals (e.g. MedCodex's "12%" is explicitly a hypothetical) | https://medcodexhealth.com/blog/nphies-claim-rejections-saudi-arabia-how-to-reduce | Do not publish |
| **Cost of rejections in KSA** | n/a | No credible source found. Use the visitor's own numbers in the calculator | n/a | Do not publish |
| Sehhaty used by **31M+** people; SEHA Virtual Hospital **365,000+** beneficiaries, **241** facilities; life expectancy **79.7** (target 80) | 20 Jun 2026 | Ministry of Health | https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2026-06-20-001.aspx | Strong |
| HSTP KPI: unified digital medical record for **100%** of the population | Live | Vision 2030 | https://www.vision2030.gov.sa/en/explore/programs/health-sector-transformation-program | Strong |
| NSDAI: **$20bn** investment over 10 years, up to **20,000** data/AI specialists, **top 15** in AI by 2030, **300** startups | 22 Oct 2020 | The National | https://www.thenationalnews.com/business/technology/saudi-arabia-unveils-national-strategy-for-data-and-ai-1.1097271 | Medium-strong |
| ZATCA e-invoicing Phase 1 (generation) began **4 Dec 2021**; Wave 25 covers revenue **> SAR 187,500** in any of 2022–2025, integration deadline **1 Feb 2027** (criteria published 24 Jul 2026) | Jul 2026 | KPMG | https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html (ZATCA page: https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx) | Strong |
| PDPL in force **14 Sep 2023**, fully enforceable after a one-year grace period on **14 Sep 2024**; regulator SDAIA; cross-border transfers need adequacy or safeguards (SCCs, BCRs, certification) | Sep 2024 | Clyde & Co | https://www.clydeco.com/en/insights/2024/09/saudi-arabia-s-personal-data-protection-law-become | Strong |
| Foreign products in government tenders are evaluated as if priced **10% higher** than national products | Sep 2026 | Clyde & Co | https://www.clydeco.com/en/insights/2026/09/local-content-in-saudi | Strong |
| SFDA: software is a medical device depending on **intended use** (guidance MDS-G027 on software as a medical device) | 2026 rev. | SFDA | https://sfda.gov.sa/en/guide/guidance-software-medical-device, PDF https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf, FAQ https://www.sfda.gov.sa/en/faq/when-does-consider-software-program-or-electronic-application-medical-device | Strong. I did not open the PDF; the trust agent should quote the exclusion clause for administrative/scheduling software directly from it before using the brief's wording |

---

## H. Pillar guide material: "Why NPHIES claims get rejected and how to prevent them" / "لماذا تُرفض مطالبات نفيس وكيف تمنعها"

Only sourced material is included. Suggested structure, with each H2 phrased as a question that opens with a 40–60 word answer:

1. **ما هي منصة نفيس، وماذا تفعل بالمطالبة؟** (What is NPHIES and what does it do with a claim?)
   - NPHIES is "a centralized validating standards-based information exchange gateway" between providers and payers, built on HL7 FHIR R4 (4.0.1).
   - It **validates and rejects invalid submissions but does not adjudicate**; the insurer adjudicates.

   (https://portal.nphies.sa/ig/introduction.html)
2. **What stages does a claim pass through?**
   - Use cases: Eligibility check → Prior Authorization (or insurer-initiated Advanced Authorization) → Claim / Batch claim → Communication (Information Request / Submission) → Payment Reconciliation / Notification.
   - Supporting messages: Status Check, Cancellation, Polling.
   - A batch response reflects validation only; adjudication comes later.
   - Undeliverable requests are pended and retrieved by polling.

   (https://portal.nphies.sa/ig/usecases.html)
3. **Error vs rejection: three different things.** From the official "Error received by HCP" guideline (https://portal.nphies.sa/ig/Error%20received%20by%20HCP-Guideline.pdf):

   | Case | Sender | Reached insurer? | Adjudicated? | What to do |
   |---|---|---|---|---|
   | 01 NPHIES error | NPHIES (business-rule validation, BRVR) | No | No | Look up the validation code (BV, DT, IC…), correct it and resend |
   | 02 Insurer (HIC) error | Insurer | Yes | No | Business-invalid (e.g. a maternity service for a male patient). Correct it and send a new request |
   | 03 Rejected | Insurer | Yes | Yes | A complete response with outcome "rejected" and a **denial reason code**. This is not an error |

   Insurer error codes come from the Adjudication Error code system, e.g.:
   - 1670 "Service code is inconsistent with the patient's gender"
   - 1672 "Services performed outside the coverage effective period"
   - 1662 "Tooth number is missing"
   - 1199 "Missing element: patient.birthDate"

   (https://portal.nphies.sa/ig/CodeSystem-adjudication-error.html)
4. **What are the official rejection reasons? (the 71 codes)** Source: https://portal.nphies.sa/ig/CodeSystem-adjudication-reason.html

   - **BE, billing and business rules (10)**, e.g.:
     - BE-1-3 submission breaches the provider–payer contract
     - **BE-1-4 required preauthorization missing**
     - BE-1-5 claim conflicts with preauthorized services
     - BE-1-6 calculation discrepancy
     - BE-1-8 appeal time limits not met
   - **CV, coverage and benefits (26)**, e.g.:
     - CV-1-1 provider outside the beneficiary's network
     - CV-1-3 / CV-1-4 diagnosis or service not covered
     - CV-1-8 annual limit or sublimit exceeded
     - CV-1-9 consultation within the 14-day follow-up period
     - CV-2-1 patient not a covered member
     - CV-3-2 appropriate but too frequent
     - CV-4-5 medication not in formulary
     - CV-4-9 included within another service
     - CV-4-10 device or medication not approved by the Saudi FDA
   - **AD, data consistency, dates and bundling (23)**, e.g.:
     - AD-1-4 diagnosis inconsistent with service or procedure
     - AD-1-8 clinician registration invalid or expired
     - AD-1-9 member information mismatch
     - AD-2-3 service before the coverage start date
     - AD-2-4 duplicate
     - **AD-2-5 submission time limit expired**
     - AD-2-6 service outside the authorisation validity date
     - AD-3-2 use bundled code
     - AD-3-5 to AD-3-8 diagnosis or service inconsistent with age or gender
   - **SE, documentation adequacy (10):**
     - SE-1-1 vital signs
     - SE-1-2 history of present illness
     - SE-1-3 chief complaint
     - SE-1-4 physical examination
     - SE-1-6 investigation results
     - SE-1-8 treatment plan
     - SE-1-9 quantity inadequate or missing
   - **MN, medical necessity (2):**
     - MN-1-1 not clinically justified per practice guideline / no supporting diagnosis
     - MN-1-2 hospice/palliative

   The guide should present all 71 codes as a searchable, filterable table (vanilla JS filter; full list in the HTML so it is crawlable). The table can also be the guide's signature visual.
5. **Which coding standards apply?**
   - ICD-10-AM, ACHI and ACS, 10th edition, mandated from 1 January 2020.
   - The Saudi Billing System (SBS) is CHI's billing code set adapted from ACHI. SBS V2 with SBSCS was implemented on 1 June 2023 and must be used with ACS 10th edition.
   - SBS V2 added required non-billable codes.
   - SFDA GTIN codes apply to medications, and GMDN codes to devices.

   (https://tamimi.com/news/saudi-billing-system-coding-standards-updates-from-chi)
   - SBS has 7,947 codes (https://doaj.org/article/2e0c866f90c44054a413c3f577fb04b9).
   - MOH ICD-10-AM reference: https://www.moh.gov.sa/en/HICC/ICD10AM/Pages/Introduction.aspx
6. **Prior authorisation rules.**
   - Insurers must respond within 60 minutes or the request is deemed approved, and providers answer insurer queries within 30 minutes (CHI via Sabq, 2019: https://sabq.org/article/EX2G7-j). Check whether this is still current.
   - Accident rules: Claim.accident type WPA/MVA is required when the diagnosis matches the listed value sets, for claims and preauthorisations (https://portal.nphies.sa/ig/usecases.html).
   - Admission weight is mandatory for infants under 365 days on institutional inpatient claims (same source).
7. **Eligibility.**
   - Eligibility checking confirms that coverage is in force and returns benefit details. Newborns use the newborn extension (https://portal.nphies.sa/ig/usecases.html).
   - Insurer error 1665 "New born exceeds 30 days of age" (https://portal.nphies.sa/ig/CodeSystem-adjudication-error.html).
8. **What does the evidence say about root causes?** In one study of two Saudi public hospitals, 47.3% of rejected claims were documentation-related. Without a CDI unit the share was 86.2%, with an odds ratio of 73 for documentation-related denial (https://www.dovepress.com/optimizing-health-insurance-claims-processing-the-role-of-clinical-doc-peer-reviewed-fulltext-article-RMHP). Use this to support the SE-group checks.
9. **A prevention checklist before submission.** Map each item to its code group:
   - Eligibility and network (CV-1-1, CV-2-1)
   - Benefit limits and frequency (CV-3-x)
   - Prior authorisation present and matching (BE-1-4, BE-1-5, AD-2-6)
   - Coding consistency with age, gender, specialty and encounter type (AD-1-x, AD-3-x)
   - Bundling (AD-3-2, CV-4-9)
   - Documentation fields (SE-1-x)
   - Submission deadlines (AD-2-5)
   - Clinician licence valid (AD-1-8)
10. **Resubmission and communication.** After a partial approval or denial, the provider may submit supporting information and the payer may reissue its response (https://portal.nphies.sa/ig/usecases.html). For resubmission windows, cite the provider–payer contract and CHI rules. I found no official CHI page stating a universal 90-day window; vendor blogs say "generally 90 days" without a source. **Do not state a number.**

Reviewer and E-E-A-T:
- Name a Saudi doctor co-founder as "مراجعة طبية".
- Show a visible "آخر تحديث" date.
- Put the source list at the end, with every claim linked inline.
- Add an English mirror at `/en/guides/nphies-claim-rejections/`.

Unread official sources worth fetching later:
- Cooperative Health Insurance Law implementing regulation (https://qanoniah.com/File/ZJM9NP3rDxoBN84oBeRpQqYj2-Implementing-Regulation-of-the-Cooperative-Health-Insurance-Law; the fetch failed).
- Insurance Authority health insurance circulars (https://www.ia.gov.sa/Documents/HealthInsuranceAndCirculars/).
- CHI site (chi.gov.sa).

---

## I. Competitors in KSA (claims/RCM and AI receptionist)

| Vendor | URL | Positioning / what they claim | Gaps NEXDAN can own |
|---|---|---|---|
| **Waseel** (Saudi RCM, e-claims) | https://waseel.com/wrcm/ | "NPHIES-Ready Revenue Cycle Management". Covers NPHIES integration, claims and pre-auth, and CHI/ZATCA compliance; RCM Insights, code mapping, AI denial management. Public SAR plans (1,499 SAR / 500 transactions; 1,999 SAR / 1,500); enterprise is custom. No rejection-reduction numbers | Transaction processing rather than a pre-submission rule check explained by code. No front-desk AI. No doctor-led authority |
| **Santechture** (THYNK intelligent claims management) | https://www.zawya.com/en/press-release/companies-news/santechture-launches-its-intelligent-claims-management-solution-thynk-at-global-health-exhibition-eaijrpas, https://prnewswire.com/news-releases/santechture-launches-duo-of-rcm-solutions-for-saudi-market-301851326.html | RCM solutions "for Saudi market" (press releases; not read in full) | Enterprise and press-release led; check its Arabic content depth |
| **TachyHealth** (AI medical coding, KSA) | https://www.zawya.com/en/press-release/companies-news/tachyhealth-launches-ai-conversational-model-in-ksa-for-faster-and-more-accurate-medical-coding-vhupocih | AI conversational model for coding; partnership with GlobeMed Saudi on the benefits-management side (https://www.zawya.com/en/press-release/companies-news/globemed-saudi-and-tachyhealth-cooperate-to-optimize-healthcare-benefits-management-in-saudi-arabia-h9lm64b8) | Payer- and TPA-leaning. NEXDAN is clearly on the provider side |
| **CHI-approved RCM companies** (category) | https://www.aleqt.com/2021/12/13/article_2227151.html (CHI approved 10 companies to support provider claims management; headline), https://www.alwatan.com.sa/article/1050769 (2020: first 3 approved) | An official approval exists for RCM firms | **NEXDAN must not imply it holds this approval** unless that is confirmed. If the owners plan to apply, note it as a roadmap item, not a claim |
| **MedCodex Health** (offshore coding/CDI) | https://medcodexhealth.com/blog/nphies-claim-rejections-saudi-arabia-how-to-reduce | Content marketing that ranks for "NPHIES claim rejections" with a hypothetical 12% scenario; free rejection analysis; gated checklist; no in-country office | Has no sourced content and no Arabic. NEXDAN's guide can beat it with official codes, Arabic first and a doctor reviewer |
| **Mawidi** (AI reception, GCC) | https://www.g2.com/products/mawidi/reviews | WhatsApp and voice booking for clinics, salons and restaurants; Arabic and English; HQ Doha; $79/$199/$399 per branch per month; **0 G2 reviews** | Not Saudi, not healthcare-only, no claims product. (Its search results pointed at a private tailnet host; do not link to it) |
| **Edesy** (Indian voice AI with pSEO pages) | https://edesy.in/ai-voice-agent/solutions/healthcare-saudi-arabia | "Full MOH/CBAHI compliance" (unsupported); 45% fewer no-shows, 50% cost savings (unsourced); INR pricing; empty FAQ answers; no Arabic demo; a HIPAA reference | Saudi ownership, honest scope, sourced claims, real Arabic samples, SAR context. Its pSEO volume wins long-tail queries, so NEXDAN must win with depth and dialect-aware FAQs |
| **Sawt** (Saudi Arabic voice AI) | https://www.wamda.com/en/2025/07/sawt-raises-1-million-transform-voice-based-customer-service | Built in Saudi with a "local-first approach"; $1M pre-seed (STV AI Fund + T2); customer support, bookings and sales; claims "the region's most advanced Arabic voice AI models" | General customer service, not healthcare workflows (scheduling rules, NPHIES, documentation) |
| **ZIWO** (contact centre, KSA page) | https://www.ziwo.io/sa/product/ai-voice-agent/ | "Arabic-First AI Voice Agent, Hosted in KSA"; trained on KSA dialects; no-code builder; ROI calculator; no healthcare angle | Healthcare specificity and integration with clinic scheduling |
| **brightcall.ai** (AI call centre; SEO blog farm) | https://brightcall.ai/blog/top-5-ai-agent-solutions-in-saudi-arabia----and-why-brightcall-leads-the-way, https://www.brightcall.ai/blog/brightcall-ai-vs-nabrah-ai-the-ultimate-ai-call-center-comparison-in-saudi-arabia | Many city and comparison posts (Riyadh, Jeddah, "vs Nabrah") built to win Khaleeji and English queries | Lily Ray's research suggests self-ranking listicles earn citations, not recommendations. NEXDAN should not copy this |
| **Nabrah AI** (Saudi AI call centre; seen only via brightcall's comparison title) | (no direct URL verified) | Appears to be a local AI call-centre competitor | Verify before naming |
| **Retell AI** (US; Arabic-localised pages) | https://www.retellai.com/ar/use-cases/ai-medical-receptionist | "موظف استقبال طبي بالذكاء الاصطناعي يردّ على كل مكالمة ويحجز المواعيد": a US platform targeting the same Arabic query | Saudi entity, dialect focus, local hosting design, PDPL |

**Open ground for NEXDAN:**
- The only offer combining claims and the front desk, led by Saudi doctors.
- Arabic-first, sourced explanations of NPHIES codes.
- Honest administrative scope backed by the SFDA software-scope logic.
- Transparent mechanism instead of unsourced percentages.
- Designed for in-Kingdom hosting and PDPL.

None of the reviewed competitors does more than two of these at once.

---

## Notes for the orchestrator
- **Not fetched** (permission timeouts or site errors):
  - Google's AI optimization guide (https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); its content is quoted via the ai-seo skill.
  - Foodics, Unifonic and Nabrah Arabic homepages.
  - Kuwait AFYA claims study (https://pmc.ncbi.nlm.nih.gov/articles/PMC12321863).
  - Business Perspectives Saudi claims paper.
  - The qanoniah regulation text.
  - The vatupdate and zawya ZATCA pages (KPMG was used instead).
- **Security note:** the Lucidya Arabic homepage (https://www.lucidya.com/ar) carries metadata text asking for Google Ads admin access to be granted to an email address. It is unrelated third-party content. I ignored it and it must not be acted on.
- **Keyword volumes are unverified.** Validate them in Keyword Planner (KSA, Arabic) before final titles.
