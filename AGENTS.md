@GAME-WIKI-NAVIGATION-SEO-HUB.md

# Neutral game-wiki starter

## Scope

This repository is a reusable static Next.js game-wiki starter, not a finished game site. Keep it neutral, buildable, and protected from accidental publication.

Project identity belongs in `project.config.json` (platform-agnostic fields `platform`, `platformGameId`, `storeUrl`, `storeLabel`, `gamePlatforms`, `genres`, `sameAs`, `gameVersion`, `shortSiteName`, `editorialAuthor`, plus optional Steam-specific `steamAppId`/`steamUrl`). Do not hardcode a game name, domain, App ID, developer, analytics ID, locale, or media directory in multiple components.

Create new projects with `scripts/create-game-wiki.ps1`. It accepts an empty target or a fresh, clean Git checkout containing at most a README. Omit `-SteamAppId` for games outside Steam. Use the scaffold's root-level exclusion and blank ad file generation: a recursive directory-name exclusion for `ads` also removes the required `components/ads` source. Run `npm ci` and `npm run verify` on the new scaffold before replacing template content.

## Starter safety

- Keep templateMode enabled until game research, content, local media, policies, SEO, and launch configuration are complete.
- In template mode every route must be noindex, robots.txt must disallow crawling, analytics and advertising must remain disabled, and the production sitemap must contain no project URLs.
- Keep TEMPLATE_CONTENT markers until each route has real, verified copy. launch:check must fail while a marker remains.
- Do not push generated output, dependency directories, credentials, account data, or copied Git history into a new project.

## Email and forwarding-test safety

These rules have priority over launch instructions, skills, automation defaults, and any general authorization to configure or verify services.

- Do not perform a live email-delivery or forwarding test by default. Verify Email Routing through its configuration state, verified destination, enabled rules, required DNS records, and provider readback. Record the result as configuration-only and explicitly state that no test message was sent.
- Never use a Codex-authorized or Codex-connected mailbox to create, send, reply to, or forward a test message. This prohibition includes Gmail, Outlook, app connectors, MCP tools, APIs, CLI commands, scripts, drafts, and any OpenAI/Codex email integration, even when the account is already authorized and available.
- A mailbox authorized through Codex is not interchangeable with a mailbox visibly signed in to BrowserOS Neo. Do not treat one as permission to use the other.
- Send a live forwarding test only when the user explicitly requests it in the current conversation. Even then, perform the send only through the visible webmail interface in BrowserOS Neo, using an already signed-in sender account whose address is confirmed in the page.
- Before a permitted Neo test, report the exact sender address, recipient address, and subject, then wait for the user's confirmation. Do not sign in, add, authorize, or switch to another mailbox unless the user explicitly directs that account action.
- If BrowserOS Neo has no eligible sender account, leave delivery untested and report the blocker. Never fall back to a Codex-authorized mailbox or another sending channel.
- If a message is sent accidentally, stop email actions and immediately disclose the account, tool, recipient, subject, timestamp, and message state. Do not delete or conceal the message or its records unless the user explicitly asks.
- Production and final reports must distinguish `Email Routing configuration verified; no test email sent` from a user-authorized BrowserOS Neo delivery test. Never report delivery as tested without naming the channel and sender account.

## Research and content

