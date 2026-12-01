// Brand-boundary check over a built site (no dependencies). Usage:
//   node scripts/forbidden-names.mjs [dir=dist]
//        node scripts/forbidden-names.mjs --self-test
// Rules (CLAUDE.md, nexdan-work/BRIEF-v2.md):
//  - Finova (Finova Solutions, the technical partner) may appear on the About pages (/about/,
//    /en/about/), on Astafa Ali's founder pages (/about/astafa…/ in both languages), and on the
//    two home pages in ONE attribution line only (at most one mention per home page).
//  - Awaaz (Awaaz Labs), Layla, Ordium and QualiCall never appear anywhere (quotes bracket them out).
// Scans every served text file (HTML, XML, TXT, JS, CSS, JSON, SVG, webmanifest) in Latin and
// Arabic spellings, case-insensitively. File names count too (e.g. /brand/finova-logo.webp may
// only be referenced from the About pages). Exits 1 on any hit, so it can fail a deploy.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const FINOVA = /finova|فينوفا/gi;
const ABOUT = new Set(['about/index.html', 'en/about/index.html']);
const FOUNDER = /^(en\/)?about\/astafa[^/]*\/index\.html$/;
const HOME = new Set(['index.html', 'en/index.html']);
/** Where Finova may appear in a served file: 'any', 'one' (one attribution line) or 'none'. */
export const finovaRule = (rel) => (ABOUT.has(rel) || FOUNDER.test(rel) ? 'any' : HOME.has(rel) ? 'one' : 'none');
/** Problems for one file's text under the Finova rule. */
export const finovaProblems = (rel, s) => {
  const rule = finovaRule(rel);
  const n = (s.match(FINOVA) || []).length;
  if (rule === 'none' && n) return [`Finova outside its allowed pages (${n}×)`];
  if (rule === 'one' && n > 1) return [`Finova ${n}× on a home page (one attribution line allowed)`];
  return [];
};

if (process.argv.includes('--self-test')) {
  const cases = [
    ['about/index.html', 'Finova Solutions … Finova', 0], ['en/about/astafa-ali/index.html', 'Finova Finova', 0],
    ['about/astafa-ali/index.html', 'فينوفا', 0], ['index.html', 'by the team at Finova Solutions', 0],
    ['en/index.html', 'Finova … Finova', 1], ['claims/index.html', 'Finova', 1], ['llms.txt', 'finova', 1],
    ['about/dr-wisam/index.html', 'Finova', 1], ['en/solutions/index.html', 'no partner here', 0],
  ];
  let bad = 0;
  for (const [rel, s, want] of cases) {
    const got = finovaProblems(rel, s).length;
    if (got !== want) { bad++; console.error(`self-test: ${rel} "${s}" → ${got} problem(s), expected ${want}`); }
  }
  for (const [name, re] of [['Awaaz', /awaa?z|[أاآ]واز/i], ['Layla', /layla|ليلى|ليلي/i], ['Ordium', /ordium|[أا]ورديوم/i], ['QualiCall', /quali[\s-]?call|كوالي\s?كول/i]]) {
    if (!re.test(name)) { bad++; console.error(`self-test: ${name} not caught`); }
  }
  if (!/awaa?z/i.test('AwaazLabs')) bad++;
  console.log(bad ? `forbidden-names self-test: ${bad} failure(s)` : 'forbidden-names self-test: OK');
  process.exit(bad ? 1 : 0);
}

const root = process.argv[2] ?? 'dist';
if (!existsSync(join(root, 'index.html'))) {
  console.error(`forbidden-names: ${root}/index.html not found. Build first.`);
  process.exit(2);
}

// Arabic forms are written with and without hamza/alef variants.
const NEVER = [
  ['Awaaz', /awaa?z|[أاآ]واز/i],
  ['Layla', /layla|ليلى|ليلي/i],
  ['Ordium', /ordium|[أا]ورديوم/i],
  ['QualiCall', /quali[\s-]?call|كوالي\s?كول/i],
];
const TEXT = /\.(html?|xml|txt|js|mjs|css|json|svg|webmanifest)$/i;

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const hits = [];
const context = (s, i) => s.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, ' ');
let scanned = 0;
for (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join('/');
  for (const [name, re] of NEVER) if (re.test(rel)) hits.push(`${rel}: file name contains ${name}`);
  if (!TEXT.test(file)) continue;
  scanned++;
  const s = readFileSync(file, 'utf8');
  for (const [name, re] of NEVER) {
    const m = re.exec(s);
    if (m) hits.push(`${rel}: ${name} → "…${context(s, m.index)}…"`);
  }
  for (const p of finovaProblems(rel, s)) {
    const i = s.search(/finova|فينوفا/i);
    hits.push(`${rel}: ${p} → "…${context(s, i)}…"`);
  }
}

if (hits.length) {
  console.error(`forbidden-names: ${hits.length} problem(s) in ${root}`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`forbidden-names: OK (${scanned} text files in ${root}; Finova only on About, Astafa's founder page and one home attribution line; no Awaaz, Layla, Ordium or QualiCall)`);
