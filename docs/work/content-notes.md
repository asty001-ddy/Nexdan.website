# NEXDAN content notes (content agent, 30 November 2026)

All copy is written Arabic first, then English. It is typed TypeScript data:

| File | What it holds |
|---|---|
| `src/i18n/types.ts` | Shared shapes: `Bilingual<T>`, `PageShell`, every section kind and every visual-aid data type. |
| `src/i18n/site.ts` | Shared copy (`site.ar` / `site.en`) plus `terms` (offer numbers, all proposals), `contactEmail` and `siteUrl`. |
| `src/i18n/pages/<page>.ts` | One file per page. Each exports `page = { ar, en } satisfies Bilingual<XPage>` and its `XPage` type. |

Pages: home, claims, ai-agents, receptionist, documentation, patient-follow-up, solutions, saudi-ai, trust, about, contact, thanks, guides, guide-nphies-claim-rejections, privacy.

## Checks run

- `tsc --strict` passes on all files. Astro's tsconfig flags were used, with `allowImportingTsExtensions`, because pages import `../site.ts`.
- Both languages have identical keys, array lengths, section order, kinds, ids, route keys, codes and calculator numbers. This was checked by script; the only differences are the label strings.
- Meta titles are 60 characters or fewer. Descriptions are 120–155 characters (thanks is noindex).
- Every FAQ answer is 40–60 words in both languages.
- "Finova" appears only in `pages/about.ts`. Awaaz, Layla/ليلى, Ordium and QualiCall appear nowhere.
- No "Saudi Made" programme name, no certification claims, and no hype words.
- Every statistic has `source: { label, url }`.
- The guide's table holds exactly 71 codes: BE 10, CV 26, AD 23, SE 10, MN 2.
- **Not done:** I did not run `npm run build`. Nothing imports these files yet, so they cannot affect the build.

## How the page builder should read the data

- `sections` is the render order. Each page's tuple type fixes the order, so the two languages cannot drift.
- `page.h1` is rendered by the `hero` section (or by the article header on the guide).
- `Cta.to` is a `RouteKey` from `routes.ts`. Resolve it with `href(lang, to)`. Append `#hash` when `hash` is set.
- `label` on a visual aid:
  - When it is a string, show it as the illustrative tag ("مثال توضيحي" / "Illustrative example").
  - When it is `null`, the diagram is factual (for example the claim journey, the residency design or the code table) and has no tag.
- `caption` and `source` go under the figure. Always render `source` as a visible link.
- `ProseBlock.cite` renders as small source links after that paragraph, list or table. Every factual paragraph in the guide and on Trust has one.
- `FeatureItem.to` makes the whole item a link. Hover styles are allowed only when it is set (CLAUDE.md).
- `FeatureItem.preview` (home doors only) is an illustrative two-line snippet and always carries its own label.
- **The `terms` constants in `site.ts`:**
  - These feed the offer numbers in claims, home, contact and thanks through template strings.
  - Changing `terms` updates them everywhere.
  - Exceptions: "one working day" (يوم عمل واحد) is written as words in site, contact, thanks and the CTA bands, and the 12-month retention period is written as text in privacy. If either changes, search and replace it.
- **`shell.ts` overlap:**
  - `src/i18n/shell.ts` (written by another agent) overlaps `site.ts`.
  - `shell.ts` still has `footer.credit: 'الشريك التقني: Finova Solutions'`, which breaks my brief (Finova only on About, "not even the footer"). The orchestrator should decide whether to keep it.
  - `site.ts` has no Finova credit. I suggest the Header and Footer read nav, footer and form strings from `site.ts`, or that `shell.ts` is aligned with it.
- **`content.ts`** is outdated (it names Layla, QualiCall, Ordium and Awaaz Labs outside About, and quotes Finova figures). Nothing in my files imports it. Remove it once pages are migrated. `routes.ts` imports `Lang` from it, and the same `Lang` type is now in `types.ts`.

## Product names (proposals, for owner approval)

All names follow one descriptive pattern, «نيكسدان لـ…» / "NEXDAN …". No invented trademarks are used. Each name appears once in its page's hero lead and in `productName`, for schema; everywhere else the copy uses plain descriptions.

| Product | Arabic | English |
|---|---|---|
| Claims pre-submission check platform | نيكسدان للمطالبات | NEXDAN Claims |
| AI voice and WhatsApp receptionist | نيكسدان للاستقبال | NEXDAN Reception |
| Clinical documentation assistant | نيكسدان للتوثيق | NEXDAN Notes |
| Reminders and follow-up | نيكسدان للمتابعة | NEXDAN Follow-up |
| Call quality review | نيكسدان لجودة المكالمات | NEXDAN Call Review |

Offer and method names:
- The method is **فحص ما قبل الرفع / Pre-submission check**, in 4 groups: eligibility, prior authorisation, coding consistency and documentation.
- The offers are **المراجعة المجانية للمطالبات المرفوضة / Free rejected-claims review** and **فحص جاهزية مجاني للموجة 25 / Free Wave 25 readiness check**.

## Offer terms that are proposals (owners must confirm)

| Term | Where | Value used |
|---|---|---|
| Free review sample size | claims, contact FAQ | up to **100** recently rejected claims (`terms.reviewSampleMax`) |
| Free review turnaround | claims | **5 working days** from receiving a complete file (`terms.reviewTurnaroundDays`) |
| Website response time | site footer, contact, thanks, CTA bands | **one working day** |
| First call length | home, contact, thanks | **30 minutes** (`terms.firstCallMinutes`) |
| Pilot | claims risk reversal | **3 months**, one branch, a pre-agreed measure, and no renewal if the measure is missed (`terms.pilotMonths`) |
| Data handling for the review | claims, contact, trust | de-identified export template, NDA on request, deletion after delivery confirmed in writing, secure channel (never the web form) |
| AI receptionist pilot | receptionist | after-hours calls only, one branch, off switch any time, scripts approved in writing |
| Wave 25 readiness check | solutions | one remote session, written step list, separate quote with no obligation |
| Pricing language | claims, receptionist, home FAQ | quoted in SAR after the review or demo, by claim volume, branches or calls. No figures. |

## Claims needing owner confirmation before launch

### Founders and story (About, Saudi AI, Home)

- **Story:** "Our co-founders, Saudi doctors, saw claims rejected, front desks overwhelmed and doctors finishing notes after hours." This is written generically from the brief, with no invented biography. Both doctors must approve it.
- **Saudi AI founder note** ("لماذا بنينا نيكسدان هنا"): signed "the co-founders" collectively. It needs their approval or a rewrite in their words.
- **"Led by Saudi doctors" and "founded by two Saudi doctors with a technical partner":** confirm both doctors are Saudi and practising or qualified doctors. Confirm the "Dr" titles and how each wants their name shown (full names? SCFHS classification?).
- **Astafa Ali:**
  - His name is kept in Latin script in the Arabic page too. Confirm whether he prefers an Arabic spelling.
  - Initials avatars: و, ع, AA.
