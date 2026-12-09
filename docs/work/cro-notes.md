# NEXDAN CRO notes (CRO agent, 30 November 2026)

Method: Corey Haines `cro`, `cro/references/form.md`, `copywriting`, `marketing-psychology` and `offers/references/value-equation.md`, plus Hormozi's value equation in a corporate register. Audited at 1440 and 390 px in Arabic and English, with Playwright screenshots taken after scrolling so every `[data-live]` visual had finished. There were three screenshot, critique and fix rounds. Built to `/tmp/build-cro` only. Nothing is committed.

## 1. Audit findings per page (before changes)

The three buyers used as lenses:
- **Owner / medical director (OD):** "is this for clinics like mine, and is it safe?"
- **RCM / billing manager (RCM):** "will it catch *my* rejections, and how much work is it?"
- **CFO of a clinic group:** "what does it cost us now, what is the risk, and what does it take to try?"

| Page | 5-second clarity | CTA hierarchy | Objections / risk reversal | Proof | Friction / next step |
|---|---|---|---|---|---|
| **Home** | The H1 was clear (Saudi AI, claims before submission, answers patients), but the first screen was text on white, with nothing that *shows* the product. It was sparse for a flagship. | Primary was "Request a demo". The secondary, "Start with a free claims review", went to /claims/, not to a review: **the label promised one thing and the link did another.** | The free review appeared only in "how we start" and the FAQ. **The FAQ said "most providers start with the free review", which implies customers.** | None above the fold. No sourced figure on the page. | The Saudi-AI moat was a plain 4-item list with no visual, so the moat read as claims, not mechanism. |
| **Claims** | Strong: outcome headline, the FlagStack visual, a risk-reversal note. | Primary was the free review, consistently, with the guide as secondary. | Good order: problem → evidence → audit screen → mechanism → codes → journey → calculator → offer → free review → FAQ (HIS, guarantees, PDPL, pricing, CHI/NPHIES status). | Strong mechanism proof and sourced figures. | **The calculator ended at a disclaimer.** The peak moment of personal relevance led nowhere, and the CFO's own number was dropped. |
| **AI agents hub** | Clear. | Demo, with trust as secondary. | Scope and escalation were good. No risk-reversal line near the hero (the pilot came much later). | Escalation flow and scope table. | Fine. |
| **Receptionist / documentation / follow-up** | Clear; each has its own visual. | Demo is consistent. | The receptionist after-hours pilot note was good. | Illustrative visuals, labelled. | The demo CTA arrived at a blank form: the visitor had to re-state what they wanted. The receptionist calculator also had no next step. |
| **Solutions** | Clear; the Wave 25 deadline gives real, sourced urgency. | Offer-specific "free readiness check", consistent on the page. | Good. | KPMG / ZATCA source. | The form did not know the visitor wanted a readiness check. |
| **Why NEXDAN / Trust / About** | Clear. | Trust uses "Talk to our team". It is consistent within the page and suits due-diligence readers, so it was kept. | n/a | Sourced figures, regulation wording, founders. | Fine. |
| **Contact** | The H1 states both offers. | **The hero had a "Fill in the form" button for a form that starts right below it.** | "What happens next" sat *below* the form, after the decision. | n/a | **Five required fields (role was required).** Two-column grid. The routing choice was a select placed near the bottom. Browser-native validation bubbles appeared in the *browser's* language (English bubbles on Arabic pages). **The phone pattern rejected spaces and Arabic-Indic digits (٠٥…)**, which is valid input for Saudi users. The submit label was a generic "Send request". Nothing was pre-filled. |
| **Thanks** | Good: confirmation and response time, with the guide as the next action. | Guide primary, home secondary. | n/a | n/a | It did not say what to prepare for the call. |
| **Header** | n/a | "Request a demo" was **hidden on phones** (inside the menu only). No secondary path to the zero-price offer. | | | |
| **404 (EN)** | n/a | n/a | "These are the pages most people look for" is an unverifiable claim. The Arabic had already been fixed. | | |

## 2. What I changed

### Home (src/views/Home.astro, src/i18n/pages/home.ts)

New rhythm: statement hero + signature visual → compact sourced proof band → three doors → Saudi-AI moat on the page's one ink band, with a diagram → how we start (limestone) → FAQ → sand CTA. Desktop height went from 4,595 to 5,954 px; it adds no repeated section.

- **Hero visual, `visuals/HomeConsole.astro` (new).** It shows "a working day at a medical complex" on a sand stage, labelled illustrative:
  - a timed feed: a call is booked (receptionist), a note is drafted and waiting for the doctor (documentation), a claim is held before submission with BE-1-4 (claims), and an invoice is cleared by Fatoora (solutions);
  - the claim opened into the four pre-submission checks, with the fix.

  It answers "what is it" and "why it works" in the first screen and covers all three offers. It is deliberately unlike the claims hero, which is a flag stack. It plays once (events arrive, checks resolve, the fix lands) under the same `(scripting: enabled) and (prefers-reduced-motion: no-preference)` gate the perf agent introduced. On phones the passing checks drop their detail line. The caption and source link (NPHIES code list) sit under it.
