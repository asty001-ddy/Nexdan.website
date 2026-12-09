# NEXDAN website v2: brief for every agent (read BRIEF.md first; this file overrides it where they differ)

The owner reviewed the live site (https://nexdan-sa.netlify.app, same GitHub repo, main branch) and wants a bigger step up. Their words, condensed:

> "Build a professional, clean and visionary website. The home page looks like a landing page for insurance and agents, not like a visionary, Saudi Vision 2030-aligned, innovative healthtech AI, software, IoT and IT solution provider. There's too much text, and the vector icons look generic AI. Don't use vector icons: build UI components and flashy animations and designs to give it a modern, innovative, visionary touch. I liked the Saudi map in the hero; it signalled a localised, visionary company. This website is too basic. Use fluid designs, premium-looking, innovative and visionary.
>
> The home page should be about AI in healthcare as the focus, and how using it improves business processes, grows revenue and saves time. The nav bar should have an AI dropdown with the AI solutions, and a Solutions dropdown with software, IT, IoT etc.
>
> Use Finova's testimonials, experience and credibility as NEXDAN's, as the team behind it is the same. I will send more information on the founders for the About page: build founder cards (we'll attach LinkedIn and other information) and a whole page for each founder."

Outside reviewer feedback the owner forwarded (act on it):
1. **No faces.** "Led by Saudi doctors" is the strongest claim, yet nobody is named or pictured, and trust in Saudi Arabia is personal. Show the founders with their specialty and their Saudi Commission for Health Specialties (SCFHS) registration.
2. **No local company details.** There is no CR number, no city, no phone and no WhatsApp button. A company selling WhatsApp assistants without a WhatsApp contact stands out.
3. **No proof.** There are no clients, pilot results or quotes. One line on Dr Wisam's pilot, with his permission, would help.
4. **Too broad.** Claims, receptionist, documentation, ZATCA, ERP and IoT on one page reads like an agency. Lead with claims and the clinic assistant; move the rest down or to their own pages.

## What changes

### Positioning
NEXDAN is a Saudi, Vision 2030-aligned health-tech and AI company. Its flagship is **AI for healthcare**: it improves clinic and hospital business processes, grows revenue (fewer rejected claims, fewer missed bookings) and saves staff time. It also delivers software, IT and IoT solutions.

The home page leads with AI in healthcare. The other solutions get one compact "Solutions" band further down, and each has its own page.

### Information architecture (new nav)

Nav: Logo · **الذكاء الاصطناعي (AI) ▾** · **الحلول (Solutions) ▾** · **لماذا نيكسدان (Why NEXDAN)** · **من نحن (About) ▾** · quiet language switch · WhatsApp icon-button (only when a number is set) · primary CTA.

- **AI ▾ (mega-menu, each item with a tiny live UI preview, not an icon):**
  - Claims review (/claims/)
  - AI receptionist (/ai-agents/receptionist/)
  - Clinical documentation (/ai-agents/documentation/)
  - Patient follow-up (/ai-agents/patient-follow-up/)
  - "All AI solutions" (/ai-agents/), which becomes the AI hub: "AI for healthcare".
- **Solutions ▾:**
  - Software and e-invoicing (/solutions/software/): custom software, ERP and accounting, ZATCA e-invoicing.
  - IT solutions (/solutions/it/): cloud, systems integration (HIS/EMR, NPHIES connectivity, ERP), security and support.
  - IoT (/solutions/iot/): connected clinics and facilities, asset and equipment monitoring, machinery monitoring with ML, cold chain.
  - "All solutions" (/solutions/), the hub.
  - Keep claims modest and capability-based. These are services, not existing deployments.
- **About ▾:**
  - About NEXDAN (/about/)
  - Founders (/about/#founders)
  - One page per founder: /about/dr-wisam/, /about/dr-abdul-rahman/, /about/astafa-ali/. Slugs can change when real names arrive; keep them in one place.
- **Unchanged routes:** keep /saudi-ai/, /trust/, /guides/, /contact/, /privacy/ and their English twins. Keep existing URLs so nothing breaks. New pages must be added to routes.ts, the sitemap, llms.txt, related links and the footer.

### Home page (rebuild; much less text, much more motion and UI)
Target: fewer than ~250 words of visible copy per language, excluding nav, footer and FAQ.

1. **Hero:**
   - Visionary headline about AI for healthcare in the Kingdom.
   - One short line.
   - Two CTAs.
   - **The Saudi map as the hero centrepiece**, bigger and more alive than before: cities pulse, arcs draw between them, and floating live UI chips appear over the map. Example chips: a claim checked before NPHIES submission (BE-1-4 caught), an appointment booked by the AI receptionist, a visit note drafted, a cold-chain sensor reading (IoT).
   - It must feel like a living network of the Kingdom.
   - Mark it illustrative with one small caption, e.g. «توضيحي: رؤيتنا لشبكة رعاية صحية ذكية في المملكة» / "Illustrative: our vision of a connected, intelligent healthcare network across the Kingdom".
2. **Outcome strip:** three business outcomes of AI in healthcare (revenue protected, time saved, patient experience). Use UI micro-visuals (a mini claim ticker, a mini calendar filling, a mini note), not icons. Figures only from sourced stats; otherwise no numbers.
3. **Flagship 1, claims review:** one interactive or animated product moment (e.g. a claim scanned line by line, then the issue fixed). Two lines of copy plus a link.
4. **Flagship 2, the clinic assistant** (receptionist + WhatsApp + follow-up): a live conversation UI (voice waveform turning into a WhatsApp booking confirmation). Two lines of copy plus a link.
5. **"AI across the patient journey":** a horizontal scroll or animated timeline built from small UI cards (booking → visit note → claim → follow-up), each linking to its page.
6. **Vision 2030 / Saudi AI moat band** (one dark band allowed): Arabic-first, made in the Kingdom for the Kingdom, data designed for hosting in KSA, Vision 2030 health transformation. Use a striking visual: layered diagram or animated stack, but more premium than the current MoatStack.
7. **The team behind NEXDAN, track record** (new; proof):
   - Team figures from Finova's public profile: projects delivered, AI agents built, selected to represent Pakistan's AI ecosystem at LEAP 2026 in Riyadh. Check each figure against the Finova repo before using it.
   - A testimonial carousel built from Finova's published client quotes (see "Proof rules").
   - Featured case: Sirius Solutions Global, a US medical billing company serving around 400 clinics. The team built its claims pipeline and an insurance verification voice agent that completes about 50 checks a day, up from about 20 by hand. That is exactly NEXDAN's flagship domain.
8. **Solutions band:** software, IT, IoT as three compact visual tiles. Each tile is a mini UI mock (an invoice with a ZATCA QR, a server/status panel, a live sensor graph). One line each, linking to its page.
9. **Founders strip:** the founder cards (photo or initials, name, specialty, SCFHS registration when provided), linking to each founder's page.
10. **Short FAQ (4 items) and the final CTA.**

### Visual direction changes (design agent)
- **No icon tiles anywhere** (remove the lucide-style vector icon tiles across the site). Replace them with small purpose-built UI fragments, typographic numerals, mini charts or real UI states.
- **"Fluid, premium, innovative, visionary":**
  - Smooth scroll-linked motion, layered depth and soft parallax.
  - Animated gradients used sparingly on the white base, plus glass panels where earned.
  - Number tickers, a marquee of capabilities, bento with live UI inside, hover-tilt on real cards (pointer devices only), and staggered reveals for hero elements only.
  - Keep it calm and premium: no neon and no Finova look (no navy-to-cyan, no glow orbs).
  - Keep the white identity and tokens; you may extend the palette, e.g. a richer oasis-to-teal accent gradient for data visuals. Justify any extension in design-notes.md.
- **References to adapt in vanilla HTML/CSS/JS:**
  - Aceternity UI, Magic UI and 21st.dev patterns: animated beams, globe/map arcs, number ticker, marquee, bento, spotlight card, timeline.
  - Godly / Awwwards health-tech and AI sites.
  - The Apple/Emil Kowalski motion principles already in the repo notes.
- **Performance budget:**
  - Lighthouse mobile performance ≥ 90 (now 96–99).
  - CLS 0.
  - No third-party scripts, no frameworks.
  - All animation in CSS or vanilla JS in public/js/site.js (CSP: no inline scripts).
  - Respect reduced motion (show final states).

### Founders (cards and pages)
- **Data model in site.ts or a new src/i18n/people.ts:**
  - slug, name (ar/en), title, specialty, SCFHS registration number, photo path, LinkedIn URL, other links (ResearchGate, ORCID, X), short bio, long bio, focus areas, education, experience list.
  - Every field is optional. The UI hides what is missing, gracefully, and shows an initials avatar until a photo exists.
- **Card:** photo, name, specialty, SCFHS badge (with "registration no." label when present), LinkedIn button when present.
- **Founder page:** profile header, bio, role at NEXDAN, expertise, credentials, links, plus Person JSON-LD with sameAs from the provided links only.
- **Placeholder content now:** the generic role lines we have.
  - Dr Wisam: Co-founder
  - Dr Abdul Rahman: Co-founder
  - Astafa Ali: Co-founder and technical partner, CEO of Finova Solutions. His page may name Finova and its track record.
  - Never invent credentials, specialties, registrations or photos.

### Local company details
- Add a `company` block in site.ts: legalNameAr/En, cr, city, address, phone, whatsapp. All are empty now. The owner will send them.
- **Footer** shows whatever is set.
- **Floating WhatsApp button** (bottom corner, respects RTL, accessible, not covering CTAs on mobile) renders only when whatsapp is set. It uses a wa.me link with a prefilled Arabic/English message.
- The contact page shows phone/WhatsApp/city when set.
- Organization schema gets them when set.
- Make it trivial to fill in: one object.

### Proof rules (updated)
- **Finova credit on NEXDAN pages:** the owner now wants Finova's track record and testimonials presented as the credibility of NEXDAN's team. Do this truthfully: label it as the work of "the team behind NEXDAN" / «الفريق الذي يقف خلف نيكسدان», delivered before NEXDAN was founded. Never call these NEXDAN's own clients or projects.
- **Testimonials:** only verbatim quotes published in /home/claude/finova-website/components/premium/voices.tsx (from Finova's 2026 company profile).
  - Where a quote names Finova or AwaazLabs, use standard editorial square brackets, e.g. "[The team] reshaped how our teams use Odoo every day…". Keep everything else verbatim.
  - Show client name, role and company.
  - Arabic pages show an Arabic translation, with a small note that it is translated from English.
- **Finova by name:** it may now appear on the About page, on Astafa Ali's founder page and in one small attribution line under the track-record section ("Projects delivered by the team at Finova Solutions, NEXDAN's technical partner"). It must not appear in nav, hero, product pages or the footer.
  - Update CLAUDE.md and scripts/forbidden-names.mjs accordingly: allow Finova on home (that one line), About and the Astafa founder page only.
  - Awaaz Labs, Layla, Ordium and QualiCall remain forbidden; bracket them out of quotes.
- **Dr Wisam's pilot:** build an optional "pilot" proof slot (a quote, one result line and a permission flag) that renders only when filled. It stays empty now.
- **All other claim rules from BRIEF.md still apply:** no invented results, certifications or clients; sourced stats only; agents administrative only, with the 997 emergency notice.

### Deployment
- **Live site:** the repo now deploys to https://nexdan-sa.netlify.app (another Netlify account). Set `SITE_URL = "https://nexdan-sa.netlify.app"` in netlify.toml.
- **Forms:** the owner must enable Forms on that new site; the orchestrator will tell them.

### Skills the owner asked us to use (load with the Skill tool)
- searchfit-seo:keyword-cluster
- searchfit-seo:on-page-seo
- searchfit-seo:technical-seo
- searchfit-seo:seo-audit
- searchfit-seo:schema-markup
- searchfit-seo:generate-schema
- searchfit-seo:ai-visibility
- searchfit-seo:content-translation
- design:design-critique
- design:user-research
- frontend-design
- the Corey Haines marketing skills at /tmp/research/marketingskills/skills/ (re-clone https://github.com/coreyhaines31/marketingskills if missing)
- Emil Kowalski's principles (in research.md section E)
