# Design System (Phase 3, 2026-12-14)
Original productivity-SaaS direction (usability principles of Raycast/Linear/Notion-class tools; no copied branding/layouts). Provisional brand in `src/lib/brand.ts` + `src/components/Logo.astro` (bookmark-with-lines mark, SVG favicon) — replace after domain/trademark decision.
- Tokens: Tailwind v4 CSS-first in `src/styles/global.css`; semantic vars (--bg, --surface, --surface-2, --ink, --ink-2, --muted, --line, --accent/-hover/-soft, --success, --warning, --error) mapped via `@theme inline`; light + dark values, system preference default, persisted `ps-theme` (light/dark/system in Settings).
- Type: system sans stack (zero font download), tracking-tight headings. Radius: cards .75rem, controls .55rem. Shadows: dialogs only. No gradients/glassmorphism/heavy animation; reduced-motion respected.
- Icons: minimal inline SVG/text glyphs (★ ☆ ✎ × ‹), no icon library bundle. Lucide evaluated — inline subset chosen for zero overhead; revisit if icon count grows.
- Contrast: ink/muted/accent pairs chosen for WCAG AA on both themes; focus-visible 2px accent outline everywhere.
