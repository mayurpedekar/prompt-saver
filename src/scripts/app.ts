import { newPrompt, searchPrompts, fuzzySearch, sortPrompts, extractVariables, fillVariables,
  parseTags, exportLibrary, parseImport, assignQuickSlot, withVersion, isTrashExpired,
  duplicateKeys, SAMPLE_PROMPTS, type PromptItem, type SortKey } from '../lib/prompts';
import { toCsv, parseCsv } from '../lib/csv';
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

type View = 'all' | 'favorites' | 'recent' | 'trash' | `cat:${string}`;
let items: PromptItem[] = [], view: View = 'all', selectedId: string | null = null;
let editingId: string | null = null, dirty = false, pendingCopy: PromptItem | null = null;
let paletteRows: PromptItem[] = [], paletteIdx = 0, lastFocus: HTMLElement | null = null;
const checked = new Set<string>();
let renderLimit = 200;
const shortcutsOn = () => localStorage.getItem('ps-shortcuts') !== 'off';
const active = () => items.filter(p => !p.deletedAt);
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
  if (view === 'trash')
    return sortPrompts(searchPrompts(items.filter(p => p.deletedAt), searchEl.value), 'updated');
  let out = active();
  if (view === 'favorites') out = out.filter(p => p.favorite);
  else if (view === 'recent') out = out.filter(p => p.lastUsedAt > 0);
  else if (view.startsWith('cat:')) out = out.filter(p => p.category === view.slice(4));
  out = searchPrompts(out, searchEl.value);
  const sorted = sortPrompts(out, view === 'recent' ? 'lastUsed' : sortEl.value as SortKey);
  return [...sorted.filter(p => p.pinned), ...sorted.filter(p => !p.pinned)];
}
function heading(): string {
  return view === 'all' ? 'All Prompts' : view === 'favorites' ? 'Favorites'
    : view === 'recent' ? 'Recently Used' : view === 'trash' ? 'Trash' : view.slice(4);
}
function render() {
  headingEl.textContent = heading();
  $('count-all').textContent = String(active().length);
  $('count-trash').textContent = String(items.filter(p => p.deletedAt).length);
  $('count-fav').textContent = String(active().filter(p => p.favorite).length);
  document.querySelectorAll<HTMLElement>('[data-view]').forEach(b =>
    b.setAttribute('aria-current', String(b.dataset.view === view)));
  const cats = [...new Set(active().map(p => p.category))].sort();
  const catBox = $('categories');
  catBox.replaceChildren(...cats.map(c => {
    const row = el('div', 'group flex items-center');
    const b = el('button', 'nav-item flex-1', c) as HTMLButtonElement; b.type = 'button';
    b.setAttribute('aria-current', String(view === `cat:${c}`));
    const cnt = el('span', 'ml-auto text-xs text-muted', String(active().filter(p => p.category === c).length));
    b.append(cnt); b.addEventListener('click', () => { view = `cat:${c}`; render(); });
    const ren = el('button', 'icon-btn !h-7 !w-7 text-xs', '✎') as HTMLButtonElement;
    ren.type = 'button'; ren.setAttribute('aria-label', `Rename or delete category ${c}`);
    ren.addEventListener('click', () => void manageCategory(c));
    row.append(b, ren); return row;
  }));
  $<HTMLDataListElement>('cat-list').replaceChildren(...cats.map(c => new Option(c)));
  const rows = visible();
  countEl.textContent = `${rows.length} of ${active().length} prompts`;
  renderQuickSlots(); renderBulk(rows);
  emptyEl.classList.toggle('hidden', active().length > 0 || view === 'trash');
  noResEl.classList.toggle('hidden', !(active().length > 0 && rows.length === 0 && view !== 'trash'));
  const chips: HTMLElement[] = [];
  if (searchEl.value) chips.push(chip(`Search: ${searchEl.value}`, () => { searchEl.value = ''; render(); }));
  if (view !== 'all') chips.push(chip(heading(), () => { view = 'all'; render(); }));
  filtersEl.replaceChildren(...chips);
  $('clear-filters').classList.toggle('hidden', chips.length === 0);
  const shown = rows.slice(0, renderLimit);
  listEl.replaceChildren(...shown.map(row));
  if (rows.length > shown.length) {
    const more = el('button', 'btn w-full', `Show more (${rows.length - shown.length} remaining)`) as HTMLButtonElement;
    more.type = 'button';
    more.addEventListener('click', () => { renderLimit += 200; render(); });
    const li = el('li', ''); li.append(more); listEl.append(li);
  }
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
  const check = el('input', 'h-4 w-4 shrink-0') as HTMLInputElement;
  check.type = 'checkbox'; check.checked = checked.has(p.id);
  check.setAttribute('aria-label', `Select ${p.title} for bulk actions`);
  check.addEventListener('click', e => e.stopPropagation());
  check.addEventListener('change', () => {
    if (check.checked) checked.add(p.id); else checked.delete(p.id); render();
  });
  head.append(check, el('h2', 'min-w-0 flex-1 truncate font-semibold',
    (p.pinned ? '📌 ' : '') + p.title));
  if (p.quickSlot) head.append(el('span', 'kbd shrink-0', `Alt+${p.quickSlot}`));
  const fav = el('button', 'icon-btn shrink-0 ' + (p.favorite ? 'text-amber-500' : 'text-muted'),
    p.favorite ? '★' : '☆') as HTMLButtonElement;
  fav.type = 'button'; fav.setAttribute('aria-label', p.favorite ? 'Remove from favorites' : 'Add to favorites');
  fav.addEventListener('click', e => { e.stopPropagation(); void save({ ...p, favorite: !p.favorite }, false); });
  if (p.deletedAt) {
    const restore = el('button', 'btn btn-sm shrink-0', 'Restore') as HTMLButtonElement;
    restore.type = 'button';
    restore.addEventListener('click', e => { e.stopPropagation();
      void save({ ...p, deletedAt: 0 }, false).then(() => toast('Restored')); });
    const purge = el('button', 'btn btn-danger btn-sm shrink-0', 'Delete forever') as HTMLButtonElement;
    purge.type = 'button';
    purge.addEventListener('click', e => { e.stopPropagation(); void purgePrompt(p); });
    head.append(restore, purge);
  } else {
    const copy = el('button', 'btn btn-primary btn-sm shrink-0', 'Copy') as HTMLButtonElement;
    copy.type = 'button';
    copy.addEventListener('click', e => { e.stopPropagation(); void copyPrompt(p); });
    head.append(fav, copy);
  }
  card.append(head, el('p', 'clamp-2 mt-1 whitespace-pre-wrap text-sm text-ink-2', p.text));
  const meta = el('div', 'mt-2.5 flex flex-wrap items-center gap-1.5');
  meta.append(el('span', 'chip', p.category),
    ...p.tags.slice(0, 4).map(t => el('span', 'chip', '#' + t)));
  const when = p.lastUsedAt ? `used ${relTime(p.lastUsedAt)}` : `updated ${relTime(p.updatedAt)}`;
  meta.append(el('span', 'ml-auto text-xs text-muted', when));
  card.append(meta);
  card.addEventListener('click', () => { if (!p.deletedAt) select(p, true); });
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
  if (!confirm(`Move "${p.title}" to Trash? You can restore it within 30 days.`)) return;
  await save({ ...p, deletedAt: Date.now(), quickSlot: 0 }, false);
  checked.delete(p.id);
  if (selectedId === p.id) closeEditor();
  render(); toast('Moved to Trash');
}
async function purgePrompt(p: PromptItem) {
  if (!confirm(`Permanently delete "${p.title}"? This cannot be undone.`)) return;
  await store.remove(p.id); items = items.filter(x => x.id !== p.id);
  checked.delete(p.id); render(); toast('Permanently deleted');
}
function renderQuickSlots() {
  $('quick-slots').replaceChildren(...[1,2,3,4,5,6,7,8,9].map(n => {
    const p = active().find(x => x.quickSlot === n);
    const b = el('button', 'btn btn-sm min-w-0 truncate ' + (p ? '' : 'opacity-50'),
      p ? `${n}. ${p.title}` : `${n}. —`) as HTMLButtonElement;
    b.type = 'button';
    b.title = p ? `Copy "${p.title}" (Alt+${n})` : `Slot ${n} empty — assign it from a prompt's editor`;
    b.disabled = !p;
    if (p) b.addEventListener('click', () => void copyPrompt(p));
    return b;
  }));
}
function renderBulk(rows: PromptItem[]) {
  const bar = $('bulk-bar');
  bar.classList.toggle('hidden', checked.size === 0 || view === 'trash');
  bar.classList.toggle('flex', checked.size > 0 && view !== 'trash');
  $('bulk-count').textContent = `${checked.size} selected`;
  const tb = $('trash-bar');
  tb.classList.toggle('hidden', view !== 'trash');
  tb.classList.toggle('flex', view === 'trash');
  ($('bulk-visible') as HTMLButtonElement).textContent =
    `Select all ${rows.length} visible (not whole library)`;
}
async function bulkUpdate(fn: (p: PromptItem) => PromptItem, msg: string) {
  const targets = items.filter(p => checked.has(p.id) && !p.deletedAt).map(fn);
  if (!targets.length) return;
  try {
    await store.putMany(targets);
    for (const u of targets) items[items.findIndex(x => x.id === u.id)] = u;
    render(); toast(msg);
  } catch { toast('Bulk update failed — nothing was changed'); }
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
  const remembered = JSON.parse(localStorage.getItem('ps-var-values') || '{}') as Record<string, string>;
  $<HTMLInputElement>('vars-remember').checked = localStorage.getItem('ps-var-remember') === '1';
  $('vars-fields').replaceChildren(...vars.map(v => {
    const label = el('label', 'block text-sm font-medium', `{${v}}`);
    const input = el('textarea', 'input mt-1') as HTMLTextAreaElement;
    input.name = v; input.rows = 2;
    input.value = $<HTMLInputElement>('vars-remember').checked ? (remembered[v] ?? '') : '';
    input.addEventListener('input', updateVarsPreview);
    label.append(input); return label;
  }));
  updateVarsPreview();
  lastFocus = document.activeElement as HTMLElement;
  varsDlg.showModal(); $('vars-fields').querySelector('textarea')?.focus();
}
function varValues(): Record<string, string> {
  const values: Record<string, string> = {};
  $('vars-fields').querySelectorAll('textarea').forEach(i => (values[i.name] = i.value));
  return values;
}
function updateVarsPreview() {
  if (!pendingCopy) return;
  $<HTMLTextAreaElement>('vars-preview').value = fillVariables(pendingCopy.text, varValues());
}
$('vars-form').addEventListener('submit', e => {
  e.preventDefault(); if (!pendingCopy) return;
  const remember = $<HTMLInputElement>('vars-remember').checked;
  localStorage.setItem('ps-var-remember', remember ? '1' : '0');
  if (remember) localStorage.setItem('ps-var-values', JSON.stringify(varValues()));
  else localStorage.removeItem('ps-var-values');
  varsDlg.close(); void doCopy(pendingCopy, fillVariables(pendingCopy.text, varValues()));
});
$('vars-original').addEventListener('click', () => {
  if (!pendingCopy) return;
  varsDlg.close(); void doCopy(pendingCopy, pendingCopy.text);
});
$('vars-reset').addEventListener('click', () => {
  $('vars-fields').querySelectorAll('textarea').forEach(i => (i.value = ''));
  updateVarsPreview();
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
  $<HTMLInputElement>('f-pin').checked = p?.pinned ?? false;
  $<HTMLSelectElement>('f-slot').value = String(p?.quickSlot ?? 0);
  renderVersions(p);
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
for (const id of ['f-title', 'f-text', 'f-desc', 'f-category', 'f-tags', 'f-fav', 'f-pin', 'f-slot'])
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
  let p = newPrompt({ ...base, id: editingId ?? crypto.randomUUID(), title, text,
    description: $<HTMLInputElement>('f-desc').value.trim(),
    category: $<HTMLInputElement>('f-category').value.trim() || 'General',
    tags: parseTags($<HTMLInputElement>('f-tags').value),
    favorite: $<HTMLInputElement>('f-fav').checked,
    pinned: $<HTMLInputElement>('f-pin').checked,
    quickSlot: Number($<HTMLSelectElement>('f-slot').value) });
  if (base) p = withVersion(base, p);
  dirty = false; selectedId = p.id;
  void (async () => {
    const slot = p.quickSlot;
    const others = items.filter(x => x.id !== p.id);
    const cleared = assignQuickSlot(others, '__none__', slot)
      .filter(x => x.id !== '__none__');
    if (cleared.length) toast(`Quick slot Alt+${slot} reassigned`);
    await store.putMany([p, ...cleared]);
    for (const c of cleared) items[items.findIndex(x => x.id === c.id)] = c;
    const i = items.findIndex(x => x.id === p.id);
    if (i >= 0) items[i] = p; else items.push(p);
    toast('Saved'); render(); openEditor(p);
  })();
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
function renderVersions(p?: PromptItem) {
  const box = $('versions');
  const versions = p?.versions ?? [];
  box.classList.toggle('hidden', versions.length === 0);
  $('versions-list').replaceChildren(...versions.map((v, i) => {
    const li = el('li', 'card flex items-center gap-2 p-2');
    li.append(el('span', 'min-w-0 flex-1 truncate',
      `${new Date(v.savedAt).toLocaleString()} — ${v.title}`));
    const preview = el('button', 'btn btn-sm', 'Preview') as HTMLButtonElement;
    preview.type = 'button';
    preview.addEventListener('click', () => alert(v.text.slice(0, 2000)));
    const restore = el('button', 'btn btn-sm', 'Restore') as HTMLButtonElement;
    restore.type = 'button';
    restore.addEventListener('click', () => {
      if (!p || !confirm('Restore this version? Your current version is kept in history first.')) return;
      const restored = withVersion(p, { ...p, title: v.title, text: v.text, description: v.description });
      void save(restored).then(() => openEditor(restored));
    });
    li.append(preview, restore); void i; return li;
  }));
}
$('versions-clear').addEventListener('click', () => {
  const p = items.find(x => x.id === editingId); if (!p) return;
  if (!confirm('Clear all version history for this prompt?')) return;
  void save({ ...p, versions: [] }).then(() => openEditor(items.find(x => x.id === p.id)));
});
panel.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter')
    ($('editor-form') as HTMLFormElement).requestSubmit();
});
window.addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });

