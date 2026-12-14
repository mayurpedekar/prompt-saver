# PWA Architecture
- Manifest `/app/manifest.webmanifest` (scope/start_url/id `/app/`, standalone, theme #185cbd), original 192/512 PNG icons.
- Service worker `/app/sw.js`, scope `/app/` only: cache-first + background refresh for `/app/*` and hashed `/_astro/*` assets; versioned cache (`prompt-saver-v1`), old caches deleted on activate; IndexedDB never touched.
- Never caches prompt content (IndexedDB-only), backups, ads or analytics; non-GET and cross-origin requests ignored.
- Offline badge in the app header; library fully usable offline after first visit (clipboard subject to browser permission).
- Paths are relative to the final origin; if public site and app origins split later, move manifest/SW with the app.
- Installation/offline behavior NOT browser-verified (environment limitation).
