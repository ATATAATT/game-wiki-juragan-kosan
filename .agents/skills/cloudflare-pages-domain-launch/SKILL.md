---
name: cloudflare-pages-domain-launch
description: Fully automate launching or finishing a user-owned domain end to end on Cloudflare Free using Cloudflare Workers Static Assets (default for all new sites) or existing Cloudflare Pages deployments, with API-first automation and BrowserOS neo fallback, including production SEO, apex/www routing, GA4, immediate Google/Bing/Yandex onboarding, Email Routing, and crawler configuration. Use whenever a user asks to publish, deploy, connect, launch, finish, or repair a production domain; unless the user asks for an audit only, perform the whole workflow without handing routine steps back to the user and drive it to verified completion or an explicit irreducible automation blocker.
---

# Cloudflare Workers & Pages domain launch

**Default hosting target:** All **new** sites MUST deploy to **Cloudflare Workers Static Assets** via **Cloudflare Workers Builds** (GitHub-connected automatic builds running `npm run build` + `npx wrangler deploy`) and **Workers Custom Domains**. Only use Cloudflare Pages when maintaining an already-live Pages site (preserve existing Pages deployments during unrelated maintenance unless explicitly asked to migrate them to Workers).

This workflow prefers an authenticated Cloudflare API MCP with OpenAPI search and execution tools. It also uses BrowserOS neo access to the user's authorized registrar, Cloudflare fallback UI, Git provider, Analytics, webmaster accounts, and mailbox. A request to deploy, launch, or complete this workflow authorizes its normal minimal, reversible or read-back-verifiable external writes, browser actions, routine OAuth/account selection, accessible-mailbox verification, bounded rechecks, and same-launch resume/monitoring. Run these automatically without asking the user to click routine controls. Destructive DNS cleanup, replacement of unrelated resources, or inventing a new mailbox destination remains outside that authorization.

Use the authenticated Cloudflare API MCP first for supported Cloudflare account and zone operations. Use BrowserOS neo when the connector or required scope is unavailable, the public API lacks a supported schema, an interactive provider or mailbox gesture is required, or real-browser evidence is part of acceptance. Continue to use Neo for registrar, Analytics, webmaster, and other website actions without a purpose-built authorized connector. Never call undocumented/private Cloudflare endpoints or extract browser credentials to emulate API access.

Treat the workflow as one release, but start the DNS clock before doing release work. Apart from the minimum read-only checks needed to identify the exact domain, Cloudflare account, registrar account, and current nameservers, the first external mutation must be creating or reusing the Cloudflare zone and the second must be saving its assigned nameservers at the registrar. Do not begin local code changes, GA4 setup, advertising integration, Pages project creation, or webmaster onboarding before those nameservers are durably saved.

After the nameserver change is verified, batch site, SEO, privacy, advertising, and Analytics changes before the planned production commit. Push the code release once, connect or verify the Pages project's GitHub source integration for that repository and production branch, and let Cloudflare build the pushed commit automatically. Finish external onboarding, then push the final launch record once and verify its automatic deployment too. Direct uploads, Wrangler `pages deploy`, dashboard drag-and-drop, and ad hoc deployment APIs are not normal release paths; use one only when the owner explicitly requests a one-off emergency/manual deployment. A corrective release is allowed when live verification finds a real defect; the one-commit preference must never leave a known defect unfixed. Preserve unrelated changes and stage only task-owned files.

Maintain `ops/domain-launch-<domain>.md` throughout the launch. Use only these exact states:

- `In progress`
- `Completed`
- `Pending / propagating`
- `Not completed / blocked`
- `Not applicable`

Use a fixed matrix with `Item | Target | State | Evidence/channel | Next`. For `In progress`, record `next_action`; for `Pending / propagating`, record `ready_when`, `next_check_at`, and `resume_mechanism`; for `Not completed / blocked`, record `exact_blocker`, `automation_limit`, `retry_condition`, and `resume_action`. Use `-` rather than inventing values for completed or not-applicable rows. For every Cloudflare operation, record `API (<resource family>)` or `Neo fallback (<exact reason>)`; never record endpoint parameters, credentials, verification values, API secrets, private account identifiers, or raw API responses containing them.

Define the **canonical origin** separately from the **canonical homepage**. The origin is `https://<domain>` and its root URL is `https://<domain>/`; the homepage is the final direct-`200` URL, which may be `/` or a locale route such as `/en/`. Use the direct-`200` homepage for canonical tags and sitemap URLs. For webmaster onboarding, read the production homepage's `rel="canonical"`, verify that it is the direct-`200` sitemap URL within the verified property, and submit that canonical as the first indexing request. Submit the root URL separately only when it is the canonical or the user explicitly requests an additional root-URL submission.

## Completion contract

A request to deploy, launch, finish, complete remaining work, or "do the whole skill" is an end-to-end execution request, not a partial audit. Keep the task active across ordinary provider loading and propagation. Use bounded waits shorter than 60 seconds with concise progress updates, and continue independent work while a dependency settles.

`Pending / propagating` is a non-terminal execution state, not permission to finish the task. Start nameserver propagation first, then exhaust every independent code, Analytics, Email Routing, Cloudflare, Git, and Pages action. When DNS propagation is the remaining prerequisite, query activation/public delegation no more than once every three minutes. Prefer a same-thread heartbeat or launch-specific monitor scheduled for `last_check_at + 3 minutes`; otherwise use bounded in-task waits without one blocking sleep longer than 60 seconds. The end-to-end deployment request authorizes this same-launch continuation; do not require a second "monitor this" request. Do not send the terminal response while a safe authorized action, Neo fallback, deployment-state check, supported verification fallback, in-task wait, or scheduled resume is available.

Writing `next_check_at` into the launch record does not create a monitor. When the Codex automation/heartbeat capability is available and any DNS, custom-domain, certificate, or webmaster verification state remains `Pending / propagating`, create a task-owned heartbeat that wakes this same task every three minutes, checks only the pending states, continues newly unblocked work, and removes or completes itself once nothing remains pending. Read back the automation as active and record its evidence. If heartbeat automation is unavailable, stay in the current turn with bounded waits and checks; only the explicitly defined execution-environment blocker permits a terminal response.