- **Finova's role on About:** "technical partner that builds, runs and improves NEXDAN's products". I deliberately did **not** state that Finova owns a third of NEXDAN. Confirm that the ownership should stay unstated.
- **Name meaning:** Next Digital Advancement Network, «شبكة الجيل القادم من التقدّم الرقمي». Confirm the Arabic gloss.
- **Saudi AI page, "our team works Saudi hours and working days":** confirm this is true for support.

### Product capability claims (written carefully; confirm each)

- **Receptionist:**
  - Works on "the number your patients already know" (call forwarding).
  - Arabic and English.
  - Books directly in the clinic schedule. A fallback is stated: if integration isn't possible yet, staff confirm the booking.
  - Records and transcribes every call.
  - Introduces itself as an AI assistant. **Keep this as a rule;** it is also in the transcript.
- **Saudi dialect:** always phrased as a design goal ("بُني ليفهم اللهجة السعودية" / "built to understand Saudi dialect"), and paired with a demo on the clinic's own questions.
- **Documentation:**
  - Records only with patient consent.
  - Writes in MSA or English.
  - The approved note moves to the EMR, with a copy-paste fallback.
  - Audio is deleted after approval or per the agreed policy.
  - Starts with outpatient clinics.
- **Follow-up:**
  - WhatsApp Business number in the clinic's name, and we help set it up.
  - Waiting-list offers.
  - The call review covers staff calls and AI calls.
- **Claims platform:**
  - Starts from Excel/CSV export, then HIS integration.
  - Keeps an audit log of every check and correction.
  - Monthly report by code group.
  - Deadline tracking for AD-2-5.
  - Clinician registration check for AD-1-8.
  - Rule configuration per insurer contract.
  - Rules updated with each official release.
- **Solutions:** Fatoora integration, sandbox testing, ERP/accounting setup, document reading, IoT dashboards, and solutions for non-healthcare clients.
- **Trust technical controls:**
  - Encrypted connections, role-based access, a log of every access, a DPA with every client.
  - No training on client data for other clients.
  - Data handed back and deleted at contract end.
  - **Every one of these must be true before launch.**
- **Trust roadmap (the "working towards" column):**
  - ISO 27001
  - appointing a DPO and a record of processing
  - publishing a sub-processor list
  - publishing an AI use policy

  **Confirm the owners really intend each one, or delete the row.** The page also says plainly: "We currently hold no certification or accreditation from any regulator."

### Data residency (most important)

- Everywhere the copy says "designed for hosting inside the Kingdom, and we confirm the location in writing before go-live".
- **The owners must check where AI inference runs** (speech-to-text, LLM and voice). If any model API runs outside KSA, the copy is still honest, because it says "any processing outside the Kingdom is stated in the contract and needs your consent and PDPL safeguards". But "designed for in-Kingdom hosting" must not be contradicted by the actual architecture.
- The website form is hosted on Netlify, outside KSA. The privacy notice says the form provider's servers "may be outside the Kingdom".

### Sources verified by me today (30 Nov 2026)

- **NPHIES Adjudication Reason code system:**
  - 71 codes, official English and Arabic, v1.0.0, page generated 2025-12-03.
  - One Arabic typo is corrected in display: BE-1-4 «الخدمه» → «الخدمة».
  - The group names (BE "billing and contracts", CV "coverage and benefits", AD "data consistency, dates and bundling", SE "documentation adequacy", MN "medical necessity") are **our descriptive labels**, and the caption says so.
- **NPHIES introduction:**
  - "centralized validating standards-based information exchange gateway"
  - "does not process or adjudicate"
  - FHIR 4.0.1
- **NPHIES use cases:** stages, batch = validation only, polling, information submission after partial approval or denial.
- **NPHIES Adjudication Error code system:**
  - The codes quoted are 1199, 1662, 1665, 1670 and 1672, with their wording verified.
  - The page lists 100 codes and calls itself "a fragment".
- **SFDA:**
  - **The brief's "MDS-G027" is the document "Guidance on Digital Health Products", MDS-G27, version 1.0, dated 11 Aug 2025:** https://sfda.gov.sa/sites/default/files/2026-08/MDS-G027.pdf
  - Section 1.2.4 says health IT is not a medical device if it is "intended solely for administrative or communication support, such as appointment scheduling, patient admission, billing processing, or secure messaging", and it gives as an example "prescribing software used by physicians that facilitate documentation or workflow".
  - I cite it as "MDS-G27, section 1.2.4". The separate SaMD guidance is MDS-G23 v2.0 (24 Apr 2024); I do not cite it.
- **PDPL text** (MISA-hosted PDF):
  - Article 1, definition 11 lists Health Data as Sensitive Data.
  - Article 4 lists the rights.
  - The Clyde & Co article (dates, SDAIA, transfers) does **not** itself say health data is sensitive, so the sensitivity claim cites the law text.
- **KPMG, July 2026, on ZATCA Wave 25:** VAT-subject revenue above SAR 187,500 in any of 2022–2025; integrate by 1 Feb 2027; criteria published 24 Jul 2026; phase 1 began 4 Dec 2021.
- **Alumran et al., *RMHP* 19, published 11 Apr 2026:**
  - 203 denials, two public hospitals in Eastern Saudi Arabia; 47.3% documentation-related, 86.2% without CDI.
  - The abstract says 2023–2024 data and the results say 2023, so the copy avoids the year.

### Used from research.md without re-fetching (all marked strong there)

- Al Tamimi on coding standards (ICD-10-AM/ACHI/ACS 10th edition from 1 Jan 2020; SBS v2 from 1 Jun 2023; GTIN/GMDN)
- the SBS study (7,947 codes, 1,774 added)
- the MoH ICD-10-AM page
- Vision 2030 HSTP (100% unified digital record)
- the MoH 20 Jun 2026 report (Sehhaty 31M+; SEHA Virtual Hospital 241 facilities and 365,000+ beneficiaries)
- the NPHIES "Error received by HCP" guideline (the three-case table)

### Not used, on purpose

- any KSA-wide rejection rate or cost of rejections (none credible)
- the CHI 60-minute prior-authorisation rule (medium source from 2019; the guide says so plainly)
- the 90-day resubmission window (no official source)
- NSDAI figures (medium-strong), PwC consumer surveys (food context) and the 10% local-content price preference (it would imply NEXDAN qualifies as a national product)

### Example data that a coder should glance at

- The claims audit screen uses ICD-10-AM **M25.56** (pain in joint, lower leg) and **J02.9** (acute pharyngitis, unspecified). There are no SBS codes on screen; services are described in words.
- Doctor and clinic names in the examples (د. هند, د. فيصل, "عيادة أسنان (مثال)") are made up and labelled illustrative.
- Example dates:
  - Wednesday 2026-11-18
  - Monday 14 December 2026; the follow-up visit in the timeline falls on a Monday, which I checked

### Privacy notice: DRAFT FOR LAWYER REVIEW

