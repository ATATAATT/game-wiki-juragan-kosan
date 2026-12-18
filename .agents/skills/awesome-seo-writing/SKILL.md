---
name: awesome-seo-writing
description: Project-local “Awesome SEO Writing Skill” compatibility workflow for evidence-based game-wiki English copy and localization. Use when the prompt asks to reference Awesome SEO Writing Skill, write or rewrite game-guide pages, improve page-level SEO copy, or localize verified game content; do not use it to invent facts, create unsupported routes, or generate imagery that could be mistaken for the real game.
---

# Awesome SEO Writing for this game-wiki starter

Create useful, natural game-guide copy from the project's research evidence. This skill complements `game-wiki-research`: research establishes what is true and which routes deserve to exist; this skill turns approved briefs into readable pages and localized variants.

## Required inputs

Before drafting a route, read the game-specific files under `docs/research/<site-key>/` that exist for the task:

- page brief or page matrix;
- claim and source ledgers;
- keyword cluster and target intent;
- conflict and unresolved-question notes;
- asset manifest.

Also read the current route/content model and the repository `AGENTS.md`. If the core answer lacks evidence, mark the route `blocked` or narrow its promise. Do not fill the gap with plausible-sounding gameplay details.

## Writing workflow

1. State the page's single primary search intent and the action or decision the reader should be able to complete.
2. Keep claim confidence labels (`confirmed`, `cross-checked`, `community-reported`, `inference`, `unverified`) inside internal `docs/research/` ledgers only. In public player-facing prose, write directly about verified mechanics, concrete numbers, and version-specific behavior—**never pad articles with second-hand aggregator disclaimers** such as "according to a community guide", "not stated on the official store page", "treat as community-reported", "what is not yet verified", or "verify after patches". If a detail is unverified, omit it; if a route lacks concrete gameplay facts, merge or drop the route instead of shipping hedged fluff.
3. Open with a player-scenario hook + direct answer early: frame the exact problem, mistake, or decision the player faces (avoid robotic encyclopedia openings like "This page provides information about..."), deliver the usable answer in 1–2 sentences, then organize the rest in the player's real task order: prerequisites, location or context, actions, completion signal, failure cases, and next relevant route.
4. Use exact in-game names, numbers, menu paths, and concrete conditions supported by evidence. Never fabricate hands-on playtesting stories, never undermine the page with meta-commentary about not having played the game, and never copy-paste the same generic game overview or mechanics table across sibling pages (summarize shared context in 1–2 sentences and link to the canonical guide instead).
5. Pace every deep guide like a strategy handbook: keep paragraphs crisp (2–4 lines), weave in **at least 2 distinct HTML tables (target 2–3 high-signal tables — hard-enforced by V3 build gate**, such as workflow steps, stat/item comparisons, troubleshooting matrices, or rating breakdowns — roughly one visual anchor every 300–450 words), and close with **3–5 specific, fully answered visible `H3` FAQs** (2–3 sentences each, rendered expanded for PAA capture).
6. Add **at least 2 (target 2–4) descriptive inline contextual links** (`[anchor](/route/)`) inside body paragraphs, steps, and FAQs to bridge across sibling guides and parent hubs naturally (enforced by V3 build gate so every indexable long-tail guide both sends ≥2 and receives ≥1 contextual in-body link, avoiding "Discovered - currently not indexed"); never rely solely on navigation or bottom related-guide cards. Keep sibling 5-gram body overlap under 15% (≥25% fails build), and ensure the page's primary long-tail keyword aligns across all five One-Page SEO slots: **URL slug, Title, Meta Description, H1, and opening ~120 words**. Keep every route within its registered language and canonical URL family.
7. Run an editorial pass for specificity, natural rhythm, repeated templates, awkward exact-match keyword grammar breaks (never force broken phrases like "Learn [Game] how to play" or "How to [Game] join game"), empty transitions, and unsupported certainty.
8. Recheck every changed factual sentence against the claim/source ledger after the style pass (verify App IDs, prices, player counts, and dates match `lib/claims.ts` with zero drift).

## Page-level SEO contract

