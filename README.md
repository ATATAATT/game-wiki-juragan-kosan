# Game Wiki Starter (V3 Monetized Portal)

Neutral Next.js 15 static-export starter for high-RPM multilingual game guide portals, built on the V2 content contract and SEO gates with a multi-surface display/rail/native ad layout:

- **Homepage (`WikiHome`)**: Asymmetric 2-column portal (`1fr + 300px` sticky sidebar with Wiki Navigation tree + Active Codes widget), zero display ads above the hero fold, Latest Updates + Start Here cards, Trending Now marquee, What Is encyclopedia panel, Explore matrix, FAQ, Final CTA, and 3 responsive ad bands (`728×90` desktop / `320×50` mobile + `300×250` mid-content + optional `home-hero-native`).
- **Category Hub (`CategoryPage`)**: Centered `896px` reading column with 3 responsive display ad bands (`hub-top`, `hub-mid-300x250`, `hub-bottom`).
- **Article Page (`ArticlePage`)**: Centered `896px` reading column (no sidebar clutter), dual fixed skyscraper rails at `>= 1280px` (left `160×300` + right `160×600`), above-the-fold horizontal `article-native` right below H1 + lede + meta (above cover image), uninterrupted prose body, end-of-article `300×250`, 2×2 Related Guides, post-related `728×90` / `320×50`, and `468×60` footer banner (`>= 520px`) across all indexable guide and `quick-guide` / Codes articles.
- **Modular Display & Native Ads**: Supports 7 independently toggleable display/rail/native snippets under `ads/` (lazy-mounted via `IntersectionObserver` + `matchMedia` with transparent dark-safe iframes).

The repository is deliberately buildable in protected template mode:

- every page is noindex;
- robots.txt disallows crawling;
- the production sitemap is empty;
- analytics and advertising are disabled;
- launch readiness fails while placeholder identity, content, or media remains.

## Create a project

Run from PowerShell:

    .\scripts\create-game-wiki.ps1 -GameName "Example Game" -Domain "examplegame.wiki" -SteamAppId "1234560" -DeveloperName "Example Studio" -TargetDirectory "I:\zct\seo\gamesssss\Example-Game"

The destination can be empty or a fresh, clean Git checkout containing only Git metadata and an optional `README.md`. The scaffold preserves the checkout's history and README. For a game outside Steam, omit `-SteamAppId` and pass the official game link with `-OfficialSiteUrl`. The new project starts in protected template mode.

Use the scaffold for copying. It keeps `components/ads`, creates empty HTML files under the root `ads/` from the placement registry, and copies only the neutral research template. This prevents missing advertising files and keeps previous games' research out of new projects. Run `npm ci` and `npm run verify` in the destination before editing the template content.

## Configuration

Project identity lives in project.config.json. Avoid duplicating game names, domains, App IDs, analytics IDs, and enabled locales in components.

## Commands

    npm install
    npm run dev
    npm run verify
    npm run test:content
    npm run template:check
    npm run launch:check

verify runs the content-gate regression tests, TypeScript, production export, output verification, and the static SEO audit.

template:check verifies that the starter or a newly scaffolded project remains protected, has no active analytics or locales, and contains no previous-game identity.

launch:check is expected to fail in the starter. It passes only after template mode is disabled and all required project identity, content, media, research, SEO, and policy work is complete.

## Content workflow

The default [content quality standard](docs/content-quality.md) requires >=800 substantive body words for every indexable gameplay guide in every enabled language, one primary keyword/search intent per canonical page, and natural wording. Approximately 3% keyword density is advisory, with no mandatory lower bound or indexing guarantee. Home, hub, supporting and policy/contact pages keep purpose-specific lengths. Both verify and launch checks enforce the production word gate; neutral placeholders stay protected and buildable. The generated report is `.next/content-quality-report.json`.

1. Use the local game-wiki-research skill and BrowserOS Neo.
2. Create a game-specific folder under docs/research.
3. Map researched intents into the category hubs and page records in lib/content.ts.
4. Replace neutral assets, update mediaPath and the assets object in project.config.json, and record every production file in the asset manifest.
5. Add natural localized records before enabling a locale in project.config.json.
6. Run npm run verify and npm run launch:check.
7. Complete the authorized domain-launch workflow.

The standard prompt's complete skill set is vendored under `.agents/skills/`, including `seo`, `cloudflare-pages-domain-launch`, `browseros-neo`, and the project-compatible `awesome-seo-writing` profile. After moving to a new computer, read [docs/agent-skill-portability.md](docs/agent-skill-portability.md) and run `powershell -ExecutionPolicy Bypass -File scripts/check-agent-workflow.ps1`. The prompt itself does not need to change.

Advertising starts disabled. After launch, paste approved tags into the matching files under `ads/` and redeploy. The template handles placement and viewport checks. See [the advertising guide](docs/ads.md).

## Content architecture

The starter uses a hub-and-answer model:

- **Two-level topical silo URLs (Scheme A)**: Category hubs live at `/<category>/` (e.g. `/guides/`, `/gameplay/`, `/platforms/`, `/issues/`), and editorial articles live at `/<category>/<game-slug>-<topic>/` (e.g. `/guides/template-game-beginner-guide/`, `/gameplay/template-game-builds/`), where `<game-slug>` is the hyphenated lowercase game name. Keep site-level utility/policy pages (`/about/`, `/sources/`, `/privacy/`, `/cookies/`, `/terms/`, `/disclaimer/`, `/contact/`) at root.
- `site.navigation.json` sets primary navigation order through `primaryRoutes`. List article URLs for direct links and hub URLs for dropdowns. The same order drives the homepage task links.
- `contentCategories` defines only hubs. Each hub needs at least **2** indexable guides with different `intent` values (recommended 2–4 hubs on every production V3 site so dropdown nav, breadcrumbs, and the sticky right-rail tree work as designed). For a standalone task covered by one guide, put its two-level article URL in `primaryRoutes` and register only the article in `site.routes.json`.
- Remaining hubs follow the explicit entries. If the menu still falls below `minimumPrimaryItems`, the template fills it with high-value direct links ranked by `navPriority`, then registered fallback routes.
- pages contains one player intent per route.
- PageKind selects an appropriate editorial shape without forcing every topic into the same layout.
- Quick answers, facts, tables, steps, cards, checklists, callouts, images, and links are reusable content blocks.
- claimIds reference shared facts in lib/claims.ts so player counts, release state, platforms, and other cross-page facts are not copied independently.

For example, the starter puts `/updates/template-game-release-date/` first as a direct link and uses `/guides/` as a hub for `/guides/template-game-beginner-guide/` and `/guides/template-game-achievements/`. To expand a standalone task into a hub, add the hub and its distinct guides under `/<category>/<game-slug>-<topic>/` in the content model and route registry, then put the hub URL in `primaryRoutes`. Add, merge, or remove categories as the game's research and coverage change.
