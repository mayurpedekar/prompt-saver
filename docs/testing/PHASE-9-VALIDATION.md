# Phase 9 Validation (2026-12-14)
- Indexing: production build (DEPLOYMENT_ENV=production + PUBLIC_ENABLE_INDEXING=true + https site) → indexable home, crawlable robots, app-origin template CTA. Preview build → robots Disallow: /, noindex meta. Default build noindex.
- build:public → dist-public (82 index.html, no /app/), build:app → dist-app (2 index.html: root + /app/, no public pages). Zero ad/analytics strings in either output.
- Tests 33/33 incl. malicious import payloads, prototype pollution, oversized rejection, indexing/robots/build-target guards. Astro check 0 errors. Combined build 84 pages.
- npm audit blocked by registry policy; browser CSP/offline verification pending; remote public/robots.txt still present (owner deletion needed, build guard fails if it reappears locally).
