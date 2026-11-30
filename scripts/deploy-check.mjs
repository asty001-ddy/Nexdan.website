// Deploy check over a built site (no dependencies). Usage: node scripts/deploy-check.mjs [dir=dist]
// Fails (exit 1) on anything that would break production on Netlify:
//  - Netlify Forms: every <form data-netlify> has a name, method POST, netlify-honeypot="bot-field"
//    with that input present, a hidden form-name equal to its name, an action that is a built page,
//    no enctype other than urlencoded, and exactly the fields registered for demo-request (Netlify
//    stores only fields it saw in the deployed HTML, so a field added only by JS is dropped).
//  - CSP: no inline <script> other than JSON-LD, and no inline on* event handlers (blocked by
//    script-src 'self' in netlify.toml).
//  - 404.html exists and is noindex; thanks pages are noindex.
//  - /.well-known/security.txt has Contact, a future Expires (warns within 30 days) and Canonical.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.argv[2] ?? 'dist';
const problems = [];
const notes = [];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}(?:=(?:"([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s>/])`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : undefined;
};
const pageExists = (url) => existsSync(join(root, url.replace(/^\//, ''), 'index.html'));

// Fields registered for demo-request in Netlify (get-forms-for-project, 1 Dec 2026). If a field
// is added on purpose, add it here too; Netlify registers it on the next deploy.
const FORMS = {
  'demo-request': ['language', 'source', 'bot-field', 'interest', 'name', 'email', 'organisation', 'role', 'phone', 'message'],
};
const THANKS = { ar: '/contact/thanks/', en: '/en/contact/thanks/' };

if (!existsSync(join(root, 'index.html'))) { console.error(`deploy-check: ${root}/index.html not found. Build first.`); process.exit(2); }

const html = walk(root).filter((f) => f.endsWith('.html'));
let forms = 0;
for (const f of html) {
  const rel = '/' + relative(root, f).split(sep).join('/');
  const s = readFileSync(f, 'utf8');

  // Inline scripts and handlers
  for (const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = attr(`<s ${m[1]}>`, 'type');
    if (attr(`<s ${m[1]}>`, 'src') === undefined && type !== 'application/ld+json') problems.push(`${rel}: inline <script> (blocked by the CSP)`);
  }
  const handler = s.match(/<[a-z][^>]*\son[a-z]+\s*=/i);
  if (handler) problems.push(`${rel}: inline event handler "${handler[0].slice(0, 60)}…" (blocked by the CSP)`);

  // Netlify Forms
  for (const m of s.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)) {
    const formHtml = m[0];
    const tag = formHtml.match(/<form\b[^>]*>/i)[0];
    if (attr(tag, 'data-netlify') === undefined && attr(tag, 'netlify') === undefined) continue;
    forms++;
    const name = attr(tag, 'name');
    const where = `${rel} form "${name}"`;
    if (!name) { problems.push(`${rel}: Netlify form without a name`); continue; }
    if (attr(tag, 'data-netlify') !== 'true') problems.push(`${where}: data-netlify should be "true"`);
    if ((attr(tag, 'method') ?? '').toUpperCase() !== 'POST') problems.push(`${where}: method must be POST`);
    const enc = attr(tag, 'enctype');
    if (enc && enc !== 'application/x-www-form-urlencoded') problems.push(`${where}: enctype ${enc} (no file fields expected)`);
    const hp = attr(tag, 'netlify-honeypot');
    if (hp !== 'bot-field') problems.push(`${where}: netlify-honeypot should be "bot-field"`);
    const inputs = [...formHtml.matchAll(/<(input|textarea|select)\b[^>]*>/gi)].map((x) => x[0]);
    const names = new Set(inputs.map((i) => attr(i, 'name')).filter(Boolean));
    if (hp && !names.has(hp)) problems.push(`${where}: honeypot field "${hp}" missing`);
    const fn = inputs.find((i) => attr(i, 'name') === 'form-name');
    if (!fn || attr(fn, 'type') !== 'hidden' || attr(fn, 'value') !== name) problems.push(`${where}: needs <input type="hidden" name="form-name" value="${name}">`);
    const action = attr(tag, 'action');
    // English pages thank in English, Arabic pages in Arabic (the style guide shows both).
    const lang = rel.startsWith('/en/') ? 'en' : rel.startsWith('/styleguide/') ? null : 'ar';
    if (!action) problems.push(`${where}: no action (Netlify would show its generic success page)`);
    else if (!pageExists(action)) problems.push(`${where}: action ${action} is not a built page`);
    else if (name === 'demo-request' && (lang ? action !== THANKS[lang] : !Object.values(THANKS).includes(action))) problems.push(`${where}: action ${action}, expected ${lang ? THANKS[lang] : 'a thank-you page'}`);
    const expected = FORMS[name];
    if (!expected) problems.push(`${where}: form name not registered in scripts/deploy-check.mjs`);
    else {
      names.delete('form-name');
      const missing = expected.filter((n) => !names.has(n));
      const extra = [...names].filter((n) => !expected.includes(n));
      if (missing.length) problems.push(`${where}: fields missing from the static HTML: ${missing.join(', ')}`);
      if (extra.length) problems.push(`${where}: fields not registered in Netlify yet (they register on the next deploy; update FORMS): ${extra.join(', ')}`);
    }
  }
}
if (forms === 0) problems.push('no Netlify form found in the build');
else notes.push(`${forms} Netlify form(s) checked`);
for (const p of Object.values(THANKS)) {
  if (!pageExists(p)) problems.push(`thank-you page ${p} missing`);
  else if (!/<meta name="robots" content="noindex/.test(readFileSync(join(root, p, 'index.html'), 'utf8'))) problems.push(`${p} is not noindex`);
}

// 404
const nf = join(root, '404.html');
if (!existsSync(nf)) problems.push('404.html missing (Netlify would show its own 404 page)');
else if (!/<meta name="robots" content="noindex/.test(readFileSync(nf, 'utf8'))) problems.push('404.html is not noindex');

// security.txt
const sec = join(root, '.well-known', 'security.txt');
if (!existsSync(sec)) problems.push('/.well-known/security.txt missing');
else {
  const t = readFileSync(sec, 'utf8');
  if (!/^Contact: (mailto:|https:)/m.test(t)) problems.push('security.txt: no Contact line');
  if (!/^Canonical: https:\/\/[^\s]+\/\.well-known\/security\.txt$/m.test(t)) problems.push('security.txt: no Canonical line');
  const exp = t.match(/^Expires: (.+)$/m)?.[1];
  const days = exp ? (Date.parse(exp) - Date.now()) / 864e5 : NaN;
  if (!(days > 0)) problems.push(`security.txt: Expires ${exp ?? '(none)'} is missing or past`);
  else if (days < 30) notes.push(`warning: security.txt expires in ${Math.floor(days)} days`);
  else if (days > 366) problems.push('security.txt: Expires is more than a year ahead (RFC 9116)');
}

for (const n of notes) console.log('deploy-check: ' + n);
if (problems.length) {
  console.error(`deploy-check: ${problems.length} problem(s) in ${root}`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`deploy-check: OK (${html.length} HTML files: forms, no inline scripts, 404, security.txt)`);
