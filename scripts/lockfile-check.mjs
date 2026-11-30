// Lockfile and Node checks (no dependencies). Usage: node scripts/lockfile-check.mjs [--committed]
//   --committed  read package-lock.json from git HEAD instead of the working tree. Netlify runs
//                `npm install` before the build command, which silently rewrites a stale lockfile;
//                the committed copy is the one that shows the drift. Used by `build:netlify`.
// Fails (exit 1) when:
//  - package-lock.json is missing, or not lockfileVersion 3 (npm 7+);
//  - the lockfile's root dependencies/devDependencies/engines differ from package.json, i.e. someone
//    edited package.json without running `npm install` (Netlify's `npm install` would then resolve
//    versions nobody tested; `npm ci` would refuse);
//  - a direct dependency is not pinned to an exact version, or the locked version differs from it;
//  - the running Node, or NODE_VERSION in netlify.toml, does not satisfy package.json "engines"
//    (a ">=x.y.z" lower bound and an optional "<N" upper bound, which is all this project uses).
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const fail = [];
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
if (!existsSync('package-lock.json')) {
  console.error('lockfile-check: package-lock.json is missing. Run `npm install` and commit it.');
  process.exit(1);
}
let lockText = readFileSync('package-lock.json', 'utf8');
if (process.argv.includes('--committed')) {
  try { lockText = execFileSync('git', ['show', 'HEAD:package-lock.json'], { encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch { console.warn('lockfile-check: git HEAD not readable; checking the working-tree lockfile instead'); }
}
const lock = JSON.parse(lockText);
if (lock.lockfileVersion !== 3) fail.push(`lockfileVersion is ${lock.lockfileVersion}, expected 3`);

const rootPkg = lock.packages?.[''] ?? {};
const same = (a = {}, b = {}) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
for (const k of ['dependencies', 'devDependencies', 'engines']) {
  if (!same(pkg[k], rootPkg[k])) fail.push(`package-lock.json "${k}" does not match package.json. Run \`npm install\` and commit the lockfile.`);
}
for (const [name, spec] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
  if (!/^\d+\.\d+\.\d+$/.test(spec)) fail.push(`${name} is "${spec}"; pin an exact version`);
  const locked = lock.packages?.[`node_modules/${name}`]?.version;
  if (!locked) fail.push(`${name} is not in package-lock.json`);
  else if (locked !== spec) fail.push(`${name}: package.json ${spec}, lockfile ${locked}`);
}

// engines.node, e.g. ">=22.23.4 <23"
const range = pkg.engines?.node ?? '';
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const satisfies = (version, label) => {
  const v = version.split('.').map(Number);
  for (const part of range.split(/\s+/).filter(Boolean)) {
    const m = part.match(/^(>=|<)(\d+)(?:\.(\d+))?(?:\.(\d+))?$/);
    if (!m) { fail.push(`engines.node part "${part}" is not understood by this check`); continue; }
    const bound = [+m[2], +(m[3] ?? 0), +(m[4] ?? 0)];
    if (m[1] === '>=' && cmp(v, bound) < 0) fail.push(`${label} ${version} is older than ${part}`);
    if (m[1] === '<' && cmp(v, bound) >= 0) fail.push(`${label} ${version} is not ${part}`);
  }
};
satisfies(process.versions.node, 'Node');
const toml = existsSync('netlify.toml') ? readFileSync('netlify.toml', 'utf8') : '';
const nv = toml.match(/^\s*NODE_VERSION\s*=\s*"([^"]+)"/m)?.[1];
if (!nv) fail.push('netlify.toml has no NODE_VERSION');
else if (!/^\d+\.\d+\.\d+$/.test(nv)) fail.push(`netlify.toml NODE_VERSION "${nv}" should be an exact version`);
else satisfies(nv, 'netlify.toml NODE_VERSION');

if (fail.length) {
  console.error('lockfile-check: ' + fail.length + ' problem(s)');
  for (const f of fail) console.error('  ' + f);
  process.exit(1);
}
console.log(`lockfile-check: OK (lockfile in sync, ${Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).length} exact pins, Node ${process.versions.node} and NODE_VERSION ${nv} satisfy "${range}")`);
