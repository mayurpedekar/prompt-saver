import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p: string) => readFileSync(new URL(p, import.meta.url), 'utf8');
test('analytics/adsense disabled by default, fail-closed safeguards', () => {
  const c = read('../src/lib/monetization/config.ts');
  assert.ok(c.includes("env.PUBLIC_ENABLE_ANALYTICS === 'true'"));
  assert.ok(c.includes("env.PUBLIC_ENABLE_ADSENSE === 'true'"));
  assert.ok(c.includes('CONSENT_ENABLED') && c.includes('ORIGINS_SEPARATED'));
  assert.ok(!/G-[A-Z0-9]{8}/.test(c) && !/ca-pub-\d/.test(c)); // no fabricated IDs
});
test('identifier format validation', async () => {
  const { validGaId, validAdsenseId } = await import('../src/lib/monetization/config.ts');
  assert.ok(validGaId('G-ABC123XYZ')); assert.ok(!validGaId('UA-123')); assert.ok(!validGaId(''));
  assert.ok(validAdsenseId('ca-pub-1234567890123456')); assert.ok(!validAdsenseId('pub-123'));
});
test('event parameter allowlist drops sensitive data', async () => {
  const { sanitizeParams, track } = await import('../src/lib/monetization/events.ts');
  const out = sanitizeParams({ template_id: 'seo/keyword-research',
    search_query: 'secret', prompt_text: 'private', email: 'a@b.c', cta_location: 'hero' });
  assert.deepEqual(Object.keys(out).sort(), ['cta_location', 'template_id']);
  track('open_app', { cta_location: 'hero' }); // no-op, must not throw
});
test('consent defaults denied; ads.txt honest when unconfigured', () => {
  const c = read('../src/lib/monetization/config.ts');
  for (const k of ['analytics_storage', 'ad_storage', 'ad_user_data', 'ad_personalization'])
    assert.ok(c.includes(`${k}: 'denied'`));
  assert.ok(read('../src/pages/ads.txt.ts').includes('No authorized sellers'));
});
test('ad eligibility excludes app/help/legal/home by construction', () => {
  const c = read('../src/lib/monetization/config.ts');
  assert.ok(c.includes("pathname.startsWith('/templates/')"));
  assert.ok(!c.includes("startsWith('/help/')") && !c.includes("startsWith('/app/')"));
});
