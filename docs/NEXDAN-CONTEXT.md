# NEXDAN: the whole context (as of 10 December 2026)

**Internal.** This file and everything in `docs/context/` are for the people building NEXDAN and its
website. None of it goes on the site as written: the site's rules (what may be said, which names may
appear) are in `CLAUDE.md`. Ownership, deal terms, prices and partner names below are confidential.

Sources: the owners' decisions recorded in Finova's project notes, the NexClaim client-answers doc,
the clinic-agreements doc, the partnership draft and the NexClaim build. Where something is a
proposal rather than a decision, it says so.

## 1. NEXDAN in one paragraph

**NEXDAN (نيكسدان, "Next Digital Advancement Network")** is a Saudi company set up in late 2026 by two
Saudi doctors with Finova Solutions as technical partner. It sells AI and software to Saudi
healthcare providers, starting with **NexClaim**, which prepares, checks and submits medical insurance
claims through **NPHIES** (the national health-insurance exchange) and follows up rejections. Around
it sit AI agents for clinics (reception, documentation, patient follow-up), **NexBooks** (ZATCA
accounting), and software, IT and IoT solutions. It is positioned as Saudi-made, doctor-led and
aligned with Vision 2030. Finova's products and services are offered in Saudi Arabia through NEXDAN.

## 2. People and ownership

| Who | Role |
|---|---|
| **Dr Wisam** | Saudi doctor, co-founder and partner. His clinic piloted "Sara", the AI patient coordinator (see §4.2). He brought the prospect hospital whose stay-extension rejections shaped NexClaim's stays module. Face of the business in Saudi. |
| **Dr Abdul Rahman** | Saudi doctor, co-founder and partner. Earlier linked to Al Salama Hospital. **Al Salama is no longer presented as a partner** anywhere. |
| **Finova Solutions** | Technical and product partner: builds and runs all technology. Pakistani company (CUIN 0287368, NIC Islamabad); CEO **Astafa Ali** (signs for Finova), CTO Mehlab, COO Umar. Applying for MISA registration in Saudi Arabia (audited statements in preparation). |

**Ownership (decided late November 2026):** after meeting their lawyer, the Saudi partners proposed,
and the parties agreed, that **Finova (the company, not Astafa personally) holds 33.33% of NEXDAN** as
technical partner; Dr Wisam, Dr Abdul Rahman and Finova hold equal thirds. The company's legal names,
CR number, city, address and phone have **not yet been supplied** to the website (`company` in
`src/i18n/site.ts` is empty on purpose).

**How the deal evolved.** It began in November 2026 with a Saudi orthodontist's interest in what AI
could do for insurance in Saudi Arabia, then became a claims-accuracy product with the two doctors.
Finova first drafted a technology licence agreement (licence now, joint venture later; see
`docs/context/partnership-agreement-draft.md`). The equity stake replaced that structure, but these
principles carry over and the owners want **one agreement covering all future Saudi ventures**:
- Every Saudi project runs through NEXDAN, with Finova's one-third share of profit.
- Costs are shown transparently and charged at actual cost, no mark-up.
- Demos and pilots are done at Finova's own cost.
- Start-up costs funded by the Saudi partners are repaid from revenue first.
- Saudi withholding tax on payments to Finova is a shared business cost.
- Territory: Saudi Arabia, expandable by agreement.
- Product IP: Finova owns its core software; a Saudi Made / local-content label may need
  Saudi-specific parts to sit in NEXDAN.

## 3. The market NEXDAN works in

- **NPHIES**, run under the **Council of Health Insurance (CHI)**, is the national exchange every
  insured claim, eligibility check, prior authorisation and payment notice goes through (HL7 FHIR R4,
  KSA implementation guide at portal.nphies.sa/ig). Codes: ICD-10-AM diagnoses, ACHI procedures, the
  Saudi Billing System (SBS); inpatient grouping is moving to **AR-DRG v9** (a partner shared a DRG
  white paper).
