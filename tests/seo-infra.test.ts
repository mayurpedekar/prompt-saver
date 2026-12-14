import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');
test('sitemap excludes private/noindex routes by construction', () => {
  const src = read('../src/pages/sitemap.xml.ts');
  assert.ok(!src.includes("loc: '/app/'") && !src.includes("loc: '/contact/'"));
  assert.ok(src.includes("'/templates/'") && src.includes("'/blog/'") && src.includes("'/help/'"));
});
test('robots policy: training bots blocked, search bots allowed, app disallowed', () => {
  const src = read('../src/pages/robots.txt.ts');
  for (const bot of ['GPTBot', 'CCBot', 'Google-Extended']) assert.ok(src.includes(bot));
  for (const bot of ['OAI-SearchBot', 'PerplexityBot']) assert.ok(src.includes(bot));
  assert.ok(!src.includes("'Disallow: /app/'")); // noindex must be crawlable
});
test('no fake domain hardcoded; canonical only from env config', () => {
  const site = read('../src/lib/site.ts');
  assert.ok(site.includes('PUBLIC_SITE_URL'));
  assert.ok(!/https:\/\/(www\.)?prompt/.test(site));
  assert.ok(!existsSync(new URL('../public/robots.txt', import.meta.url)));
});
test('llms.txt and rss endpoints exist with honest product notes', () => {
  assert.ok(read('../src/pages/llms.txt.ts').includes('no direct integration'));
  assert.ok(read('../src/pages/rss.xml.ts').includes("getCollection('blog')"));
});

test('indexing requires production env + explicit enable + https site', () => {
  const site = read('../src/lib/site.ts');
  assert.ok(site.includes("DEPLOYMENT_ENV === 'production'"));
  assert.ok(site.includes("PUBLIC_ENABLE_INDEXING === 'true'"));
  assert.ok(site.includes("SITE_URL.startsWith('https://')"));
});
test('robots: preview disallow-all; production noindex routes crawlable', () => {
  const src = read('../src/pages/robots.txt.ts');
  assert.ok(src.includes('if (!INDEXING_ENABLED)'));
  assert.ok(!src.includes("'Disallow: /app/'"));
});
test('build targets isolate origins and guard robots conflict', () => {
  const src = read('../scripts/build-target.mjs');
  assert.ok(src.includes("existsSync('public/robots.txt')"));
  assert.ok(src.includes('dist-public') && src.includes('dist-app'));
  assert.ok(src.includes('X-Robots-Tag: noindex'));
  assert.ok(!src.includes('unsafe-eval'));
});
test('malicious import payloads are inert data, oversized rejected', async () => {
  const { parseImport } = await import('../src/lib/prompts.ts');
  const payload = JSON.stringify({ version: 2, prompts: [{
    id: 'x', title: '<script>alert(1)</script>', text: '"><img src=x onerror=alert(1)>',
    category: '__proto__', tags: ['<b>'], favorite: false, pinned: false,
    createdAt: 1, updatedAt: 1, copyCount: 0 }] });
  const items = parseImport(payload);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, '<script>alert(1)</script>'); // inert text, rendered via textContent
  assert.equal(({} as any).polluted, undefined);
  assert.throws(() => parseImport('x'.repeat(11 * 1024 * 1024)));
  assert.throws(() => parseImport('{"__proto__":{"polluted":true}}'));
});
