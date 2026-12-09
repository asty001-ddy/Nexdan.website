# NEXDAN website rebuild: shared brief for every agent

Read this whole file before you start. The orchestrator (the main session) owns git: **no agent commits or pushes** unless its own instructions say so.

## The client and the goal

NEXDAN (Next Digital Advancement Network, نيكسدان) is a Saudi company owned in equal thirds by Dr Wisam, Dr Abdul Rahman and Finova Solutions (Astafa Ali, CEO). The owners treat it as their own flagship product. They want an enterprise-grade, multi-page, bilingual website. Arabic is the default (RTL); English is secondary.

What NEXDAN sells, in priority order:
1. **Insurance claims product:** a platform that reviews every medical insurance claim against payer and NPHIES rules *before* the clinic submits it. It flags missing documents, coding and eligibility issues, and prior-authorisation gaps, so fewer claims are rejected and clinics get paid faster. Buyers: clinic owners, medical directors, RCM/billing managers, CFOs of clinic groups and hospitals in Saudi Arabia.
2. **AI agents for healthcare** (administrative only, see the claim rules):
   - an AI voice receptionist that answers calls in Saudi dialect, books appointments and handles WhatsApp
   - clinical documentation (drafts visit notes from the conversation for the doctor to review)
   - patient follow-up and reminders
   - call quality review
3. **Business solutions:** e-invoicing aligned with ZATCA, ERP and accounting, custom AI and workflow automation, apps and IoT.

## Positioning (the owner's direction)

- **Saudi-made, localised, built for and inside the Kingdom, in line with Vision 2030.** Saudi buyers increasingly prefer local products. NEXDAN is a Saudi company led by Saudi doctors.
- **AI is the moat.** The angle is Saudi AI built for Saudi healthcare and business: Arabic first, dialect-aware, Saudi regulations (NPHIES, CHI, ZATCA, PDPL) built in, and data kept in the Kingdom.
- **Do not use the official "صنع في السعودية / Saudi Made" programme name or logo.** It is a registered programme run by the Saudi Export Development Authority. Use phrasing such as "سعودية الصنع والهوية", "صُممت في المملكة للمملكة" or "حلول سعودية".
- **NEXDAN has its own identity.** Finova Solutions may be named **only on the About page** (technical partner, "Powered by Finova Solutions"), plus legal and footer credit if the orchestrator decides. Never mention Awaaz Labs, Layla, Ordium, QualiCall or any other Finova brand anywhere. Products get NEXDAN names. The content agent proposes them; descriptive Arabic-first names are best. Flag the names as proposals.

## Claim rules (non-negotiable)

- No invented clients, testimonials, logos, results, case studies, ratings, user counts or awards.
- Every statistic carries a visible source link: on the page, under the chart or figure.
- No "NPHIES certified", "SFDA approved", "ISO certified", "CHI accredited" or similar. Allowed instead: "built around NPHIES rules", "designed for hosting inside the Kingdom", "follows PDPL requirements".
- **AI agents stay administrative:** booking, reminders, documentation drafts that a clinician reviews, and quality review. No diagnosis, no triage, no medical advice. SFDA guidance MDS-G027 excludes scheduling, billing and communication software from medical-device rules; diagnostic suggestions would make the product a medical device.
- **Unconfirmed claims, to phrase carefully and list in your handoff:**
  - "understands Saudi dialect" can be stated as a design goal ("بُني ليفهم اللهجة السعودية")
  - data residency is "designed for hosting inside the Kingdom"
- **Placeholders:** the contact email is info@nexdan.sa, the domain is https://nexdan.sa, and there is no phone or WhatsApp number yet. Do not invent any.
- **People:** Dr Wisam and Dr Abdul Rahman are Co-founders. Astafa Ali is Co-founder and technical partner, CEO of Finova Solutions (About page only). No photos yet, so use initials avatars.
- **Calculators:** they may compute from the visitor's own inputs. Default values are labelled as examples, never as market facts.

## Gaps found in our previous sites (Finova new black site, Awaaz Labs, Ordium): do not repeat

1. **No search visibility in the target market:**
   - Awaaz Labs ranks for 0 of 12 watch queries after months.
   - Saudi competitors (Mawidi, Edesy, Sawtly, brightcall.ai) win Arabic and Khaleeji queries.
   - NEXDAN must target **Arabic-language Saudi queries first**, with Arabic URLs' content, titles and FAQs written for how Saudis search. English pages are secondary.
2. **Volume over substance:**
   - Awaaz auto-published 40 thin posts that got no traction.
   - NEXDAN gets a few deep, sourced pillar pages, not a blog farm.
3. **Brand-name collisions and inconsistent entity naming** ("Awaaz Leadership Labs" crowds the brand query).
   - Use one consistent entity: NEXDAN / نيكسدان, with the same description everywhere, Organization schema and sameAs placeholders.
4. **Proof gaps:**
   - Zero reviews and 2 of 15 directory listings live.
   - The site must convert without testimonials: rely on specificity, mechanism, risk reversal, founder authority (Saudi doctors) and a free claims review offer.
   - Never fake proof.
5. **Dark, mixed aesthetics:**
   - Finova uses a navy-to-cyan gradient with cyan/magenta and glow orbs.
   - The old NEXDAN site is navy and gold and reads as "Finova again".
   - NEXDAN needs a **white, premium, calm** identity of its own.
6. **Single conversion path dependency** (one Calendly link):
   - NEXDAN needs an on-site demo/claims-review request form (Netlify Forms) with a thank-you page, plus a mailto fallback.
