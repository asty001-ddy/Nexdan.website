# First message for the Claude Code session

Paste this as the first message in a new Claude Code session opened on this repo.

---

You're taking over the NEXDAN website (this repo). Read `HANDOFF.md`, `docs/NEXDAN-CONTEXT.md`,
`CLAUDE.md` and `docs/work/README.md` before doing anything, then:

1. Run `npm ci` and `npm run check`, and tell me if anything fails.
2. Check the GitHub Actions run for the latest `main` commit and that the `hostinger` branch matches it.
3. Give me a short summary: what the site is, what's live, and the open items from `HANDOFF.md`
   section by section, so I can confirm you've understood the state.

Don't change any copy, page structure or features until I ask. No force pushes; ask before anything
destructive or anything outside this repo (DNS, hPanel, Netlify, GitHub settings). End every run with
three headings: Blocked on me, Changed, Found.