These items need legal or owner input:
- legal entity name and CR number (not on the page yet)
- legal basis wording ("at your request and with your consent")
- 12-month retention for form data
- the "may be outside the Kingdom" transfer line for Netlify, and whether SDAIA's transfer rules need specific safeguards named
- "no advertising cookies or third-party tracking" (**confirm no analytics are added**)
- "we will reply within the period the law sets"
- the processors described generically (hosting/form provider, email provider). Naming them would conflict with the no-Finova rule if Finova staff process requests.

### Guide

- `reviewer: null`. The brief wants a Saudi doctor co-founder named as medical reviewer. **Do not render a reviewer line until one confirms.**
- Author: "فريق نيكسدان / The NEXDAN team".
- Published and last reviewed: 2026-11-30.

## Section order per page (signature visual in bold)

| Page | Order |
|---|---|
| home | hero → feature-bento `doors` (**three doors with illustrative previews**, claims first) → feature-bento `saudi-ai` (4 moat points + CTA to /saudi-ai/) → mechanism `how-we-start` (4) → faq (5) → cta-band |
| claims | hero → problem → stat-with-source (71 codes; 47.3%/86.2%) → **visual-aid claims-audit-screen** → mechanism (4) → comparison (check ↔ codes ↔ what you see, 7 rows) → visual-aid claim-journey (7 stages, rejected branch) → visual-aid roi-calculator → offer-stack (6) → risk-reversal (free review) → faq (7) → cta-band |
| ai-agents | hero → problem → feature-bento (4 agents, linked) → **visual-aid escalation-flow** → comparison (handles / does not handle + SFDA source) → mechanism `pilot` (4) → faq (5) → cta-band |
| receptionist | hero → **visual-aid call-transcript** (`#call`) → problem → feature-bento (5) → visual-aid roi-calculator (missed calls) → risk-reversal (after-hours pilot) → faq (6) → cta-band |
| documentation | hero → problem → **visual-aid documentation-draft** → mechanism (4) → comparison (assistant vs doctor) → stat-with-source (10 SE codes; 86.2%) → faq (5) → cta-band |
| patient-follow-up | hero → **visual-aid reminder-timeline** → problem → feature-bento (4) → comparison (call review standards) → faq (5) → cta-band |
| solutions | hero → stat-with-source (Wave 25) → **visual-aid einvoicing-flow** (`#flow`) → feature-bento (4) → risk-reversal (readiness check) → mechanism (4) → faq (5) → cta-band |
| saudi-ai | hero → **visual-aid saudi-map** (4 points) → stat-with-source (HSTP, Sehhaty, SEHA) → comparison ("questions to ask any AI vendor") → founder-note → faq (3) → cta-band |
| trust | hero → **visual-aid data-residency** → prose `pdpl` → prose `scope` (SFDA) → prose `human-review` → prose `nphies` → comparison `commitments` (today / working towards) → faq (5) → cta-band |
| about | hero → prose `story` → **name-meaning** → feature-bento `values` (mission intro + 4 values) → team (3, initials) → partner (Finova, one paragraph + link) → cta-band |
| contact | hero (lead + anchor to `#form`) → form (labels in `site.form`) → mechanism `next` (3 steps) → faq (3) |
| thanks (noindex) | hero (lead + guide CTA) → mechanism (3 steps) → link-list (guide, trust) |
| guides | hero → link-list (1 guide, with "last reviewed") |
| guide | article header (`article`: lead, dates, author, reviewer = null, takeaways with cites) → prose ×3 (what NPHIES is, stages, error vs rejection + table) → **visual-aid reason-code-table** (all 71, searchable) → prose ×3 (coding, prior auth, eligibility) → stat-with-source (study) → prose `checklist` (8-row table + callout CTA) → prose `after-rejection` → faq (6) → cta-band → `sources` list |
| privacy | `lastUpdated` 2026-11-30 → prose ×9 |

**Extra section kinds beyond the brief's list:** `prose`, `team`, `name-meaning`, `partner`, `form` and `link-list`. Extra visuals: `escalation-flow` and `reason-code-table`.

## Visual-aid data shapes and how they map to the existing components

The types are in `types.ts`. The components in `src/components/visuals/` take different props, so here is the mapping.

### claims-audit-screen → `ClaimAudit.astro`

`ClaimsAuditData`:
- `screenTitle`, `claimId`, `status`
- `header[]` (encounter, beneficiary, insurer, date, eligibility)
- `diagnosesLabel` and `diagnoses[] {code, text}`
- `columns {item, dx, amount, result}`
- `lines[] {item, dx, amount, ok, okText?, flag?: {code, title, fix}}`
- `claimFlagsLabel` and `claimFlags[] {code, title, fix}`
- `summary[] {label, value}`
- `action`

Mapping to the component:
- `title` = `screenTitle`
- `claim.id` = `claimId`
- `claim.payer` = header "insurer" value
- `claim.amount` = `summary[0].value`
- `lines` = data.lines mapped to `{ text: \`${item} · ${amount}\`, status: ok ? 'ok' : 'fail', note: flag && \`${flag.code} · ${flag.title}. ${flag.fix}\` }`, plus `claimFlags` appended as `status: 'warn'`
- `summary` = `status`

I recommend extending the component to show the diagnosis codes and the `fix` line, because that is the proof.

### claim-journey → `ClaimJourney.astro`

`ClaimJourneyData`: `stages[] {name, actor, text, nexdan?, branch?: {label, code, text}}`.

Mapping: `steps` = `stages.map(s => ({ label: s.name, sub: s.actor, key: s.nexdan, icon }))`. The component has no branch, so render `branch` (Rejected · BE-1-4) as a small offshoot or a caption line.

### call-transcript → `CallTranscript.astro`

`CallTranscriptData`:
- `title`
- `context[] {label, value}`
- `speakers {patient, agent, event}`
- `lines[] {speaker: 'patient'|'agent'|'event', text}`
- `outcome`
- `scopeNote`

Mapping:
- `agent` = `speakers.agent`
- `caller` = `speakers.patient`
- `lines`: patient lines become `'caller'`
- `event` lines (system events such as "appointment created" and "transferred with summary") need a third style; please add it.
- `outcome.label` = `outcome`
- `scopeNote` goes under the figure.
- `status`: use `context[1].value`, or add `status` to the copy if wanted.

### documentation-draft → `DocDraft.astro`

`DocumentationDraftData`:
- `conversationTitle`
- `speakers {doctor, patient}`
- `conversation[] {speaker, text}`
- `draftTitle`, `status`
- `stateLabels {drafted, missing, doctor}`
- `fields[] {label, value, state, note?}`
- `footer`

Mapping:
- `source` = conversation lines prefixed with the speaker
- `sourceLabel` = `conversationTitle`
- `sections` = `fields.map(f => ({ heading: f.label, text: f.value }))`
- **Please render `state`** (the missing state is amber with its note, "SE-1-1"; the doctor state is a "Doctor decides" tag). It is the point of the visual.
- `actions` is not in the copy; use `{edit: 'تعديل' / 'Edit', approve: 'اعتماد وتوقيع' / 'Approve and sign'}`, or I can add it.

### reminder-timeline → `ReminderTimeline.astro`

`ReminderTimelineData`: `appointment`, `events[] {when, channel, message, outcome}`.

