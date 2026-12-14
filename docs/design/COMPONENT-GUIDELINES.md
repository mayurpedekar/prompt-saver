# Component Guidelines
- Classes in global.css: `.btn` (+`-primary`,`-danger`,`-sm`), `.icon-btn`, `.input`, `.card`, `.chip`, `.kbd`, `.nav-item` (aria-current), `.prompt-row` (aria-selected).
- Buttons: min-height 2.5rem (2.25rem small), visible labels, aria-labels on icon-only controls.
- Dialogs: native `<dialog>` (palette, variables, settings, shortcuts) for focus trapping/Esc; focus restored after palette.
- User content always rendered via textContent (never innerHTML) — XSS-safe by construction.
- Toast: single aria-live status region, brief, non-intrusive.
- New UI must use tokens, not raw slate/brand palette classes.
