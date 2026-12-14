# Market Research — Prompt Saver (US, English)
Research date: 2026-12-14. Layers are kept separate: **Verified fact** (source + date), **Recommendation**, **Assumption/unverified**. Pricing/features change; re-check before public claims.

## ⚠️ Critical naming finding (verified)
- **Verified:** `promptsaver.com` is already an operating product called PromptSaver (also written “Prompt Saver”), a prompt optimizer with a “My prompts” saved-prompt list (25 free / 1,000 Pro), free Chrome extension, prompt library and SEO blog; operated by Elevated Media Group LLC per its About page. It states it “isn't connected to other apps or extensions with similar names” and that “at least ten different products are called Prompt Saver.” Sources: https://promptsaver.com/ , https://promptsaver.com/pricing , https://promptsaver.com/about , https://promptsaver.com/blog/how-to-save-ai-prompts (all checked 2026-12-14).
- **Implication:** The project name “Prompt Saver” collides head-on with an existing same-name, same-category product holding the exact-match .com. Domain, trademark and SEO differentiation must be decided before branding/canonical URL lock-in. This is preliminary research, not legal clearance.

## Demand context (verified)
- Pew Research Center (survey of 5,119 U.S. adults, Feb 17–23, 2026; released Jun 17, 2026): 49% of U.S. adults use AI chatbots, ~24% daily; ChatGPT 44%, Gemini 24%, Copilot 17% (Claude 6% per secondary summary of same survey). Source: https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact (checked 2026-12-14).
- **Inference:** A large daily-use base exists, and multi-platform use (ChatGPT + Gemini + Copilot shares overlap) supports a platform-agnostic library. Pew does not measure prompt-saving behaviour — do not cite it as prompt-manager demand.

## User problems (verified from product/guide sources; no invented feedback)
- **No native saved-prompt list in major chatbots:** Multiple 2026 guides checked against vendor help pages report ChatGPT and Claude have no feature built just for saving individual prompts; Projects/custom instructions/memory store context, not a pickable prompt list, so prompts end up buried in chat history. Sources: https://orgwyse.com/blog/save-and-reuse-prompts , https://instaprompt.app/blogs/how-to-save-and-reuse-chatgpt-prompts.html , https://promptsaver.com/blog/how-to-save-ai-prompts (checked 2026-12-14).
- **Losing/retyping prompts:** Product Hunt launch copy repeatedly frames the pain as “finding a great prompt, losing it in chat history, and having to write it all over again” (Save My Prompts, launched 2026-10-24) and “prompts scattered and lost across countless apps” (Snippets AI). Sources: https://www.producthunt.com/posts/save-my-prompts-2 , https://www.producthunt.com/products/snippets-ai (checked 2026-12-14). These are maker claims, not user-survey data.
- **Retrieval friction:** Guides describe the copy-paste trip (open note → copy → switch tab → paste → edit blanks) as the inefficiency text expanders/extensions remove. Source: https://instaprompt.app/blogs/how-to-save-and-reuse-chatgpt-prompts.html (checked 2026-12-14).

## How users currently save prompts (verified workarounds)
Chat history (default), notes apps (Notion/Apple Notes/Google Docs), spreadsheets, plain text/Markdown files & Git, browser extensions, built-in Projects/custom instructions/skills, OS text replacements. Sources: https://www.promptwallet.app/blog/how-to-save-and-organize-your-ai-prompts-in-2026-the-complete-guide/ , https://orgwyse.com/blog/save-and-reuse-prompts (checked 2026-12-14).
- **Inefficient workflows:** chat-history search finds the thread, not the prompt; notes/spreadsheets lack one-click copy with variable fill-in; platform-native features lock prompts inside one AI app (“do not store your prompt library inside the tool you are trying to leave” — InstaPrompt guide, checked 2026-12-14).

