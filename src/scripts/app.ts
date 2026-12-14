import { newPrompt, searchPrompts, fuzzySearch, sortPrompts, extractVariables, fillVariables,
  parseTags, exportLibrary, parseImport, SAMPLE_PROMPTS,
  type PromptItem, type SortKey } from '../lib/prompts';
import { store } from '../lib/store';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const listEl = $('list'), emptyEl = $('empty'), noResEl = $('noresults'), countEl = $('count');
const toastEl = $('toast'), headingEl = $('heading'), filtersEl = $('active-filters');
const searchEl = $<HTMLInputElement>('search'), sortEl = $<HTMLSelectElement>('sort');
const panel = $('editor-panel'), palette = $<HTMLDialogElement>('palette');
const paletteInput = $<HTMLInputElement>('palette-input'), paletteList = $('palette-list');
const varsDlg = $<HTMLDialogElement>('vars'), settingsDlg = $<HTMLDialogElement>('settings');
const shortcutsDlg = $<HTMLDialogElement>('shortcuts');
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
document.querySelectorAll('[data-mod]').forEach(n => (n.textContent = isMac ? '⌘' : 'Ctrl'));

type View = 'all' | 'favorites' | 'recent' | `cat:${string}`;
let items: PromptItem[] = [], view: View = 'all', selectedId: string | null = null;
let editingId: string | null = null, dirty = false, pendingCopy: PromptItem | null = null;
let paletteRows: PromptItem[] = [], paletteIdx = 0, lastFocus: HTMLElement | null = null;
sortEl.value = localStorage.getItem('ps-sort') || 'lastUsed';