The default editorial contract is [docs/content-quality.md](docs/content-quality.md): every indexable deep gameplay guide (`guide`, `comparison`, `checklist`, or `gameplayGuide: true`) requires at least **800 substantive body words** (target **1,000–1,600 words**) AND at least **2 distinct HTML tables** (target **2–3 tables**) in each enabled language, closing with **3–5 visible `H3` Q&A cards**; dedicated quick-lookup gameplay guides (`kind: "quick-guide"`, such as Codes, Controls, Save File Location, Crossplay, Player Count, Single Mechanic/Revive, or Single Puzzle/Unlock Answers) require at least **350 substantive body words** plus at least one actionable structured block (table, codes list, step list, fact grid, or checklist). Use **two-level topical silo URLs** (`/<category>/` for hubs with ≥2 distinct guides, and `/<category>/<game-slug>-<topic>/` for all indexable editorial guides, keeping `/about/` and policy pages at root), target **16–28** non-cannibalizing high-intent pages across core gameplay, systems/builds, troubleshooting, and platforms/buying decisions when verified evidence supports them, and build **2–4 category hubs** on every production site with ≥6 guides. Populate rich `Explore` homepage modules (`contentCategories[].highlights` or `homeContent.exploreModules` with 5–8 topic cards), prioritize a verified official YouTube trailer in `homeContent.trailer`, and include verified official community links (Discord, YouTube, Steam Community, X/Reddit) in `project.config.json` `sameAs` for footer entity grounding. One primary keyword/search intent owns one canonical page (prioritizing underserved long-tail keywords where SERP Top 5 lacks a structured written guide): align the route's primary long-tail keyword across all five **One-Page SEO** slots (**URL slug, Title, Meta Description, rich H1 with value subtitle, and opening ~120 words**) plus 1–2 direct search-intent H2s (ban poetic/metaphorical H2s), body copy, and visible `H3` FAQs — aiming for **0.8%–2.2% natural coverage** (at least 2 natural mentions in deep guides and 1 in quick-guides; review/trim if exact phrase occupancy exceeds 3.5%; never write broken English grammar to force literal order). Keep sibling 5-gram body overlap below **15%** (≥25% fails build), and weave **≥ 2 contextual in-body internal links** per editorial article so every indexable long-tail guide receives **≥ 1 contextual in-body inlink** (preventing "Discovered - currently not indexed"). Homepages, navigation hubs and supporting/policy pages keep purpose-specific lengths. Do not invent facts, duplicate sections, pad short answers with filler prose, or change a deep guide's classification to evade the minimum. Keep internal evidence confidence tags (`confirmed`, `community-reported`, `inference`, `unverified`) inside `docs/research/` only—never write hedging disclaimers like "community-reported", "not yet verified", or "not stated on the official store page" into public reader-facing copy. Record the native-language counting method, per-route body count, keyword mapping and editorial review. `npm run verify` and `npm run launch:check` must enforce this contract in production while protected template placeholders remain buildable.

Use the available game-wiki-research skill and BrowserOS Neo for substantive game research. Start from docs/research/_template and create a game-specific evidence directory.

Preserve one search intent per route. Filter unrelated games, piracy brands, cracks, repacks, cheats, unsafe downloads, unsupported theories, and keyword noise. Label volatile data and community findings.

Build a game-guide site around the real game and the tasks players want to complete in it. Treat supplied keywords as leads to investigate, never as the full content plan. Research the gameplay loop and independently identify useful player goals: getting started, progressing through the main experience, using important mechanics and systems, and completing relevant optional activities. Adapt these areas to the actual game; do not invent features or create pages to fill a generic checklist.

Before choosing launch routes, record a gameplay coverage plan in the game-specific research directory. For each major player goal, note the evidence, the guide that will help the player accomplish it, and its ready or blocked status. Prioritize concrete in-game tasks and common points where players get stuck. Each published gameplay guide should explain the applicable prerequisites, steps or decisions, expected result, and important exceptions with enough verified detail for a player to act on it.

The first production release of a site presented as a game guide must include a coherent set of substantive gameplay guides, including a guide to the primary play path and guides for distinct important player tasks. Gameplay guides must form the majority of indexable editorial article routes and be prominent in the homepage and navigation. Homepages, category hubs, source/about/policy pages, and articles only about buying, installing, platforms, versions, migration, or technical support do not count as gameplay guides.

## Media and SEO

Use local, rights-appropriate production assets. Do not hotlink remote images or redistribute game binaries or copyrighted video files.

Hero images and every visual that represents real game content—including gameplay scenes, characters, vehicles, items, maps, locations, interfaces, and promotional artwork—must come from a verifiable real source found during game research. Prefer, in order, the official game/store page, the developer or publisher's public media, screenshots captured from the real game, and rights-appropriate community material. Download the selected asset locally, preserve its source URL and evidence, and record its rights basis in the asset manifest.

Do not use an image-generation model or generated artwork as a substitute for real game imagery, even as a temporary hero or placeholder. Generated or invented visuals must never be presented in a way that implies they show the actual game. Image generation is allowed only for clearly non-game, abstract decorative artwork or original interface ornaments that cannot be mistaken for game content, and that exception must be documented in the asset manifest. If no suitable real image can be verified, use a typography-led or no-image layout and keep the route or launch blocked as appropriate; never fabricate an approximate game scene. Production verification and `launch:check` must fail when a hero or game-content asset lacks a verifiable source and rights-basis entry in the asset manifest.