## Why users switch AI platforms
- **Verified:** Usage shares overlap across ChatGPT/Gemini/Copilot (Pew, above); competitor products universally market cross-platform reuse (ChatGPT/Claude/Gemini/Perplexity/Grok/Copilot) — e.g. XXL Prompt Manager (11 AI sites), Open Prompt Manager (18 services), AI Workspace, PromptMan. Sources in COMPETITOR-ANALYSIS.md (checked 2026-12-14).
- **Assumption:** Users switch for model quality per task, usage limits, price and features. PromptSaver.com markets around usage limits/cost per prompt (https://promptsaver.com/ai-usage-limits , checked 2026-12-14) — a demand signal, not proof of switching motives.

## Web vs extension vs desktop (evidence, not preference survey)
- **Extensions dominate direct competitors:** AIPRM, Superpower ChatGPT (100,000 Chrome users, 4.6★/3.7K ratings per Dec 2026 third-party check), XXL, Open Prompt Manager, AI Workspace, Prompt Stash, PromptMan, InstaPrompt all insert prompts inside the chat page — zero tab-switching. Source: https://www.cuestash.com/compare/superpower-chatgpt (checked 2026-12-14).
- **Web apps** (PromptABCD, PromNest, AIQuickPrompt, PromptSaver.com) compete on library management, templates, SEO content and cross-device access; several add a companion extension.
- **Desktop/mobile** (Espanso, TextExpander, Text Blaze apps, Promptler/PromptWallet iOS, Mac menu-bar prompt apps on Product Hunt) win on system-wide insertion/global shortcuts — something a website cannot claim.
- **Recommendation:** A web app cannot beat extensions on in-chat insertion; compete on no-install, no-account, instant use, mobile access, privacy and SEO discoverability. A companion extension is a later-phase option, not MVP.

## Free vs paid expectations (verified pricing patterns)
- Free tiers are near-universal but capped: 3–5 saved prompts (InstaPrompt free 3 custom; Superpower free 5), 15–30 prompts (Promptler 15, PromptWallet 20, PromptSaver.com 25, AIQuickPrompt 30), 100 prompts (PromNest free), or unlimited-local (XXL free, Open Prompt Manager, AI Workspace free unlimited local, Espanso free OSS).
- Paid gates typically unlock: higher/unlimited prompt counts, cloud sync, folders/tags at scale, variables, import/export, version history, team sharing, AI optimization/credits. Entry paid prices observed: ~$2.99–$5/mo (Text Blaze Pro $2.99/yr-billed, PromptSaver Pro $4–5, TextExpander Pro $5/yr-billed), $10–20/mo for library/workspace products (Superpower Pro $10/yr-billed, AIPRM Plus $20). Sources in COMPETITOR-ANALYSIS.md (checked 2026-12-14).
- **Implication:** “Free, no signup, generous/unlimited local prompts” is a credible wedge against capped/account-gated rivals, but unlimited-local is already offered by free extensions — differentiation must combine it with web accessibility + privacy + speed + templates/content.

## Local-first differentiation
- **Verified:** Local storage is a headline claim across XXL (“nothing leaves your browser”), Open Prompt Manager, Prompt Stash (“no accounts, no servers”), AI Workspace (encrypted on device, chats never uploaded), Espanso (“100% local, no tracking”), PromptWallet iOS (no account/servers). Sources in COMPETITOR-ANALYSIS.md (checked 2026-12-14).
- **Assessment:** Local-first is now table stakes for privacy positioning, not a unique differentiator by itself. It differentiates vs cloud/account products (AIPRM, AIQuickPrompt “cloud vault”, Text Blaze/TextExpander account sync) and removes backend cost — meaningful for an AdSense-funded free tool. Pair it with explicit export/backup (JSON/CSV) since local data loss on browser clear is the known trade-off.

## Market potential & demand signals
- Large US chatbot base (Pew 49% adults, 24% daily) + no native prompt list in ChatGPT/Claude + constant new entrants (Product Hunt prompt-manager launches through Oct–Dec 2026: Save My Prompts, PromptLibrary+, Snippets AI) = real, growing niche. Sources above (checked 2026-12-14).
- Crowding is equally real: 20 competitors profiled here, many free/unlimited, plus platform-native Projects/skills improving. A dedicated web app is viable as a free SEO/AdSense tool if it wins specific intents (no-login, privacy, platform-specific saving guides, templates) rather than generic “prompt manager” head terms dominated by extensions/libraries.
- **Unverified:** No reliable TAM/search-volume figure was sourced in this pass; keyword metrics belong to KEYWORD-RESEARCH.csv and must not be invented here.

## Risks
1. Name/domain collision with promptsaver.com (above) — SEO, trademark, user confusion.
2. Platform absorption: ChatGPT/Claude/Gemini adding native saved prompts would shrink the gap.
3. Extension superiority on insertion workflow; web copy-paste is inherently slower.
4. Free/unlimited local rivals cap willingness to pay; AdSense revenue depends on content traffic, not app usage alone.
5. Local-storage data loss → trust/support burden without clear backup UX.
6. Thin-content/AdSense policy risk if pages exist only to carry ads (see ADSENSE-STRATEGY.md).

## Recommendations
- Position as: free, no-signup, privacy-first (local) prompt saver usable on any device/browser, one-click copy + variables + import/export backup.
- Resolve naming/domain before Phase 2 branding; consider a distinct brandable name.
- Build SEO content around saving/organizing prompts per platform and use case; keep the private workspace ad-light/free.
- Treat a Chrome extension companion as a post-MVP growth lever.
