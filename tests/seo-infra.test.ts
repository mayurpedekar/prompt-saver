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
  assert.ok(src.includes("Disallow: /app/"));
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