Mapping:
- `title` = `appointment`
- `items` = `events.map(e => ({ when, channel, text: \`${message}\` + ' → ' + outcome, state: 'done' }))`
- Mark the last item `'next'` if you want a live feel.

### roi-calculator → `RoiCalculator.astro`

`RoiCalculatorData`:
- `inputsHeading`, `outputsHeading`
- `inputs[] {id, label, unit, default, min, max, step}`
- `outputs[] {id, label, unit, formula}` (plain arithmetic over input ids)
- `exampleNote`, `disclaimer`

**There is a mismatch.** The component's 4th input is `preventable` ("share caught before submission") and it outputs "protected" value. That frames a NEXDAN efficacy figure, even if the visitor types it. My copy instead uses `recoveredShare` ("share recovered after resubmission") and outputs "value not recovered". That only describes the visitor's current state, so no product promise is implied. Please generalise the component to read `inputs` and `outputs` from the data.

There are two instances:
- claims: claimsPerMonth, avgClaim, rejectionRate, recoveredShare
- receptionist: callsPerDay, unansweredPct, bookingPct, visitValue, workingDays

### saudi-map → `NetworkMap.astro`

`SaudiMapData`: `cities[] {id, name}` and `points[] {title, text}`. The ids match `CITIES` in `sa-map.ts`: riyadh, jeddah, makkah, madinah, dammam, abha, tabuk, hail, qassim, jazan.

The component labels only Jeddah and Riyadh as hubs. **Confirm with the owners whether NEXDAN has a base city**; the copy claims none and says "we serve all regions". The `points` render beside the map.

### data-residency → `ResidencyDiagram.astro`

`DataResidencyData`:
- `zones[] {id, title, inKingdom, items[]}`: clinic, platform, outside
- `flows[] {from, to, label}`
- `note`

Mapping:
- `region` = the "designed for hosting inside the Kingdom" label (use `site.ts`-style wording; I suggest «مصممة للاستضافة داخل المملكة» / "Designed for hosting inside the Kingdom")
- `nodes` = the clinic and platform zones
- `controls` = ["اتصال مشفّر", "صلاحيات حسب الدور", "سجل لكل وصول", "مراجعة بشرية"] / the English equivalents. These are the flows plus the Trust table; they are capability claims to confirm.
- The `outside` zone is the honest exception line; keep it visible.

### einvoicing-flow → `EinvoiceFlow.astro`

`EinvoicingFlowData`: `steps[] {title, actor, text}` (4) and `note`.

The component also wants an illustrative `invoice` and a `stamp`. Use the home door preview: INV-2026-0192, SAR 11,500. For `stamp`, use «معتمدة» / "Cleared". Label it illustrative if the invoice is shown.

**Note:** the component header says "clearance (B2B) or reporting (B2C)". That is accurate for ZATCA phase 2, but my verified source (KPMG) does not detail it, so my copy only says tax and simplified invoices "are handled differently". Keep the component wording, or cite ZATCA's own page.

### escalation-flow (new component needed)

`EscalationFlowData`: `nodes[] {id, title, text, tone: 'agent'|'decision'|'staff'}` and `rules[]`.

Draw it as: request → decision → (yes) agent completes / (no or unclear) staff. The rules render as a short list beside it. No animation.

### reason-code-table (new component needed)

`ReasonCodeTableData`:
- `groups[] {code, name, count, prevention}`
- `columns {code, text, group}`
- `rows[]` (71 × `{code, group, text}`)
- `searchLabel`, `searchPlaceholder`, `allGroups`, `noResults`, `countLabel`

Render all rows in the HTML so they are crawlable. Filter by group and search with vanilla JS in `public/js/site.js`. Codes are `dir="ltr"` and `translate="no"`.

## Other notes for SEO, CRO and Arabic review

- Arabic titles lead with the Saudi query (تقليل رفض المطالبات الطبية، موظف استقبال ذكي للعيادات، توثيق طبي بالذكاء الاصطناعي، تذكير المرضى بالمواعيد، الفوترة الإلكترونية، ذكاء اصطناعي سعودي). Use "نفيس" with "NPHIES" in body text. FAQ questions use Saudi phrasing (وش، أبغى، عشان، وين) as research section F advises; answers are MSA.
- Saudi dialect appears only in the receptionist transcript and in the documentation conversation.
- No eyebrow labels anywhere. A few `tag` fields exist (BE-1-4, ZATCA) as small code chips inside cards, not above headings.
- Hero CTAs:
  - claims, guide and contact flows: primary "اطلب مراجعة مجانية لمطالباتك"
  - solutions: "اطلب فحص جاهزية مجانياً"
  - everywhere else: "اطلب عرضاً تجريبياً"
- Form (in `site.form`):
  - Required: name, organisation, job title, work email, interest.
  - Optional: mobile (with a reason) and message.
  - Interest option values are stable keys for Netlify: claims-review, receptionist, documentation, follow-up, solutions, other.
  - The privacy line tells people not to send patient data.
  - Errors are specific, and the phone hint accepts 05… and +966….
- The entity description (`site[lang].orgDescription`) is meant to be reused verbatim in Organization schema, llms.txt, the footer and directory listings.

---

## QA pass (content agent, 1 December 2026)

These are copy fixes from `qa-report.md`. They are in `src/i18n` only, in both languages, with identical keys.

**Checks after editing:**
- `tsc --noEmit` passes.
- A parity script finds identical keys, section order, ids and route keys in both languages.
- Meta lengths are within limits.
- Every FAQ answer is 40–60 words in both languages.
- There are no forbidden names outside About.

### C1. Emergency and urgency wording

- I removed every "directs emergencies", "urgent situation" and «حالة عاجلة / أو عاجل» from the agent copy. The replacement is one fixed behaviour with no judgement: **every call opens with the same notice, "in an emergency, call 997 or go to the nearest emergency department", and the agent does not assess what the caller describes.**
- **997:** I checked it as the public ambulance number (Expatica, updated 28 Apr 2025). 911 is also used as the unified emergency number in several regions. **The owners should confirm which number the agent states.**
- **Receptionist page:**
  - Hero lead: "passes every medical question, and anything it is not set up for, to your team".
  - The transcript's opening agent line now states 997.
  - The scope note says the agent states 997 at the start of every call without assessing the caller.
  - The medical-question FAQ is rewritten: no urgency judgement, plus the 997 notice.
- **AI agents hub:**
  - The escalation "staff" node is now: medical question, any mention of symptoms, complaint, a request it is not set up for, or a request for a person.
  - The rules list has a new 997 notice rule, and the after-hours rule no longer "directs emergencies".
- **Home FAQ:** "Any medical question, or any mention of symptoms, goes straight to the clinic team."

### H2. Reach claims (Saudi AI page)

- The map intro "We serve … every region" becomes "Built for providers and businesses in every region of the Kingdom" («نبني حلولنا لمنشآت المملكة في مناطقها كافة»).
- I added a map caption: "Cities are shown for orientation only. They are not client sites or NEXDAN offices."
- I removed "our team works Saudi hours". Nothing on file supports it. The point now reads "co-founders are Saudi doctors, and we quote our prices in Saudi riyals".
- **For the design agent:** the map still draws route lines between cities, which can read as a network. Consider removing the routes, or rely on the caption.

