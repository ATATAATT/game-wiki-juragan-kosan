# Default game-guide content quality

This is the default for projects created from this neutral starter. It is an editorial requirement, not a claim about a search engine's minimum word count or a guarantee of crawling, indexing or ranking.

## Scope and length

- **Deep gameplay guides** (`guide`, `comparison`, `checklist`, or other kinds with `gameplayGuide: true`) must contain at least **800 substantive body words** (target **1,000–1,600 words**) AND at least **2 distinct HTML tables** (target **2–3 tables**) in every enabled language, closing with **3–5 visible `H3` Q&A cards**. Do not relabel a deep guide as `quick-guide` or `reference` to bypass these gates.
- **Quick-lookup gameplay guides** (`kind: "quick-guide"` — dedicated to direct-answer or single-mechanic player tasks such as Redeem Codes, Controls, Save File Location, Crossplay, Player Count, Single Mechanic/Revive, Door/Safe Codes, or Single Unlock/Puzzle Answers) must contain at least **350 substantive body words** AND at least one structured actionable block (`table`, `codes` list, `steps`, `facts`, or `bullets` checklist). Do not pad concise quick-answer pages with filler prose just to reach 800 words.
- Count the lede, quick answers, explanations, steps, meaningful table/fact/code reward values and visible FAQ questions/answers. Exclude titles, headings, navigation, TOCs, metadata, repeated source boilerplate, related-link lists, ads, code tokens and JSON-LD.
- English, Russian and Korean use space-delimited lexical words. Japanese, Chinese and other supported languages without word-delimiting spaces use `Intl.Segmenter` native lexical words. Record the actual method; native lexical units are not English word equivalents.
- Homepages, hubs, access/source/about references, contact and policy pages have purpose-specific lengths. Explain their real function completely without padding them to 800 words or copying guide paragraphs into them.
- Evidence and usefulness remain required after the count passes. If there is not enough verified material for a useful guide, research further, narrow or merge the intent, or keep the article blocked. Do not add invented mechanics, unsupported numbers, repetitive warnings or generic filler.

## One page, one primary keyword, full-funnel placement

Choose one primary keyword and search intent before writing. Record its reader task, evidence, canonical two-level silo route (`/<category>/<game-slug>-<topic>/`), natural variants, and nearby pages. Explain prerequisites, actions or decisions, expected result, relevant failure cases, and the next useful task. Merge synonymous queries into the same page; review semantic overlap even when keyword strings differ.

Place the game name and primary topic naturally across every core on-page slot:
- **URL slug**: `/<category>/<game-slug>-<topic>/` (hyphenated lowercase game name + concise target topic; keep `/about/` and noindex policy pages at root);
- **Title (45–60 chars EN)**: primary keyword placed up front + concrete CTR hook;
- **Meta Description (120–155 chars EN)**: primary keyword near the front + concrete guide contents;
- **H1**: full primary keyword + descriptive value subtitle (e.g. `Game Name Walkthrough: Complete Story Route & Missables`, never a bare 2–3 word label);
- **Opening 100 words + 1–2 H2s + Body + FAQs**: weave the primary topic and natural variants (e.g. `how to play <Game>` for `<game> how to play`) cleanly through the opening answer, direct search-intent H2 headings (ban poetic/metaphorical H2s), body prose (roughly once every 300–400 words), and FAQ questions.

## Keyword coverage targets & guardrails

Target **0.8%–2.2% natural keyword/topic coverage** across deep guides without breaking English grammar (never force broken strings like `Learn [Game] how to play`).

The machine report tracks both exact complete-phrase occurrences (`occurrences` / `phraseOccupancyPct`) and natural co-occurrence mentions (`naturalOccurrences` / `effectiveOccupancyPct`, counting body sentences that naturally cover all core tokens of the primary keyword in grammatical order).
- **Hard gate (under-coverage)**: production deep guides (`guide`, ≥800 words) require at least **2** natural body mentions (`effectiveOccurrences >= 2`) and quick-guides (`quick-guide`, ≥350 words) require at least **1** (`effectiveOccurrences >= 1`) so articles never ship with `0%` topic coverage.
- **Editorial review warnings**: deep guides below **0.5%** effective coverage trigger a low-coverage note; any guide above **3.5%** exact-phrase occupancy triggers a stuffing review warning.
- For space-delimited languages, occupancy is `occurrences × words in primary phrase / substantive body words × 100`. For Japanese/Chinese, the observation uses normalized character occupancy and records that method separately from the native word-count gate.

## Rendering and release checks

`ArticlePage` labels the article role and marks only countable copy with `data-editorial-copy`. Custom article components must preserve those markers and exclusions. They are machine-readable attributes and add no reader-facing implementation text.

`scripts/verify-content-density.mjs` reads `project.config.json` and `site.routes.json`, audits every registered route in every enabled production language, and writes `.next/content-quality-report.json`. The report includes role, primary keyword, counting method, body count, table count, exact and natural phrase observations, warnings, and failures. It is generated output and is excluded from scaffolding and Git.

Both `npm run verify` and `npm run launch:check` execute this gate alongside `scripts/verify-seo-output.mjs`. Production guides fail automatically when:
- body word count is below minimum (800 deep guide / 350 quick-guide EN) or a deep guide has fewer than **2 HTML tables**;
- One-Page SEO five-in-one alignment fails (`<title>`, `<meta description>`, `<h1>`, or opening ~120 words omit the page's primary keyword tokens);
- natural body keyword coverage is below minimum (<2 natural mentions for deep guides, <1 for quick-guides) or two routes duplicate the same normalized primary keyword;
- any two sibling articles in the same locale share **≥ 25%** identical 5-gram body phrases (>15% triggers an editorial warning);
- any indexable editorial article emits fewer than **2** contextual in-body internal links to sibling guides/hubs, or receives **0** contextual in-body internal links from sibling articles (anti-"Discovered - currently not indexed" guard).

Passing the machine gate does not replace a full evidence and readability review; record results in `docs/research/<site-key>/review.md`.

Protected template mode keeps its placeholder-marker, noindex and publication-blocking checks. It skips the production 800-word minimum. The template remains neutral and must not be expanded with fabricated game copy just to satisfy a production gate.