/* Command palette */
function renderPalette() {
  const pool = active();
  if (!paletteInput.value.trim()) {
    const seen = new Set<string>(); const ordered: PromptItem[] = [];
    const push = (list: PromptItem[]) => list.forEach(p => {
      if (!seen.has(p.id)) { seen.add(p.id); ordered.push(p); } });
    push(pool.filter(p => p.quickSlot).sort((a, b) => a.quickSlot - b.quickSlot));
    push(pool.filter(p => p.pinned));
    push(sortPrompts(pool.filter(p => p.lastUsedAt), 'lastUsed').slice(0, 8));
    push(pool.filter(p => p.favorite));
    push(sortPrompts(pool, 'updated').slice(0, 8));
    paletteRows = ordered.slice(0, 30);
  } else {
    paletteRows = fuzzySearch(sortPrompts(pool, 'lastUsed'), paletteInput.value).slice(0, 30);
  }
  paletteIdx = Math.min(paletteIdx, Math.max(0, paletteRows.length - 1));
  paletteList.replaceChildren(...paletteRows.map((p, i) => {
    const li = el('li', 'flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 ' +
      (i === paletteIdx ? 'bg-accent-soft' : ''));
    li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(i === paletteIdx));
    li.append(el('span', 'min-w-0 flex-1 truncate font-medium',
        (p.pinned ? '📌 ' : '') + (p.favorite ? '★ ' : '') + p.title),
      ...(p.quickSlot ? [el('span', 'kbd', String(p.quickSlot))] : []),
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
    if (p) { palette.close();
      if (e.ctrlKey || e.metaKey) select(p, true); else void copyPrompt(p); } }
  else if (/^[1-9]$/.test(e.key) && !paletteInput.value) {
    const p = active().find(x => x.quickSlot === Number(e.key));
    if (p) { e.preventDefault(); palette.close(); void copyPrompt(p); }
  }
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
    info.textContent = `${active().length} prompts (+${items.length - active().length} in Trash) · using about ${mb(est.usage)} of ${mb(est.quota)} available · persistent storage ${persisted ? 'granted' : 'not granted'}.`;
  } catch { info.textContent = `${active().length} prompts stored in this browser.`; }
  $<HTMLInputElement>('set-shortcuts').checked = shortcutsOn();
  updateSnapshotInfo();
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
  await store.clear(); items = []; checked.clear();
  localStorage.removeItem('ps-snapshot'); localStorage.removeItem('ps-snapshot-at');
  localStorage.removeItem('ps-var-values');
  closeEditor(); settingsDlg.close(); render();
  toast('All prompts deleted');
});
$('shortcuts-open').addEventListener('click', () => shortcutsDlg.showModal());
$('shortcuts-close').addEventListener('click', () => shortcutsDlg.close());