An interactive browser step is not automatically manual. In the authorized Neo session, complete routine OAuth consent, choose the unambiguous matching account, use saved/session credentials through supported browser flows, and open verification links in an accessible mailbox. Never hand those routine steps back to the user. An irreducible automation blocker exists only when the provider enforces CAPTCHA, MFA or a human-only confirmation that the authorized session cannot satisfy; required credentials/account/destination are unavailable; or a material/ambiguous choice cannot be resolved from ownership context. Do not bypass provider security. Complete every independent task first, record the exact automation limit and retry condition, and do not claim completion. Missing API scope is not a blocker when Neo is authorized. Pure DNS, certificate, build, or verification propagation is not a manual blocker.

If the execution environment has no in-task wait and no resume/monitor mechanism, and all remaining work is provider-enforced propagation, record an `execution-environment blocker`, the exact next eligible check, and the unchanged launch record. This is a last-resort incomplete automation result, never a successful launch and never a reason to call propagation a user blocker.

Treat every write as provisional until its acceptance state is read back. "Loading", "submitted", "initializing", a success toast, or a successful click is not proof. Verify the durable setting, active rule, accepted queue item, live HTTP behavior, or deployed artifact before marking it `Completed`.

### Non-skippable launch gates

These gates correspond to recurring silent-failure modes and must have separate matrix rows. A nearby successful action does not satisfy them:

| Gate | Required durable evidence |
| --- | --- |
| Google DNS verification | In GSC Domain verification, switch the DNS provider selector directly to **Any DNS provider** (`任何 DNS 提供商`), write and read back the exact TXT record in Cloudflare via API (or Neo fallback), and read GSC ownership as verified without triggering the Cloudflare Domain Connect popup. If an `Authorize DNS records from Google` popup tab was already opened, either verify the exact domain + TXT record and click `Authorize` or close it after API TXT verification succeeds; never leave an unclicked authorization tab behind or treat it as a blocker. |
| Cloudflare Web Analytics / Browser Insights | Zone RUM/Web Analytics reads `off`, no Pages analytics tag is attached, and any matching account-level RUM ruleset reads disabled; after the domain is live, a fresh cache-busted DOM/network check contains no Cloudflare RUM beacon. |
| Email Address Obfuscation | Zone setting reads `off`; after the domain is live, fresh HTML contains no `email-decode.min.js` and public `mailto:` links remain direct. In Neo, find the semantic setting even when Cloudflare places it under `Scrape Shield` instead of `Security → Settings`. |
| Workers / Pages custom-domain DNS | For Workers (default): each hostname is attached via `PUT /accounts/{account_id}/workers/domains` and its Cloudflare-managed proxied DNS record (`AAAA 100::`) is read back; for legacy Pages: each hostname is associated with the Pages project and an exact proxied CNAME exists and is read back. Association without DNS, or DNS without association, is incomplete. |
| Propagation continuation | An active three-minute same-task heartbeat is read back, or bounded in-turn checks are still running. A timestamp written only in Markdown is not a continuation mechanism. |
| GA4 | A dedicated property and canonical stream are read back, and exported/live `<head>` contains the matching route-wide tag. Do this during DNS propagation; active apex DNS is not a prerequisite. |
| First indexing URL | Google, Bing, and Yandex first receive `https://<domain>/`; a distinct direct-`200` locale homepage may be submitted second. |

### Failure classification and recovery

| Observation | Required next action | Not sufficient to stop |
| --- | --- | --- |
| Cloudflare connector missing or scope confirmed unavailable | Record the reason once and immediately continue in the existing Neo session | Retrying capability discovery or asking for another authorization |
| Dashboard deep link is `404`, moved, or missing a control | Start from the account and exact zone, use current navigation and settings search, then inspect the current public UI or documentation | Calling the feature unavailable from one stale URL |
| UI says loading, saving, initializing, or submitted | Let it settle and read back the durable state | Treating a click or toast as acceptance |
| DNS, SSL, Pages, or verification is propagating | Continue the independent dependency graph, then perform one eligible bounded check or schedule same-task resume | Ending after the first miss |
| `429` or transient `5xx` | Honor `Retry-After` or use bounded provider-aware backoff | Bypassing a transient API failure with private dashboard endpoints |
| Automatic provider verification fails | Use the supported DNS fallback; for GSC write its TXT through API or Neo first | Switching immediately to a method that needs another code deployment |
| Zone RUM reads `off` but live HTML still receives `static.cloudflareinsights.com/beacon.min.js` or `/cdn-cgi/rum` | In Neo open the exact zone's **Speed > Real user monitoring**, choose **Disable completely**, confirm **Disable RUM**, then wait for bounded edge propagation and recheck in a fresh cache-busted tab. Paginate the account RUM site list through `result_info.total_pages` and verify the matching domain's `ruleset.enabled` is `false` | Trusting the zone value, the Pages Metrics `Enable` button, a first-page-only account listing, or purging cache |
| OAuth, account choice, or mailbox confirmation appears | Complete it in the authorized Neo session when the account/destination is unique and accessible | Treating every interactive screen as manual |
| Credentials unavailable, CAPTCHA, MFA, provider-enforced human confirmation, material consent, or unresolved ambiguous account choice | Complete all independent work, record the exact automation blocker and retry condition, and do not bypass security or claim success | A generic "no permission" conclusion or repeated request for user clicks |

## Release matrix

Before the zone/nameserver critical path, create only the minimum identity row needed to prevent a wrong-account or wrong-domain write: exact domain, Cloudflare account, registrar, and current nameservers. Immediately after the registrar read-back confirms the assigned Cloudflare nameservers, expand it into a compact matrix covering:

- repository, production branch, Pages Git source integration, automatic production deployment state, build command, output directory, and code release commit;
- canonical origin and direct-`200` canonical homepage;
- `robots.txt`, sitemap, metadata, structured data, static routes, Privacy, Terms, About, and Contact pages;
- public contact address and its `mailto:` rendering;
- supplied advertising units and responsive placements, when applicable;
- Cloudflare zone, registrar nameservers, Pages project, apex, `www`, SSL, and redirect;
- Crawler Hints, `Block AI training bots = Do not block (allow crawlers)`, `Manage your robots.txt = Disable robots.txt configuration`, and crawler-access checks;
- a dedicated `Cloudflare Web Analytics / Browser Insights` row, defaulting to off unless the owner explicitly retains it;
- a separate `Email Address Obfuscation` row, defaulting to off and located by semantic label under the current `Scrape Shield` or `Security` UI;
- intended API endpoint or `Neo fallback` reason for each Cloudflare operation;
- dedicated GA4 property, canonical web stream, and site-wide tag;
- Google Search Console, Bing Webmaster Tools, and Yandex Webmaster verification, sitemap, canonical-homepage-first indexing, and any explicitly requested additional root-URL submission;
- Email Routing destination, verification status, custom address, and Cloudflare-created MX/TXT records;
- final live checks, launch-record consistency, and Git handoff.

