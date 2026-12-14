# Rollback Procedure
Each Pages project rolls back independently via Cloudflare dashboard Deployments → previous successful deployment → Rollback. Record commit SHA per deployment. Env vars are per-project; restore from ENVIRONMENT-CONFIGURATION.md. IndexedDB is origin-local and unaffected by deploys.
