// Separate deployment targets from one repo (Phase 9 origin isolation).
// public: marketing/content site, NO functional private workspace.
// app: private workspace only, NO public/ad-enabled pages.
// Both fail if the obsolete static public/robots.txt reappears.
import { execSync } from 'node:child_process';
import { rmSync, existsSync, writeFileSync, cpSync, readdirSync } from 'node:fs';

const target = process.argv[2];
if (!['public', 'app'].includes(target)) { console.error('usage: build-target.mjs public|app'); process.exit(1); }
if (existsSync('public/robots.txt')) {
  console.error('FAIL: obsolete public/robots.txt conflicts with generated robots endpoint. Delete it.');
  process.exit(1);
}
const out = target === 'public' ? 'dist-public' : 'dist-app';
execSync('node scripts/generate-icons.mjs', { stdio: 'inherit' }); // PWA icons (prebuild only hooks `npm run build`)
execSync(`npx astro build --outDir ${out}`, { stdio: 'inherit', env: process.env });

const CSP_PUBLIC = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";
const CSP_APP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";
const common = [
  'X-Content-Type-Options: nosniff',
  'Referrer-Policy: strict-origin-when-cross-origin',
  'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy: same-origin',
  'Cross-Origin-Resource-Policy: same-origin',
];
if (target === 'public') {
  rmSync(`${out}/app`, { recursive: true, force: true }); // no private workspace on public origin
  writeFileSync(`${out}/_headers`, `/*\n  Content-Security-Policy: ${CSP_PUBLIC}\n${common.map(h => '  ' + h).join('\n')}\n/contact/*\n  X-Robots-Tag: noindex, nofollow\n`);
} else {
  // Keep only the workspace, its PWA assets and shared static assets.
  const keep = new Set(['app', '_astro', 'favicon.svg', '404.html']); // ads.txt, blog, templates etc. pruned
  for (const entry of readdirSync(out)) if (!keep.has(entry)) rmSync(`${out}/${entry}`, { recursive: true, force: true });
  cpSync(`${out}/app/index.html`, `${out}/index.html`); // app origin root = workspace
  writeFileSync(`${out}/_headers`, `/*\n  Content-Security-Policy: ${CSP_APP}\n${common.map(h => '  ' + h).join('\n')}\n  X-Robots-Tag: noindex, nofollow\n`);
  writeFileSync(`${out}/robots.txt`, 'User-agent: *\nDisallow: /\n');
}
console.log(`${target} build ready in ${out}/`);