Resolve missing items from the repository and authorized accounts when safe. Do not delay the zone creation and registrar nameserver write to discover code, advertising, GA4, or email details that can be resolved during propagation. Defer webmaster-property discovery and setup until `FIRST_INDEXABLE_PRODUCTION`. Email Routing, all three webmaster platforms, GA4, and crawler configuration are required gates when their authorized accounts are available. If an owner-approved destination, login, mailbox verification, or required choice is unavailable to automation, use `Not completed / blocked` with the exact automation limit and retry condition; never invent data, silently omit a gate, or ask the user to perform a routine dashboard step.

## Required execution order

DNS propagation is normally the longest dependency, so its clock starts before code work. This ordering is mandatory unless the owner explicitly asks for a different sequence:

1. Perform only the minimum read-only safety preflight: identify the exact domain, Cloudflare account, registrar account, current nameservers, and whether the exact Cloudflare zone already exists. In the same preflight, inventory the authenticated Cloudflare connector once against the resource families in **Cloudflare API-first execution**, cache the supported/scope result, and select the channel for each operation. Do not inspect or edit local release code yet.
2. Find or create the exact Cloudflare Free zone, read back its assigned nameservers, then immediately open Spaceship or the actual registrar, select custom/external nameservers, save both exactly, and read back the durable registrar state. These are the first external writes. Record `dns_started_at`, mark activation `Pending / propagating`, and start the three-minute DNS clock.
3. Only after the registrar read-back, expand the release matrix and perform all work that can overlap propagation. Execute supported Cloudflare work in API batches grouped by resource family, with one compact read-back batch after each write batch; do not navigate the dashboard between individual API-capable operations. First establish the Cloudflare client-injection baseline: read and disable Web Analytics / Browser Insights and Email Address Obfuscation as two separate operations, then read both back. Next create the dedicated GA4 property and canonical web stream; do not wait for zone activation or a live apex because GA4 account setup and release-code integration are independent of DNS. Batch SEO, Analytics, privacy, legal, contact, advertising, sitemap, favicon, and layout code; prepare or configure Email Routing and crawler controls wherever the zone state permits; and complete other independent Cloudflare settings. Do not create webmaster properties yet, and do not create or deploy the Pages project before the release commit is pushed.
4. Enforce the **pre-commit release gate**, run local validation and a clean static export, make the planned production commit, push it, and read back the remote branch commit.
5. Only after the release commit (including a valid `wrangler.jsonc` with `assets.directory: "./out"`, `html_handling: "auto-trailing-slash"`, `not_found_handling: "404-page"`, `workers_dev: false`, `preview_urls: false`, and `observability` enabled) is on the remote branch, deploy via **Cloudflare Workers Static Assets + Workers Builds** (default for all new sites):
   - Create or reuse the Worker via `POST /accounts/{account_id}/workers/workers` (matching `name` in `wrangler.jsonc`, `subdomain: { enabled: false, previews_enabled: false }`, and `observability` enabled) and capture its `id` (`script_tag`).
   - Read an existing valid `build_token_uuid` via `GET /accounts/{account_id}/builds/tokens` (use Neo only if no build token exists or interactive GitHub OAuth is required, then resume API immediately).
   - Connect the GitHub repository via `POST /accounts/{account_id}/builds/workers` with `script_tag`, `git_repository` (`provider_type: "github"`, `provider_account_id`, `provider_account_name`, `repo_id`, `repo_name`, `branch: "main"`), `production_settings` (`build_command: "npm run build"`, `deploy_command: "npx wrangler deploy"`, `build_token_uuid`, `root_directory: "/"`, `path_includes: ["*"]`, `path_excludes: []`, `build_caching_enabled: true`), and `previews_enabled: false`.
   - Start the initial build via `POST /accounts/{account_id}/builds/workers/{script_tag}/builds` (`{ branch: "main" }`) if none started automatically, then monitor `GET /accounts/{account_id}/builds/builds/{build_uuid}` until `status === "stopped"` and `build_outcome === "success"`.
   - Immediately after that build succeeds, attach apex first and `www` second via `PUT /accounts/{account_id}/workers/domains` (`{ hostname, service: "<worker-name>", zone_id, environment: "production" }`). Inspect zone DNS first and remove any conflicting stale A/AAAA/CNAME on apex/`www` if present; Cloudflare automatically creates proxied `AAAA 100::` Worker DNS records when attaching custom domains. Re-read both `/workers/domains` and zone DNS records, then create or patch the zone-level `www`-to-apex `301` Redirect Rule through Rulesets while preserving path and query. Read back all configurations even if activation or certificates remain pending.
   - *(Legacy Pages maintenance only)* If updating an already-live Pages site, keep its Pages Git source integration and Pages custom-domain CNAME workflow.
6. Continue every remaining action that does not require active public delegation: Email Routing destination work, supported zone settings, deployment checks, launch-record updates, and any custom-domain/certificate preparation the provider accepts. If a custom-domain association, Email Routing, or another zone operation requires activation, leave only that dependent action pending rather than stopping the rest. A configured redirect is not behaviorally `Completed` until a live request proves it.
7. After all other eligible work is exhausted, check Cloudflare activation and public nameserver delegation. If they are not ready, record `last_check_at` and immediately create/read back the same-task three-minute heartbeat when automation is available. The heartbeat prompt must name the domain, launch-record path, pending checks, and stopping condition, and must continue downstream work as soon as a check becomes ready. If automation is unavailable, continue bounded in-turn waits and checks. Do not merely record a future timestamp, hammer the provider, or finish the task while propagation is the only remaining dependency.
8. Once delegation is active, finish any pending apex/`www` or certificate activation, Email Routing, and activation-dependent crawler settings. Verify the preconfigured redirect with redirect-following disabled: `www` must return `301` to apex with the original path and query preserved. Then verify the exact release commit is live, the direct-`200` canonical homepage is crawlable, live `robots.txt` allows indexing and names the correct sitemap, sampled sitemap URLs return direct `200`, and bot/WAF behavior permits Google, Bing, and Yandex.
9. That fresh, no-cache check triggers `FIRST_INDEXABLE_PRODUCTION`. Only now create or reuse the Google Search Console, Bing Webmaster Tools, and Yandex Webmaster properties; add and read back their supported DNS verification records; verify ownership independently; submit the sitemap; and request indexing first for the verified direct-`200` URL declared by the production homepage's `rel="canonical"`. One platform must not block the other two.
10. Run the corrective loop. If live verification finds a defect, fix it, rebuild, push a corrective commit, wait for the automatic Git-backed Pages deployment of that commit, and rerun only failed checks.
11. Re-scan every matrix row from fresh evidence, reconcile the recorded release commit with local HEAD, the remote branch, Pages, and the live artifact, update the launch record, run `git diff --check`, commit only task-owned record changes, push, confirm the remote branch, and wait for Cloudflare's automatic deployment of that final commit.

