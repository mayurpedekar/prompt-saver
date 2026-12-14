# App UX (/app/)
Shell: left sidebar (brand, New Prompt, quick search, All/Favorites/Recently Used with counts, categories with counts + rename/delete, export/import, shortcuts, settings, theme; collapsible on desktop, horizontal collection nav on mobile) + main library + editor panel (split view ≥1280px, stacked below).
- Views filter by collection; search + active-filter chips + clear-filters; sort persisted.
- Prompt rows: title, 2-line preview, category/tag chips, favorite toggle, Copy, relative used/updated time. Click selects + opens editor; Enter copies.
- Editor: labeled fields, category datalist, variable chips detected live, char/word/token estimate, unsaved-changes chip + discard confirm + beforeunload guard, validation error region, Save/Copy/Duplicate/Delete.
- Command palette (Ctrl/Cmd+K): fuzzy subsequence search ranked title-first, arrow navigation, Enter copies (variables dialog if needed), Esc closes, focus restored.
- Shortcuts: / search, N new, J/K/arrows navigate, C/Enter copy, Ctrl/Cmd+Enter save, ? reference, Esc close. Never while typing (except palette/save); platform Cmd/Ctrl labels; no system-wide claims.
- Settings: theme light/dark/system, storage estimate + persistence status/request, export/import, delete-all with double confirm, data-loss/encryption honesty copy.
- Category delete moves prompts to General; rename updates all prompts. Storage schema unchanged from Phase 2 (IndexedDB `prompt-saver/prompts`).