- **Pain the partners see:** claim rejections, and especially **inpatient stay-extension
  justifications rejected by insurers** (Dr Wisam shared a prospect hospital's extension-rejection
  list); repetitive patient calls and messages; underpayment against contract prices.
- **Main competitor: Waseel**, the established NPHIES clearing and RCM provider, which also markets
  AI. NexClaim's answer: it builds the claim from the clinical record (so missing documentation is
  found before the claim exists), learns each insurer's behaviour from every NPHIES response, drafts
  prior-auth and extension justifications from the note, checks payments against contract prices,
  and has Saudi doctors reviewing hard cases. It must **submit claims itself**, not only check them,
  and its moat is the AI on top of the rules.
- Customer types: clinics and medical complexes first (pilots), then hospitals and hospital groups.

## 4. Products

### 4.1 NexClaim (flagship)

**What it does (six steps):** the visit is recorded in the HIS; NexClaim drafts the claim and codes,
linking each code to the note line that supports it; checks it against NPHIES and insurer rules and
predicts rejection risk per insurer (mapped to NPHIES's 71 rejection reason codes); the billing
officer approves or edits (clean claims in bulk); NexClaim submits to NPHIES in the facility's name
and tracks the response; rejections and underpayments are read, fixed, resubmitted or appealed.
Also: stays and extensions (days used vs approved, extension drafts), backlog mining of past
rejections, rejection audit, underpayment checks.

**Naming is not settled:** the product is NexClaim in partner and client documents, but the website
calls it **"NEXDAN Claims" / "نيكسدان للمطالبات"**. Pick one before either goes further.

**Status of the build (MVP, built with Claude Code):**
- Repo `github.com/asty001-ddy/Nexclaim`. Demo: https://nexclaim.netlify.app (synthetic data,
  one-click demo roles, uploads off).
- Stack:
  - Next.js 16 App Router; Postgres with row-level security (forced) per facility; own auth
    (argon2id, TOTP, httpOnly session cookie).
  - Append-only audit log; rate limits in Postgres; redacting logger.
  - AI behind one provider interface (mock by default; a real model only for non-identified data).
  - NPHIES simulated, with signed responses; Arabic (default) and English. 205+ tests.
- A pre-ship review (9 Dec 2026) fixed a nonce CSP, an XLSX zip-bomb guard and several UI issues on
  branch `review/pre-ship-fixes`, **not yet merged**.
- Still open before real data:
  - MRN, member ID and policy number are stored in plain text.
  - The "de-identified" AI input still includes note quotes.
  - The audit log shows user IDs, not names.
  - The underpayment module isn't built.
- Product review recommendations (9 Dec): a role-based "Today" home with money at risk; one claim
  pipeline (To fix → Ready → Sent → Rejected → Paid) instead of separate pages; a Money page for
  owners; doctor requests sent outside the app; three import levels (upload with a remembered column
  mapper → daily email/SFTP drop → HIS connection); seed the demo with claims at every stage.

**Road to submitting claims for real:**
1. CHI must answer whether a software company that isn't a hospital system may submit in a
   facility's name. Dr Wisam or Dr Abdul Rahman asks; the lawyer confirms.
2. NPHIES sandbox access and certification tests (eligibility → prior auth → claims → payment).
3. Saudi hosting on a CST-registered cloud.
4. Signed agreements with the facility (§6).

Integrators quote roughly 6–10 weeks for one transaction type and 4–6 months for the full set (vendor
blogs; indicative). Until then: pilots where NexClaim checks and the facility's HIS still sends.

**Pilot and prices (proposed, in the client-answers doc; partners to confirm):**
- **Pilot:** free rejection audit (2 weeks, last 3 months of rejections), shadow run (4 weeks), then
  live in one department (up to 6 weeks).
- **Fees:** SAR 10,000 a month for SAR 1.5–4m monthly insured claims; 0.35% (minimum SAR 15,000)
  for SAR 4m+; 0.3% for hospital groups at SAR 20m+.
