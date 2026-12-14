# Deployment Monitoring
Per change: verify repo/branch, targeted diff, tests, descriptive commit (PR for significant changes), push, confirm both Pages deployments succeed at expected commit, smoke changed URLs + headers + indexing state, rollback via Cloudflare if needed. Full audits only for major releases/problems.
