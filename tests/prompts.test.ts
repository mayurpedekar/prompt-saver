import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newPrompt, searchPrompts, sortPrompts, extractVariables, fillVariables,
  parseTags, exportLibrary, parseImport } from '../src/lib/prompts.ts';
test('search matches title, text, tags case-insensitively',()=>{
  const a=newPrompt({title:'SEO Brief',text:'write meta',tags:['marketing']});
  const b=newPrompt({title:'Code',text:'debug this'});
  assert.equal(searchPrompts([a,b],'MARKETING').length,1);
  assert.equal(searchPrompts([a,b],'debug')[0].title,'Code');
  assert.equal(searchPrompts([a,b],'').length,2);
});
test('sort by title and lastUsed',()=>{
  const a=newPrompt({title:'B',lastUsedAt:10}), b=newPrompt({title:'A',lastUsedAt:20});
  assert.equal(sortPrompts([a,b],'title')[0].title,'A');
  assert.equal(sortPrompts([a,b],'lastUsed')[0].title,'A');
});
test('variables extract and fill, blanks preserved',()=>{
  assert.deepEqual(extractVariables('Hi {name}, about {topic} and {name}'),['name','topic']);
  assert.equal(fillVariables('Hi {name} {topic}',{name:'Sam'}),'Hi Sam {topic}');
});
test('tags parsed, deduped, lowercased',()=>{
  assert.deepEqual(parseTags('SEO, seo, Email ,'),['seo','email']);
});
test('export/import round-trip strips ids and unknown fields',()=>{
  const p=newPrompt({title:'T',text:'body {x}',tags:['a']});
  const back=parseImport(exportLibrary([p]));
  assert.equal(back.length,1); assert.equal(back[0].title,'T'); assert.notEqual(back[0].id,p.id);
});
test('import rejects invalid files',()=>{
  assert.throws(()=>parseImport('not json'),/not valid JSON/);
  assert.throws(()=>parseImport('{"prompts":[{"title":"x"}]}'),/missing a title or text/);
  assert.throws(()=>parseImport('{}'),/No prompts array/);
});
import { fuzzySearch } from '../src/lib/prompts.ts';
test('fuzzy search ranks title matches first and matches subsequences', () => {
  const a = newPrompt({ title: 'SEO brief' }), b = newPrompt({ title: 'Email rewrite', tags: ['seo'] });
  assert.equal(fuzzySearch([b, a], 'seo')[0].title, 'SEO brief');
  assert.equal(fuzzySearch([a, b], 'sbrf').length, 1);
  assert.equal(fuzzySearch([a, b], 'zzzz').length, 0);
});
