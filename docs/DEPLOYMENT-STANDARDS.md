# Deployment Standards
- GitHub is source of truth; Cloudflare Pages Git integration; production from the agreed branch, preview deployments for branches/PRs.
- Static Astro output; CDN + HTTPS; secure environment variables (never in repo); efficient cache headers; correct redirects; security headers.
- Validate: type-check, tests, build, preview URL check before production; verify live URL after deploy.
- Rollback: redeploy previous known-good deployment/commit; keep that path documented per release.
- Workers/D1/KV/R2 only when requirements justify; no paid resources without user approval; no production DNS changes without explicit instruction.
- Analytics/Search Console verification in their setup phase, not before a domain exists.