function toast(msg: string) {
  toastEl.textContent = msg; toastEl.style.opacity = '1';
  setTimeout(() => (toastEl.style.opacity = '0'), 2200);
}
const esc = (s: string) => s; // textContent used everywhere; no HTML injection of user data
function el(tag: string, cls: string, text?: string) {
  const n = document.createElement(tag); n.className = cls;
  if (text !== undefined) n.textContent = esc(text); return n;
}
function relTime(ts: number): string {
  if (!ts) return '';
  const d = Date.now() - ts, m = Math.floor(d / 60000);
  if (m < 1) return 'just now'; if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60); if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24); if (days < 30) return `${days}d ago`;
  return new Date(ts).toLocaleDateString();
}
function visible(): PromptItem[] {
  let out = items;
  if (view === 'favorites') out = out.filter(p => p.favorite);
  else if (view === 'recent') out = out.filter(p => p.lastUsedAt > 0);
  else if (view.startsWith('cat:')) out = out.filter(p => p.category === view.slice(4));
  out = searchPrompts(out, searchEl.value);
  return sortPrompts(out, view === 'recent' ? 'lastUsed' : sortEl.value as SortKey);
}
function heading(): string {
  return view === 'all' ? 'All Prompts' : view === 'favorites' ? 'Favorites'
    : view === 'recent' ? 'Recently Used' : view.slice(4);
}
function render() {
  headingEl.textContent = heading();
  $('count-all').textContent = String(items.length);
  $('count-fav').textContent = String(items.filter(p => p.favorite).length);
  document.querySelectorAll<HTMLElement>('[data-view]').forEach(b =>
    b.setAttribute('aria-current', String(b.dataset.view === view)));
  const cats = [...new Set(items.map(p => p.category))].sort();
  const catBox = $('categories');
  catBox.replaceChildren(...cats.map(c => {
    const row = el('div', 'group flex items-center');
    const b = el('button', 'nav-item flex-1', c) as HTMLButtonElement; b.type = 'button';
    b.setAttribute('aria-current', String(view === `cat:${c}`));
    const cnt = el('span', 'ml-auto text-xs text-muted', String(items.filter(p => p.category === c).length));
    b.append(cnt); b.addEventListener('click', () => { view = `cat:${c}`; render(); });
    const ren = el('button', 'icon-btn !h-7 !w-7 text-xs', '✎') as HTMLButtonElement;
    ren.type = 'button'; ren.setAttribute('aria-label', `Rename or delete category ${c}`);
    ren.addEventListener('click', () => void manageCategory(c));
    row.append(b, ren); return row;
  }));
  $<HTMLDataListElement>('cat-list').replaceChildren(...cats.map(c => new Option(c)));
  const rows = visible();
  countEl.textContent = `${rows.length} of ${items.length} prompts`;
  emptyEl.classList.toggle('hidden', items.length > 0);
  noResEl.classList.toggle('hidden', !(items.length > 0 && rows.length === 0));
  const chips: HTMLElement[] = [];
  if (searchEl.value) chips.push(chip(`Search: ${searchEl.value}`, () => { searchEl.value = ''; render(); }));
  if (view !== 'all') chips.push(chip(heading(), () => { view = 'all'; render(); }));
  filtersEl.replaceChildren(...chips);
  $('clear-filters').classList.toggle('hidden', chips.length === 0);
  listEl.replaceChildren(...rows.map(row));
}
function chip(label: string, clear: () => void) {
  const c = el('span', 'chip', label);
  const x = el('button', 'ml-1 font-bold', '×') as HTMLButtonElement;
  x.type = 'button'; x.setAttribute('aria-label', `Clear filter ${label}`);
  x.addEventListener('click', clear); c.append(x); return c;
}
function row(p: PromptItem) {
  const li = el('li', '');
  const card = el('article', 'prompt-row');
  card.tabIndex = 0; card.dataset.id = p.id; card.setAttribute('role', 'option');
  card.setAttribute('aria-selected', String(p.id === selectedId));
  card.setAttribute('aria-label', p.title);
  const head = el('div', 'flex items-center gap-2');
  head.append(el('h2', 'min-w-0 truncate font-semibold', p.title));
  const fav = el('button', 'icon-btn shrink-0 ' + (p.favorite ? 'text-amber-500' : 'text-muted'),
    p.favorite ? '★' : '☆') as HTMLButtonElement;
  fav.type = 'button'; fav.setAttribute('aria-label', p.favorite ? 'Remove from favorites' : 'Add to favorites');
  fav.addEventListener('click', e => { e.stopPropagation(); void save({ ...p, favorite: !p.favorite }, false); });
  const copy = el('button', 'btn btn-primary btn-sm shrink-0', 'Copy') as HTMLButtonElement;
  copy.type = 'button';
  copy.addEventListener('click', e => { e.stopPropagation(); void copyPrompt(p); });
  head.append(fav, copy);
  card.append(head, el('p', 'clamp-2 mt-1 whitespace-pre-wrap text-sm text-ink-2', p.text));
  const meta = el('div', 'mt-2.5 flex flex-wrap items-center gap-1.5');
  meta.append(el('span', 'chip', p.category),
    ...p.tags.slice(0, 4).map(t => el('span', 'chip', '#' + t)));
  const when = p.lastUsedAt ? `used ${relTime(p.lastUsedAt)}` : `updated ${relTime(p.updatedAt)}`;
  meta.append(el('span', 'ml-auto text-xs text-muted', when));
  card.append(meta);
  card.addEventListener('click', () => select(p, true));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); void copyPrompt(p); }
  });
  li.append(card); return li;
}
async function save(p: PromptItem, announce = true) {
  p.updatedAt = Date.now(); await store.put(p);
  const i = items.findIndex(x => x.id === p.id);
  if (i >= 0) items[i] = p; else items.push(p);
  if (announce) toast('Saved');
  render();
}
async function remove(p: PromptItem) {
  if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
  await store.remove(p.id); items = items.filter(x => x.id !== p.id);
  if (selectedId === p.id) closeEditor();
  render(); toast('Deleted');
}
async function manageCategory(cat: string) {
  const next = prompt(`Rename category "${cat}" (leave empty to delete it; its prompts move to General):`, cat);
  if (next === null) return;
  const target = next.trim() || 'General';
  if (target === cat) return;
  for (const p of items.filter(x => x.category === cat)) {
    p.category = target; await store.put(p);
  }
  if (view === `cat:${cat}`) view = target === 'General' && !next.trim() ? 'all' : `cat:${target}`;
  render(); toast(next.trim() ? `Category renamed to ${target}` : `Category deleted; prompts moved to General`);
}
$('cat-add').addEventListener('click', () => {
  const name = prompt('New category name:'); if (!name?.trim()) return;
  openEditor(undefined, name.trim());
});