The three-minute interval is a narrow exception for nameserver propagation after independent work is exhausted; it is not a general polling interval for Pages builds, provider saves, or normal maintenance pushes. The "do not poll after a Git push" rule applies only to ordinary maintenance pushes. An initial launch, a corrective release required for a gate, or an explicit end-to-end completion request already authorizes waiting for and verifying the deployed artifact.

## Cloudflare API-first execution

Run one capability preflight and make its result the channel plan for the launch. Confirm `cloudflare_api.search`, `cloudflare_api.docs`, and `cloudflare_api.execute` are available and authenticated to the owner-approved account; search the current public OpenAPI schema for every required resource family and required scope in as few searches as the connector supports. Do not rediscover the same capability before each operation. Look up the exact zone and project rather than guessing or exposing their identifiers.

Use this mandatory channel matrix. An item in **API default** must not be performed in the Cloudflare dashboard merely because the UI is familiar or already open.

| Work | API default | Allowed Neo exception |
| --- | --- | --- |
| Account and zone | Zones: list/get/create, activation status/check, nameserver read-back | Connector absent or the required account/zone scope is confirmed unavailable |
| Workers & Workers Builds (default) | Workers: `GET`/`POST`/`PATCH /accounts/{account_id}/workers/workers`; Builds: `GET /builds/tokens`, `POST /builds/workers`, `POST /builds/workers/{script_tag}/builds`, `GET /builds/builds/{build_uuid}` + `/logs` | Interactive GitHub/GitLab OAuth or first-time build token creation only; resume API immediately afterward |
| Workers Custom Domains & DNS (default) | Workers Domains: `GET`/`PUT`/`DELETE /accounts/{account_id}/workers/domains` (auto-creates proxied `AAAA 100::` DNS); DNS Records: list/create/update/delete for verification records and stale conflict cleanup | Current public schema or confirmed scope cannot perform the exact operation |
| Legacy Pages project & domains (existing sites only) | Pages Projects & Domains: list/get/update/source configuration and deployments read-back | Interactive GitHub/GitLab OAuth only; resume API immediately afterward |
| Redirects | Rulesets/Single Redirects: list/create/update/read-back while preserving unrelated rules | Current public schema or confirmed scope cannot perform the exact operation |
| Zone client settings and analytics | Zone Settings for `rum` and `email_obfuscation`; account RUM Site Info paginated list and update; Pages analytics attachment/tag read-back when exposed | Use Neo for the documented **Disable completely** RUM recovery when API state is off/disabled but fresh live evidence still shows injection, or when the current public schema lacks the required control |
| Email Routing | Email Routing settings, DNS records, destination-address creation/listing, rules creation/update/read-back | Opening a destination verification email or provider-enforced interactive confirmation |
| Bots, robots, crawler and WAF controls | Bot Management for `ai_bots_protection` and managed robots/Bot Preference Sync; Rulesets/WAF reads; Crawler Hints through Zone Settings only when the current public schema exposes it | Crawler Hints or another exact control is absent from the current public schema/scope; verify the semantic setting in Neo |

Apply these rules to the matrix:

1. Read current state, compute the smallest required diff, execute only that diff, then read it back through the API. Prefer additive or patch operations over replacement and preserve unrelated DNS records, rules, routes, destinations, and project settings.
2. Batch related reads, independent idempotent writes, and their read-backs when safe. If the connector has a native batch facility, use it; otherwise issue independent API calls concurrently while preserving dependencies. Return compact evidence such as `{ operation, resource_family, status, changed, verified, next }`, not full response bodies.
3. API success remains provisional until read back. For traffic behavior, client-script injection, SSL, redirects, and rendered artifacts, the API read-back is configuration evidence and the final cache-busted HTTP/Neo check is still mandatory acceptance evidence.
4. Neo is permitted only for an interactive provider OAuth gesture, mailbox verification, registrar work, an exact operation missing from the current public API/schema or granted scope, the documented live-RUM recovery, or final real-browser acceptance. Record the exact exception beside the operation. Dashboard convenience, API unfamiliarity, a stale deep link, or one invalid API parameter is not a fallback reason.
5. If the connector is absent at preflight, record that once and use Neo for Cloudflare work. If it disappears mid-launch, preserve all API-completed state, record the exact disappearance point once, and use Neo only for unfinished work; never replay completed writes or repeatedly probe for the connector in the same launch.
6. Correct invalid parameters from the current schema; honor rate limits and `Retry-After`; do not hide API mistakes or transient failures with blind fallback. Never use undocumented dashboard endpoints, exported cookies, private credentials, or broad resource replacement.

## BrowserOS neo discipline

- Use one task-owned tab per platform and reuse it instead of opening duplicates.
- Do not open Cloudflare pages for work already completed and read back through the API.
- Prefer one Neo flow per platform. Combine observe, fill, submit, wait-for-text, and verification instead of alternating granular calls with full snapshots.
- Read only the relevant panel or a small DOM result. Never dump full dashboards, minified HTML, tool descriptions, or build artifacts to prove one value.
- Prefer targeted evidence: visible status, canonical href, script source, `dataLayer`, response status, control state, dimensions, and scroll metrics.
- Use screenshots for visual questions or when a control state cannot be read semantically.
- Do not spend wake-ups checking initial nameserver propagation while independent work remains. After that work is exhausted, perform one compact activation/delegation check per three-minute eligible wake-up. Never replay completed registrar, Pages, or webmaster actions.

### Neo discovery and interaction recovery

- A deep-link `404` proves only that the route is stale. Return to the account and exact zone, inspect current sidebar labels, use dashboard search, and consult the current public UI or documentation. Only a current UI message that the feature is unavailable, unsupported by the plan, or unauthorized can support a blocker.
- If a reference is stale or covered, re-snapshot once and interact with the visible labeled control or container. If accessibility remains incomplete, inspect its focused bounds or checked state, then use a coordinate or ordinary DOM interaction on that visible control. Never use this to reach private endpoints or extract credentials.
- After an action, wait for loading to settle and read the durable state. If switch semantics are omitted, use a focused screenshot or `aria-checked`/checked-state read.
- Do not repeat a failed click without changing the observation or interaction strategy.

