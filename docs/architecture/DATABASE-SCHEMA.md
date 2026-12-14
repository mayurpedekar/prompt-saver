# Database Schema
IndexedDB `prompt-saver`, single object store `prompts` (keyPath `id`).
- v1 (Phase 2/3): id, title, text, description, category, tags, favorite, createdAt, updatedAt, lastUsedAt, useCount.
- v2 (Phase 4): adds pinned (bool), deletedAt (ms epoch, 0 = active), quickSlot (0–9), versions (max 5 snapshots). Upgrade backfills defaults in place via cursor inside the upgrade transaction; no records deleted/recreated. `onblocked` surfaces a close-other-tabs error; `onversionchange` closes stale connections. Reads also run `migrateRecord` defensively.
- Backup format v2 mirrors v2 fields; v1 backups import with defaults. Trash records excluded from exports.
- Multi-record writes (`putMany`, `replaceAll`) are single transactions.