/* Import / export */
function doExport() {
  const blob = new Blob([exportLibrary(active())], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `prompt-saver-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); URL.revokeObjectURL(a.href); toast('Backup downloaded');
}
$('export').addEventListener('click', doExport);
$('export2').addEventListener('click', doExport);
async function importPrompts(imported: PromptItem[], errors: string[] = []) {
  const dupCount = duplicateKeys([...active(), ...imported]).size;
  const preview = imported.slice(0, 5).map(p => `• ${p.title}`).join('\n');
  const errNote = errors.length ? `\n${errors.length} invalid row(s) skipped:\n${errors.slice(0, 5).join('\n')}` : '';
  const dupNote = dupCount ? `\n${dupCount} possible duplicate(s) detected.` : '';
  const choice = prompt(
    `Import preview: ${imported.length} prompts\n${preview}${dupNote}${errNote}\n\nType:\n  merge — add to library (skip duplicates)\n  keep — add everything including duplicates\n  replace — replace entire library\n  cancel — abort`, 'merge');
  if (!choice || choice.trim().toLowerCase() === 'cancel') { toast('Import cancelled'); return; }
  const mode = choice.trim().toLowerCase();
  saveSnapshot(false);
  if (mode === 'replace') {
    if (!confirm('Replace the entire library? A local recovery snapshot was saved first.')) return;
    await store.replaceAll(imported); items = imported; checked.clear();
  } else {
    let toAdd = imported;
    if (mode !== 'keep') {
      const existing = new Set(active().map(p => p.title.trim().toLowerCase() + '\n' + p.text.trim()));
      toAdd = imported.filter(p => !existing.has(p.title.trim().toLowerCase() + '\n' + p.text.trim()));
    }
    await store.putMany(toAdd); items = [...items, ...toAdd];
    toast(`Imported ${toAdd.length} prompts${imported.length - toAdd.length ? `, skipped ${imported.length - toAdd.length} duplicates` : ''}`);
    render(); return;
  }
  render(); toast(`Imported ${imported.length} prompts (library replaced)`);
}
async function doImport(file: File) {
  try { await importPrompts(parseImport(await file.text())); }
  catch (err) { toast(err instanceof Error ? err.message : 'Import failed'); }
}
function saveSnapshot(announce = true) {
  try {
    localStorage.setItem('ps-snapshot', exportLibrary(active()));
    localStorage.setItem('ps-snapshot-at', new Date().toISOString());
    if (announce) toast('Local recovery snapshot saved (same browser only)');
  } catch { if (announce) toast('Snapshot failed — library may be too large for local storage'); }
  updateSnapshotInfo();
}
function updateSnapshotInfo() {
  const at = localStorage.getItem('ps-snapshot-at');
  $('snapshot-info').textContent = at
    ? `Last local snapshot: ${new Date(at).toLocaleString()}. It lives in this browser only and does not survive browser data deletion.`
    : 'No local recovery snapshot yet.';
}
for (const id of ['import', 'import2'])
  $<HTMLInputElement>(id).addEventListener('change', e => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) void doImport(f);
    (e.target as HTMLInputElement).value = '';
  });

/* Bulk actions */
$('bulk-visible').addEventListener('click', () => {
  visible().forEach(p => checked.add(p.id)); render();
});
$('bulk-clear').addEventListener('click', () => { checked.clear(); render(); });
$('bulk-category').addEventListener('click', () => {
  const cat = prompt('Move selected prompts to category:'); if (!cat?.trim()) return;
  void bulkUpdate(p => ({ ...p, category: cat.trim() }), `Moved ${checked.size} prompts to ${cat.trim()}`);
});
$('bulk-tags').addEventListener('click', () => {
  const input = prompt('Tags to add (comma separated). Prefix with - to remove, e.g. "seo, -draft":');
  if (!input) return;
  const add = parseTags(input.split(',').filter(s => !s.trim().startsWith('-')).join(','));
  const removeTags = parseTags(input.split(',').filter(s => s.trim().startsWith('-'))
    .map(s => s.trim().slice(1)).join(','));
  void bulkUpdate(p => ({ ...p, tags: [...new Set([...p.tags, ...add])]
    .filter(tg => !removeTags.includes(tg)) }), `Tags updated on ${checked.size} prompts`);
});
$('bulk-fav').addEventListener('click', () =>
  void bulkUpdate(p => ({ ...p, favorite: true }), `${checked.size} prompts favorited`));
$('bulk-export').addEventListener('click', () => {
  const selected = active().filter(p => checked.has(p.id));
  const blob = new Blob([exportLibrary(selected)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `prompt-saver-selected-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); URL.revokeObjectURL(a.href); toast(`Exported ${selected.length} prompts`);
});
$('bulk-delete').addEventListener('click', () => {
  if (!confirm(`Move ${checked.size} selected prompts to Trash?`)) return;
  void bulkUpdate(p => ({ ...p, deletedAt: Date.now(), quickSlot: 0 }),
    `${checked.size} prompts moved to Trash`).then(() => checked.clear());
});
$('trash-empty').addEventListener('click', async () => {
  const trash = items.filter(p => p.deletedAt);
  if (!trash.length || !confirm(`Permanently delete all ${trash.length} prompts in Trash?`)) return;
  for (const p of trash) await store.remove(p.id);
  items = items.filter(p => !p.deletedAt); render(); toast('Trash emptied');
});
/* CSV + snapshot + settings */
function download(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}
$('csv-export').addEventListener('click', () => {
  download(`prompt-saver-${new Date().toISOString().slice(0, 10)}.csv`,
    toCsv(active()), 'text/csv;charset=utf-8');
  toast('CSV exported (formula-like cells prefixed for spreadsheet safety)');
});
$<HTMLInputElement>('csv-import').addEventListener('change', async e => {
  const f = (e.target as HTMLInputElement).files?.[0];
  (e.target as HTMLInputElement).value = '';
  if (!f) return;
  try { const r = parseCsv(await f.text()); await importPrompts(r.prompts, r.errors); }
  catch (err) { toast(err instanceof Error ? err.message : 'CSV import failed'); }
});
$('snapshot').addEventListener('click', () => saveSnapshot());
$('snapshot-restore').addEventListener('click', async () => {
  const snap = localStorage.getItem('ps-snapshot');
  if (!snap) { toast('No local snapshot saved yet'); return; }
  if (!confirm('Restore the local snapshot? This replaces the current library.')) return;
  try {
    const restored = parseImport(snap);
    await store.replaceAll(restored); items = restored; checked.clear();
    render(); toast(`Restored ${restored.length} prompts from snapshot`);
  } catch { toast('Snapshot is invalid and cannot be restored'); }
});
$('set-shortcuts').addEventListener('change', e => {
  localStorage.setItem('ps-shortcuts',
    (e.target as HTMLInputElement).checked ? 'on' : 'off');
  toast((e.target as HTMLInputElement).checked ? 'Shortcuts enabled' : 'Shortcuts disabled');
});
/* Global shortcuts (never while typing, except palette/save) */
document.addEventListener('keydown', e => {
  const t = e.target as HTMLElement;
  const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
  if (!shortcutsOn()) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); if (!palette.open) openPalette(); return;
  }
  if (e.altKey && /^[1-9]$/.test(e.key) && !typing) {
    const p = active().find(x => x.quickSlot === Number(e.key));
    if (p) { e.preventDefault(); void copyPrompt(p); }
    return;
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
  const expired = items.filter(p => isTrashExpired(p));
  for (const p of expired) await store.remove(p.id);
  if (expired.length) {
    items = items.filter(p => !isTrashExpired(p));
    toast(`${expired.length} expired Trash prompt(s) permanently removed`);
  }
  render();
  // Save-to-library: public pages pass only a template ID; validate against
  // the trusted catalog, preview, and require explicit confirmation.
  const tplId = new URLSearchParams(location.search).get('template');
  if (tplId) {
    history.replaceState(null, '', location.pathname);
    const { findCatalogTemplate } = await import('../lib/templates/catalog');
    const tpl = findCatalogTemplate(tplId);
    if (!tpl) toast('That template link is not valid');
    else if (active().some(x => x.title === tpl.title && x.text === tpl.prompt))
      toast(`"${tpl.title}" is already in your library`);
    else if (confirm(`Save "${tpl.title}" to your private library?\n\n${tpl.description}`)) {
      const saved = newPrompt({ title: tpl.title, text: tpl.prompt,
        description: tpl.description, category: tpl.category, tags: tpl.tags });
      await save(saved, false); toast(`Saved "${tpl.title}" to your library`);
      select(saved, true);
    }
  }
  if (navigator.storage?.persist) void navigator.storage.persist();
  const offlineEl = $('offline');
  const syncOffline = () => offlineEl.classList.toggle('hidden', navigator.onLine);
  window.addEventListener('online', syncOffline);
  window.addEventListener('offline', syncOffline);
  syncOffline();
  if ('serviceWorker' in navigator) {
    try { await navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }); }
    catch { /* offline support unavailable; app still works online */ }
  }
})();
