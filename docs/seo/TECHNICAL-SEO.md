# Technical SEO Infrastructure (Phase 8)
- Domain not finalized: `PUBLIC_SITE_URL` env var is the single switch. Unset = no canonical/og:url emitted, sitemap/RSS/llms URLs relative, no fake domain anywhere. Set at launch = absolute canonicals, og:url, sitemap locs, robots Sitemap line, RSS links (verified with a test build).
- `/sitemap.xml`: custom endpoint, 81 indexable URLs with lastmod from content dates; excludes /app/ (private noindex), /contact/ (noindex draft), 404. Submit to Search Console/Bing only after domain launch (absolute URLs required).
- `/robots.txt`: generated endpoint (static public file removed). Allows all + AI search/retrieval crawlers; disallows /app/ + /contact/; blocks known training crawlers. See AI-CRAWLER-POLICY.md.
- `/llms.txt`: machine-readable content map with honest product notes for AI assistants.
- `/rss.xml`: blog feed, 20 items, autodiscovery link in head.
- Social: OG title/description/type (+url when domain set), Twitter summary card on every page.
- Verification readiness: PUBLIC_GOOGLE_SITE_VERIFICATION / PUBLIC_BING_SITE_VERIFICATION env vars emit meta tags when set; no tokens invented.
- Structured data: 77 JSON-LD blocks across site (Blog/BlogPosting/CollectionPage/WebPage/AboutPage/BreadcrumbList), all parse.
- Indexing safeguards: /app/ + /contact/ noindex + robots-disallowed + sitemap-excluded; draft content excluded from collections, sitemap, RSS, llms.
