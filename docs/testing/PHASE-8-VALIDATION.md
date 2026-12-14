# Phase 8 Validation (2026-12-14)
- Build 84 pages preserved; sitemap 81 URLs (no /app/, /contact/, 404); RSS 20 items; robots/llms generated.
- PUBLIC_SITE_URL=https://example.com test build: absolute canonical, sitemap loc, robots Sitemap line, RSS links all correct; clean rebuild without it emits no fake domain.
- Tests 29/29 (4 new SEO-infra tests). Astro check 0 errors. 0 broken links, 0 duplicate titles, 77 JSON-LD parse, noindex exactly on /app/ + /contact/.
- Browser verification pending.
