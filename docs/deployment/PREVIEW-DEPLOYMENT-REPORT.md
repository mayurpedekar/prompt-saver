# Preview Deployment Report (2026-12-14)
- Obsolete public/robots.txt deleted via GitHub delete_file (remote b692d27).
- prompt-saver-app: https://prompt-saver-app.pages.dev (build:app → dist-app)
- prompt-saver-web: https://prompt-saver-web.pages.dev (build:public → dist-public, PUBLIC_APP_URL=app origin)
- Preview env: indexing/analytics/adsense/consent all false. Robots disallow-all, noindex meta + X-Robots-Tag on app, CSP/headers verified live via curl.
- Smoke: all public routes 200, 404 correct; app root/manifest/SW/icons 200 (icon generation fixed in build targets, auto-deploy verified); app origin has no /blog/ or /templates/; save links point to app origin with template ID only; zero tracking strings.
- Browser functional verification still pending. Free tier, $0.