- One intent, one canonical route, one H1.
- Deep gameplay guides (`guide`, `comparison`, `checklist`, or `gameplayGuide: true`) require at least 800 substantive body words in each enabled language; dedicated quick-lookup guides (`kind: "quick-guide"`, such as Codes, Controls, Save File Location, Crossplay, Player Count, Single Mechanic/Revive, or single puzzle/unlock answers) require at least 350 substantive body words plus at least one structured actionable block (table, codes list, steps, facts, or checklist). Exclude titles, headings, navigation, TOCs, metadata, repeated source notes, related-link lists, code tokens and schema. Record the actual native-language counting method and per-page result; see the project's `docs/content-quality.md` when present.
- Use inline contextual links (`[descriptive anchor](/route/)`) inside prose, steps, and FAQs to connect related player tasks naturally; do not rely solely on bottom related-link lists.
- Homepages, hubs, supporting references and policy/contact pages keep purpose-specific lengths. Do not pad them to the guide minimum. If useful verified guide material is insufficient, research further, narrow/merge the intent or leave it blocked; never invent details or repeat filler.
- **Scheme A two-level silo URLs**: Every indexable editorial guide uses `/<category>/<game-slug>-<topic>/` (hyphenated lowercase game name + concise target keyword, aligned under its parent category hub `/<category>/` whenever the category has ≥2 distinct guides; keep `/about/` and policy pages at root).
- Assign one primary keyword to the route and merge same-intent variants. Target **0.8%–2.2% natural keyword/topic coverage** across **URL slug, Title (keyword up front), Meta Description, rich H1 (full primary keyword + value subtitle, never a bare 2–3 word label), opening 100 words, 1–2 direct search-intent H2s, body prose (~every 300–400 words), and FAQs**. Production deep guides require at least **2** natural body mentions (quick-guides at least **1**); trim if exact-phrase occupancy exceeds **3.5%**. Always write grammatical English (e.g. `how to play <Game>` rather than awkward literal strings).
- Write a unique title (45–60 chars EN) and description (125–155 chars EN) that place the game name and primary keyword near the front and accurately promise the visible answer.
- Ban poetic or metaphorical headings on both homepages and articles (e.g. `"A way through the deep"`, `"A city worth looking around"`). Every H2/H3 must describe a real player task or search intent directly (e.g. `"How to Play <Game>"`, `"Best <Game> Builds & Loadouts"`, `"<Game> FAQ"`). Never place heading elements (`h1`–`h6`) in the footer.
- Visible FAQs must answer genuine follow-up questions. `FAQPage` JSON-LD is opt-in (`emitFaqSchema: true`) only for true Q&A-led routes where every schema question matches visible FAQ text.
- Structured data, breadcrumbs, navigation, sitemap, `llms.txt`, hreflang, and internal links must reflect the actual registered page.
- Label version-sensitive facts with a real verification date or applicable build when the evidence supports one.
- Do not create a new page solely because a raw keyword exists. Merge variants that share the same intent and reject piracy, crack, repack, cheat, unsafe-download, and unrelated-game intent.

## Game media boundary

Never generate or invent a hero, character, item, map, interface, gameplay scene, vehicle, location, or promotional image as a substitute for the real game. Use only locally stored, rights-appropriate real-game assets whose source URL and rights basis are recorded in the asset manifest. Convert production raster assets to WebP and record the conversion details. If no verified asset is available, use a typography-led or no-image layout and leave the relevant launch gate blocked.

## Localization

Localize meaning and search intent, not sentence order. Use the target locale's natural terminology, menu labels, buttons, headings, and FAQ phrasing while keeping facts, uncertainty, sources, canonical relationships, and route purpose aligned with English. Do not publish a locale with English fallback, machine-like placeholder prose, or incomplete route coverage. Only enable it in `translatedLocales` after the whole locale passes project verification.

## Integration and acceptance

Write into the repository's existing content/configuration system; do not create a parallel article-output tree. Reuse the starter's components and route registry. For implemented work, run the checks required by `AGENTS.md`, including `npm run verify` during development and `npm run launch:check` for a production release. Report pages as `ready`, `revise`, or `blocked`, and distinguish written, built, published, submitted for indexing, and indexed states.