/* Clipboard */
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
    p.lastUsedAt = Date.now(); p.useCount++;
    await store.put(p); render();
  } else toast('Clipboard blocked — open the prompt and copy the text manually');
}
async function copyPrompt(p: PromptItem) {
  const vars = extractVariables(p.text);
  if (!vars.length) return doCopy(p, p.text);
  pendingCopy = p;
  $('vars-fields').replaceChildren(...vars.map(v => {
    const label = el('label', 'block text-sm font-medium', v);
    const input = el('input', 'input mt-1') as HTMLInputElement;
    input.name = v; label.append(input); return label;
  }));
  lastFocus = document.activeElement as HTMLElement;
  varsDlg.showModal(); $('vars-fields').querySelector('input')?.focus();
}
$('vars-form').addEventListener('submit', e => {
  e.preventDefault(); if (!pendingCopy) return;
  const values: Record<string, string> = {};
  $('vars-fields').querySelectorAll('input').forEach(i => (values[i.name] = i.value));
  varsDlg.close(); void doCopy(pendingCopy, fillVariables(pendingCopy.text, values));
});
$('vars-cancel').addEventListener('click', () => varsDlg.close());

/* Editor panel */
function select(p: PromptItem, open: boolean) {
  selectedId = p.id; render();
  if (open) openEditor(p);
}
function openEditor(p?: PromptItem, category = 'General') {
  if (dirty && !confirm('Discard unsaved changes?')) return;
  editingId = p?.id ?? null; selectedId = p?.id ?? selectedId; dirty = false;
  $('editor-title').textContent = p ? 'Edit prompt' : 'New prompt';
  $<HTMLInputElement>('f-title').value = p?.title ?? '';
  $<HTMLTextAreaElement>('f-text').value = p?.text ?? '';
  $<HTMLInputElement>('f-desc').value = p?.description ?? '';
  $<HTMLInputElement>('f-category').value = p?.category ?? category;
  $<HTMLInputElement>('f-tags').value = p?.tags.join(', ') ?? '';
  $<HTMLInputElement>('f-fav').checked = p?.favorite ?? false;
  $('f-error').classList.add('hidden');
  updateEditorMeta(); panel.classList.remove('hidden');
  panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  $<HTMLInputElement>('f-title').focus();
}
function closeEditor() {
  if (dirty && !confirm('Discard unsaved changes?')) return;
  dirty = false; editingId = null; panel.classList.add('hidden');
}
function updateEditorMeta() {
  const t = $<HTMLTextAreaElement>('f-text').value;
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  $('f-count').textContent = `${t.length} characters · ${words} words · ~${Math.ceil(t.length / 4)} tokens (estimate)`;
  const vars = extractVariables(t);
  $('f-vars').replaceChildren(...vars.map(v => el('span', 'chip', `{${v}}`)));
  $('dirty').classList.toggle('hidden', !dirty);
}
for (const id of ['f-title', 'f-text', 'f-desc', 'f-category', 'f-tags', 'f-fav'])
  $(id).addEventListener('input', () => { dirty = true; updateEditorMeta(); });
