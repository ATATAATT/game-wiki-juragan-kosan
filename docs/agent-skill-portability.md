# Agent skill portability

This repository vendors the workflow instructions needed by the standard game-site prompt under `.agents/skills/`. Codex discovers that directory at project scope, so the prompt does not need machine-specific skill paths.

## Included skills

| Prompt dependency | Project-local skill | Portable through Git | Notes |
| --- | --- | --- | --- |
| `game-wiki-research` | `.agents/skills/game-wiki-research` | Yes | Research, evidence, content and implementation workflow plus its templates and references. |
| BrowserOS Neo | `.agents/skills/browseros-neo` | Instructions only | Declares `http://127.0.0.1:9010/mcp`; the Neo application, browser profile and signed-in sessions remain machine-local. |
| `$seo` | `.agents/skills/seo` | Yes | Technical and on-page SEO audit guidance. |
| `$cloudflare-pages-domain-launch` | `.agents/skills/cloudflare-pages-domain-launch` | Instructions only | The workflow is portable; Cloudflare API/connector access, provider logins and account authorization remain external. |
| Awesome SEO Writing Skill | `.agents/skills/awesome-seo-writing` | Yes | Project-compatible implementation keyed to the phrase in the existing prompt and constrained by the evidence/media rules. |

## What Git cannot carry

Skills are instructions, not credentials or service runtimes. A new computer still needs:

1. Codex opened with this repository as the current project so `.agents/skills/` is discovered.
2. BrowserOS Neo installed, running, signed into the intended accounts, and serving its MCP endpoint at `http://127.0.0.1:9010/mcp`.
3. The authenticated Cloudflare API connector when available. The launch skill falls back to Neo only for the reasons it explicitly permits.
4. Access to the intended registrar, GitHub, GA4, Google Search Console, Bing Webmaster Tools, Yandex Webmaster and mailbox accounts. Secrets, session cookies, MFA state and account identifiers must not be committed.
5. Node.js/npm, Git and the project dependencies needed by the starter.

Run `powershell -ExecutionPolicy Bypass -File scripts/check-agent-workflow.ps1` after cloning. It checks the vendored skills and local Neo endpoint without reading or writing credentials. Cloudflare connector authentication must be confirmed from the active Codex session because it is not a repository file.

## Maintenance

When a vendored workflow is intentionally updated, validate every skill with the skill-creator `quick_validate.py` script and keep the prompt-facing names unchanged. Do not replace these project-local skills with absolute paths into a user's home directory.
