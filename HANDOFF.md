# Handoff: NEXDAN website (10 December 2026)

Read this first, then `docs/NEXDAN-CONTEXT.md` (the company, partners, products, deals and
regulators behind the site), `CLAUDE.md` (the rules) and `docs/work/README.md` (why the site is the
way it is). This file is the state of the project when it moved to a Claude Code session.

## What this is

The marketing website for **NEXDAN (نيكسدان)**, a Saudi health-tech company led by Saudi doctors and
aligned with Vision 2030. NEXDAN's flagship is **NexClaim**: AI that checks medical insurance claims
against NPHIES rules before submission. It also offers AI agents for clinics (receptionist,
documentation, patient follow-up) and software, IT and IoT solutions.

Finova Solutions (Pakistan) builds NEXDAN's technology and this site. The site must stand on its own
as a Saudi brand: Finova appears only where `CLAUDE.md` allows.

- Live: https://nexdan.sa (Arabic, default) and https://nexdan.sa/en/ (English)
- 44 pages: home, AI agents (claims, receptionist, documentation, patient follow-up), solutions
  (software, IT, IoT), Saudi AI, trust, about, founders, guides (NPHIES claim rejections), contact,
  thanks, privacy, 404, plus `/styleguide/` (noindex)
- Stack: Astro 7 static site, no framework runtime; one script, `public/js/site.js`; Node 22.23.4

## Where things are

| Thing | Where |
|---|---|
| Source repo | `github.com/Finova-Solutions/Nexdan-website` (private). `main` = source. |
| Built site | Branch `hostinger`, written only by CI. Never commit to it by hand. |
| CI | `.github/workflows/deploy.yml`: on every push and PR, `npm ci`, `npm run build:deploy`, SEO check; on `main` it then publishes `dist/` to `hostinger`. |
| Hosting | Hostinger web hosting (LiteSpeed + PHP). hPanel Git deploys the `hostinger` branch into `public_html`. |
| Server rules | `public/.htaccess`: HTTPS and www→apex, redirects, 404 page, CSP and security headers, caching, dotfiles blocked |
| Contact form | `public/api/contact.php`: validates, honeypot, same-site check, 5 per 10 min per IP; saves to `nexdan-leads/YYYY-MM.csv` next to `public_html`; emails `info@nexdan.sa` from `website@nexdan.sa` |
| Domain | `nexdan.sa`, registered with Dnet (dnet.sa) |
| Old repo | `github.com/asty001-ddy/Nexdan.website` (**public**). It feeds the old Netlify site (`nexdansa`), which served nexdan.sa until the DNS move. Do not push there. |
| Notes | `docs/work/` (build notes), `docs/seo-30-day-plan.md`, `docs/brand-reference/` (brand posters, not served) |

## Run it

```bash
npm ci
npm run dev          # http://localhost:4321
npm run check        # lockfile, astro check, build, SEO, forbidden names (+ self-test), deploy check
npm run build:deploy # exactly what CI runs before publishing
```

`contact.php` doesn't run under `astro dev`. To test it, build, then serve `dist/` with
`php -S 127.0.0.1:8099` and POST to `/api/contact.php`. Leads land one folder above `dist/`.
`.htaccess` was tested on Apache 2.4; Hostinger runs LiteSpeed, which reads the same file.

## How a change ships

1. Branch from `main`, make the change, run `npm run check`.
2. Commit and push the branch. CI runs the checks on the PR.
3. Merge to `main`. CI publishes to `hostinger` and hPanel's webhook pulls it. If any check fails,
   nothing is published and the live site stays as it was.

## Working agreements with the owner

- **Don't change copy, page structure or features without asking.** Visual polish inside the design
  system is fine; new sections, new claims or reworded copy need approval.
- **Arabic is the main language.** Write it natively (not translated English), keep both languages
  in step (same keys, same section order), Western digits, no letter-spacing/italics/uppercase in Arabic.
- **Every figure is sourced** with the link under it. No invented stats, clients or testimonials.
  Product screens are illustrative and say so.
