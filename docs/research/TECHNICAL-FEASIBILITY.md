# Technical Feasibility — Prompt Saver
> Research date: 2026-12-14. Labels: **Verified fact** (official source cited), **Recommendation**, **Assumption** (unverified), **Pending decision** (user).

**Verified facts:** Astro ships zero JS by default and hydrates only marked islands; Preact is a ~3 kB React-API alternative (Astro docs). React+ReactDOM client runtime is roughly an order of magnitude larger than Preact (third-party measurements ~44 kB vs ~8 kB brotli framework JS — directional, not a guarantee for this build). Clipboard write needs HTTPS + user activation (MDN). Service workers/manifest enable offline + installability; Chrome install criteria require HTTPS + manifest (name, 192/512 icons, start_url, display) — a service worker is not required for install but is required for offline (MDN/web.dev).

## Options comparison
| Criterion | A. Astro + vanilla TypeScript | B. Astro + Preact islands | C. Astro + React islands |
|---|---|---|---|
| JS bundle | Smallest: only app code | +~3–8 kB runtime | +~40 kB+ runtime |
| Complexity | Manual DOM rendering/state; fine for list+CRUD+dialogs | Component model, hooks; familiar | Same as Preact, heavier |
| State management | Small custom store (pub/sub) + IndexedDB layer | Hooks/signals; tidy | Hooks; most libraries available |
| Accessibility | Full control; must hand-build focus traps etc. | Same responsibility; component reuse helps | Richest a11y component ecosystem |
| Maintainability | No framework churn; more bespoke code as UI grows | Good balance | Best hiring/ecosystem, overkill here |
| Performance | Best (no hydration cost) | Near-best | Hydration cost on /app/ |
| Testing | Unit-test pure logic (store, search, import/export); DOM tests manual/jsdom | Component tests easy | Component tests easiest |
| Scalability | Fine to thousands of prompts (virtualize list only if needed) | Fine | Fine |

## Recommendation
**Option A for MVP** — Astro static + vanilla TypeScript with a clean architecture: pure logic modules (`src/lib/`: store, search, variables, import/export, validation) unit-tested independently; thin DOM rendering layer; semantic HTML + Tailwind v4. The app is a list, editor dialog, search and copy — well within vanilla scope, keeps /app/ fast and dependency-light, matches AGENTS.md minimal-JS rule.
**Escape hatch:** if UI complexity grows (drag-drop, rich editor, complex filtering), adopt **Preact islands (B)** for /app/ only — public pages stay zero-JS. React (C) only if a specific library genuinely requires it; no current requirement does.

## PWA / offline (recommendation: P1)
- Feasible and valuable: manifest (start_url `/app/`, standalone), service worker precaching app shell → workspace works offline (data is already local).
- Cache only static shell/assets; never cache or transmit prompt data (it never leaves IndexedDB).
- Update strategy must avoid stale-shell bugs (versioned caches, skip-waiting with user prompt).
- Install prompt: offer after repeat use, never on first visit.

## Backend & infrastructure
- **Backend required: none for MVP.** No accounts, database, Workers, or paid APIs. Static Astro on Cloudflare Pages (Git integration, preview deploys).
- **Verified fact (Cloudflare published limits, via secondary summaries 2026-12-14 — recheck official limits page before launch):** static asset requests free/unlimited on Pages; free plan ~500 builds/month, 20,000 files/site, 25 MiB/file. Prompt Saver fits comfortably.
- **Estimated infra cost:** $0/month hosting on free plan + domain renewal only (**assumption** until domain chosen). GA4/Search Console/Cloudflare Web Analytics free tiers.
- Future costs only if cloud sync/extension/backend is approved in a later phase.

## Testing requirements (recommendation)
Unit tests: storage CRUD + migration, search ranking, variable parsing, import validation (malformed/oversized/hostile files), export round-trip. Manual/browser checks: clipboard success/failure paths, keyboard shortcuts + focus management, mobile layout, offline reload, data-loss warning copy.

## Pending decisions
- PWA in MVP or fast-follow (**recommendation:** fast-follow P1). IndexedDB wrapper: hand-rolled vs tiny library (e.g. idb) — decide at build; hand-rolled keeps zero deps.