7. **Template chrome:** eyebrow labels, numbered markers on non-sequences, scroll-reveal everywhere, hover lift on non-clickable cards. All banned.
8. **Site health never verified:** we need a production checklist (headers, CSP, 404, sitemap, robots, llms.txt, redirects) and a verified Netlify deploy.

## Sitemap (Arabic at /, English mirrored under /en/)

| Path | Page | Primary intent |
|---|---|---|
| / | Home | Who NEXDAN is, the three offers, Saudi AI moat, convert |
| /claims/ | Claims product (flagship) | "تقليل رفض المطالبات الطبية", "مراجعة مطالبات نفيس", NPHIES claim rejections |
| /ai-agents/ | Healthcare AI agents hub | "ذكاء اصطناعي للعيادات" |
| /ai-agents/receptionist/ | AI voice receptionist | "موظف استقبال ذكي للعيادات", "حجز مواعيد بالذكاء الاصطناعي" |
| /ai-agents/documentation/ | Clinical documentation assistant | "توثيق طبي بالذكاء الاصطناعي" |
| /ai-agents/patient-follow-up/ | Follow-up, reminders, quality calls | "تذكير المرضى بالمواعيد" |
| /solutions/ | Business solutions (e-invoicing, ERP, custom AI, apps/IoT) | "الفوترة الإلكترونية", "أتمتة الأعمال" |
| /saudi-ai/ | Why NEXDAN: Saudi AI, Vision 2030, made for the Kingdom | "ذكاء اصطناعي سعودي" |
| /trust/ | Security, privacy and compliance (PDPL, NPHIES, SFDA scope, data residency, human review) | enterprise due diligence |
| /about/ | Story, name meaning, founders, technical partner (Finova only here) | brand/E-E-A-T |
| /contact/ | Request a demo / free claims review (form) | conversion |
| /contact/thanks/ | Thank-you page (noindex) | |
| /guides/ + /guides/nphies-claim-rejections/ | One sourced pillar guide on why claims get rejected and how to prevent it | AEO/GEO |
| /privacy/ | Privacy notice (PDPL); draft for lawyer review | legal |
| /404 | | |

Nav: المطالبات (Claims) · الوكلاء الأذكياء (AI agents, dropdown) · حلول الأعمال (Solutions) · لماذا نيكسدان (Why NEXDAN) · من نحن (About) · primary CTA "اطلب عرضاً تجريبياً" (Request a demo). The language switch is a small, quiet text link ("EN" / "ع"), visible but not prominent.

Each page must have a different layout rhythm and its own signature visual. No two pages share the same section stack.

## Frameworks to apply

- **Hormozi value equation:** Value = (Dream outcome × Perceived likelihood of achievement) ÷ (Time delay × Effort and sacrifice). Every offer section should raise the first two and cut the last two:
  - quick start
  - works with the clinic's existing system
  - free claims review
  - clear risk reversal
- **Corey Haines marketing skills** (github.com/coreyhaines31/marketingskills): page-cro, copywriting, form-cro, seo-audit, ai-seo, schema-markup, site-architecture and related skills.
- **Emil Kowalski's design engineering principles** (animations.dev, emilkowal.ski):
  - purposeful motion
  - ease-out
  - under 300ms for UI
  - no animation on frequent actions
  - hover only on pointer devices
- **Charles Liu "design tips" reels**, which the owner sent as screenshots:
  - 20 Principles of UX & Animation (incl. "frequency of use decides animation")
  - 22 Backgrounds to Make Designs Less Flat
  - 20 Ways to Unslop AI Designs
  - 20 Design Terms
  - 20 Ways to Make Beautiful AI Animations
  
  The research agent collects these and similar expert lists.
- Security and performance checklists the owner sent:
  - CSP and security headers
  - no secrets
  - dependency audit
  - optimised images
  - caching
  - CLS 0
  - Lighthouse ≥ 95 where possible

## Technical constraints

- **Stack:** Astro 7 static site, repo `/home/claude/nexdan.website`, deployed on Netlify from GitHub (main branch). Node 22.
- **No inline scripts:** the CSP in netlify.toml has `script-src 'self'`. All behaviour goes in `public/js/*.js` files loaded with `src`.
- **CSS:** logical properties only (RTL). Respect `prefers-reduced-motion` and `prefers-reduced-transparency`.
- **Fonts:** self-hosted only (Fontsource or files in the repo), OFL licensed.
- **Builds:** to avoid clobbering another agent's build, build into your own folder: `npx astro build --outDir /tmp/build-<agentname>` (if the flag is unsupported, use `npm run build` and tell the orchestrator).
- **Reference repos (read-only):** /home/claude/finova-website, /home/claude/awaazlabs-website, /home/claude/ordium-website.
- **Tools:**
  - Chromium is at /opt/pw-browsers/chromium-1243/chrome-linux64/chrome.
  - Playwright is preinstalled (`require('playwright')`).
  - Lighthouse is available via npx.
- **Network:** the shell can reach GitHub and npm/pip registries only. Use WebSearch/WebFetch for the web.

## Handoff folder

All agents write their outputs and notes to `/home/claude/nexdan-work/`:
- `research.md`: research agent
- `content-notes.md`: content agent (product names, flagged claims)
- `design-notes.md`: design agent (tokens, components, where inspiration came from)
- `seo-notes.md`, `cro-notes.md`, `perf-notes.md`, `arabic-review.md`, `deploy-notes.md`, `qa-report.md`