- **Pay on results:** half the flat fee plus 5% of rejections prevented, capped at twice the flat
  fee.
- **Setup:** SAR 20,000, waived for founding clients, who also keep their price for 12 months.
- **Contract:** 12-month term, 60 days' notice to exit if measures are missed, 99.5% availability.

The earlier licence draft also had lower bands for small clinics (from SAR 1,000 a month).

### 4.2 AI agents for clinics
- **Receptionist** (calls and WhatsApp, booking), **medical documentation assistant** (draft visit
  note the doctor approves), **patient follow-up** (reminders, call-quality review).
- Built on Finova's agentic stack. On the NEXDAN site the underlying Finova brands are **never named**
  (see `CLAUDE.md`).
- **"Sara"**, the AI patient coordinator, was piloted at Dr Wisam's clinic: he and his patients liked
  it, and it took repetitive follow-ups and messages off him, saving him hours a day. Permitted for
  use on the site.
- WhatsApp agents in Saudi are in the next-six-months plan.

### 4.3 NexBooks
- The **Saudi Arabic edition of Finova's accounting product, with ZATCA e-invoicing** as its only
  integrator. Code: `github.com/asty001-ddy/Ordium-KSA`.
- Hosting: Hostinger server for interface testing first, then production on **GCP Dammam** (Saudi
  region).
- The partners asked for a pilot for 4 clients; Finova chose a **free 3-month pilot**. The partners
  also want to compare it with Qoyod and to resell it.
- **Not on the website yet** (waiting for confirmed names and facts). The Pakistani brand name must
  never appear on the NEXDAN site.

### 4.4 Software, IT and IoT solutions
- The site's Solutions menu covers:
  - custom software, ERP and e-invoicing integration (ZATCA);
  - IT (cloud, integration, security);
  - IoT (device monitoring, cold chain, facilities).
- A separate IoT plan (predictive maintenance with sensors and ML for factories and car plants in
  Saudi/GCC) has its own decks.

## 5. Track record used on the site

- **Finova's past work and testimonials** may be shown as the work of the team behind NEXDAN, done
  before NEXDAN existed, never as NEXDAN's clients. Client consent is confirmed: Telecom Foundation,
  Sirius Solutions Global, AdvanzaTech (UAE), KobiPal.
- **Sirius:** a US medical billing company serving about 400 clinics. The team built its claims
  pipeline; its insurance-verification agent does about 50 checks a day, up from about 20 by hand.
- Other Finova partners (for context, not for the NEXDAN site unless approved): Dr Hashim Clinic &
  Associates, DBK Clinic, Address of Technology Jeddah (At-est).

## 6. Agreements with clinics (drafted 7 Dec 2026, for a Saudi lawyer)

`docs/context/clinic-agreements.md` has the full drafts and the research behind every clause:
- Optional mutual NDA.
- **Pilot and Onboarding Agreement**.
- **Data Processing Agreement (DPA)**, signed the same day and before any patient data reaches
  NEXDAN. Three annexes: processing details, security, sub-processors.
- **Services Agreement**, with Order Form, SLA and an NPHIES submission authorisation, signed at
  go-live. It includes an AI-governance clause following SDAIA's AI Adoption Framework.

## 7. Rules and regulators (what applies)

| Area | What it means for NEXDAN |
|---|---|
| **PDPL** (SDAIA enforces) | Facility = controller, NEXDAN = processor (Finova = sub-processor). Health data is sensitive. 72h breach notice to SDAIA by the controller; NEXDAN tells the facility within 24h. Remote access from Pakistan to identifiable data counts as a transfer abroad. SDAIA's October 2026 draft amendments push data localisation (consultation closed 5 Nov 2026; recheck the final text). |
| **CHI / NPHIES** | Open question on third-party submission (above). RCM services with coders (Phase 2) would need CHI accreditation and SCFHS-registered coders. |
| **SFDA (MDS-G27)** | Purely administrative/billing software is generally not a medical device. Keep NexClaim administrative: no diagnosis or treatment advice. |
| **NCA** | NCNICC-1:2025 cybersecurity controls for private-sector entities above a size threshold. |
| **CST** | Cloud providers serving Saudi customers must be registered; host in a KSA region. |
| **MISA** | Foreign investor registration; Finova is preparing audited financial statements for it. |
| **ZATCA** | VAT 15%; e-invoices for NEXDAN's own billing (and the NexBooks product). |
| **SDAIA AI Adoption Framework (2025)** | Guidance: AI risk assessment, explainable findings, human in charge, logs, drift monitoring, quarterly KPIs. Built into Services Agreement clause 11. |