### H4. Present-tense capabilities reframed

- **Receptionist:**
  - h1 drops "day and night" / «ليلاً ونهاراً».
  - The feature lines become "Designed to answer around the clock…", "Designed to book directly…" and "Designed to keep a recording and transcript…".
  - The FAQs say "is designed to book…" and "is designed to introduce itself…".
- **Claims:** mechanism step 4 becomes "The platform is designed to keep a record of every check and every correction."
- **Home FAQ:** "the receptionist is designed to connect to your appointment schedule".
- **Trust:**
  - The table is now "How we build and run the platform, and what we are working towards". The column "Today" becomes "How we build and run it".
  - New intro: these are design and operating commitments, set out for each client in the contract before go-live.
  - Security row: "Designed for encrypted connections, role-based access and a log of every access."
  - DPA row: signed "before go-live".
  - AI row: human review "before it reaches a patient record or an insurer".
  - The PDPL list, the human-review list and the callout use "designed to" for access logging, records and self-introduction.
  - The ISO FAQ no longer says "In place today"; it says "The platform is designed for…".
- **Offer terms kept as offer wording** (still proposals for owner sign-off): up to 100 claims in 5 working days, reply within one working day, 30-minute call, 3-month pilot.
- **Contact:** the hero lead no longer repeats "we reply within one working day" (QA L5). It still appears in the form aside, the next-steps sequence and the footer.

### H5. FAQ parity

Every Arabic answer that carried an extra sentence now says the same as the English (home, claims, ai-agents, receptionist, documentation, patient-follow-up, solutions, saudi-ai, trust, contact, guide).

Where the extra sentence was harmless and supported, I added it to the English and trimmed elsewhere to stay within 60 words. Examples:
- "we confirm the hosting location in writing"
- "the quote sets out what the price includes"
- "colleagues are welcome to join the call"
- "we delete the file after delivering the findings"
- "you approve the message wording before go-live"
- "we help you respond to patients' data requests"

Where it was an unconfirmed capability, I replaced it in both languages:
- "Switching off needs no change to your systems or numbers" became "We agree with you in advance how it is switched off and who can do it".
- "All conversations show to the supervisor in one log" became "You approve the message wording before go-live".

**New commitments now in both languages (add them to the owner sign-off list):**
- the agent keeps recordings and transcripts that we use with the clinic to improve scripts
- weekly reports during the pilot
- message templates are set up with the WhatsApp Business number
- a draft-quality measure agreed in advance for the documentation pilot
- we help the clinic answer patients' PDPL requests

### M4. Sehhaty

- Arabic value «31 مليون», label «تجاوز عدد المستفيدين من تطبيق صحتي هذا الرقم…».
- English value 31M+, label "people have benefited from the Sehhaty app…".
- This matches the MoH wording ("benefited").

### Item 6. The 13M figure (home) and figure bidi

- **What the component can do:** `Stat.astro` puts an Arabic word suffix outside the LTR run, so «13 مليون» renders correctly. A prefix word would render inside the LTR run in the wrong order.
- **What I set:**
  - Arabic value «13 مليون», label «تجاوز عدد المستفيدين من التأمين الصحي الخاص في المملكة هذا الرقم».
  - The "+" is gone from both Arabic values.
- **Ideal, for the orchestrator:** add `prefix?: string` to `Stat` and render it outside the LTR run, before the number in reading order. Then the data becomes `{ prefix: 'أكثر من', value: '13 مليون', label: 'مستفيد من التأمين الصحي الخاص في المملكة' }` and, on Saudi AI, `{ prefix: 'أكثر من', value: '31 مليون', label: 'مستفيد من تطبيق صحتي، وفق تقرير تحول القطاع الصحي 2025' }`. I can switch the data over once the component supports it.

### M5. Product names

- «نيكسدان للمتابعة» / NEXDAN Follow-up now appears in the follow-up hero lead.
- «نيكسدان لجودة المكالمات» / NEXDAN Call Review now appears in the call-review section intro (Arabic in both places; the English names appear in the English versions of the same places).
- Claims, Reception and Notes were already named once in their hero leads.
- Everywhere else, products are referred to descriptively ("the platform", "the agent"), not by alternative names.

### M8. Offer wording

- I removed "If you find nothing useful in it, you owe us nothing".
- It is replaced with "You keep the rejection map whatever you decide, with no commitment" («وتبقى خريطة الرفض لكم مهما قررتم، دون أي التزام»).
- The pilot "not renewed" line is unchanged. Making it a real reversal ("you pay nothing for the pilot") is an owner decision (QA M8).

### Low items fixed

- **L1:**
  - The agents-hub "About call review" item has `hash: 'call-review'`. I added `hash?` to `FeatureItem` in types.ts.
  - **The design agent must append it in `SFeatures.astro`**, in the three `href(lang, it.to)` calls: `+ (it.hash ? '#' + it.hash : '')`.
- **L4:** the phone validation examples now use «05XXXXXXXX / ‎+9665XXXXXXXX».
- **L10:** "Eastern Province" / «المنطقة الشرقية» becomes "eastern Saudi Arabia" / «شرق المملكة» on home, claims, documentation and the guide (×2 each).
- **L11:** the documentation intro now says "writes what was said, in clinical wording" / «يكتب ما قيل في الزيارة بصياغة طبية».

### Left alone

- **L3:** count-label grammar is code.
- **L7:** «وش» is an owner taste decision.
- **H3 and M9:** founders' details and the guide reviewer need owner input.
- **M6:** legal entity and CR number are needed.

### Design agent, after the QA pass (1 December 2026)

- **Stat `prefix`:** added to the `Stat` type and component. I applied your proposed data to the Arabic home and Saudi AI stats («أكثر من» + «13 مليون» / «31 مليون», with the shorter labels).
- **`hash`:** SFeatures now appends it to item links.
- **New optional copy field `rangeHint` on `RoiCalculatorData`.**
  - **What it is:** a one-line hint under a calculator number field when the field is empty, below its minimum, or clamped at its maximum. `{min}` and `{max}` are replaced.
  - **Until you add it:** the hint shows the bare range, e.g. «50 – 200,000 مطالبة».
  - **Suggested wording:**
    - ar: «أدخلوا رقماً من {min} إلى {max}»
    - en: "Enter a number from {min} to {max}"
  - **Where:** claims and receptionist, both languages.
- **L3, count label:** the reason-code count still reads «4 رمزاً» for every count. Consider «النتائج: 4» or the right singular/dual/plural form. It is copy in the reason-code table data.
- **Unused copy:** the contact form aside no longer shows `aside.responseTime` and `aside.emailLead`/`email` when next steps are present (QA L5). The fields stay in the data, unused on the contact page.

---

# v2 shapes (content/IA agent, 1 December 2026), for the design agent

**Nothing existing was removed.** The old `site.nav` and the current page files stay, so the build keeps working. Switch the views to the new data when the components are ready, then tell the orchestrator so the old files can be deleted.

