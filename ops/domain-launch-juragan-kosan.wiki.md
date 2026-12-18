# Launch Record — juragan-kosan.wiki

- **Game**: Juragan Kosan (Roblox · Nacong Studios · Universe ID `10778968252` · Place ID `100047252348429`)
- **Canonical Origin / Homepage**: `https://juragan-kosan.wiki/`
- **Template**: `wiki-v3` (`light` theme, brand `#1F7A7A`, accent `#D96B27`)
- **Repository**: `https://github.com/ATATAATT/game-wiki-juragan-kosan` (branch `main`)
- **Launch Date (CST / UTC+8)**: 2026-12-18 23:25 – 2026-12-19 00:18

## Release Matrix

| Item | Target | State | Evidence / Channel | Next |
| --- | --- | --- | --- | --- |
| Domain Registration | `juragan-kosan.wiki` ($1.75/yr) | Completed | Spaceship API (`orderId: 7155a8f2-5905-41a7-a6d4-f1c222710c6d`) | - |
| Cloudflare Zone & NS | `nicolas.ns.cloudflare.com`, `paislee.ns.cloudflare.com` | Completed | API (`zones` + Spaceship `nameservers`), zone status `active` | - |
| Cloudflare Email Routing | `contact@juragan-kosan.wiki` | Completed | API (`email/routing`), enabled + MX/SPF/DKIM + active forwarding rule | - |
| Email Address Obfuscation | `off` | Completed | API (`settings/email_obfuscation`), live HTML verified free of `email-decode.min.js` | - |
| Cloudflare Web Analytics / RUM | `off` | Completed | API (`rum/site_info/list`), live HTML verified free of RUM beacon | - |
| GA4 Property & Stream | `G-BW262Q03DK` (`propertyId: 570919562`, `streamId: 16579317051`) | Completed | `ensure-ga4-stream.mjs` API, live HTML loads tag exactly once | - |
| Cloudflare Workers Static Assets | `juragan-kosan-wiki` + Workers Builds | Completed | API (`workers/workers`, `builds/triggers`), commit `adba79b249f8b54ef7feb521dd976eb93a7d48bb` deployed | - |
| Workers Custom Domains & Redirect | Apex + `www` + 301 `www → apex` | Completed | API (`workers/domains`, `rulesets`), live `301` preserves path & query | - |
| Local Build & QA | `npm run verify`, `npm run launch:check`, Neo Desktop 1440×900 & Mobile 390×844 | Completed | 18 indexable + 6 noindex routes, 7 deep guides + 4 quick guides, 0 overflow | - |
| Live HTTPS Verification | `/`, `/contact/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, 404 | Completed | Live HTTP 200 (18 sitemap URLs), direct `mailto:`, HTTP 404 on unknown route | - |
| Google Search Console | `sc-domain:juragan-kosan.wiki` | Completed (Indexing quota-limited) | API (`gsc-onboard.mjs`) verified & sitemap submitted (`errors: 0`); URL Inspection hit daily quota (`因配额待处理`) | Retry URL Inspection tomorrow |
| Bing Webmaster Tools | `https://juragan-kosan.wiki/` | Completed (Pending processing) | BrowserOS Neo verified; URL submitted (`已提交、等待平台处理`) | Recheck sitemap & index status |
| Yandex Webmaster | `https://juragan-kosan.wiki` | Completed (Pending processing) | BrowserOS Neo verified (`Owner`), `sitemap.xml` & Reindex submitted (`已提交、等待平台处理`) | - |
| Roblox Official Discord Follow | Nacong Studios | Not applicable | No official Discord invite published on Roblox game or group page (`无有效 Discord`) | - |
| BrowserOS Neo Cleanup | Session `4f5c3f63` | Completed | Closed 1 task tab; 0 task tabs remaining | - |