## Cloudflare zone and registrar

1. After only the minimum domain/account/registrar identity check, find the exact zone or create it on the Free plan, then capture assigned nameservers. Do this before local code, GA4, advertising, Pages, or webmaster work.
2. Review DNS before deleting anything. Remove only records explicitly covered by the owner's cleanup scope and verify the remaining set.
3. Immediately go to Spaceship or the actual registrar, choose custom/external nameservers, enter both exactly, save, and capture the durable success state. Do not put another setup task between zone creation and this registrar write.
4. Use the public activation-check endpoint when supported; otherwise use Neo for the current equivalent of **I updated my nameservers**. Record the start time and continue directly to all independent work; do not pause for DNS.
5. When independent work is finished and activation remains pending, query activation/public delegation at three-minute intervals using a same-task heartbeat or monitor. Stop this loop immediately after durable activation is observed.

## Pre-commit release gate

Do not make the planned production code commit until all currently known code changes are present:

- the dedicated GA4 property and canonical web stream exist;
- the matching site-wide Google tag and privacy disclosure are included;
- exported HTML places both the external GA script and matching inline configuration inside `<head>` with the same measurement ID;
- SEO, legal, About, and Contact pages contain real, non-placeholder information, and `/contact/` renders a direct clickable `<a href="mailto:contact@<domain>">` link BEFORE the first commit (avoiding an avoidable post-launch corrective push and extra Cloudflare build);
- for Steam Hero media in `hero-media.json`, prefer the official Steam Store API CDN host `shared.akamai.steamstatic.com` over `shared.fastly.steamstatic.com` when both carry the same verified screenshot;
- `robots.txt`, sitemap, canonical URLs, metadata, structured data, and internal links pass local checks;
- every sitemap `<lastmod>` is a stable ISO calendar date in exact `YYYY-MM-DD` form; never serialize a JavaScript `Date`, build timestamp, time, or timezone into `<lastmod>`;
- no known selected webmaster verification method still requires a code change;
- the production build/static export succeeds;
- for game-wiki sites, the configured content gate passes in every enabled language: each indexable gameplay guide has >=800 substantive body words, one primary keyword/search intent per canonical page, and an evidence/readability review. Around 3% density is advisory only; do not stuff keywords or pad home, hub, supporting or policy pages. Use the project's `docs/content-quality.md` when present;
- supplied ad units pass the local responsive checks.

This gate keeps the normal launch to one production code commit. It does not prohibit a corrective commit after a defect is discovered on the live artifact.

## Cloudflare Workers Static Assets (Default) & Legacy Pages

### Default path for all new sites: Cloudflare Workers Static Assets + Workers Builds

1. Ensure the repository contains `wrangler.jsonc` with `name` matching the intended Worker name (e.g., `<site-slug>-wiki`, lowercase `[a-z0-9-]`), current `compatibility_date`, `"workers_dev": false`, `"preview_urls": false`, `"observability": { "enabled": true, "traces": { "enabled": true } }`, and `"assets": { "directory": "./out", "html_handling": "auto-trailing-slash", "not_found_handling": "404-page" }`. Do not add a `main` Worker script unless server-side execution is explicitly needed — pure static assets serve unlimited free requests and honor `out/_headers` and `out/_redirects` natively.
2. Push the validated production commit first. Batch the Workers setup API calls cleanly instead of exploring one endpoint per turn: in one Cloudflare MCP `execute` script, list existing Workers (`GET /accounts/{account_id}/workers/workers`) and read an existing valid `build_token_uuid` (`GET /accounts/{account_id}/builds/tokens`), then reuse or create the Worker (`POST /accounts/{account_id}/workers/workers`) with `name` exactly matching `wrangler.jsonc`, `subdomain: { enabled: false, previews_enabled: false }`, and `observability` enabled, recording its `id` (`script_tag`).
3. Connect GitHub automatic builds via `POST /accounts/{account_id}/builds/workers` with `provider_type: "github"`, exact `provider_account_id`, `provider_account_name`, `repo_id`, `repo_name`, `branch: "main"`, `production_settings: { build_command: "npm run build", deploy_command: "npx wrangler deploy", build_token_uuid, root_directory: "/", path_includes: ["*"], path_excludes: [], build_caching_enabled: true, environment_variables: {} }`, and `previews_enabled: false`. Confirm `auto_build_enabled: true`.
4. Trigger the initial build via `POST /accounts/{account_id}/builds/workers/{script_tag}/builds` (`{ branch: "main" }`) if not already queued, then monitor `GET /accounts/{account_id}/builds/builds/{build_uuid}` (and `/logs` on failure) until `status === "stopped"` and `build_outcome === "success"`. Every subsequent push to `main` automatically runs a `push_event` build.
5. Immediately after that build succeeds, execute one Cloudflare MCP batch to inspect conflicting stale A/AAAA/CNAME records on apex/`www`, attach apex first and `www` second via `PUT /accounts/{account_id}/workers/domains` (`{ hostname, service: "<worker-name>", zone_id, environment: "production" }`) — Cloudflare automatically provisions proxied `AAAA 100::` DNS records — read back both `/workers/domains` and zone DNS records, and create or patch the zone-level `www`-to-apex `301` Redirect Rule through Rulesets preserving path and query.
6. Verify live HTTPS behavior (`200` on apex, `301` on `www`, `_headers`, `_redirects`, and `404` on a missing route).

### Legacy Pages (only when maintaining an existing Cloudflare Pages site)

1. Do not create new Pages projects for new sites unless explicitly requested. For existing Pages sites, keep Git source integration (`source.type === "github"`, `path_includes: ["*"]`, `path_excludes: []`, `root_dir: ""`), verify automatic production deployments for the pushed commit, and maintain Pages custom domains plus proxied `*.pages.dev` CNAME records.

## Webmaster fast lane

Treat Google Search Console, Bing Webmaster Tools, and Yandex Webmaster as P0 release gates with two phases.

### Phase A: begin only after production is indexable

