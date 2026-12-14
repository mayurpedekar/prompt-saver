import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { extractVariables, fillVariables } from '../src/lib/prompts.ts';
import { TEMPLATE_CATALOG, findCatalogTemplate } from '../src/lib/templates/catalog.ts';

const files = readdirSync(new URL('../src/content/templates', import.meta.url), { recursive: true })
  .filter(f => String(f).endsWith('.json'));
const templates = files.map(f => JSON.parse(readFileSync(
  new URL('../src/content/templates/' + f, import.meta.url), 'utf8')));

test('40 templates, unique ids and slugs, valid categories', () => {
  assert.equal(templates.length, 40);
  assert.equal(new Set(templates.map(t => t.id)).size, 40);
  assert.equal(new Set(templates.map(t => t.category + '/' + t.slug)).size, 40);
  for (const t of templates)
    assert.ok(['coding','seo','marketing','writing','business','education'].includes(t.category));
});
test('every prompt variable is declared and parser-compatible', () => {
  for (const t of templates) {
    const found = extractVariables(t.prompt);
    assert.deepEqual([...found].sort(), t.variables.map((v: any) => v.name).sort(), t.id);
    const filled = fillVariables(t.prompt, Object.fromEntries(found.map(v => [v, 'X'])));
    assert.ok(!filled.includes('{'), t.id);
  }
});
test('related templates exist; metadata unique', () => {
  const slugs = new Set(templates.map(t => t.slug));
  for (const t of templates) for (const r of t.relatedTemplates) assert.ok(slugs.has(r), t.id);
  assert.equal(new Set(templates.map(t => t.seoTitle)).size, 40);
  assert.equal(new Set(templates.map(t => t.metaDescription)).size, 40);
});
test('catalog matches content; ID validation rejects junk', () => {
  assert.equal(TEMPLATE_CATALOG.length, 40);
  assert.equal(findCatalogTemplate('coding/code-review')?.title, 'Code Review Prompt');
  assert.equal(findCatalogTemplate('../../etc/passwd'), undefined);
  assert.equal(findCatalogTemplate('coding/not-real'), undefined);
  assert.equal(findCatalogTemplate(null), undefined);
  assert.equal(findCatalogTemplate('coding/code-review?x=1'), undefined);
});
test('public pages never touch private IndexedDB directly', () => {
  for (const page of ['../src/pages/templates/index.astro',
    '../src/pages/templates/[category]/[slug].astro']) {
    const src = readFileSync(new URL(page, import.meta.url), 'utf8');
    assert.ok(!src.includes('indexedDB'), page);
    assert.ok(!src.includes('lib/store'), page);
  }
});
