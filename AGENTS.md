# AGENTS.md — Prompt Saver

Primary persistent instruction file. Read this first each session, then `docs/PROJECT-TRACKER.md`. Load only skills relevant to the current task.

## Project objectives
Prompt Saver: a free, privacy-friendly, local-first web app to save, organize, search and quickly copy AI prompts (ChatGPT, Claude, Gemini, Perplexity, Copilot and others; provider-independent). Target: United States, English (US). Monetization: Google AdSense on public content; private workspace stays ad-free unless a later phase decides otherwise. Domain not yet purchased/finalized — no permanent canonical URL until confirmed. This project is fully independent: never modify, reuse or deploy any other existing website/repository (omrsheet.in, tinydoodlepages.com, aibusinesstool.com, etc.).

## Approved stack
- Astro.js (latest compatible stable), static output by default; TypeScript strict mode.
- Tailwind CSS v4, CSS-first config, `@tailwindcss/vite`, design tokens via `@theme`.
- GitHub = source of truth. Cloudflare Pages = hosting/deployment (Git integration, preview deploys).
- Cloudflare Workers/D1/KV/R2 only when a requirement genuinely needs backend/storage.
- Google Search Console, GA4, Cloudflare Web Analytics (configure in their phases).
- Native Astro components + TypeScript first; React/other frameworks only if a tool truly requires it.

## Documentation index (official first; third-party skills never override official docs)
| Task | Read |
|---|---|
| Any Astro question, version-sensitive | Astro Docs MCP: `python3 scripts/astro_docs_mcp.py "<query>"` (endpoint https://mcp.docs.astro.build/mcp, config `.mcp.json`); fallback https://docs.astro.build |
| Astro build-with-AI guidance | https://docs.astro.build/en/guides/build-with-ai/ |
| Tailwind v4 | https://tailwindcss.com/docs (local snapshot not initialised — licence pending) |
| UI/UX quality | https://vercel.com/design/guidelines + `web-design-guidelines` skill |
| Cloudflare | https://developers.cloudflare.com/ + `cloudflare` / `frameworks-on-cloudflare` skills |
| SEO/AEO/GEO standards | `docs/SEO-STANDARDS.md` |
| Tool standards | `docs/TOOL-DEVELOPMENT-STANDARDS.md` |
| Deployment | `docs/DEPLOYMENT-STANDARDS.md` |
| Skills registry | `docs/SKILLS-REGISTRY.md` |
| Advanced features / shortcuts / DB / PWA | `docs/product/ADVANCED-FEATURES.md`, `docs/product/KEYBOARD-SHORTCUTS.md`, `docs/architecture/DATABASE-SCHEMA.md`, `docs/architecture/PWA-ARCHITECTURE.md` |
| Design system / app UX | `docs/design/DESIGN-SYSTEM.md`, `docs/design/APP-UX.md` (tokens in `src/styles/global.css`; brand in `src/lib/brand.ts`) |

## Skill activation rules (`.agents/skills/<name>/SKILL.md`, read explicitly, only what the task needs)
- Astro component/page/layout: `create-component`, `astro-best-practices`. Integration/adapter: `add-integration`. Collections: `content-collection`. Docs question: `docs-lookup` + MCP helper.
- Styling: `tailwind-4-docs` (official online docs until snapshot licence accepted). UI review: `web-design-guidelines`.
- SEO wiring in Astro: `astro-seo`. Audit: `seo-audit`. AI visibility: `ai-seo`. Schema: `schema`. Pages at scale: `programmatic-seo`. Content plan: `content-strategy`. Competitors: `competitor-profiling`. Structure/internal links: `site-architecture`. Analytics: `analytics`.
- Cloudflare architecture: `cloudflare`; Astro-on-Cloudflare: `frameworks-on-cloudflare`; Wrangler CLI: `wrangler`; performance: `web-perf`.

## Architecture conventions
- `src/pages/` routes, `src/components/` reusable UI, `src/layouts/`, `src/lib/` pure logic (calculations separate from UI), `src/content/` collections, `public/` static assets.
- Private prompt workspace separated from indexable public content; user prompt text never enters URLs, sitemap, analytics, ads or logs.
- Minimal JavaScript; ship JS only for interactivity that needs it. Prefer static generation.

## Code quality
TypeScript strict, no `any` escapes without justification; semantic HTML; accessible labels, focus states, keyboard navigation, reduced-motion; mobile-first responsive; consistent spacing/typography/color tokens; minimal custom CSS; no outdated Tailwind v3 config.

## SEO requirements
See `docs/SEO-STANDARDS.md`. Non-negotiables: unique title/description per page, correct canonicals, sitemap + robots.txt, appropriate JSON-LD only, breadcrumbs, internal linking, no duplicate/thin pages, image optimisation, crawlable static HTML, citation-friendly content. llms.txt optional, never a ranking promise.

## Tool standards
See `docs/TOOL-DEVELOPMENT-STANDARDS.md`. Accurate testable calculations, explicit validation, empty/invalid/extreme handling, clear errors, predictable rounding, client-side processing and privacy by default, no fabricated formulas, no unnecessary external APIs.

## Security
Never commit passwords, API keys or tokens; secrets via Cloudflare environment variables / secure storage only. Validate all input; escape output; security headers; least-privilege tokens. Review third-party skill scripts before running them.

## Testing
Unit tests for every calculation module (normal, edge, invalid, extreme). Type-check + build must pass. Targeted validation per phase; comprehensive audit only in the final phase. Verify live/preview URL after deploy.

## GitHub workflow
Meaningful commits; preserve history; feature branches when appropriate (direct-to-main only if the user directs it for this project); review before merge; `.gitignore` maintained; lockfiles preserved; docs updated with changes; decisions in `docs/DECISION-LOG.md`; clear rollback path; never force-push or delete repos without authorisation.

## Cloudflare deployment
Static Astro output on Cloudflare Pages via GitHub integration; automatic + preview deployments; CDN/HTTPS; secure env vars; efficient caching; correct redirects; security headers; rollback via previous deployment. No paid resources without user approval. Workers only when backend is required.

## Token optimisation
Read AGENTS.md + PROJECT-TRACKER.md first; load only relevant skills/docs sections; never load all skills; do not re-research settled decisions; no repeated full audits; do not regenerate finished files; reuse components/utilities; one phase per execution; update docs only where changed; concise evidence-based reports.

## Definition of done (per phase)
Requested scope complete and verified (build/tests/preview or live check as applicable), docs/tracker updated, no secrets exposed, no unrelated dependencies, honest shortfalls/blockers reported, stop and wait for next instructions.
