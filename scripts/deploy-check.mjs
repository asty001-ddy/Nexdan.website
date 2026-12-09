// Deploy check over a built site (no dependencies). Usage: node scripts/deploy-check.mjs [dir=dist]
// Fails (exit 1) on anything that would break production on Hostinger:
//  - Forms: every live form posts (urlencoded) to /api/contact.php with a hidden language field
//    matching the page, and sends exactly the fields in contact.php's FIELDS list.
//  - Hosting files: api/contact.php and .htaccess (CSP header, 404 page, dotfiles blocked).
//  - CSP: no inline <script> other than JSON-LD, and no inline on* event handlers (blocked by
//    script-src 'self' in .htaccess).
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

// The form handler on Hostinger. Its FIELDS list is the contract: every field the form sends.
const ENDPOINT = '/api/contact.php';
const handlerFile = join(root, 'api', 'contact.php');
let handlerFields = [];
let handlerInterests = [];
if (!existsSync(handlerFile)) problems.push(`${ENDPOINT} missing from the build (public/api/contact.php)`);
else {
  const php = readFileSync(handlerFile, 'utf8');
  const list = php.match(/const FIELDS = \[([^\]]*)\]/)?.[1];
  if (!list) problems.push('contact.php: no FIELDS list');
  else handlerFields = [...list.matchAll(/'([^']+)'/g)].map((x) => x[1]);
  const ints = php.match(/const INTERESTS = \[([^\]]*)\]/)?.[1];
  handlerInterests = ints ? [...ints.matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
  for (const p of Object.values({ ar: '/contact/thanks/', en: '/en/contact/thanks/' })) if (!php.includes(`'${p}'`)) problems.push(`contact.php does not redirect to ${p}`);
}
// Hostinger reads .htaccess for redirects, the 404 page and the security headers.
const htFile = join(root, '.htaccess');
if (!existsSync(htFile)) problems.push('.htaccess missing from the build (public/.htaccess)');
else {
  const ht = readFileSync(htFile, 'utf8');
  if (!/Header always set Content-Security-Policy "[^"]*script-src 'self';/.test(ht)) problems.push(".htaccess: no Content-Security-Policy with script-src 'self'");
  if (!/ErrorDocument 404 \/404\.html/.test(ht)) problems.push('.htaccess: no ErrorDocument 404 /404.html');
  if (!/RedirectMatch 404 .*\\\./.test(ht)) problems.push('.htaccess: dotfiles (.git) are not blocked');
}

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

  // Demo-request form -> /api/contact.php
  for (const m of s.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)) {
    const formHtml = m[0];
    const tag = formHtml.match(/<form\b[^>]*>/i)[0];
    if (attr(tag, 'data-specimen') !== undefined) continue; // style guide copy, never sent
    forms++;
    const name = attr(tag, 'name');
    const where = `${rel} form "${name ?? '(no name)'}"`;
    if (attr(tag, 'data-netlify') !== undefined) problems.push(`${where}: still has Netlify attributes (the site is on Hostinger)`);
    if ((attr(tag, 'method') ?? '').toUpperCase() !== 'POST') problems.push(`${where}: method must be POST`);
    const enc = attr(tag, 'enctype');
    if (enc && enc !== 'application/x-www-form-urlencoded') problems.push(`${where}: enctype ${enc} (no file fields expected)`);
    if (attr(tag, 'action') !== ENDPOINT) problems.push(`${where}: action ${attr(tag, 'action')}, expected ${ENDPOINT}`);
    const inputs = [...formHtml.matchAll(/<(input|textarea|select)\b[^>]*>/gi)].map((x) => x[0]);
    const names = new Set(inputs.map((i) => attr(i, 'name')).filter(Boolean));
    const lang = inputs.find((i) => attr(i, 'name') === 'language');
    const pageLang = rel.startsWith('/en/') ? 'en' : 'ar';
    if (!lang || attr(lang, 'type') !== 'hidden') problems.push(`${where}: needs a hidden "language" field (picks the thank-you page)`);
    else if (!rel.startsWith('/styleguide/') && attr(lang, 'value') !== pageLang) problems.push(`${where}: language ${attr(lang, 'value')} on a ${pageLang} page`);
    const choices = inputs.filter((i) => attr(i, 'name') === 'interest').map((i) => attr(i, 'value'));
    const refused = choices.filter((v) => !handlerInterests.includes(v));
    if (refused.length) problems.push(`${where}: contact.php would refuse interest ${refused.join(', ')} (add to INTERESTS)`);
    const missing = handlerFields.filter((n) => !names.has(n));
    const extra = [...names].filter((n) => !handlerFields.includes(n));
    if (missing.length) problems.push(`${where}: fields the handler expects are missing: ${missing.join(', ')}`);
    if (extra.length) problems.push(`${where}: fields the handler ignores (add them to FIELDS in contact.php): ${extra.join(', ')}`);
  }
}
if (forms === 0) problems.push('no demo-request form found in the build');
else notes.push(`${forms} form(s) checked against ${ENDPOINT}`);
for (const p of Object.values(THANKS)) {
  if (!pageExists(p)) problems.push(`thank-you page ${p} missing`);
  else if (!/<meta name="robots" content="noindex/.test(readFileSync(join(root, p, 'index.html'), 'utf8'))) problems.push(`${p} is not noindex`);
}

// 404
const nf = join(root, '404.html');
if (!existsSync(nf)) problems.push('404.html missing (the host would show its own 404 page)');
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
console.log(`deploy-check: OK (${html.length} HTML files: forms, handler, .htaccess, no inline scripts, 404, security.txt)`);
