import { newPrompt, parseTags, type PromptItem } from './prompts.ts';
export const CSV_HEADERS = ['Title','Prompt','Description','Category','Tags','Favorite','Created At','Updated At'];
/** Neutralize spreadsheet formula injection on export (documented sanitization). */
export function csvSafe(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}
function cell(v: string): string { return '"' + csvSafe(v).replace(/"/g, '""') + '"'; }
export function toCsv(items: PromptItem[]): string {
  const rows = items.map(p => [p.title, p.text, p.description, p.category, p.tags.join('; '),
    p.favorite ? 'true' : 'false', new Date(p.createdAt).toISOString(),
    new Date(p.updatedAt).toISOString()].map(cell).join(','));
  return '\uFEFF' + [CSV_HEADERS.join(','), ...rows].join('\r\n') + '\r\n';
}
export function parseCsvRows(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cur = '', quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quoted) {
      if (ch === '"' && s[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(cur); cur = '';
      if (row.some(c => c.trim() !== '')) rows.push(row);
      row = [];
    } else cur += ch;
  }
  row.push(cur);
  if (row.some(c => c.trim() !== '')) rows.push(row);
  return rows;
}
export interface CsvImportResult { prompts: PromptItem[]; errors: string[] }
export function parseCsv(text: string): CsvImportResult {
  if (text.length > 10 * 1024 * 1024) throw new Error('CSV file is too large (max 10 MB).');
  const rows = parseCsvRows(text);
  if (!rows.length) throw new Error('CSV file is empty.');
  const header = rows[0].map(h => h.trim().toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  if (idx('title') < 0 || idx('prompt') < 0)
    throw new Error('CSV must have Title and Prompt columns.');
  if (rows.length - 1 > 10000) throw new Error('Too many rows (max 10,000).');
  const prompts: PromptItem[] = [], errors: string[] = [];
  const get = (r: string[], name: string) => { const i = idx(name); return i >= 0 ? (r[i] ?? '') : ''; };
  const date = (v: string) => { const t = Date.parse(v); return Number.isFinite(t) ? t : Date.now(); };
  rows.slice(1).forEach((r, i) => {
    const title = get(r, 'title').trim(), prompt = get(r, 'prompt');
    if (!title || !prompt.trim()) { errors.push(`Row ${i + 2}: missing Title or Prompt`); return; }
    if (prompt.length > 200000) { errors.push(`Row ${i + 2}: prompt too long`); return; }
    prompts.push(newPrompt({ title: title.slice(0, 300), text: prompt,
      description: get(r, 'description').slice(0, 1000),
      category: get(r, 'category').trim().slice(0, 80) || 'General',
      tags: parseTags(get(r, 'tags').replace(/;/g, ',')),
      favorite: /^(true|yes|1)$/i.test(get(r, 'favorite').trim()),
      createdAt: date(get(r, 'created at')), updatedAt: date(get(r, 'updated at')) }));
  });
  return { prompts, errors };
}
