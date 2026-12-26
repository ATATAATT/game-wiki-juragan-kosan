# Change Log — juragan-kosan.wiki

## 2026-12-26 10:38 (CST / UTC+8) — 自动核验同步：ADMIN ABUSE! 官方活动与 12 月 25 日版本更新

- **涉及文件**：`project.config.json`、`lib/content.ts`、`lib/claims.ts`、`public/llms.txt`、`ops/changelog.md`
- **涉及路由**：`/`、`/updates/juragan-kosan-updates-and-changelog/`、`/gameplay/juragan-kosan-codes/`
- **新增 Codes**：无（经 Roblox 官方体验页、虚拟活动接口与 Nacong Studios 群组核验，截至 2026-12-26 仍为 0 个官方有效兑换码）
- **改动内容**：
  - 核验官方 Roblox 虚拟活动 `ADMIN ABUSE!`（2026-12-26 20:00–21:00 WIB / 13:00–14:00 UTC，管理员空降社区惊喜活动）与 2026-12-25 21:20 UTC 实装版本更新（总访问量突破 3.12M+、收藏 15,800+、群组成员 360,000+）；
  - 更新 `project.config.json` 的 `gameVersion`（`ADMIN ABUSE! Event (Dec 26, 2026)`）、`verifiedDate`（`December 26, 2026`）与 `modifiedIso`；
  - 同步更新首页 `homeContent`（顶部徽章、`aboutStats` 访问量与最新活动、新增 `Latest Updates & ADMIN ABUSE! Live Event` 探索卡片、`activeCodesNote` 与 FAQ 日期）；
  - 在 `/updates/juragan-kosan-updates-and-changelog/` 顶部新增 `ADMIN ABUSE! Live Event (December 26, 2026)` 独立章节与时间线最新两行记录，并刷新 `modifiedIso` / `updatedLabel`；
  - 刷新 `/gameplay/juragan-kosan-codes/` 的核验日期至 December 26, 2026 及最新访问量/群组规模，确认本次活动未发布兑换码（全程零 Discord 链接或外部采集来源痕迹）。
- **验证结果**：`npm run verify` 与 `npm run launch:check` 全量通过（14/14 内容测试、TypeScript 零错误、24 页静态 SEO 审计 949 条内链、19 个广告位校验通过、Hero 实机图校验通过、18 个可索引路由与 6 个 noindex 路由全部就绪）。

## 2026-12-19 09:57 (CST / UTC+8) — 自动 SEO 检测与分类 Hub 上下文回链修复

- **涉及文件**：`lib/content.ts`、`ops/changelog.md`
- **涉及路由**：`/guides/juragan-kosan-beginner-guide/`、`/gameplay/juragan-kosan-facilities-guide/`、`/platforms/juragan-kosan-controls-and-devices/`（及其指向的 `/guides/`、`/gameplay/`、`/platforms/` 分类 Hub）
- **改动内容**：
  - 核验新站（2026-12-18/19 刚上线）反站群指纹与索引卫生：确认 `strip-audit-attributes.mjs` 已挂载、26 份导出 HTML 零内部审计属性与零 AI 模板套话、`/sources/` 已移出 `sitemap.xml` 且标记 `noindex`、全部 7 个广告位及 IndexNow 验证文件 `public/92c02ed856b9dd4c962ac39b74a7158d.txt` 完整保留；
  - 经 BrowserOS Neo 核查 GSC `sc-domain:juragan-kosan.wiki`：首页 `https://juragan-kosan.wiki/` 已编入 Google 索引（HTTPS 有效，检测到 1 项有效视频）；因上线不足 10 小时，GSC 尚无搜索词点击/曝光数据，本轮不盲目扩页；
  - 修复 `verify-seo-output.mjs` 检出的 3 条分类 Hub 零正文入链告警：在 3 篇核心攻略文末自然植入指向 `/guides/`、`/gameplay/`、`/platforms/` 的上下文内链，并仅同步更新这 3 篇页面的 `modifiedIso` / `updatedLabel`（未改动旧页与全局 `verifiedDate` 保持不变）。
- **验证结果**：`npm run verify` 全量通过（13/13 内容测试、TypeScript 零错误、24 页静态 SEO 审计 960 条内链、0 条 SEO 告警、19 个广告位校验通过、Hero 实机图校验通过、导出产物零审计属性与禁用套话）。
