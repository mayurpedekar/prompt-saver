# Cloudflare Pages Setup (BLOCKED at Phase 12 gate)
Deployment stopped per phase rules: obsolete public/robots.txt still exists in GitHub (https://github.com/mayurpedekar/prompt-saver/blob/main/public/robots.txt) and the connector cannot delete remote files; clean-checkout build would fail the safeguard. Owner action: delete that file in GitHub UI, then create two Pages projects from mayurpedekar/prompt-saver@main:
- prompt-saver-app: build `npm run build:app`, output `dist-app` (create first, note origin)
- prompt-saver-web: build `npm run build:public`, output `dist-public`, PUBLIC_APP_URL=<app origin>
Env both: DEPLOYMENT_ENV=preview, PUBLIC_ENABLE_INDEXING=false, analytics/adsense/verification/consent=false. Free tier; no paid services needed. Verify _headers, noindex, robots, smoke routes, cross-origin save link after deploy.
