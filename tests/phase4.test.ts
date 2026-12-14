import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newPrompt, migrateRecord, assignQuickSlot, withVersion, isTrashExpired,
  duplicateKeys, parseImport, exportLibrary, searchPrompts, fuzzySearch, sortPrompts } from '../src/lib/prompts.ts';
import { toCsv, parseCsv, parseCsvRows, csvSafe } from '../src/lib/csv.ts';

test('migration fills Phase 4 defaults, preserves Phase 2/3 data', () => {
  const old = { id: 'x', title: 'T', text: 'body', description: '', category: 'SEO',
    tags: ['a'], favorite: true, createdAt: 1, updatedAt: 2, lastUsedAt: 3, useCount: 4 };
  const m = migrateRecord(old as never);
  assert.equal(m.title, 'T'); assert.equal(m.favorite, true);
  assert.equal(m.pinned, false); assert.equal(m.deletedAt, 0);
  assert.equal(m.quickSlot, 0); assert.deepEqual(m.versions, []);
});
test('quick slot assignment clears conflicts', () => {
  const a = newPrompt({ title: 'A' }), b = newPrompt({ title: 'B' });
  assignQuickSlot([a, b], a.id, 1);
  const changed = assignQuickSlot([a, b], b.id, 1);
  assert.equal(a.quickSlot, 0); assert.equal(b.quickSlot, 1); assert.equal(changed.length, 2);
  assignQuickSlot([a, b], b.id, 0); assert.equal(b.quickSlot, 0);
});
test('version history snapshots meaningful saves, caps at 5', () => {
  let p = newPrompt({ title: 'T', text: 'v0' });
  for (let i = 1; i <= 7; i++) { const n = { ...p, text: 'v' + i }; p = withVersion(p, n); }
  assert.equal(p.versions.length, 5);
  assert.equal(p.versions[0].text, 'v6');
  const same = withVersion(p, { ...p });
  assert.equal(same.versions.length, 5);
});
test('trash expiry after 30 days', () => {
  const p = newPrompt({ deletedAt: Date.now() - 31 * 86400000 });
  assert.equal(isTrashExpired(p), true);
  assert.equal(isTrashExpired(newPrompt({ deletedAt: Date.now() })), false);
  assert.equal(isTrashExpired(newPrompt()), false);
});
test('duplicate detection by title+text', () => {
  const a = newPrompt({ title: 'T', text: 'x' }), b = newPrompt({ title: 't', text: 'x' });
  assert.equal(duplicateKeys([a, b]).size, 1);
});
test('JSON v1 backup still imports; v2 round-trips new fields', () => {
  const v1 = JSON.stringify({ app: 'prompt-saver', version: 1,
    prompts: [{ title: 'Old', text: 'body', category: 'SEO', tags: ['a'] }] });
  const back = parseImport(v1);
  assert.equal(back[0].title, 'Old'); assert.equal(back[0].pinned, false);
  const p = newPrompt({ title: 'N', text: 'b', pinned: true, quickSlot: 3,
    versions: [{ title: 'N', text: 'old', description: '', savedAt: 1 }] });
  const rt = parseImport(exportLibrary([p]))[0];
  assert.equal(rt.pinned, true); assert.equal(rt.quickSlot, 3); assert.equal(rt.versions.length, 1);
});
test('CSV round-trip: quoted, multiline, commas, UTF-8', () => {
  const p = newPrompt({ title: 'Brief, "SEO"', text: 'Line 1\nLine 2, with comma — café ☕',
    category: 'SEO', tags: ['a', 'b'], favorite: true });
  const { prompts, errors } = parseCsv(toCsv([p]));
  assert.deepEqual(errors, []);
  assert.equal(prompts[0].title, 'Brief, "SEO"');
  assert.equal(prompts[0].text, p.text);
  assert.deepEqual(prompts[0].tags, ['a', 'b']);
  assert.equal(prompts[0].favorite, true);
});
test('CSV formula injection is neutralized on export', () => {
  assert.equal(csvSafe('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(csvSafe('@cmd'), "'@cmd");
  assert.equal(csvSafe('normal'), 'normal');
  assert.ok(toCsv([newPrompt({ title: '=evil', text: '+x' })]).includes('"\'=evil"'));
});
test('CSV import validates headers and reports bad rows', () => {
  assert.throws(() => parseCsv('A,B\n1,2'), /Title and Prompt/);
  const r = parseCsv('Title,Prompt\r\nGood,body\r\n,missing title\r\n');
  assert.equal(r.prompts.length, 1); assert.equal(r.errors.length, 1);
  assert.deepEqual(parseCsvRows('a,"b\nc",d\r\ne,f,g'), [['a', 'b\nc', 'd'], ['e', 'f', 'g']]);
});
test('search/fuzzy/sort performance at 10/100/1000/5000 prompts', () => {
  for (const n of [10, 100, 1000, 5000]) {
    const items = Array.from({ length: n }, (_, i) => newPrompt({
      title: `Prompt ${i} ${i % 7 === 0 ? 'SEO' : 'general'}`,
      text: `Body ${i} with keyword topic and reusable instructions `.repeat(3),
      category: ['SEO', 'Coding', 'Writing'][i % 3], tags: ['t' + (i % 20)],
      lastUsedAt: i }));
    const t0 = performance.now();
    const hits = searchPrompts(items, 'seo');
    const fuzzy = fuzzySearch(items, 'prmpt seo');
    const sorted = sortPrompts(items, 'lastUsed');
    const ms = performance.now() - t0;
    console.log(`n=${n} search+fuzzy+sort ${ms.toFixed(1)}ms hits=${hits.length} fuzzy=${fuzzy.length}`);
    assert.ok(sorted.length === n);
    assert.ok(ms < 1000, `too slow at n=${n}: ${ms}ms`);
  }
});