$('editor-form').addEventListener('submit', e => {
  e.preventDefault();
  const title = $<HTMLInputElement>('f-title').value.trim();
  const text = $<HTMLTextAreaElement>('f-text').value;
  const err = $('f-error');
  if (!title || !text.trim()) {
    err.textContent = 'Title and prompt text are required.';
    err.classList.remove('hidden'); return;
  }
  err.classList.add('hidden');
  const base = items.find(x => x.id === editingId);
  const p = newPrompt({ ...base, id: editingId ?? crypto.randomUUID(), title, text,
    description: $<HTMLInputElement>('f-desc').value.trim(),
    category: $<HTMLInputElement>('f-category').value.trim() || 'General',
    tags: parseTags($<HTMLInputElement>('f-tags').value),
    favorite: $<HTMLInputElement>('f-fav').checked });
  dirty = false; selectedId = p.id;
  void save(p).then(() => openEditor(p));
});
$('editor-close').addEventListener('click', closeEditor);
$('editor-copy').addEventListener('click', () => {
  const p = items.find(x => x.id === editingId);
  if (p) void copyPrompt(p); else toast('Save the prompt first, then copy');
});
$('editor-duplicate').addEventListener('click', () => {
  const p = items.find(x => x.id === editingId); if (!p) return;
  const copy = newPrompt({ ...p, id: crypto.randomUUID(), title: p.title + ' (copy)',
    createdAt: Date.now(), updatedAt: Date.now(), lastUsedAt: 0, useCount: 0 });
  void save(copy).then(() => openEditor(copy));
});
$('editor-delete').addEventListener('click', () => {
  const p = items.find(x => x.id === editingId); if (p) void remove(p);
});
panel.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter')
    ($('editor-form') as HTMLFormElement).requestSubmit();
});
window.addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });

/* Command palette */
function renderPalette() {
  paletteRows = fuzzySearch(sortPrompts(items, 'lastUsed'), paletteInput.value).slice(0, 30);
  paletteIdx = Math.min(paletteIdx, Math.max(0, paletteRows.length - 1));
  paletteList.replaceChildren(...paletteRows.map((p, i) => {
    const li = el('li', 'flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 ' +
      (i === paletteIdx ? 'bg-accent-soft' : ''));
    li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === paletteIdx));
    li.append(el('span', 'min-w-0 flex-1 truncate font-medium', p.title),
      el('span', 'chip', p.category), el('span', 'text-xs text-muted', 'Enter ↵ copy'));
    li.addEventListener('click', () => { palette.close(); void copyPrompt(p); });
    li.addEventListener('mousemove', () => { if (paletteIdx !== i) { paletteIdx = i; renderPalette(); } });
    return li;
  }));
  if (!paletteRows.length)
    paletteList.replaceChildren(el('li', 'px-3 py-6 text-center text-sm text-muted', 'No matching prompts'));
}
function openPalette() {
  lastFocus = document.activeElement as HTMLElement;
  paletteInput.value = ''; paletteIdx = 0; renderPalette();
  palette.showModal(); paletteInput.focus();
}
paletteInput.addEventListener('input', () => { paletteIdx = 0; renderPalette(); });
palette.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); paletteIdx = Math.min(paletteIdx + 1, paletteRows.length - 1); renderPalette(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); paletteIdx = Math.max(paletteIdx - 1, 0); renderPalette(); }
  else if (e.key === 'Enter') { e.preventDefault(); const p = paletteRows[paletteIdx];
    if (p) { palette.close(); void copyPrompt(p); } }
});
palette.addEventListener('close', () => lastFocus?.focus());
$('palette-open').addEventListener('click', openPalette);

/* Toolbar / nav / settings */
document.querySelectorAll<HTMLElement>('[data-view]').forEach(b =>
  b.addEventListener('click', () => { view = b.dataset.view as View; render(); }));
$('new').addEventListener('click', () => openEditor());
$('samples').addEventListener('click', async () => {
  for (const s of SAMPLE_PROMPTS) await save(newPrompt(s), false);
  toast('Sample prompts added — edit or delete them anytime');
});
searchEl.addEventListener('input', render);
sortEl.addEventListener('change', () => { localStorage.setItem('ps-sort', sortEl.value); render(); });
$('clear-filters').addEventListener('click', () => { searchEl.value = ''; view = 'all'; render(); });
$('collapse').addEventListener('click', () => {
  const aside = document.querySelector('aside');
  aside?.classList.toggle('lg:hidden');
});
function setTheme(mode: string) {
  if (mode === 'system') localStorage.removeItem('ps-theme');
  else localStorage.setItem('ps-theme', mode);
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}
const toggleTheme = () => setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
$('theme').addEventListener('click', toggleTheme);
$('theme-m').addEventListener('click', toggleTheme);
document.querySelectorAll<HTMLElement>('[data-theme]').forEach(b =>
  b.addEventListener('click', () => setTheme(b.dataset.theme!)));
