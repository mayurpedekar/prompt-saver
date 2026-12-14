import { newPrompt, searchPrompts, sortPrompts, extractVariables, fillVariables,
  parseTags, exportLibrary, parseImport, SAMPLE_PROMPTS,
  type PromptItem, type SortKey } from '../lib/prompts';
import { store } from '../lib/store';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const listEl = $('list'), emptyEl = $('empty'), countEl = $('count'), toastEl = $('toast');
const searchEl = $<HTMLInputElement>('search'), catEl = $<HTMLSelectElement>('category');
const sortEl = $<HTMLSelectElement>('sort'), favEl = $<HTMLInputElement>('favonly');
const editor = $<HTMLDialogElement>('editor'), varsDlg = $<HTMLDialogElement>('vars');
let items: PromptItem[] = [], editingId: string | null = null, pendingCopy: PromptItem | null = null;
sortEl.value = localStorage.getItem('ps-sort') || 'lastUsed';

function toast(msg: string) {
  toastEl.textContent = msg; toastEl.style.opacity = '1';
  setTimeout(() => (toastEl.style.opacity = '0'), 2200);
}
function visible(): PromptItem[] {
  let out = searchPrompts(items, searchEl.value);
  if (catEl.value) out = out.filter(p => p.category === catEl.value);
  if (favEl.checked) out = out.filter(p => p.favorite);
  return sortPrompts(out, sortEl.value as SortKey);
}
function render() {
  const cats = [...new Set(items.map(p => p.category))].sort();
  const cur = catEl.value;
  catEl.replaceChildren(new Option('All categories', ''),
    ...cats.map(c => new Option(c, c)));
  catEl.value = cats.includes(cur) ? cur : '';
  const rows = visible();
  countEl.textContent = `${items.length} saved`;
  emptyEl.classList.toggle('hidden', items.length > 0);
  listEl.replaceChildren(...rows.map(card));
}
function el(tag: string, cls: string, text?: string) {
  const n = document.createElement(tag); n.className = cls;
  if (text !== undefined) n.textContent = text; return n;
}
function btn(label: string, fn: () => void, primary = false) {
  const b = el('button', primary
    ? 'rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700'
    : 'rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900',
    label) as HTMLButtonElement;
  b.type = 'button'; b.addEventListener('click', fn); return b;
}
function card(p: PromptItem) {
  const li = el('li', 'flex flex-col rounded-2xl border border-slate-200 p-4 dark:border-slate-800');
  li.tabIndex = 0; li.dataset.id = p.id;
  const head = el('div', 'flex items-start gap-2');
  head.append(el('h2', 'font-bold', p.title),
    el('span', 'ml-auto text-amber-500', p.favorite ? '★' : ''));
  li.append(head);
  if (p.description) li.append(el('p', 'mt-1 text-sm text-slate-500', p.description));
  li.append(el('p', 'mt-2 line-clamp-4 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200', p.text));
  const meta = el('p', 'mt-3 text-xs text-slate-500',
    [p.category, ...p.tags.map(t => '#' + t), p.useCount ? `used ${p.useCount}×` : ''].filter(Boolean).join(' · '));
  li.append(meta);
  const actions = el('div', 'mt-4 flex flex-wrap gap-2 pt-1 mt-auto');
  actions.append(
    btn('Copy', () => void copyPrompt(p), true),
    btn(p.favorite ? 'Unfavorite' : 'Favorite', () => void save({ ...p, favorite: !p.favorite })),
    btn('Edit', () => openEditor(p)),
    btn('Duplicate', () => void save(newPrompt({ ...p, id: crypto.randomUUID(),
      title: p.title + ' (copy)', createdAt: Date.now(), updatedAt: Date.now(), lastUsedAt: 0, useCount: 0 }))),
    btn('Delete', () => void remove(p)),
  );
  li.append(actions);
  li.addEventListener('keydown', e => { if (e.key === 'Enter') void copyPrompt(p); });
  return li;
}
async function save(p: PromptItem) {
  p.updatedAt = Date.now(); await store.put(p);
  const i = items.findIndex(x => x.id === p.id);
  if (i >= 0) items[i] = p; else items.push(p);
  render();
}
async function remove(p: PromptItem) {
  if (!confirm(`Delete "${p.title}"?`)) return;
  await store.remove(p.id); items = items.filter(x => x.id !== p.id); render(); toast('Deleted');
}
async function writeClipboard(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove(); return ok;
  }
}
async function doCopy(p: PromptItem, text: string) {
  if (await writeClipboard(text)) {
    toast('Copied to clipboard');
    void save({ ...p, lastUsedAt: Date.now(), useCount: p.useCount + 1 });
  } else toast('Clipboard blocked — open Edit and copy the text manually');
}
async function copyPrompt(p: PromptItem) {
  const vars = extractVariables(p.text);
  if (!vars.length) return doCopy(p, p.text);
  pendingCopy = p;
  const fields = $('vars-fields');
  fields.replaceChildren(...vars.map(v => {
    const label = el('label', 'block text-sm font-medium', v);
    const input = el('input', 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-900') as HTMLInputElement;
    input.name = v; label.append(input); return label;
  }));
  varsDlg.showModal();
  fields.querySelector('input')?.focus();
}
$('vars-form').addEventListener('submit', e => {
  e.preventDefault(); if (!pendingCopy) return;
  const values: Record<string, string> = {};
  $('vars-fields').querySelectorAll('input').forEach(i => (values[i.name] = i.value));
  varsDlg.close(); void doCopy(pendingCopy, fillVariables(pendingCopy.text, values));
});
$('vars-cancel').addEventListener('click', () => varsDlg.close());

function openEditor(p?: PromptItem) {
  editingId = p?.id ?? null;
  $<HTMLInputElement>('f-title').value = p?.title ?? '';
  $<HTMLTextAreaElement>('f-text').value = p?.text ?? '';
  $<HTMLInputElement>('f-desc').value = p?.description ?? '';
  $<HTMLInputElement>('f-category').value = p?.category ?? 'General';
  $<HTMLInputElement>('f-tags').value = p?.tags.join(', ') ?? '';
  $<HTMLInputElement>('f-fav').checked = p?.favorite ?? false;
  updateCount(); editor.showModal(); $<HTMLInputElement>('f-title').focus();
}
function updateCount() {
  const t = $<HTMLTextAreaElement>('f-text').value;
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  $('f-count').textContent = `${t.length} characters · ${words} words · ~${Math.ceil(t.length / 4)} tokens (estimate)`;
}
$('f-text').addEventListener('input', updateCount);
$('editor-form').addEventListener('submit', e => {
  e.preventDefault();
  const base = items.find(x => x.id === editingId);
  const p = newPrompt({ ...base, id: editingId ?? crypto.randomUUID(),
    title: $<HTMLInputElement>('f-title').value.trim(),
    text: $<HTMLTextAreaElement>('f-text').value,
    description: $<HTMLInputElement>('f-desc').value.trim(),
    category: $<HTMLInputElement>('f-category').value.trim() || 'General',
    tags: parseTags($<HTMLInputElement>('f-tags').value),
    favorite: $<HTMLInputElement>('f-fav').checked });
  editor.close(); void save(p).then(() => toast('Saved'));
});
$('editor-cancel').addEventListener('click', () => editor.close());
editor.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter')
    ($('editor-form') as HTMLFormElement).requestSubmit();
});
$('new').addEventListener('click', () => openEditor());
$('samples').addEventListener('click', async () => {
  for (const s of SAMPLE_PROMPTS) await save(newPrompt(s));
  toast('Sample prompts added — edit or delete them anytime');
});
for (const n of [searchEl, catEl, favEl]) n.addEventListener('input', render);
sortEl.addEventListener('change', () => { localStorage.setItem('ps-sort', sortEl.value); render(); });
$('theme').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('ps-theme', dark ? 'dark' : 'light');
});
$('export').addEventListener('click', () => {
  const blob = new Blob([exportLibrary(items)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `prompt-saver-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); URL.revokeObjectURL(a.href); toast('Backup downloaded');
});
$<HTMLInputElement>('import').addEventListener('change', async e => {
  const file = (e.target as HTMLInputElement).files?.[0]; if (!file) return;
  try {
    const imported = parseImport(await file.text());
    const replace = items.length > 0 &&
      confirm(`Import ${imported.length} prompts?\nOK = replace current library\nCancel = merge (add to current)`);
    if (replace) { await store.replaceAll(imported); items = imported; }
    else { for (const p of imported) await store.put(p); items = [...items, ...imported]; }
    render(); toast(`Imported ${imported.length} prompts`);
  } catch (err) { toast(err instanceof Error ? err.message : 'Import failed'); }
  (e.target as HTMLInputElement).value = '';
});
document.addEventListener('keydown', e => {
  const t = e.target as HTMLElement;
  const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); searchEl.focus(); searchEl.select();
  } else if (!typing && e.key === '/') { e.preventDefault(); searchEl.focus(); }
  else if (!typing && e.key.toLowerCase() === 'n' && !editor.open) openEditor();
});
void (async () => {
  try { items = await store.all(); }
  catch { toast('Browser storage unavailable — prompts cannot be saved here'); }
  render();
  if (navigator.storage?.persist) void navigator.storage.persist();
})();