1. Do not open, add, or verify Google Search Console, Bing Webmaster Tools, or Yandex Webmaster properties during the initial nameserver-propagation window. First finish the code release, Pages deployment, active delegation, custom domain, and live indexability checks.
2. At `FIRST_INDEXABLE_PRODUCTION`, add or reuse the canonical properties and select supported DNS verification. Collect the three ephemeral verification values, batch their DNS writes through API or Neo, and read the records back. Never write values to the launch record or chat.
3. Attempt all three verifications independently. If a verification lookup misses, keep only that platform `Pending / propagating`, continue the other platforms, and schedule its next eligible check. Do not remove verification records after success.

### Phase B: `FIRST_INDEXABLE_PRODUCTION`

As soon as the exact production release and live indexability checks in the required execution order pass, pause lower-priority work. For each platform:

1. finish ownership verification;
2. submit the same production sitemap, `https://<domain>/sitemap.xml`;
3. read the homepage's declared `rel="canonical"` from the exact production artifact, verify that URL belongs to the verified site property and returns direct `200`, then request indexing or reindexing for that canonical URL first;
4. read back `verified` plus a durable sitemap/indexing queue entry such as `accepted`, `queued`, `processing`, or `request received`.

One platform's failure must not block the other two. Mark its submission action `Completed` when ownership is verified and the UI durably shows the sitemap and canonical-URL indexing request as `accepted`, `queued`, `processing`, or `request received`. Eventual crawling, indexing, and ranking are search-engine outcomes, not launch blockers. A transient toast or an unreadable "submitted" message is not durable evidence. If a platform genuinely does not offer an indexing action for the account/site, record `not offered` with current UI evidence rather than inventing success.

- **Single DNS batch across all three platforms + one platform per Neo `run` (saves 4–8 extra turns and avoids 60s timeouts):** never combine Bing and Yandex in the same `browseros-neo.run` script (they easily exceed the 60s `run` cap). Instead, issue `gsc-onboard.mjs --action token`, one dedicated Bing `run`, and one dedicated Yandex `run` in parallel in the same turn to collect all three verification values, write all three DNS records to Cloudflare in **one single `cloudflare-api` `execute` batch**, read them back once, and then run verification + submission per platform in parallel.
- **Google Search Console (API-first for verification + sitemap, Neo only for URL Inspection indexing or fallback):**
  1. First run `node "<hot_key_root>/scripts/gsc-onboard.mjs" --action token --domain <domain>` (e.g., `I:\zct\seo\hot_key-main\hot_key-main\scripts\gsc-onboard.mjs`) to obtain the `google-site-verification=...` DNS TXT value via the official Google Site Verification API without opening a browser or triggering Cloudflare Domain Connect.
  2. Batch that TXT record together with Bing CNAME and Yandex TXT in one Cloudflare API write + read-back.
  3. Run `node "<hot_key_root>/scripts/gsc-onboard.mjs" --action verify-and-submit --domain <domain>` to verify DNS ownership, add `sc-domain:<domain>`, submit `https://<domain>/sitemap.xml`, and read back durable sitemap status in ~2 seconds.
  4. Only fall back to Neo for GSC verification/sitemap if the script returns `ok: false` (in Neo, immediately switch the DNS provider selector away from `Cloudflare.com` to **Any DNS provider** (`任何 DNS 提供商`) in one script and never click `Start verification` while `Cloudflare.com` is selected).
  5. Open GSC in BrowserOS Neo ONLY for `URL Inspection → Request indexing` (not exposed by Google API). **URL Inspection 404 & custom-button guard:** never navigate to deep-link `/search-console/inspect?...` (returns `404`); open `https://search.google.com/search-console?resource_id=sc-domain%3A<domain>`, click the left sidebar **`网址检查` / `URL inspection`** item (which focuses the top inspect bar), `type("https://<domain>/\n")`, and wait for `请求编入索引` / `Request indexing`. Because GSC renders that control as a custom `[role="button"]`/`span` rather than a native `<button>`, click it via `evaluateInPage` matching `[role="button"], button, span` with exact trimmed text `请求编入索引` or `Request indexing` (calling `(el.closest('[role="button"], button') || el).click()`), then wait for `已请求编入索引` / `Indexing requested` / `已在优先抓取队列中`. **Timeout guard:** live URL availability checks take 20–40 seconds per URL, so **never combine 2+ URLs in a single Neo `run` script**; inspect and click `Request indexing` for **1 URL per Neo `run` call** (canonical homepage first; optional core guide in a separate `run` call). Only use a code-dependent fallback when DNS is genuinely unavailable and record why; before any GA-based attempt, verify that the matching Google tag is actually inside live `<head>`.
- **If a Cloudflare Domain Connect popup tab (`Authorize DNS records from Google`) is already open:** treat it as routine launch scope, never a human-only blocker. Either locate the tab via `tabs(action="list")` (including under `User's tabs` in the same tab group), verify the exact domain and TXT record, and click `Authorize`, or close the redundant popup tab once API TXT verification succeeds so no unclicked authorization tab is left behind.
- **Bing Webmaster Tools:** in a dedicated Neo `run`, add the canonical HTTPS site (`https://<domain>/`). If the verification panel opens without immediately displaying `verify.bing.com`, do NOT repeatedly re-click `Add a site` or look only for a native `<button>` — Bing renders the **CNAME** option as a collapsible custom DOM control (`button, [role="button"], div, span`). Click the visible element matching `/^CNAME$/i` or `/Add CNAME record/i` via `evaluateInPage` to expand the panel and extract the 32-hex host label + `verify.bing.com` target in the same `run` (write it in the shared Cloudflare API DNS batch with `proxied: false`). After DNS write, verify, submit `https://<domain>/sitemap.xml`, and submit the canonical homepage via URL Submission in one dedicated `run`, confirming durable acceptance via `URLs submitted today` or table rows. Use IndexNow only when it was already configured or its key file was included before the production commit; never introduce a key file during Phase B and force an avoidable corrective deployment.
- **Yandex Webmaster:** **never include a trailing slash** when adding the site URL (`https://<domain>`, NOT `https://<domain>/` — Yandex rejects trailing slashes!). Dismiss any initial modal/banner overlay first, target the explicit site URL input + `Add` button, then navigate directly to `https://webmaster.yandex.com/site/https:<domain>:443/settings/access/`, select the **`DNS record`** tab, extract `yandex-verification: <hex>`, and add the apex TXT record in the shared Cloudflare API DNS batch. On the verification screen, click **`Verify`** (NOT `Check` — Yandex English UI labels the action **`Verify`**), confirm role = `Owner`, submit `https://<domain>/sitemap.xml`, and request `Reindex pages` for the verified direct-`200` homepage canonical first when offered.

