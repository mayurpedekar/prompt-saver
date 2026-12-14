export interface PromptItem {
  id: string; title: string; text: string; description: string;
  category: string; tags: string[]; favorite: boolean;
  createdAt: number; updatedAt: number; lastUsedAt: number; useCount: number;
}
export type SortKey = 'lastUsed' | 'updated' | 'created' | 'title';
export const EXPORT_VERSION = 1;
export function newPrompt(partial: Partial<PromptItem> = {}): PromptItem {
  const now = Date.now();
  return { id: crypto.randomUUID(), title: '', text: '', description: '', category: 'General',
    tags: [], favorite: false, createdAt: now, updatedAt: now, lastUsedAt: 0, useCount: 0, ...partial };
}
export function searchPrompts(items: PromptItem[], query: string): PromptItem[] {
  const q = query.trim().toLowerCase(); if (!q) return items;
  return items.filter(p => [p.title, p.text, p.description, p.category, ...p.tags]
    .join('\n').toLowerCase().includes(q));
}
export function sortPrompts(items: PromptItem[], key: SortKey): PromptItem[] {
  const arr = [...items];
  if (key === 'title') arr.sort((a,b)=>a.title.localeCompare(b.title));
  else if (key === 'created') arr.sort((a,b)=>b.createdAt-a.createdAt);
  else if (key === 'updated') arr.sort((a,b)=>b.updatedAt-a.updatedAt);
  else arr.sort((a,b)=>(b.lastUsedAt||b.updatedAt)-(a.lastUsedAt||a.updatedAt));
  return arr;
}
export function extractVariables(text: string): string[] {
  return [...new Set([...text.matchAll(/\{([a-zA-Z][\w -]{0,40})\}/g)].map(m=>m[1].trim()))];
}
export function fillVariables(text: string, values: Record<string,string>): string {
  return text.replace(/\{([a-zA-Z][\w -]{0,40})\}/g, (m,name)=>{
    const v = values[name.trim()]; return v === undefined || v === '' ? m : v; });
}
export function parseTags(input: string): string[] {
  return [...new Set(input.split(',').map(t=>t.trim().toLowerCase()).filter(Boolean))].slice(0,20);
}
export function exportLibrary(items: PromptItem[]): string {
  return JSON.stringify({ app:'prompt-saver', version:EXPORT_VERSION,
    exportedAt:new Date().toISOString(), prompts:items }, null, 2);
}
const MAX_IMPORT_BYTES = 10 * 1024 * 1024, MAX_PROMPTS = 10000, MAX_TEXT = 200000;
export function parseImport(json: string): PromptItem[] {
  if (json.length > MAX_IMPORT_BYTES) throw new Error('Import file is too large (max 10 MB).');
  let data: unknown; try { data = JSON.parse(json); } catch { throw new Error('That file is not valid JSON.'); }
  const list = Array.isArray(data) ? data
    : (data as {prompts?:unknown})?.prompts;
  if (!Array.isArray(list)) throw new Error('No prompts array found in that file.');
  if (list.length > MAX_PROMPTS) throw new Error(`Too many prompts (max ${MAX_PROMPTS}).`);
  return list.map((raw, i) => {
    const p = raw as Record<string,unknown>;
    if (typeof p?.title !== 'string' || typeof p?.text !== 'string' || !p.title.trim() || !p.text.trim())
      throw new Error(`Prompt #${i+1} is missing a title or text.`);
    if (p.text.length > MAX_TEXT) throw new Error(`Prompt #${i+1} text is too long.`);
    const num = (v:unknown)=> typeof v==='number' && Number.isFinite(v) ? v : Date.now();
    return newPrompt({ title:p.title.slice(0,300), text:p.text,
      description: typeof p.description==='string' ? p.description.slice(0,1000) : '',
      category: typeof p.category==='string' && p.category.trim() ? p.category.slice(0,80) : 'General',
      tags: Array.isArray(p.tags) ? parseTags(p.tags.filter(t=>typeof t==='string').join(',')) : [],
      favorite: p.favorite===true, createdAt:num(p.createdAt), updatedAt:num(p.updatedAt),
      lastUsedAt: typeof p.lastUsedAt==='number' ? p.lastUsedAt : 0,
      useCount: typeof p.useCount==='number' ? Math.max(0,Math.floor(p.useCount)) : 0 });
  });
}
export const SAMPLE_PROMPTS: Array<Partial<PromptItem>> = [
  { title:'Explain like I\'m five', category:'Learning', tags:['explain','study'],
    text:'Explain {topic} in simple words, with one everyday analogy and one example. Then ask me one question to check I understood.' },
  { title:'Rewrite professionally', category:'Writing', tags:['email','rewrite'],
    text:'Rewrite the following text in a clear, professional tone. Keep it concise and do not change the meaning:\n\n{text}' },
  { title:'Code review checklist', category:'Coding', tags:['review','debug'],
    text:'Review this {language} code for bugs, security issues and readability. List findings by severity with a suggested fix for each:\n\n{code}' },
];
/** Subsequence fuzzy match for the command palette; title matches rank first. */
export function fuzzySearch(items: PromptItem[], query: string): PromptItem[] {
  const q = query.trim().toLowerCase(); if (!q) return items;
  const subseq = (hay: string) => { let i = 0;
    for (const ch of hay) if (ch === q[i]) i++; return i === q.length; };
  const scored = items.map(p => {
    const title = p.title.toLowerCase();
    const hay = [p.title, p.category, ...p.tags, p.description].join(' ').toLowerCase();
    const score = title.includes(q) ? 0 : hay.includes(q) ? 1 : subseq(title) ? 2 : subseq(hay) ? 3 : -1;
    return { p, score };
  }).filter(x => x.score >= 0);
  scored.sort((a, b) => a.score - b.score || (b.p.lastUsedAt || b.p.updatedAt) - (a.p.lastUsedAt || a.p.updatedAt));
  return scored.map(x => x.p);
}
