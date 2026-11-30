// Brand-boundary check over a built site (no dependencies). Usage:
//   node scripts/forbidden-names.mjs [dir=dist]
// Rules (CLAUDE.md, nexdan-work/BRIEF.md):
//  - Finova (Finova Solutions, the technical partner) may appear only on the About pages,
//    /about/ and /en/about/.
//  - Awaaz (Awaaz Labs), Layla, Ordium and QualiCall never appear anywhere.
// Scans every served text file (HTML, XML, TXT, JS, CSS, JSON, SVG, webmanifest) in Latin and
// Arabic spellings, case-insensitively. File names count too (e.g. /brand/finova-logo.webp may
// only be referenced from the About pages). Exits 1 on any hit, so it can fail a deploy.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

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
const FINOVA = /finova|فينوفا/i;
const ABOUT = new Set(['about/index.html', 'en/about/index.html']);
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
  if (!ABOUT.has(rel)) {
    const m = FINOVA.exec(s);
    if (m) hits.push(`${rel}: Finova outside the About pages → "…${context(s, m.index)}…"`);
  }
}

if (hits.length) {
  console.error(`forbidden-names: ${hits.length} problem(s) in ${root}`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`forbidden-names: OK (${scanned} text files in ${root}; Finova only on the About pages; no Awaaz, Layla, Ordium or QualiCall)`);
