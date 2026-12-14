# MVP Features — Prompt Saver
> Research date: 2026-12-14. Labels: **Verified fact** (official source cited), **Recommendation**, **Assumption** (unverified), **Pending decision** (user).

**Verified facts:** Clipboard `writeText()` requires a secure context (HTTPS) and transient user activation (a click/keypress) in Firefox/Safari; Chromium also accepts the `clipboard-write` permission (MDN). localStorage is capped ~5 MiB/origin; IndexedDB shares a much larger origin quota (MDN, see PRIVACY-ARCHITECTURE.md).

## Core prompt management
| Feature | Class | Reason |
|---|---|---|
| Create prompt (title + full text) | P0 | Core value |
| Optional description | P0 | Cheap, aids search/recognition |
| Edit / delete (with confirm or undo) | P0 | Basic trust; undo preferred over modal friction |
| Duplicate | P0 | Variant workflow, trivial to implement |
| Search (title, text, description, tags) | P0 | The retrieval promise; client-side substring/fuzzy |
| Categories (single-level) | P0 | Primary organization; keep flat at MVP |
| Tags (multi) | P0 | Cross-cutting organization power users expect |
| Favorites | P0 | Fast lane; one boolean + filter |
| Sort by name / created / updated / last-used | P0 | Expected; last-used is the useful default (**recommendation**) |
| Recently used / recently copied | P0 | Copy-centric product; derive from lastUsedAt |
| One-click copy + success feedback (toast + button state, aria-live) | P0 | The product. Handle NotAllowedError with fallback (select text / manual copy instructions) |
| Empty states + sample prompts (clearly deletable) | P0 | First-run comprehension without account |
| Character/word count | P1 | Useful, trivial; show in editor |
| Estimated token count | P1 | Label as estimate (~chars/4 heuristic, model-dependent); never claim exactness |
| Prompt preview (rendered/plain toggle) | P1 | Plain text is source of truth; preview secondary |
| Usage counters | P1 | Sort/analytics-lite locally; never transmit |
| Markdown support (rendering) | P2 | Prompts are plain text for pasting; rendering adds XSS surface — if added, sanitize strictly |
| Collections (multi-prompt sets) | P2 | Categories+tags cover MVP |
| Folders (nested) | P2 | Complexity vs flat categories; revisit with user data |
| Drag-and-drop sorting | P2 | Nice, accessibility-expensive; manual sort orders first |
| Light/dark theme | P1 | Expected by power users; respect prefers-color-scheme, persist choice. (P0 if trivial via tokens — **recommendation:** ship system+toggle at MVP if cost is low) |

## Keyboard functionality
**Recommendation** (in-page only; all must not fire while typing in inputs except Esc/Cmd+Enter):
| Action | Shortcut | Conflict analysis |
|---|---|---|
| New prompt | `N` (when not typing) or `Ctrl/Cmd+K` palette → New | `Ctrl/Cmd+N` is browser new-window — cannot reliably intercept; never use |
| Search / command palette | `Ctrl/Cmd+K` | Widely adopted app convention; some browser UI uses it (Firefox search bar historically) — preventDefault in-page works when page focused |
| Focus search box | `/` (when not typing) | Common convention; safe |
| Navigate list | `↑`/`↓` or `J`/`K` | Only when list focused/not typing |
| Copy selected | `Enter` on focused card, or `C` (not typing) | `Ctrl/Cmd+C` must remain native copy of selection — do not hijack |
| Save edit | `Ctrl/Cmd+Enter` | Safe, conventional |
| Close dialog | `Esc` | Universal; also return focus to trigger |
| Shortcuts help | `?` (Shift+/) | Conventional |
- Windows/macOS: use `Ctrl` on Windows/Linux, `Cmd` on macOS (detect platform for labels; accept both in handlers).
- Mobile: no physical keyboard assumed — every shortcut action needs a visible touch equivalent; shortcuts are enhancement only.
- **Hard rule:** the website must not claim system-wide/global shortcuts or pasting into other sites/apps. That requires a browser extension or desktop app (future, P2/P3). Copy-to-clipboard is the honest boundary.

## Storage & backup
| Feature | Class | Reason |
|---|---|---|
| IndexedDB primary store | P0 | See PRIVACY-ARCHITECTURE.md |
| localStorage for tiny prefs only (theme, sort) | P0 | Synchronous, small |
| JSON export (full library, versioned schema) | P0 | Backup promise of local-first; user-controlled |
| JSON import with validation + merge/replace choice | P0 | Restore + device migration; validate schema, size caps, strip unknown fields |
| Backup reminder (e.g., after N prompts / periodic, dismissible) | P1 | Mitigates local-data-loss risk |
| CSV export | P2 | Lossy for multiline prompts; offer only if demanded |
| CSV import | P3 | Parsing ambiguity, low demand expected |
| Cloud sync | P2 | Needs accounts/backend/privacy rethink; explicitly out of MVP |
| Storage usage display (navigator.storage.estimate) | P1 | Transparency; estimates are approximate (MDN) |

## Prompt productivity enhancements
| Feature | Class | Reason |
|---|---|---|
| Variables `{topic}` with fill-before-copy dialog | P1 (P0 candidate) | Strong differentiator for SEO/marketing/dev templates; copy filled or raw. **Recommendation:** P1 immediately after core, or P0 if schedule allows — it is the feature that makes templates reusable |
| Reusable templates (saved prompts flagged as templates) | P1 | Same object + variables; no separate system |
| Public template library (site content) | P1 content, not app | SEO/AdSense asset; curated, original only |
| Share prompt via URL | P3 | Conflicts with privacy (prompt in URL); only with explicit warning if ever |
| AI prompt improvement/generation | P3 | Needs paid API, breaks privacy/no-backend promise |
| Browser extension | P2 | Unlocks global shortcut/paste; separate product surface + store review |
| Accounts/teams/sharing | P2/P3 | Breaks no-login positioning; revisit only with demand evidence |

## Pending decisions
- Variables in MVP (P0) vs fast-follow (P1). **Recommendation:** fast-follow unless launch positioning leads with templates.
