# Privacy Architecture — Prompt Saver
> Research date: 2026-12-14. Labels: **Verified fact** (official source cited), **Recommendation**, **Assumption** (unverified), **Pending decision** (user).

## Verified facts (MDN, checked 2026-12-14)
- localStorage: synchronous, string-only, ~5 MiB per origin; exceeding throws `QuotaExceededError`.
- IndexedDB: asynchronous, transactional, structured objects + indexes; shares the origin quota with Cache/OPFS — up to ~60% of disk in Chromium/Safari, smaller of 10% disk or 10 GiB per site group in Firefox best-effort. Quotas are estimates based on total disk, not free space.
- Best-effort storage can be evicted under storage pressure (LRU); Safari proactively deletes script-written data for origins without user interaction in 7 days of browser use (tracking prevention). Persistent storage (`navigator.storage.persist()`) reduces eviction where granted.
- `navigator.storage.estimate()` reports approximate usage/quota.

## Recommendation — storage choice: IndexedDB primary
| Criterion | localStorage | IndexedDB | Verdict |
|---|---|---|---|
| Capacity | ~5 MiB total (≈ thousands of short prompts, risky for long templates) | Effectively hundreds of MB+ for text | IndexedDB |
| Search performance | Load-all + filter; synchronous parse blocks UI as library grows | Indexes by category/tag/updated; async | IndexedDB |
| Scalability | Whole-blob rewrite per edit | Per-record transactions | IndexedDB |
| Reliability | Simple but quota/eviction same class | Transactions, versioned upgrades | IndexedDB |
| Migration | Manual JSON versioning | Built-in DB version + upgrade path | IndexedDB |
| Compatibility | Universal | Universal in modern browsers | Tie |
| Offline | Works | Works | Tie |
| Complexity | Trivial | Moderate (async API; small wrapper) | localStorage |

**Design:** IndexedDB stores prompts/categories/settings-meta with schema version; localStorage only for tiny prefs (theme, sort order). Request persistent storage after meaningful use (e.g., first save), explain why. Versioned JSON export is the portability/backup layer.

## Local-first rules (non-negotiable)
- No account, no login, no cloud database, no external AI API for MVP. Prompt text is created, stored, searched and copied entirely client-side.
- **Never** send prompt text/titles/tags to analytics (GA4/Cloudflare), advertising, error logging, or URLs. Analytics events, if any on public pages, are aggregate page/feature events with no user content. `/app/` carries no ad scripts and minimal/no analytics.
- User prompts never appear in sitemap, structured data, or any indexable surface.
- Clear data-loss warning in UI + help: browser-local data can be lost if site data is cleared, browser profile is removed, or storage is evicted (incl. Safari 7-day rule); export backups regularly. Provide one-click export + periodic reminder.
- Deletion is real: deleting a prompt removes the record; "Delete all data" wipes IndexedDB + prefs; explain browser-level clearing too.

## Security considerations
- Render prompt text as text (`textContent`), never unsanitized `innerHTML` — imported/shared prompts are untrusted input (XSS via import is the main attack path).
- Import validation: file size cap, JSON schema validation, field type/length limits, strip unknown fields, regenerate IDs on conflict, preview count before merge. Treat CSV similarly if ever supported.
- No `eval`, no remote code in /app/; strict CSP on /app/ (self-only scripts) as defense-in-depth.
- Clipboard: write only on explicit user action; never read clipboard without explicit user-initiated paste/import action.

## Advertising-script risk & separation (recommendation)
Ad/analytics scripts are third-party JS with page-level access: on a page holding private prompts they could, in principle, observe DOM content. Therefore **separate surfaces**: public content pages (home, blog, templates, help) may carry AdSense/analytics with consent; **`/app/` workspace is ad-free and analytics-minimal**, with CSP preventing third-party script loading. This protects the privacy promise, avoids accidental-click policy risk near copy/save/delete controls, and keeps workspace performance clean. Privacy policy must still disclose third-party cookies/identifiers from public pages (publisher-policy requirement).

## Pending decisions
- Whether GA4 runs at all vs Cloudflare Web Analytics only (privacy-leaning **recommendation:** Cloudflare Web Analytics on public pages; GA4 only if funnel data is truly needed, with consent).