For all three platforms, derive the first submitted URL from the homepage's production `rel="canonical"`; do not assume it is `https://<domain>/`. Confirm that the canonical is present in the production sitemap, stays within the verified property scope, and returns direct `200` without a redirect. If the canonical is invalid or outside the verified scope, fix the site's canonical/sitemap contract and redeploy before requesting indexing. Submit `https://<domain>/` separately only when it is itself the declared canonical or when the user explicitly asks for an additional root-URL request.

Record separate verification, sitemap, and indexing evidence for each platform, without tokens or private account identifiers.

## Zone-dependent configuration

Preconfigure what the zone accepts after the exact Pages deployment; verify traffic-dependent behavior after activation:

1. Immediately after Pages deployment, add/associate apex and `www` through Pages if not already present, then read both states back. Inspect exact apex and `www` DNS records. For each successfully associated hostname whose required proxied record is absent, create or patch the record to the project's verified `*.pages.dev` hostname and read it back; do not wait for domain validation with missing DNS. Inspect existing `www` DNS before creating anything and do not create a duplicate record. If the provider refuses the association until zone activation, record that exact dependent operation as `Pending / propagating` and retry it immediately after activation.
2. Before waiting for delegation, create or patch the public Rulesets redirect so `www.<domain>` redirects with `301` to the apex while preserving original path and query. Preserve unrelated rules and read back the enabled rule. Treat this as configuration evidence only. After activation, first use an HTTP check with redirect following disabled to prove the `301` and exact `Location`; then use a real browser to confirm the final page, path, and query behavior.
3. Configure Email Routing as a required gate. Reuse the intended verified account-level destination when available; otherwise create the owner-approved destination and complete its verification email in Neo. Create the custom routing address, preserve Cloudflare-created MX/TXT records, and read back the active rule.
4. Find current public API fields for **Block AI training bots = Do not block (allow crawlers)** and **Manage your robots.txt = Disable robots.txt configuration**. Use API only when its current schema supports those fields; otherwise set and verify the exact visible values in Neo.
5. Search the current public API for **Crawler Hints** each launch. If unsupported, locate it through current Neo navigation. A common current location is **Caching > Configuration > Crawler Hints Beta**, but match the semantic label rather than relying on a deep link. Enable it, wait for saving to settle, and read back `on`/checked.
6. Verify no zone-level bot or WAF rule independently blocks Google, Bing, or Yandex crawlers. Record the channel, all three exact crawler settings, and access result.
7. Minimize Cloudflare-injected client-side scripts before the performance acceptance check. Treat these as two separate mandatory operations and launch-record rows, never as one generic privacy/performance check:
   - Disable **Web Analytics / Browser Insights** at every injection layer. Confirm the Pages project has no attached Web Analytics tag unless explicitly retained. List account-level Web Analytics site records across every page reported by `result_info.total_pages`; a first-page miss is not evidence that no record exists. Locate any record whose host or ruleset zone matches the launch domain and read back `ruleset.enabled: false`. `auto_install` describes how the site record is managed and may remain `true` while its ruleset is disabled, so it is not an acceptance signal by itself and must not be forced to `false` through an undocumented/private endpoint. Also read the zone RUM setting: `off` is valid, and `manual` is valid only when no manual snippet exists and fresh HTML/network evidence contains neither `beacon.min.js` nor `/cdn-cgi/rum`. If the zone reads `off` but a live response still receives the beacon, use Neo on the exact zone's **Speed > Real user monitoring** page, choose **Disable completely**, confirm **Disable RUM**, and wait for bounded edge propagation. Reopen the canonical URL in a new cache-busted tab and verify both the DOM's script sources and `performance.getEntriesByType('resource')`; then rerun the production PageSpeed third-party audit. Do not purge cache or toggle RUM on first: a durable disabled ruleset plus fresh no-beacon evidence is the correct recovery. Do not treat a null Pages tag, a disabled-looking dashboard, or a single zone setting as completion.
   - Disable **Email Address Obfuscation**, read `email_obfuscation` as `off`, and after launch confirm fresh HTML contains no `email-decode.min.js` and public `mailto:` links remain direct. In Neo, current accounts may expose this under **Scrape Shield** or **Security → Settings**; locate the visible semantic label rather than relying on one fixed route.
   Use the current public API when its schema supports each setting; otherwise use Neo and record the fallback reason. Do both during the propagation overlap window and repeat their live-artifact checks after the canonical domain is active.

## Static SEO and information-page checks

Run these checks before initial deployment and every SEO-related release:

- `robots.txt` names the production sitemap URL.
- `sitemap.xml` contains only final canonical HTTPS URLs and no URL that returns `3XX`.
- Every sitemap `<lastmod>` contains only a real content-update date in exact `YYYY-MM-DD` form, for example `2026-10-02`. Do not emit `T`, hours, minutes, seconds, milliseconds, or a timezone. Prefer a per-page content date when known; otherwise use the stable release date, never the current build time. Parse the generated XML after the production build and fail validation unless every `<lastmod>` matches `^\\d{4}-\\d{2}-\\d{2}$` and is a valid calendar date.
- Every `rel="canonical"` resolves directly to `200`; internal navigation uses those same final routes.
- Titles, descriptions, Open Graph data, image alt text, structured data, and crawler-readable primary content exist in static HTML.
- Privacy, Terms, About, and Contact pages are linked from discoverable navigation/footer where appropriate, contain no template placeholders, and accurately describe the site.
- The Contact page exposes the owner-approved public address and a working `mailto:` link. Keep Cloudflare Email Address Obfuscation disabled unless the owner explicitly requests it; it injects a client-side decode script. Verify the rendered production link is a direct `mailto:` link and the page has no `email-decode.min.js` injection.

When the user supplies advertising code, verify before the first production push:

- each supplied unit appears at most once per page;
- desktop-only and mobile-only breakpoints match the intended viewport;
- the page has no horizontal overflow;
- fixed or side-rail containers do not create internal scrollbars or clip an ad;
- desktop and narrow-mobile screenshots show usable content and controls.

## Google Analytics

GA4 is a required release gate when an authorized Analytics account is available. Create a dedicated property for the domain; never reuse an unrelated site's property. Add a web data stream for the canonical HTTPS origin, keep Enhanced measurement enabled unless the owner specifies otherwise, and place the matching Google tag on every indexable route.

