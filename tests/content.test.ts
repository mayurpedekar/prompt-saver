import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
function load(dir: string) {
  return readdirSync(new URL(dir, import.meta.url)).filter(f => f.endsWith('.md'))
    .map(f => {
      const raw = readFileSync(new URL(dir + f, import.meta.url), 'utf8');
      const fm = JSON.parse(raw.split('---')[1]);
      return { fm, body: raw.split('---').slice(2).join('---') };
    });
}
const blog = load('../src/content/blog/');
const help = load('../src/content/help/');
test('20 articles, 7 help guides, unique slugs/titles/keywords', () => {
  assert.equal(blog.length, 20); assert.equal(help.length, 7);
  for (const set of [blog, help]) {
    assert.equal(new Set(set.map(x => x.fm.slug)).size, set.length);
    assert.equal(new Set(set.map(x => x.fm.seoTitle)).size, set.length);
    assert.equal(new Set(set.map(x => x.fm.primaryKeyword)).size, set.length);
  }
});
test('articles substantive, related refs valid, no placeholders', () => {
  const slugs = new Set(blog.map(x => x.fm.slug));
  const helpSlugs = new Set(help.map(x => x.fm.slug));
  for (const a of blog) {
    assert.ok(a.body.split(/\s+/).length > 450, a.fm.slug);
    for (const r of a.fm.relatedArticles) assert.ok(slugs.has(r));
    for (const h of a.fm.relatedHelp) assert.ok(helpSlugs.has(h));
    assert.ok(!/TODO|lorem|placeholder/i.test(a.body), a.fm.slug);
    assert.equal(a.fm.draft, false);
  }
});
test('blog/help primary keywords do not collide', () => {
  const blogKw = new Set(blog.map(x => x.fm.primaryKeyword));
  for (const h of help) assert.ok(!blogKw.has(h.fm.primaryKeyword), h.fm.slug);
});