## Routes (`src/i18n/routes.ts`)

| Key | Arabic path | English path |
|---|---|---|
| `software` | /solutions/software/ | /en/solutions/software/ |
| `it` | /solutions/it/ | /en/solutions/it/ |
| `iot` | /solutions/iot/ | /en/solutions/iot/ |
| `founderWisam` | /about/dr-wisam/ | /en/about/dr-wisam/ |
| `founderAbdulRahman` | /about/dr-abdul-rahman/ | /en/about/dr-abdul-rahman/ |
| `founderAstafa` | /about/astafa-ali/ | /en/about/astafa-ali/ |

Founder slugs live in routes.ts and in `people.ts` (`slug`). Change both together when real names arrive.

## Nav model (`site[lang].menus`, types `MenuGroup` / `MenuItem` / `MenuPreview` in types.ts)

| Menu | Contents |
|---|---|
| `menus.ai` | AI mega-menu: 4 items (claims, receptionist, documentation, followUp), each with `label`, a one-line `text` and a `preview` naming the mini-UI to draw. `overview` = "All AI solutions" → /ai-agents/. |
| `menus.solutions` | Software, IT and IoT items (with previews); `overview` = "All solutions" → /solutions/. |
| `menus.about` | About NEXDAN, Founders (`hash: 'founders'`) and the three founder pages; `overview` = Security and compliance (/trust/). |
| `menus.why` | Why NEXDAN (/saudi-ai/). |

`MenuPreview` values:

| Value | Mini-UI to draw |
|---|---|
| `claims-mini` | a claim line turning from BE-1-4 to cleared |
| `receptionist-mini` | waveform turning into a booked slot |
| `documentation-mini` | note fields filling, one "missing" tag |
| `follow-up-mini` | WhatsApp bubble with confirm/reschedule chips |
| `software-mini` | invoice with ZATCA QR and "cleared" |
| `it-mini` | status panel with green dots |
| `iot-mini` | temperature sparkline inside its band |
| `hub-mini` | small "all" grid |

## Company block (`company` in site.ts; labels in `site[lang].companyLabels`)

- Fields: `legalNameAr`, `legalNameEn`, `cr`, `city {ar,en}`, `address {ar,en}`, `phone` (E.164), `whatsapp` (digits for wa.me) and `whatsappMessage {ar,en}`.
- **All are empty now.** Render each only when it is set. The floating WhatsApp button renders only when `company.whatsapp` is set, using `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage[lang])}` and the label `companyLabels.whatsappButton`.

## People (`src/i18n/people.ts`, type `PersonProfile`)

- **Fields:**
  - Only `slug` and `name {ar,en}` are required.
  - Optional: `route` (RouteKey), `initials`, `title` (role at NEXDAN), `specialty`, `scfhsNumber`, `scfhsClassification`, `photo {src,width,height,alt}`, `linkedin`, `links[] {kind,url,label?}`, `shortBio`, `bio[]`, `focus[]`, `education[]`, `experience[]` and `organisation {name,url,role}`. The last is Astafa only, since it names Finova.
- Use `personBySlug(slug)`.
- **Person JSON-LD:** `sameAs` comes from `linkedin` and `links[].url` only.

## Proof (types `Testimonial`, `TrackFigure`, `CaseSummary`, `PilotProof`)

- These live inside the home `track-record` section (`TrackRecordSection`).
- `pilot` renders only when `permission === true` and `quote` or `result` is set.
- On Arabic quotes `translated: true` is set; show `translatedNote`.

## New section kinds (types.ts)

| Kind | What it holds |
|---|---|
| `hero-map` | `lead`, `primary`, `secondary`, `caption` (the illustrative caption), `mapLabel` (aria) and `chips[]`. Each chip is `{id, city (CITIES id), kind: claim\|booking\|note\|iot\|invoice, title, detail, status, tone: ok\|warn\|info}`. |
| `outcomes` | 3 `items {id: revenue\|time\|experience, title, text, visual, stat?}`. `visual` is a union: `claim-ticker {rows[{code,text,state}]}`, `calendar-fill {day, slots[{time,filled,label?}]}` or `mini-note {fields[{label,value,missing?}]}`. |
| `flagship-claims` | `heading`, `text`, `link` and `moment {claimId, payer, lines[{item, amount, state: ok\|flag, code?, issue?, fix?}], before, after}` (scan, then fix). |
| `flagship-assistant` | `heading`, `text`, `link` and `conversation {callLabel, lines[{speaker,text}], whatsapp {title, body, actions[]}, notice}`. `notice` is the 997 line. |
| `journey` | `steps[] {title, text, to, ui {title, lines[], status}}` (booking, then note, then claim, then follow-up). |
| `moat` | `heading`, `text`, `layers[]` (bottom-up, foundation first) and `stat?`. This is the one dark band. |
| `track-record` | `figures[]`, `testimonials[]`, `featured` (CaseSummary with a before/after `metric`), `pilot` and `attribution` (the only Finova mention on home). |
| `solutions-band` | `tiles[] {to, title, text, ui: invoice-qr\|server-status\|sensor-graph, uiLines[], linkLabel}`. |
| `founders-strip` | `people[]` (slugs) and `cardLabels {scfhs, specialty, linkedin, profile}`. |
| `solution-tiles` | Hub tiles, `HubTile {to, hash?, title, text, preview, uiLines?, linkLabel}`, used by /solutions/ and /ai-agents/. |

## Page files

- **New:**
  - `pages/home-v2.ts`
  - `pages/ai-agents-v2.ts` (AI hub)
  - `pages/solutions-v2.ts` (hub)
  - `pages/software.ts`, `pages/it.ts`, `pages/iot.ts`
  - `pages/about-v2.ts`
  - `pages/founders.ts` (one entry per founder page, keyed by slug)
- **After switching:** the old home.ts, ai-agents.ts, solutions.ts and about.ts are replaced by the -v2 files. Rename them then.

---

# v2 content (content/IA agent, 1 December 2026)

## Checks run

