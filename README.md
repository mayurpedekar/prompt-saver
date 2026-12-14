# Prompt Saver

A free, privacy-friendly web application to save, organize, search and quickly copy AI prompts.

- **Status:** Preview deployments live: prompt-saver-web.pages.dev + prompt-saver-app.pages.dev (noindex). Operations: docs/operations/PROJECT-CONTEXT.md. Run `npm install && npm run dev`; test `npm test`; build `npm run build`.
- **Target:** United States, English (US). Domain not yet finalized.
- **Stack:** Astro (static-first) + TypeScript strict + Tailwind CSS v4; GitHub source of truth; Cloudflare Pages hosting.
- **Privacy model:** local-first — prompts stored in the user's browser, no mandatory account, user-controlled backup/restore.
- **Monetization:** Google AdSense on public content pages (planned; not installed).

Start every session with `AGENTS.md`, then `docs/PROJECT-TRACKER.md`. Research lives in `docs/research/`.
Astro docs search: `python3 scripts/astro_docs_mcp.py "<query>"` (official Astro Docs MCP).
Skills are project-local in `.agents/skills/` (see `docs/SKILLS-REGISTRY.md`, lockfile `skills-lock.json`).