All production raster images must be compressed and converted to WebP before they are referenced or shipped. Do not keep JPG, JPEG, PNG, GIF, BMP, or TIFF assets in the production media directory unless a documented technical exception requires that exact format. Preserve SVG artwork as SVG and optimize it separately rather than rasterizing it. Record the original source, output dimensions, conversion settings, rights basis, and final WebP path in the asset manifest. Keep explicit width and height attributes, responsive sizing, useful alt text, and lazy loading for non-hero images. Production verification and `launch:check` must fail if an unapproved non-WebP raster image remains or any rendered page references one.

Every final indexable page requires a self-canonical, one H1, zero heading tags (`h1`–`h6`) in the footer, an appropriate JSON-LD graph, useful internal links, real per-page `modifiedIso`/`updatedLabel` dates (never globally bumping untouched pages), and synchronized sitemap, llms.txt, and hreflang output. `FAQPage` JSON-LD is opt-in (`emitFaqSchema: true`) only for pages where Q&A is a core intent and every schema question matches visible FAQ text.

For every `VideoObject`, verify `uploadDate` against the source and emit a complete ISO 8601 date-time with an explicit timezone, such as `2026-10-30T03:26:26-07:00` or a verified UTC value ending in `Z`. Never use a bare `YYYY-MM-DD`, append a guessed timezone, or invent a midnight timestamp. If the source does not expose a verifiable time and timezone, do not emit the `VideoObject` until the evidence is sufficient. Production verification must parse every video JSON-LD node and fail when `uploadDate` is missing, invalid, date-only, or timezone-free.

## Regional localization safety

- Do not enable a same-language regional locale such as `en-ca`, `en-au`, `en-gb`, or `en-us` merely to expand URL coverage. Every enabled regional locale must have a documented, route-level regional search intent and materially localized visible content that is useful to readers in that region.
- A region name in the title or description, spelling substitutions, date/currency formatting, or one appended regional sentence is not sufficient differentiation. Do not copy the base-language page, category copy, homepage copy, FAQ, or JSON-LD and then give the duplicate URL a self-canonical.
- If a regional locale has no substantial regional difference, keep it out of `translatedLocales` and do not generate its HTML, navigation entry, language switcher link, sitemap URL, `llms.txt` entry, hreflang annotation, JSON-LD URL, or internal link.
- If a previously published regional tree is found to be duplicative, retire the entire unsupported locale consistently: add path-preserving permanent redirects from every regional URL to the corresponding primary-language URL, remove the retired locale from all discovery and indexing surfaces, and record the migration. Do not use `robots.txt`, `noindex`, or conflicting self-canonicals as a substitute for consolidation.
- Production verification and `launch:check` must compare each enabled same-language regional route with its base-language counterpart. They must fail when normalized title, H1, primary visible content, metadata, and structured data are identical or differ only by superficial regional tokens. They must also fail when a retired locale still appears in exported HTML, sitemap, hreflang, `llms.txt`, navigation, the language switcher, JSON-LD, or internal links, or when its complete path-preserving permanent redirects are missing.

## Known release blockers