- **No force pushes. Ask before anything destructive** (deleting files or branches, rewriting history)
  **or anything outside this repo** (DNS, hPanel, Netlify, GitHub settings).
- Finova's track record and testimonials (Telecom Foundation, Sirius Solutions, AdvanzaTech,
  KobiPal; client consent confirmed) are shown as work by the team behind NEXDAN, done before NEXDAN
  existed. Dr Wisam's clinic pilot of the AI patient coordinator "Sara" may be used.
- End each run with three short headings: **Blocked on me**, **Changed**, **Found**.

## State on 10 December 2026

Done and live (or ready to go live on Hostinger):
- v2 multi-page site, both languages, design system, the living home hero map, founder pages,
  NPHIES rejections guide, SEO/AEO (schema, hreflang, sitemap, llms.txt, security.txt).
- Hero lead rewritten so the customer is clearly clinics and hospitals (not patients).
- Design polish pass (commit `6ad4b8b`): Emil Kowalski motion timings, 44px touch targets, flat moat
  plates, aligned outcome cards, clearer before/after bars, static capability row (no auto-scroll).
- Hosting moved from Netlify to Hostinger (commit `e3a00b8`): `.htaccess`, `contact.php`, CI
  workflow, `.nvmrc`, deploy-check now checks the form against the handler.

## Open items

### 1. Finish the Hostinger cutover (owner, in hPanel and at Dnet). Verify each step.
1. hPanel → Git: the repo is private, so first copy hPanel's SSH key into the repo's GitHub
   Settings → Deploy keys (read-only). Then repository `git@github.com:Finova-Solutions/Nexdan-website.git`
   (the SSH address; the https one fails for a private repo), branch **`hostinger`**, directory empty.
   Turn on Auto deployment and add its webhook URL under the repo's Settings → Webhooks.
2. hPanel → PHP configuration: 8.2 or newer.
3. hPanel → Emails: create `website@nexdan.sa`. Confirm where `info@nexdan.sa` is hosted. If nexdan.sa
   email lives elsewhere, keep its MX records, and add Hostinger's mail servers to SPF so form emails
   aren't marked as spam.
4. Dnet: point `nexdan.sa` and `www` at Hostinger; then turn on SSL in hPanel.
5. Check after the switch: `curl -I https://nexdan.sa/en/` shows the CSP and `Cache-Control: no-cache`;
   `/claims` 301s to `/claims/`; `/ar/claims/` 301s to `/claims/`; `/.git/config` is 404; a test form
   request arrives by email and in `nexdan-leads/`.
6. After it's stable: delete the Netlify site, and make the old public repo private or archive it.
   Its early history names products that must not be linked to NEXDAN.

### 2. Waiting on NEXDAN (partners)
- Company details for `company` in `src/i18n/site.ts`: legal names (AR/EN), CR number, city,
  address, phone, WhatsApp. The footer, WhatsApp button and schema render only what is set.
- Founder details (photos, titles, LinkedIn) for the founder cards and pages.
- SVG logo master (replace the PNG-derived files in `public/brand/`) and the high-res hero poster
  (same crop, aspect 1188:955; see `docs/work/design-notes.md`).
- Product names and facts for a **Products** menu (NexClaim plus any others, e.g. a NexBooks
  accounting product). Don't add products or claims until NEXDAN confirms them.

### 3. Proposed, waiting for the owner's go-ahead (do not build yet)
- **Home redesign toward "visionary":** a Vision 2030 headline about AI in Saudi healthcare (not
  insurance claims); replace the pill strip under the hero with sourced Vision 2030 / sector figures
  shown as UI, not pills; keep NexClaim as one flagship among several rather than the home's subject.
  This came from a study of leading Saudi AI, software and IoT company heroes.
- **Products menu** beside AI and Solutions, once names are confirmed.

### 4. Known issues
- Local Lighthouse performance was 85–87, the same as the earlier baseline on the same machine.
  Re-measure on Hostinger.
- The style guide's sample forms are deliberately not wired (site.js stops them).
- `docs/work/deploy-notes.md` describes the Netlify setup; hosting there is superseded by this file.
