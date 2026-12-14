# Responsive & Validation Testing (Phase 3)
- Breakpoints: sidebar ≥1024px (horizontal nav below), editor split ≥1280px, homepage preview sidebar ≥640px; min-w-0/truncate guards against long titles/content; touch targets ≥2.25rem.
- Viewports targeted: 320/375/390/768/1024/1440/1920 — layout designed fluidly for these, but NOT browser-verified this phase: local Chromium is blocked by environment policy and Playwright browser download timed out, so screenshots and in-browser regression (persistence/search/clipboard) could not be executed. This is a recorded limitation, not a pass claim.
- Verified instead: unit tests 7/7 (incl. new fuzzy search), astro check 0 errors, production build 6 pages, preview HTTP smoke (Phase 2 method), JS bundle ~20KB, CSS ~28KB (pre-gzip).
- Next phase with a working browser: capture the 8 required screenshots, run the full regression checklist, measure Lighthouse/CWV.