- **Proof band** (new `stat-with-source` section `evidence`, new `band` layout in `SStats`), headed "Why we start with the claim / لماذا نبدأ من المطالبة":
  - **13M+** private health insurance beneficiaries (CHI via Argaam; I re-fetched it today);
  - **71** NPHIES codes;
  - **47.3%** documentation-related (Alumran et al.).

  Every figure has a visible source.
- **Moat diagram, `visuals/MoatStack.astro` (new; `moat` layout in `SFeatures`).** The layers sit above "General AI models (available to everyone)": Arabic first, Saudi rules (NPHIES, ICD-10-AM, SBS, ZATCA, PDPL), and clinic work as doctors see it, inside a "Designed for hosting inside the Kingdom" boundary.
  - **The general-model layer is drawn outside the boundary on purpose.** Where inference runs is still an owner item (content-notes), so the diagram makes no claim about it.
  - The section moved to the ink band, the page's only one.
- **Hero CTAs:**
  - The secondary is now "See the claims check / تعرّف على فحص المطالبات", so the label matches where it goes.
  - A risk-reversal note was added: "You can start with a free review of a sample of your rejected claims, up to 100, with no commitment."
- **FAQ fix:** "Most providers start with…" became "You can start with…" in both languages, because it implied customers.

### CTA routing (pre-filled form)

- `Cta.interest` (optional) was added in `types.ts`. `lib/links.ts` gained `contactHref()` and `pageInterest`, and `ctaHref()` appends `?interest=` for contact links.
- Every contact CTA on claims, the guide, receptionist, documentation, follow-up and solutions now carries its interest. That is 32 CTAs across the 6 files, in both languages.
- **Header:**
  - The primary "Request a demo" keeps one label everywhere. On product pages its link pre-selects that product.
  - **It now stays visible in the bar on phones** (compact; hidden only below 360 px).
  - A quiet secondary text link, "Free claims review / مراجعة مجانية للمطالبات", appears at 1300 px and above and in the mobile menu. It is hidden on claims, the guide, contact and thanks, where it would repeat the page's own action.
  - The language switch is unchanged.
- **Agents hub hero:** added a risk-reversal note (one agent, one branch, switch off any time).

### Calculators (`RoiCalculator.astro`, `RoiCalculatorData.next`)

- **Claims:** a full-width next step under the result reads "By your figures, about **{n}** rejected claims come back to your team each month. Send us a sample and we will show which of them could have been caught before submission, and by which check." It carries the free-review CTA and the note "up to 100 claims, no commitment".
  - `{n}` is the visitor's own `reworkClaims` output and updates live.
  - The link becomes `/contact/?interest=claims-review&n=150`, and the form pre-fills an editable message line ("We have about 150 rejected claims a month, from the figures I entered…").
  - No NEXDAN result is stated or implied.
- **Receptionist:** the same pattern, using the visitor's missed calls per month, with a demo CTA and the after-hours pilot.

### Form (`DemoForm.astro`, `Field.astro`, `SForm.astro`, `views/Contact.astro`, `site.ts` form strings, `site.js` §6)

- **Field order:**
  1. "What would you like to start with?", as visible radio chips (was a select at the bottom);
  2. name, work email and organisation (required);
  3. role and mobile (now **optional**, paired on one row);
  4. message (optional).

  That makes **4 required fields**, down from 5, in one column. The intro was updated to "Only four fields are required…".
- **Pre-selection:** from `?interest=`, falling back to the same-origin referrer path.
- **Submit label follows the choice** (`site.form.submitBy`), for example "Request the free review", "Request the demo" or "Request the free readiness check", so the button repeats the CTA the visitor clicked. With no choice it reads "Send request".
- **Validation (site.js):**
  - `novalidate` is set with JS on, and messages appear in the page language.
  - Errors show on blur and on submit, with different text for an empty field and a wrong format (new `nameRequired`, `orgRequired`, `emailRequired` and `interestRequired` keys).
  - On submit, the first invalid field is focused and a `role="alert"` summary shows. An error clears as soon as the field is fixed.
  - The phone field accepts spaces, dashes, `+966`, `00966`, `05…`, `5…` and **Arabic-Indic digits**, then normalises the value to Latin digits. The restrictive HTML `pattern` was removed, so the form never rejects valid input without JS.