Not legal advice; the agreements and the CHI question need a Saudi-licensed lawyer.

## 8. Website (this repo)

- Live at nexdan.sa (Arabic default, English at /en/).
- Built by Finova in good faith for the partners: a white, premium, multi-page site with its own
  identity, Saudi-made and Vision 2030 positioning, AI and Solutions menus, founders, and a track
  record.
- Domain at Dnet (dnet.sa). Moving from Netlify to Hostinger on 10 Dec 2026.
- How the site is built and shipped: `HANDOFF.md`. Rules: `CLAUDE.md`. Build notes: `docs/work/`.

## 9. Timeline

| When | What |
|---|---|
| 2026 | LEAP 2026 (Riyadh): Finova signs MOUs (incl. Al Salama Hospital pilot of AI assistants); later partners with At-est, Jeddah |
| Nov 2026 | A Saudi orthodontist asks what AI can do for insurance; claims engine idea with two Saudi doctors |
| 17 Nov 2026 | Finova drafts the technology partnership and licence agreement |
| Late Nov 2026 | Partners name the company NEXDAN; Finova takes 33.33% as technical partner |
| 30 Nov – 2 Dec 2026 | Website v1 and v2 built; nexdan.sa live on Netlify (2 Dec) |
| 3 Dec 2026 | NexClaim client-answers doc (38 questions from a prospect) |
| 7 Dec 2026 | Clinic agreements drafted (NDA, pilot, DPA, services) |
| 8–9 Dec 2026 | NexClaim MVP built with Claude Code; demo at nexclaim.netlify.app; pre-ship review |
| 10 Dec 2026 | Website moves to the company repo and Hostinger; handoff to Claude Code |

## 10. Open decisions and what we're waiting for

- **Partners:**
  - NEXDAN legal details (names, CR, address, phone, WhatsApp).
  - Founder details and photos.
  - SVG logo and high-res poster.
  - Product names for a Products menu (NexClaim, NexBooks, …).
  - NexClaim vs "NEXDAN Claims".
  - The CHI question.
  - Saudi hosting choice.
  - Confirm pilot terms and prices.
- **Owner (Astafa):**
  - Approve the home redesign toward "visionary" (proposal in `HANDOFF.md`).
  - Merge NexClaim's `review/pre-ship-fixes`.
  - Decide how identifiers are protected and what the AI may see.
  - Finish the Hostinger cutover.
- **Lawyer:** clinic agreements, liability caps, dispute forum, the Arabic text.

## 11. Documents

| File | What it is |
|---|---|
| `docs/context/nexclaim-client-answers.md` | Answers to a prospect's 38 questions (pilot, prices, security, integration), with the partners' to-confirm list at the end; remove that section before a client sees it. Source: https://claude.ai/artifact/8ZqwAR96yoTGycWEGzJi6F |
| `docs/context/clinic-agreements.md` | Agreement structure and drafts with sources. Source: https://claude.ai/artifact/Mqq87CCX6cGH43FbjdCn3G |
| `docs/context/partnership-agreement-draft.md` | Finova's 17 Nov licence-and-JV draft, overtaken by the equity stake but kept for its terms |
| `docs/work/` | How the website was built (briefs, design, content, Arabic review, SEO, QA) |
| `docs/seo-30-day-plan.md` | SEO plan for nexdan.sa |
| `HANDOFF.md` | Website state, cutover steps, working agreements |