- Next.js static export does not reliably accept an enabled dynamic `[locale]` route tree when `generateStaticParams()` resolves to an empty locale list. For an English-first release, keep the localized route entry files out of the `app` route tree until at least one complete locale is enabled; restore them together with natural localized content and `translatedLocales`. After adding or removing route files, delete only the verified project-local `.next` cache before rerunning TypeScript and the build so stale generated route types do not cause false missing-module errors.
- Every verification script must support both template and production mode by reading `project.config.json` and `site.routes.json`. Do not leave hardcoded starter routes, `example.invalid`, blanket `noindex`, empty-sitemap, template-media, or analytics-disabled assertions in the production path. Before switching `templateMode` off, search all scripts for those assumptions and make `npm run verify` validate the registered production routes, canonical URLs, hreflang, sitemap, `llms.txt`, media, analytics configuration, ad-disabled state, and VideoObject timestamps.
- Cloudflare Pages project creation may return successfully without starting the first deployment. After creation, list deployments; if none exist, trigger a production deployment for the verified `main` commit and monitor every stage through `success` before binding or submitting the domain.
- When enumerating Cloudflare Pages projects, exhaust every page before creating a project. Some accounts reject explicit `per_page` values even though the OpenAPI schema exposes the parameter; fall back to `page` only and follow `result_info.total_pages` instead of retrying different page sizes indefinitely.
- Adding a Pages custom domain can remain at `CNAME record not set` and may not create DNS records automatically. Read back the Pages domains and zone DNS records, create the exact apex and `www` CNAME targets when absent, then retry validation and verify HTTPS. Do not treat `initializing` or a successful API submission as a live domain.
- BrowserOS Neo can return an unsettled blank document immediately after opening a local development URL. Wait for a page-specific text or selector before measuring H1 count, media, overflow, iframe, or ad state. For the required mobile check, use the page CDP `Emulation.setDeviceMetricsOverride` with exactly 390×844, reload, wait for content, and then verify both layout metrics and the menu interaction.

## First production deployment

- After the first production deployment is live and verified, add the production domain to Google Search Console, Bing Webmaster Tools, and Yandex Webmaster, complete ownership verification, and submit the production sitemap to each available service.
- After those three search-engine submissions, separately request indexing for the canonical production homepage URL in every service: use `URL Inspection → Request indexing` in Google Search Console, `URL Submission` in Bing Webmaster Tools, and `Reindex pages` in Yandex Webmaster.
- A submitted sitemap does not count as a homepage indexing request. Record each homepage request separately as submitted, processing, quota-limited, permission-blocked, platform-unavailable, or unable to verify; never report the homepage as indexed until the search engine confirms it.
- If one service is unavailable, read-only, quota-limited, or blocked by authentication or verification, record the exact state and continue the independent deployment and submission work for the other services.

## Advertising

Read docs/ads.md before changing advertising. All placements remain disabled by default and unconfigured placements render no container, blank space, or network request.

## Verification

Run npm run verify during development. Before production, run npm run launch:check and perform BrowserOS Neo desktop and 390×844 mobile checks. Confirm one H1, no horizontal overflow, local responsive media, no eager video iframe, and no advertising request while ads are disabled.

Before the first production push, compare the gameplay coverage plan with the actual indexable routes, homepage, and navigation. Record the gameplay guide routes, supporting articles, and blocked player tasks; confirm that the primary play path is useful and gameplay guides are the editorial majority. SEO and build checks passing does not replace this editorial release check.


## User-required Hero media policy

Every image in the Hero region MUST come from verified real game media. Generated images, hand-drawn SVG posters, abstract illustrations, CSS/canvas illustrations and template artwork are forbidden in Hero, even when labeled decorative. Original logo/favicon/UI-icon exceptions do not apply to Hero. If no usable real game image can be verified, use a text-only Hero without an image panel.

Create hero-media.json with the exact gameName, mode image or none, source URLs, original source files in docs/research, SHA-256 hashes, BrowserOS Neo verification and rights basis. Image mode requires heroDesktop and heroMobile WebP files derived only by the documented resize/crop/compression recipe from those source bytes. Use scripts/verify-hero-media.mjs --prepare to prepare source-derived files. Mark the enclosing Hero element data-hero-region. No-image mode requires null/absent Hero asset config and no image, SVG, canvas or illustration panel in that region.

Do not remove or weaken the Hero media verifier or its prebuild/launch hooks. `scripts/verify-hero-media.mjs --prepare` verifies remote source bytes and derives local WebP assets; regular builds and `launch:check` verify the local raw source hash, derived WebP bytes, and rendered hero region. A media-validation rejection must be fixed with real game media or a text-only layout (`mode: "none"`); never bypass it with another upload method.

## Change log (for troubleshooting)

- Record every substantive site modification (initial launch, content/SEO updates, routing/navigation changes, ad or config adjustments, bug fixes) in `ops/changelog.md` (create the file if absent; keep it under `ops/` so it is never published into `out/`).
- Each entry must include the timestamp (Beijing time `YYYY-MM-DD HH:mm`), affected routes/files, a concise summary of what changed, and the reason/verification result so future traffic or indexing issues can be traced quickly.