- **Microcopy under the button:** "After you send it, we reply to your email within one working day to arrange a 30-minute call. The request commits you to nothing." The response time and call length come from `terms`.
- The honeypot, `form-name`, `language` and `data-netlify` are kept. A new hidden **`source`** field records the referring path (plus "(calculator)"), so the owners can see which page converts.
- The `aria-busy` "Sending" state is set only after validation passes. It is restored on back/forward cache.
- **Contact page:**
  - The hero button was removed (`heroActions={false}`).
  - "What happens after you send it" moved into the form aside (`PageView` now supports `opts[id].hidden`, and `SForm` takes `next`). The answer now sits beside the decision instead of below it.
  - The aside is a `div`, not `aside`; axe flagged nested complementary landmarks.

### Thanks page (`views/Thanks.astro`, `thanks.ts.prepare`)

- A new "To make the call useful, have these to hand" box appears between the confirmation and the next steps. It is tailored to the form choice: claims / agents / solutions, with a general list as the default.
  - The choice passes via `sessionStorage` (a per-tab convenience). The Netlify action URL is left untouched. Without JS, the general list shows.
- The claims list says "send no file until our template reaches you", which keeps patient data out of email.

### Other

- EN 404: "These are the pages most people look for" became "You may find what you are looking for here".
- site.js additions are blocks 5–7: calculator link, form, thanks.

### Checks

- Build is clean.
- `tsc --strict` on all `src/i18n` files is clean, so both languages have identical keys.
- No console errors.
- Overflow is 0 at 390 and 1440.
- axe (WCAG A/AA + best practice) reports 0 violations on `/`, `/en/`, `/contact/`, `/en/contact/`, `/claims/`, `/en/claims/`, `/ai-agents/`, `/contact/thanks/` and `/en/contact/thanks/`.
- Functional test passed: calculator → `/contact/?interest=claims-review&n=300` → chip pre-selected, message pre-filled, button "اطلب المراجعة المجانية"; empty submit → 3 Arabic errors and focus on the name field; `٠٥٠ ١٢٣ ٤٥٦٧` → `0501234567`, valid; receptionist header CTA → receptionist pre-selected; referrer-only pre-fill works; thanks tailoring works.

## 3. Recommended, not done

1. **Netlify deploy QA:** submit one real test from each language and confirm that the `source`, `interest` and `language` fields arrive. Also confirm the success redirect goes to `/contact/thanks/` (or `/en/…`). The action URL is unchanged, so this should be routine.
2. **Lead magnet:** a pre-submission checklist mapped to NPHIES codes ("رفض المطالبات: قائمة فحص قبل الرفع"), offered as an email-optional download on the guide and on thanks. The guide's checklist section is 80% of it already.
3. **Sample-call audio on the receptionist page,** once a real recording in Saudi dialect exists. It is the strongest likelihood lever for the agents; the page currently offers a transcript.
4. **Home doors wording:** the claims tile preview paraphrases BE-1-4 ("Prior authorisation not obtained"), while the hero uses the official wording. Align them if the content agent prefers exact official text everywhere.
5. **"Starting from" SAR pricing,** if the owners agree (research §A pricing). It would beat every foreign competitor on transparency and would answer the CFO's first question.
6. **Analytics:** none is installed (the privacy notice promises none). If the owners want conversion data, Netlify's server-side analytics or form counts by `source` avoid cookies.
7. **Trust CTA:** "Talk to our team" was kept as suited to due-diligence readers. If the owners want one label site-wide, change it to "Request a demo".

## 4. Owner decisions needed

| Decision | Where it shows | Current wording (proposal) |
|---|---|---|
| **Free review terms:** sample size, turnaround, "no commitment" | Home hero note, claims, calculator next step, contact FAQ, thanks | up to **100** claims; **5 working days**; no commitment (`terms.reviewSampleMax`, `reviewTurnaroundDays`) |
| **Response time** | Form microcopy, contact aside, thanks, footer, CTA bands | **one working day** (`terms.responseWorkingDays`; the written-out "يوم عمل واحد" also appears in copy) |
| **First call length** | Form microcopy, contact steps, thanks | **30 minutes** (`terms.firstCallMinutes`) |
| **Pilot / off-switch terms** | Agents hub hero note, receptionist calculator note | one agent, one branch, switch off any time, calls go back to staff |
| **Readiness check terms** | Solutions, submit label | one remote session, written step list (content agent's proposal) |
| **WhatsApp or phone number** | None yet; do not invent one | Once available, add it in three places: as a third row in the contact aside, as a line in the thanks hero, and in the footer. **Add WhatsApp only if someone answers it within working hours.** A slow WhatsApp channel undercuts the response promise. Do not add it to the header, so that the single primary action stays primary. |
| **"13M+" beneficiaries figure** | Home proof band | The source is Argaam citing CHI. The article date is shown as 08/01/2025, which is ambiguous. Swap in a newer CHI figure if one is published. |
