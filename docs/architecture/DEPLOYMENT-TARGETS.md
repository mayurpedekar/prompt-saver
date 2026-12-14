# Origin Isolation (Phase 9)
Public site and private app deploy as separate origins (illustrative: example.com vs app.example.com — not committed config) from this one repo.
- `npm run build:public` → dist-public/: all public content, NO /app/ workspace, public _headers (CSP etc.), contact X-Robots-Tag.
- `npm run build:app` → dist-app/: workspace at root + /app/, PWA assets, strict _headers + site-wide X-Robots-Tag noindex, robots disallow-all. No blog/templates/ads pages.
- `npm run build` retained for local combined development; `build:preview` forces noindex.
- Save-to-library: public CTA uses PUBLIC_APP_URL + template ID only; app validates against trusted catalog, confirms, dedupes, strips param. No postMessage, no customized values in URLs.
- Data migration: IndexedDB is origin-specific; existing users export JSON from old origin and import on app origin. No automatic transfer; nothing deleted. Isolate before public onboarding.
- Cloudflare: two Pages projects from same repo, different build commands/output dirs/env vars. Not created in this phase.