- `npx tsc --noEmit` is clean.
- A parity script finds identical keys, order, ids, routes and kinds in Arabic and English for site, proof, related, every page and every founder page. The only exceptions are label false positives, plus a `prefix` key that another agent added to Arabic stats only on home.ts and saudi-ai.ts.
- **Meta:** titles are 60 characters or fewer and descriptions are 120–155 on every new and reworked page.
- **FAQ:** every answer is 40–60 words in both languages.
- **Forbidden names:** Awaaz, Layla, Ordium and QualiCall appear nowhere in `src/i18n`.
- **Finova** appears only in about.ts and about-v2.ts, people.ts (Astafa), founders.ts (Astafa's page only), proof.ts (the attribution line plus source URLs) and home-v2.ts (via proof).
- **`scripts/forbidden-names.mjs` must allow** proof.ts, founders.ts and people.ts, or it must check rendered pages rather than files. The design agent and orchestrator own that script.

## New and changed files in src/i18n

| File | What it holds |
|---|---|
| `types.ts` | All v2 shapes (see "v2 shapes" above), plus `IntegrationMapVisual` and `SensorDashboardVisual`. `PilotProof` now has `summary`, `disclosure` and `heading`. `Testimonial` has optional `role` and `location`. |
| `routes.ts` | software, it, iot and the three founder routes. |
| `site.ts` | `company` (all empty) and `menus`. `companyLabels` is new. The **footer** now has 5 columns: AI, Solutions, Company, Guides, Policies. The design agent should check the layout. |
| `related.ts` | software, it and iot targets. Solutions now links to its three children. |
| `people.ts` | Three founders, with TODOs only. |
| `proof.ts` | Track record, testimonials, the Sirius case and the pilot. |
| `pages/home-v2.ts` | New home. |
| `pages/ai-agents-v2.ts` | AI hub. |
| `pages/solutions-v2.ts` | Solutions hub. |
| `pages/software.ts`, `pages/it.ts`, `pages/iot.ts` | New solution pages. |
| `pages/about-v2.ts` | About, with the founders strip. |
| `pages/founders.ts` | `labels` plus `founderPages[slug]`. |
| `pages/patient-follow-up.ts` | Gains a page-level `pilot` field. |

## Home word count

Visible copy, excluding nav, footer, FAQ, UI-mock strings and the testimonial carousel, is about **306 Arabic / 367 English** words.

About 80 of those are the proof block: the case line, the figures and Dr Wisam's pilot with its disclosure. Without that block the section copy is about 225 Arabic / 270 English. The owner asked for the pilot and the proof, so I kept them. If the design needs fewer words, cut the journey step texts first, since the cards' UI already says it.

## Proof

- **Consent:** confirmed by the owner (1 Dec 2026) for all four testimonials: Telecom Foundation (Atifa Ahsan), Sirius Solutions Global (Taimoor Malik), AdvanzaTech (Hashir Farhan) and KobiPal (Ayo Owolo).
- **Quote wording:** the quotes are verbatim from `finova-website/components/premium/voices.tsx`. Brand names are bracketed: "[The team]" and "[The team’s voice agent]". The Arabic is a faithful translation, with `translated: true` and the note «مترجم من الإنجليزية».
- **Figures** (from `finova-website/lib/about.ts`):
  - 26 projects in four regions
  - 7+ AI agents in production

  The source link is labelled "the technical partner's published company profile", with the URL https://finovasolutions.tech/about/.
- **Not used:** "selected to represent Pakistan's AI ecosystem at LEAP 2026". I could not find it in the repo at 9aa8643. If the owner has a published source, add it as a third figure.
- **Sirius case:** checked against `app/customers/sirius-solutions/page.tsx`:
  - "around 400 US clinics";
  - "roughly fifty checks a day, up from twenty by hand";
  - the claims pipeline (revenue cycle system) and the insurance verification agent.

  The metric is 20 → 50 a day, "about". Source: https://finovasolutions.tech/customers/sirius-solutions/.
- **Attribution line** (the only Finova mention on home): «مشاريع نفّذها فريق Finova Solutions، الشريك التقني لنيكسدان، قبل تأسيس نيكسدان.» / "Projects delivered by the team at Finova Solutions, NEXDAN’s technical partner, before NEXDAN was founded."
- **Dr Wisam's pilot:**
  - Permission is granted. The text is the owner's **paraphrase**, presented as a reported summary («يقول د. وسام إن…» / "Dr Wisam reports…"), never in quotation marks.
  - It says "hours each day" with no number.
  - The disclosure is explicit: he is a NEXDAN co-founder and the pilot ran at his clinic. The coordinator persona is named Sara (سارة).
  - **Where it appears:** home (`track-record.pilot`), the follow-up page (page-level `pilot`), the AI hub (page-level `pilot`) and Dr Wisam's founder page.
  - **The view must render `disclosure`** wherever it renders the pilot.
- **Owner TODO:** ask Dr Wisam for a short verbatim quote he approves, to go in `pilot.quote`. Also confirm that "patient coordinator" is the right name for what the clinic piloted, and whether Sara is the receptionist/follow-up product or something separate.

## Founders

- **people.ts:** names and roles only. Every other field is a commented TODO.
- **founders.ts:**
  - **Labels:** Role at NEXDAN, Specialty, SCFHS registration no. (with a verification note), Professional classification, Connect on LinkedIn, About, Focus areas, Education, Experience, and "More details coming soon".
  - **Doctors' pages:** a role line ("helps decide what healthcare providers need, from a doctor’s view inside the clinic"). It is generic and needs owner confirmation.
  - **Dr Wisam's page** carries the pilot.
  - **Astafa's page** names Finova, with the figures, a one-line Sirius summary and the attribution.
- **about-v2.ts:** the old `team` section is replaced by a `founders-strip`. The Finova partner section is kept.

## Solution pages (services, capability-based, nothing claimed as deployed)

- **software:**
  - It reuses the sourced ZATCA Wave 25 facts (KPMG) and the e-invoicing flow.
  - Its "What we build" list covers custom software, ERP and accounting, e-invoicing and document automation.
  - It keeps 4 FAQs.
- **it:**
  - Covers cloud with in-Kingdom hosting options, HIS/EMR integration with ERP, security and support.
  - NPHIES connectivity is "supported together with your system vendor", because it usually runs through the HIS. **Owner: confirm that this phrasing is right.**
  - The visual is `integration-map`.
- **iot:**
  - Covers connected clinics and facilities, cold chain, equipment and asset tracking, and machinery monitoring with ML.
  - The visual is `sensor-dashboard`, with illustrative data and a warn state on one fridge.
- **solutions-v2:** hero, three tiles and a CTA.
- **ai-agents-v2:** "AI for healthcare". Hero, four tiles (claims first) using the product names as link labels, the escalation flow with the 997 rule, the SFDA scope table, 4 FAQs and the pilot.

## Keyword clusters (searchfit-seo:keyword-cluster), mapped to pages

These phrasings are realistic but their search volumes are not verified.

| Cluster | Page | Primary keyword (Arabic / English) | Supporting keywords |
|---|---|---|---|
| Healthcare AI, Saudi | home and AI hub | الذكاء الاصطناعي في الرعاية الصحية / healthcare AI Saudi Arabia | ذكاء اصطناعي للعيادات، الذكاء الاصطناعي في القطاع الصحي السعودي، حلول ذكاء اصطناعي للمستشفيات، AI for hospitals KSA |
| Saudi AI brand | home and saudi-ai | ذكاء اصطناعي سعودي | |
| Claims | claims (unchanged) | تقليل رفض المطالبات الطبية | مراجعة مطالبات نفيس |
| Agents | the agent pages (unchanged) | موظف استقبال ذكي للعيادات | توثيق طبي بالذكاء الاصطناعي، تذكير المرضى بالمواعيد |
| Software and ZATCA | software | برمجيات مخصصة / custom software Saudi Arabia | نظام ERP سعودي، الفوترة الإلكترونية، الربط مع فاتورة، الموجة 25، ZATCA e-invoicing integration |
| IT and integration | it | حلول تقنية المعلومات / IT solutions healthcare Saudi | ربط نظام المعلومات الصحية مع نفيس، الاستضافة السحابية داخل المملكة، الأمن السيبراني للمنشآت الصحية، HIS NPHIES integration |
| IoT | iot | إنترنت الأشياء / IoT cold chain monitoring Saudi | مراقبة سلسلة التبريد للقاحات، مراقبة حرارة ثلاجة اللقاحات (an FAQ answers it directly), تتبع الأجهزة الطبية، الصيانة التنبؤية تعلم الآلة |
| Founders | founder pages | NEXDAN founders, Dr Wisam NEXDAN | Strengthen these once full names, specialties and SCFHS numbers exist. |

## On-page SEO (searchfit-seo:on-page-seo)

- Each new title leads with its cluster's primary phrase, then "| نيكسدان / NEXDAN". Each H1 carries it too.
- Each description is 120–155 characters. This project's limit is shorter than the skill's 150–160 default.
- Each page has 3 or more internal links (tiles, CTAs, related).
- Each FAQ question uses Saudi phrasing where it is natural («وش دور…»).

**Gaps that need data, not copy:**
- founder pages (no expertise content yet);
- IoT and IT (no case evidence; keep them modest until a pilot exists).

**Schema follow-ups for the design and SEO agents:**
- Service schema on software, it and iot;
- Person schema on the founder pages, with `sameAs` only when links exist;
- the Organization schema reads `company` once it is filled.

## Still empty (the owner will send)

- `company`: legal name, CR, city, address, phone, WhatsApp
- founders' full names, specialties, SCFHS numbers, photos, LinkedIn and bios
- Dr Wisam's verbatim quote

## For the design agent

- Switch the views to the -v2 files, plus the new software, it, iot and founders files. Then the old home, ai-agents, solutions and about files can be deleted.
- Render the pilot's `disclosure`. Render the pilot only when `permission` is true.
- Footer now has 5 columns.
- The `prefix` key is on Arabic stats only in home.ts and saudi-ai.ts. Add it to English as `''` or remove it, to keep parity.
- The earlier `FeatureItem.hash` request (SFeatures) still applies.

## v2 follow-ups (1 December 2026)

- **LEAP 2026** is added as a third track-record figure: value "LEAP 2026", label "Represented Pakistan’s AI ecosystem, Riyadh" / «مثّل منظومة الذكاء الاصطناعي في باكستان، الرياض». The source is "Finova Solutions, finovasolutions.tech". **The owner stated this directly.** It is not in the Finova repo at 9aa8643; the earlier NEXDAN site showed it, citing finovasolutions.tech.
- **Home length:** the journey step lines are removed (`JourneySection.steps[].text` is now optional), and the cards' UI carries each step. Excluding nav, footer, FAQ and the proof block, visible copy is now about **188 Arabic / 225 English** words.

### Design agent request (v2, 2 Dec 2026): the LEAP figure's source label names Finova on the home page

`proof.ts` `leapAr`/`leapEn` labels are «Finova Solutions، finovasolutions.tech» / "Finova Solutions, finovasolutions.tech". On the home page this is a second visible Finova mention beside the attribution line, so `npm run check` (forbidden-names: one mention allowed on home) fails. Please change the label to something like «الموقع الرسمي للشريك التقني» / "The technical partner’s website" (the other proof sources already use this pattern). The design renders proof sources on home as text without links (their URLs are on the partner's domain); the linked sources stay on Astafa's founder page.

## QA v2 copy fixes (content agent, 2 December 2026)

Copy fixes only, in `src/i18n`. The two languages are in parity. Type check, FAQ word counts, meta lengths and the forbidden-name grep all pass.

- **C1:**
  - About story: «رأى اثنان من شركائنا المؤسسين، وهما طبيبان سعوديان» / "Two of our co-founders, who are Saudi doctors".
  - Saudi AI team point: "Two of our co-founders are Saudi doctors".
  - Saudi AI questions table: "A Saudi company co-founded by two Saudi doctors and a technical partner".
  - The founder note is re-signed «د. وسام ود. عبدالرحمن، الشريكان المؤسسان» / "Dr Wisam and Dr Abdul Rahman, co-founders".
  - "Led by Saudi doctors" (orgDescription, meta) is unchanged; QA didn't flag it.
  - The llms-full output follows these strings once it is rebuilt.
- **H3:** the follow-up page's timeline caption and its medical-advice FAQ now say that every call and message carries the same notice, "in an emergency, call 997", and that any medical question goes to the clinic team without the assistant assessing it. I did not use QA's suggested "messages that mention urgent symptoms": detecting urgency would be judging, so I left it out.
- **H4:**
  - The LEAP figure now reads "LEAP 2026 · Partnership MoUs signed in Riyadh" / «مذكرات تفاهم وشراكات وُقّعت في الرياض».
  - "Represented Pakistan’s AI ecosystem" is removed everywhere.
  - The source is still the technical partner's website, and is now backed by `finova-website/lib/about.ts`: "LEAP: Partnership with Address of Technology, Jeddah, and an MoU with Al Diwan".
  - The partner names are deliberately not shown.
- **H5:**
  - On home only, every track-record source (the three figures and the Sirius case) now links to `/about/astafa-ali/#track-record` (Arabic) and `/en/about/astafa-ali/#track-record` (English), labelled "The technical partner’s published profile (details and sources)".
  - **Design agent: give the partner/track-record section on the Astafa page `id="track-record"`.** Astafa's page keeps the external source links.
- **Sirius bars:**
  - `CaseSummary.metric` now has `beforeLabel` / `afterLabel`: "By hand: about 20 checks a day" / "With the agent: about 50", and «يدوياً: نحو 20 عملية تحقق يومياً» / «مع الوكيل: نحو 50».
  - **Design agent: render these as bar text or `aria-label`s.**
- **M5 (IT FAQ):** now "Because we build for healthcare first, we design for medical-record integration from the start and work with your system vendor to connect to NPHIES". It no longer claims experience.
- **Solution CTAs:** every contact CTA on software, it and iot already carried `interest: 'solutions'`. The header CTA mapping (`lib/links.ts pageInterest`, QA M12) is code, so it stays with the design agent.
- **Journey heading:** «رحلة المريض بالذكاء الاصطناعي» (three words, so no lone «في»). The English is unchanged. QA M9 (stacking the buttons on phones) is still a layout fix for the design agent; `text-wrap: balance` also helps.
- **M8:** the H1 is shortened to «رعاية صحية أذكى في المملكة» / "Smarter healthcare across the Kingdom". "Protected revenue and more time for patients" moves to the start of the lead.
- **L10:** the 404 link is now «الذكاء الاصطناعي» / "AI for healthcare", and the old nav label is updated to match.
- **L11:** the English ticker now reads "Prior auth missing".
- **Left for the owner:**
  - M10: disclosure on any testimonial whose giver has a personal connection to the team. The Telecom Foundation quote is from Atifa Ahsan, so decide whether it needs one.
  - Whether "Pakistan" or partner names belong on home at all.
  - What "Sara" is.
