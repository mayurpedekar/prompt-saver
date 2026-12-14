---
{
 "title": "Offline Mode & Installing Prompt Saver",
 "slug": "offline-mode",
 "description": "How the installable offline workspace is designed to work.",
 "primaryKeyword": "prompt saver offline mode",
 "seoTitle": "Offline Mode & Installing Prompt Saver \u2014 Help",
 "metaDescription": "How the installable offline workspace is designed to work.",
 "updatedAt": "2026-12-14",
 "draft": false
}
---

How the installable offline workspace is designed to work.

## How it works

After a first online visit, a service worker scoped to /app/ caches the app shell and assets — never your prompt content, which stays in IndexedDB. The library then opens and works offline; clipboard behavior depends on browser permission.

## Installing

On supported browsers, use Install app / Add to Home Screen. Icons and manifest are provided; availability varies by browser and platform.

## Honest status

Offline and install behavior are implemented but not yet verified across real browsers; treat first offline use as a test and keep exported backups regardless.
