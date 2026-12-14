# Threat Model (summary)
| Threat | Safeguards | Remaining |
|---|---|---|
| XSS via prompt/import content | textContent rendering, no innerHTML for user data, CSP | browser verification pending |
| Malicious JSON/CSV import | schema validation, 10MB/10k caps, preview, formula-injection prefixing | fuzzing not done |
| Prototype pollution | imported objects rebuilt field-by-field, no merge of raw objects | — |
| Malicious template ID | strict regex + trusted catalog + confirm | tested |
| Third-party script access to prompts | origin isolation, app build has no third-party scripts, CSP connect-src self | deploy-time verification |
| SW cache poisoning | scope /app/, shell-only cache, versioned cache names, old-cache cleanup | browser test pending |
| Accidental deletion | Trash 30d, version history, snapshots, double-confirm Delete All | backups user-managed |
| Storage eviction/shared device | persistent-storage request, export guidance, no encryption claim | inherent local-storage limits |
| Clipboard abuse | copy only on user action, never read clipboard | OS clipboard retention outside control |
| Dependency vulns | minimal deps (Astro/Tailwind/sharp), lockfile | npm audit blocked by registry policy 2026-12-14; re-run at launch |
Local storage does not protect against a compromised browser, extension with broad permissions, or OS.
