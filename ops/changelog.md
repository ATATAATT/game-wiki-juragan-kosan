# Change Log — juragan-kosan.wiki

## 2026-12-19 09:57 (CST / UTC+8) — 自动 SEO 检测与分类 Hub 上下文回链修复

- **涉及文件**：`lib/content.ts`、`ops/changelog.md`
- **涉及路由**：`/guides/juragan-kosan-beginner-guide/`、`/gameplay/juragan-kosan-facilities-guide/`、`/platforms/juragan-kosan-controls-and-devices/`（及其指向的 `/guides/`、`/gameplay/`、`/platforms/` 分类 Hub）
- **改动内容**：
  - 核验新站（2026-12-18/19 刚上线）反站群指纹与索引卫生：确认 `strip-audit-attributes.mjs` 已挂载、26 份导出 HTML 零内部审计属性与零 AI 模板套话、`/sources/` 已移出 `sitemap.xml` 且标记 `noindex`、全部 7 个广告位及 IndexNow 验证文件 `public/92c02ed856b9dd4c962ac39b74a7158d.txt` 完整保留；
  - 经 BrowserOS Neo 核查 GSC `sc-domain:juragan-kosan.wiki`：首页 `https://juragan-kosan.wiki/` 已编入 Google 索引（HTTPS 有效，检测到 1 项有效视频）；因上线不足 10 小时，GSC 尚无搜索词点击/曝光数据，本轮不盲目扩页；
  - 修复 `verify-seo-output.mjs` 检出的 3 条分类 Hub 零正文入链告警：在 3 篇核心攻略文末自然植入指向 `/guides/`、`/gameplay/`、`/platforms/` 的上下文内链，并仅同步更新这 3 篇页面的 `modifiedIso` / `updatedLabel`（未改动旧页与全局 `verifiedDate` 保持不变）。
- **验证结果**：`npm run verify` 全量通过（13/13 内容测试、TypeScript 零错误、24 页静态 SEO 审计 960 条内链、0 条 SEO 告警、19 个广告位校验通过、Hero 实机图校验通过、导出产物零审计属性与禁用套话）。
