# AdSense Strategy — Prompt Saver
> Research date: 2026-12-14. Labels: **Verified fact** (official source cited), **Recommendation**, **Assumption** (unverified), **Pending decision** (user).

**No approval is promised. No publisher ID exists or is fabricated. No live ad scripts in this phase.**

## Verified facts (official Google sources, checked 2026-12-14)
- Eligibility: own high-quality, original content that attracts an audience; compliance with AdSense Program Policies + Google Publisher Policies; applicant 18+; control of site HTML to place code. Google publishes no minimum traffic/post/word count.
- Content: pages need enough unique, valuable content for Google to determine what the site is about; scraped/copied/doorway/thin pages violate policy; publishers are responsible for content on pages showing ads, including user-generated content.
- Placement: ads must not be implemented to be mistaken for content/navigation/download links, must not encourage accidental clicks, and should be kept away from interactive elements (Google's game example recommends ≥150 px from game controls); no ads on screens without publisher content or with low-value/under-construction content; no ads where private communication is the primary focus.
- Privacy: publishers must have and abide by a privacy policy disclosing data collection/sharing/usage from Google products, incl. third parties placing/reading cookies or using beacons/IPs from ad serving; must not pass PII to Google.
- Consent: EU User Consent Policy — for EEA/UK (and Switzerland) users, disclose and obtain legally valid consent for cookies/local storage where required and for personal-data use in ad personalization; retain consent records, provide revocation; a Google-certified CMP is required for personalized ads in those regions.
- Invalid traffic: never click own ads, never ask/incentivize others, no artificial impressions/clicks.

## Recommendation — strategy
1. **Build content first, apply later.** Launch with genuinely useful public content (homepage substance, features/help guides, original template collections, blog articles) and real usage before applying. A bare tool shell risks "low value content" rejection.
2. **Ad-free workspace:** `/app/` never shows ads — protects privacy positioning, avoids accidental clicks near Copy/Save/Delete/Search, avoids ads beside private user-generated content, and keeps the tool fast. Monetize attention on public pages, not inside the private tool.
3. **Placements (public pages only):** in-article units in blog/help guides (after intro, mid-article, end), below template-collection content, possibly a homepage unit below the fold after feature content. Never: near copy/save/delete/search controls, in modals, sticky overlays covering controls, auto-refreshing units, or mimicking buttons/cards.
4. **Consent & privacy:** privacy policy with required Google disclosures before applying; certified CMP for EEA/UK/CH traffic; Consent Mode signals; ads.txt after approval with the real publisher ID only.
5. **Core Web Vitals:** lazy-load ad scripts below fold, reserve slot dimensions to prevent CLS, cap units per page (start ≤3), measure INP/LCP with ads on; remove units that hurt CWV — organic traffic is the asset.
6. **UGC rule:** user prompts are never public, never ad-adjacent, never indexed — by architecture, not moderation. Public templates are editorially curated originals.

## Risks
- Rejection for low-value content if public content is thin at application time (mitigate: content depth + traffic first).
- Privacy-brand damage if ads feel intrusive (mitigate: ad-free /app/, restrained placements, transparent privacy page).
- Accidental-click/invalid-traffic violations from tool-adjacent placements (mitigate: separation above).
- Consent non-compliance for EEA/UK visitors (mitigate: certified CMP before enabling personalized ads).
- Revenue uncertainty: tool-intent traffic may monetize modestly; AdSense is a supplement, not a guarantee (**assumption**, no RPM claimed).

## Pending decisions
- Application timing (traffic/content threshold), CMP vendor, whether homepage carries ads at all.
