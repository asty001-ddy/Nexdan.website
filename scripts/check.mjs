// `npm run check`: everything a change must pass before it is committed. Exits non-zero on any
// failure, after running every step so one run shows every problem.
//   1. lockfile-check   package.json, package-lock.json, Node and netlify.toml NODE_VERSION agree
//   2. astro check      TypeScript and Astro diagnostics (errors fail; warnings and hints do not)
//   3. astro build      into a temporary folder, so dist/ and other builds are left alone
//   4. seo-check        titles, canonicals, hreflang, sitemap, JSON-LD, links and anchors
//   5. forbidden-names  self-test, then the build: Finova only on About, Astafa's founder page
//                       and one home attribution line; never Awaaz, Layla, Ordium or QualiCall
//   6. deploy-check     Netlify Forms markup, no inline scripts, 404, security.txt
// Usage: node scripts/check.mjs [--out <dir>] [--keep]
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const outArg = args.indexOf('--out');
const out = outArg >= 0 ? args[outArg + 1] : mkdtempSync(join(tmpdir(), 'nexdan-check-'));
const keep = args.includes('--keep') || outArg >= 0;
const astro = join('node_modules', '.bin', 'astro');

const steps = [
  ['lockfile-check', process.execPath, ['scripts/lockfile-check.mjs']],
  ['astro check', astro, ['check']],
  ['astro build', astro, ['build', '--outDir', out]],
  ['seo-check', process.execPath, ['scripts/seo-check.mjs', out], true],
  ['names self-test', process.execPath, ['scripts/forbidden-names.mjs', '--self-test']],
  ['forbidden-names', process.execPath, ['scripts/forbidden-names.mjs', out], true],
  ['deploy-check', process.execPath, ['scripts/deploy-check.mjs', out], true],
];

const results = [];
let built = true;
for (const [name, cmd, argv, needsBuild] of steps) {
  if (needsBuild && !built) { results.push([name, 'skipped (build failed)']); continue; }
  console.log(`\n── ${name} ${'─'.repeat(Math.max(0, 60 - name.length))}`);
  const t = Date.now();
  // seo-check prints a long per-page table; keep only its summary unless it fails.
  const quiet = name === 'seo-check';
  const r = spawnSync(cmd, argv, { stdio: quiet ? ['ignore', 'pipe', 'inherit'] : 'inherit', encoding: 'utf8' });
  if (quiet && r.stdout) {
    const lines = r.stdout.trimEnd().split('\n');
    const at = lines.findIndex((l) => l.startsWith('Broken internal links'));
    console.log((r.status === 0 && at >= 0 ? lines.slice(at) : lines).join('\n'));
  }
  const ok = r.status === 0;
  if (name === 'astro build' && !ok) built = false;
  results.push([name, ok ? `ok (${((Date.now() - t) / 1000).toFixed(1)}s)` : `FAILED (exit ${r.status ?? r.signal ?? r.error?.message})`]);
}

if (!keep) rmSync(out, { recursive: true, force: true });
console.log('\n── summary ' + '─'.repeat(52));
for (const [name, res] of results) console.log(`${name.padEnd(16)} ${res}`);
if (keep) console.log(`build kept in ${out}`);
const failed = results.filter(([, r]) => !r.startsWith('ok')).length;
process.exitCode = failed ? 1 : 0;