async function openSettings() {
  lastFocus = document.activeElement as HTMLElement;
  settingsDlg.showModal();
  const info = $('storage-info');
  try {
    const est = await navigator.storage.estimate();
    const persisted = await navigator.storage.persisted();
    const mb = (n?: number) => n === undefined ? '?' : (n / 1048576).toFixed(1) + ' MB';
    info.textContent = `${items.length} prompts · using about ${mb(est.usage)} of ${mb(est.quota)} available · persistent storage ${persisted ? 'granted' : 'not granted'}.`;
  } catch { info.textContent = `${items.length} prompts stored in this browser.`; }
}
$('settings-open').addEventListener('click', () => void openSettings());
$('settings-open-m').addEventListener('click', () => void openSettings());
$('settings-close').addEventListener('click', () => settingsDlg.close());
$('persist').addEventListener('click', async () => {
  const ok = await navigator.storage?.persist?.().catch(() => false);
  toast(ok ? 'Persistent storage granted' : 'Browser did not grant persistent storage');
  void openSettings();
});
$('delete-all').addEventListener('click', async () => {
  if (!confirm('Delete ALL saved prompts from this browser? Export a backup first if unsure.')) return;
  if (!confirm('Are you absolutely sure? This cannot be undone.')) return;
  await store.clear(); items = []; closeEditor(); settingsDlg.close(); render();
  toast('All prompts deleted');
});
$('shortcuts-open').addEventListener('click', () => shortcutsDlg.showModal());
$('shortcuts-close').addEventListener('click', () => shortcutsDlg.close());

/* Import / export */
function doExport() {
  const blob = new Blob([exportLibrary(items)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `prompt-saver-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); URL.revokeObjectURL(a.href); toast('Backup downloaded');
}
$('export').addEventListener('click', doExport);
$('export2').addEventListener('click', doExport);
async function doImport(file: File) {
  try {
    const imported = parseImport(await file.text());
    const replace = items.length > 0 &&
      confirm(`Import ${imported.length} prompts?\nOK = replace current library\nCancel = merge (add to current)`);
    if (replace) { await store.replaceAll(imported); items = imported; }
    else { for (const p of imported) await store.put(p); items = [...items, ...imported]; }
    render(); toast(`Imported ${imported.length} prompts`);
  } catch (err) { toast(err instanceof Error ? err.message : 'Import failed'); }
}
for (const id of ['import', 'import2'])
  $<HTMLInputElement>(id).addEventListener('change', e => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) void doImport(f);
    (e.target as HTMLInputElement).value = '';
  });

/* Global shortcuts (never while typing, except palette/save) */
document.addEventListener('keydown', e => {
  const t = e.target as HTMLElement;
  const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); if (!palette.open) openPalette(); return;
  }
  if (typing || palette.open || varsDlg.open || settingsDlg.open || shortcutsDlg.open) return;
  const rows = visible();
  const idx = rows.findIndex(p => p.id === selectedId);
  const move = (d: number) => {
    const next = rows[Math.min(Math.max(idx + d, 0), rows.length - 1)];
    if (next) { selectedId = next.id; render();
      listEl.querySelector(`[data-id="${next.id}"]`)?.scrollIntoView({ block: 'nearest' });
      (listEl.querySelector(`[data-id="${next.id}"]`) as HTMLElement)?.focus(); }
  };
  if (e.key === '/') { e.preventDefault(); searchEl.focus(); }
  else if (e.key === '?') shortcutsDlg.showModal();
  else if (e.key.toLowerCase() === 'n') openEditor();
  else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 'j') { e.preventDefault(); move(1); }
  else if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'k') { e.preventDefault(); move(-1); }
  else if (e.key.toLowerCase() === 'c' && idx >= 0) void copyPrompt(rows[idx]);
  else if (e.key === 'Escape' && !panel.classList.contains('hidden')) closeEditor();
});

void (async () => {
  try { items = await store.all(); }
  catch { toast('Browser storage unavailable — prompts cannot be saved here'); }
  render();
  if (navigator.storage?.persist) void navigator.storage.persist();
})();