Create the property and stream immediately after registrar nameserver read-back, while DNS propagates. GA4 provisioning does not depend on an active Cloudflare zone, Pages custom-domain validation, `www`, certificate issuance, or `FIRST_INDEXABLE_PRODUCTION`; none of those states justify deferring it. Keep a separate `GA4` matrix row from GSC verification. Before the production code commit, either record the dedicated property/stream and matching tag as `Completed`, or record the exact unavailable-account/login blocker as `Not completed / blocked`. Never mark GA4 deferred merely because DNS is pending, and never finish a launch with GA4 silently omitted.

**API-first GA4 provisioning (2 seconds, zero browser switcher loops):** first run `node "<hot_key_root>/scripts/ensure-ga4-stream.mjs" --domain <domain>` (e.g., `I:\zct\seo\hot_key-main\hot_key-main\scripts\ensure-ga4-stream.mjs`), which uses the official Google Analytics Admin API v1beta to idempotently reuse or create the GA4 property + canonical HTTPS web data stream, verify Enhanced Measurement is enabled, and return `{ propertyId, streamId, measurementId, defaultUri, enhancedMeasurementEnabled }`. Only fall back to BrowserOS Neo if the API script returns `ok: false`.

**Fast deterministic GA4 Neo fallback:** right after creating the Web data stream in Neo, read and capture the **Property ID** (from the URL `p<propertyId>`), **Stream ID**, and **Measurement ID (`G-XXXXXXXXXX`)** directly from the stream details / creation panel **before navigating away** — never navigate back to the home screen and scroll through the alphabetically-sorted property switcher. If you need to locate an existing property later, use the switcher's search filter input or navigate directly to `https://analytics.google.com/analytics/web/#/p<propertyId>/admin/streams/table/`.

For a static Next.js site, emit both `https://www.googletagmanager.com/gtag/js?id=<measurement-id>` and matching inline `dataLayer`/`gtag('config', ...)` initialization in `<head>` through a route-wide mechanism. Inspect exported HTML and live DOM; do not infer final placement from a framework strategy name. The external script and inline configuration must use the same ID. This live `<head>` check is mandatory before using GA as any GSC fallback.

Verify the dedicated property, canonical stream URL, Enhanced measurement state, live script, matching ID, and initialized `dataLayer`. Analytics can take up to 48 hours to report reception for a new stream; that reporting delay is not a launch blocker once the live tag is verified. If the authorized Analytics account is unavailable, use `Not completed / blocked` rather than treating GA4 as optional.

## Final verification and handoff

After all independent work, run a terminal gate scan from fresh state:

- canonical origin and homepage serve the intended Workers Static Assets (or legacy Pages) artifact over HTTPS;
- `https://www.<domain>/path?x=1` returns `301` to apex with path and query preserved;
- `/robots.txt`, `/sitemap.xml`, sitemap URLs, and canonical URLs return direct `200` responses; every live sitemap `<lastmod>` is date-only `YYYY-MM-DD` with no timestamp or timezone;
- Workers Builds (default) or legacy Pages source configuration names the approved GitHub repository and production branch with automatic production deployments enabled; its latest successful production build was triggered for the exact pushed commit, and the public artifact matches it;
- Google, Bing, and Yandex each show ownership verified plus durable sitemap and available homepage-indexing receipts in an `accepted`, `queued`, `processing`, or `request received` state;
- the verified direct-`200` homepage canonical is the first recorded indexing request on each platform, and the submitted URL matches the production `rel="canonical"` plus sitemap entry;
- the dedicated GA4 property/stream exist and the live homepage has the matching head tag and configuration;
- Email Routing shows the intended custom address active, its destination verified, and Cloudflare-created MX/TXT records intact;
- Cloudflare Web Analytics / Browser Insights and Email Address Obfuscation are disabled unless explicitly retained; the zone RUM setting is `off`, every page of the account RUM site list has been checked, any matching site's `ruleset.enabled` is `false`, and fresh cache-busted live DOM/resource evidence plus the production PageSpeed third-party audit contain neither `beacon.min.js`/`/cdn-cgi/rum` nor `email-decode.min.js`; `auto_install` is recorded when present but is not treated as the enabled/disabled state;
- every Workers Custom Domain (default) or legacy Pages custom domain is attached and its exact proxied DNS record exists and is read back (with `workers_dev: false` and `preview_urls: false` on new Workers so `*.workers.dev` cannot create duplicate indexing);
- any remaining propagation has an active, read-back three-minute same-task heartbeat; a launch-record timestamp alone fails this gate;
- Crawler Hints is enabled; the exact AI/robots controls allow search crawlers; and no bot/WAF rule blocks the three platforms;
- supplied ads pass responsive and overflow checks;
- every Cloudflare row names its API resource family or exact Neo fallback reason, and no API-capable operation was moved to Neo merely for dashboard convenience;
- every launch-record state matches the latest read-back evidence, completed work is not still marked pending, and the named code release commit is correct;
- `git diff --check` passes, only task-owned files are committed, and the remote branch is confirmed.

Push the final record only after this scan, then wait for and read back the automatic Pages deployment for that exact bookkeeping commit. When the built output is provably unchanged, deployment success plus source/commit verification is sufficient; when the artifact changes, repeat the corresponding live checks too.

### No-stop invariant

Before a terminal response, rescan every required gate, including each row in **Non-skippable launch gates**. If any safe, independent, authorized next action remains, continue. If only propagation remains, create and read back the three-minute same-task heartbeat when available, or keep the task active with bounded rechecks. A terminal response is allowed only when all required gates are `Completed`, an exact irreducible provider/account automation blocker has been isolated after all other work, or the defined execution-environment blocker makes any wait/resume impossible. The latter two are incomplete automation results, never completed launches. Never end merely because a browser flow is waiting on an ordinary `Authorize`, `Continue`, `Verify`, or `Submit` control for the exact in-scope resource.

## Required final response

Assign every matrix item to exactly one list:

- **Completed:** channel (`API`, `Neo`, or local) plus concise read-back evidence.
- **Pending / propagating:** current state, external dependency, `ready_when`, `next_check_at`, and active resume mechanism; if the environment has none, name that execution-environment blocker explicitly. This is an interim or blocked-task report, never evidence of a fully complete launch.
- **Not completed / blocked:** exact automation blocker, retry condition, and automatic resume action if one exists. Do not ask the user to perform routine workflow steps.
- **Not applicable:** only genuinely out-of-scope items; never a required gate with an available account.

State the code release commit and whether the final launch record was pushed. Say the launch is fully complete only when every required gate is in **Completed**.
