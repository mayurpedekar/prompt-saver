# Product Positioning & Site Architecture — Prompt Saver
> Research date: 2026-12-14. Labels: **Verified fact** (official source cited), **Recommendation**, **Assumption** (unverified), **Pending decision** (user).

## Recommendation — positioning
- **Primary value proposition:** Save your best AI prompts once, find them in seconds, copy them into any AI tool — free, no account, and your prompts never leave your browser.
- **USP:** A platform-neutral, local-first prompt library: unlike prompt features locked inside one AI product, and unlike cloud managers that require signup, Prompt Saver works across ChatGPT/Claude/Gemini/Perplexity/Copilot with no login and no server copy of your prompts.
- **Homepage positioning:** Tool-first hero (live mini-demo or immediate "Open Prompt Saver" CTA), followed by how-it-works, privacy explanation, features, template collections, FAQ. The homepage must be indexable, original content — not just an app shell (AdSense/SEO requirement, see ADSENSE-STRATEGY.md).
- **Headline concepts (original, no superlatives):**
  1. "Save your AI prompts. Copy them anywhere."
  2. "Your personal prompt library — free, private, no sign-up."
  3. "Stop re-typing your best prompts."
- **Messaging rules:** say "stored in your browser", "no account needed", "works with any AI chat tool"; never "unlimited" without the browser-storage qualifier; never claim global shortcuts, cloud backup, or sync that doesn't exist; no "world's best/#1" claims.

## Five competitive advantages (recommendation, to validate)
1. No-signup, instant use — zero activation friction vs account-gated managers.
2. Local-first privacy — prompts (often proprietary) never uploaded; clear trust story.
3. Platform-neutral — one library for every AI tool vs per-product silos.
4. Keyboard-first speed — search/copy in seconds for power users.
5. Free core with export — no paywall on saving/copying; JSON backup keeps users un-locked-in.

## Five product risks
1. **Data loss perception/reality:** cleared browser data = lost library; mitigated by export + reminders, never eliminated. Support burden.
2. **No sync:** multi-device users churn to cloud tools; local-first is both moat and ceiling.
3. **Platform absorption:** AI vendors keep adding native prompt libraries; differentiation must stay cross-platform + speed.
4. **AdSense tension:** ads must not degrade a trust/privacy product; workspace stays ad-free (see ADSENSE-STRATEGY.md), limiting inventory to content pages.
5. **Discovery:** generic keywords ("prompt manager") are contested by extensions/directories; SEO depends on long-tail tool-intent + template content quality.

## Recommended site architecture
**Decision (recommendation): homepage = marketing + entry; app at `/app/`.** Rationale: homepage targets head terms with indexable content and AdSense-eligible substance; `/app/` is the private workspace (ad-free, noindex, excluded from sitemap), bookmarkable/installable (PWA start_url), and its UI state never pollutes SEO. A tool embedded on the homepage is acceptable as a *demo/CTA*, but the full workspace lives at `/app/` so returning users get a clean, fast, ad-free surface. (**Assumption:** returning-user speed matters more than homepage tool immediacy; revisit if analytics show homepage bounce.)

| Route | Verdict | Notes |
|---|---|---|
| `/` | P0 public | Positioning, features, privacy, FAQ, CTA to /app/ |
| `/app/` | P0 private workspace | noindex, not in sitemap, ad-free, no analytics events containing prompt data |
| `/features/` | P1 public | Only if homepage can't carry it; avoid cannibalizing `/` — target "prompt manager features" intent |
| `/prompt-manager/`, `/prompt-organizer/`, `/prompt-library/` | Pick ONE P1 landing page max initially | Same intent cluster; three near-duplicates = cannibalization/thin-content risk. **Recommendation:** `/prompt-manager/` if keyword data supports it, others 301 or skip |
| `/chatgpt-prompt-saver/`, `/claude-prompt-saver/`, `/gemini-prompt-saver/` | P2, one at a time | Only with genuinely distinct content (platform-specific workflow/tips); templated swaps = doorway-page risk |
| `/templates/` + `/templates/<category>/` | P1 public | Original curated collections; each template page useful standalone; "Save to Prompt Saver" deep-link into /app/ (template ID in URL is fine — public content, never user prompts) |
| `/blog/` | P1 public | Educational articles; primary AdSense inventory |
| `/help/` | P1 public | Storage/backup/shortcuts/import guides; reduces support + builds trust |
| `/about/`, `/contact/` | P0 public | Trust/E-E-A-T, AdSense readiness |
| `/privacy-policy/`, `/terms/`, `/disclaimer/` | P0 public | Privacy policy is an AdSense/publisher-policy requirement |

**Anti-cannibalization rules:** one primary intent per URL; homepage owns brand + "prompt saver"; landing pages own their modifier intent; blog posts target informational long-tail and link up to landing/app; internal links descriptive, not exact-match stuffed.
**Indexing rules:** sitemap contains only public indexable routes; `/app/` and any user-state URLs excluded + `noindex`; user prompts never in URLs, sitemap, or structured data; canonicals self-referencing on public pages; robots.txt allows public content, disallows nothing needed for rendering.

## Pending decisions
- Final domain (blocks canonical/brand lock-in); whether `/prompt-manager/` landing page ships at launch.
