import { randomBytes } from 'node:crypto'
import { access, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const RESERVED_TXT = new Set(['robots.txt', 'llms.txt', 'ads.txt', 'app-ads.txt', 'humans.txt', 'security.txt', 'sellers.txt'])

async function ensureIndexNowKey() {
  try {
    const entries = await readdir('public', { withFileTypes: true })
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.txt')) continue
      const lower = entry.name.toLowerCase()
      if (RESERVED_TXT.has(lower) || lower.startsWith('google')) continue
      const stem = entry.name.slice(0, -4)
      if (!/^[a-zA-Z0-9-]{16,128}$/.test(stem)) continue
      const content = (await readFile(path.join('public', entry.name), 'utf8')).trim()
      if (content === stem) return stem
    }
  } catch {}
  const key = randomBytes(16).toString('hex')
  await writeFile(path.join('public', `${key}.txt`), `${key}\n`, 'utf8')
  return key
}

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
const routes = JSON.parse(await readFile('site.routes.json', 'utf8'))
const enrich = process.argv.includes('--enrich')
const decode = (value) => value.replaceAll('&quot;', '"').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&#39;', "'")

async function syncHeaders() {
  const mediaRule = (config.mediaPath || '/template-media/').replace(/\/+$/, '') + '/*'
  const mediaCache = config.templateMode ? 'public, max-age=86400' : 'public, max-age=604800'
  const headers = [
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
    '  X-Frame-Options: SAMEORIGIN',
    '',
    '/_next/static/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
    '/deployment-version.json',
    '  Cache-Control: no-store, max-age=0',
    '',
    '/llms.txt',
    '  Content-Type: text/plain; charset=utf-8',
    '  Cache-Control: public, max-age=3600',
    '',
    mediaRule,
    '  Cache-Control: ' + mediaCache,
    '',
  ].join('\n')
  await writeFile('public/_headers', headers)
}

function deriveWorkerName(siteSlug) {
  const clean = String(siteSlug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  if (!clean) return 'game-wiki-starter'
  const base = clean.endsWith('-wiki') ? clean : `${clean}-wiki`
  return base.slice(0, 63).replace(/-+$/g, '')
}

async function syncWranglerConfig() {
  const file = 'wrangler.jsonc'
  let parsed = {}
  try {
    const raw = await readFile(file, 'utf8')
    parsed = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ''))
  } catch {}
  const currentName = typeof parsed.name === 'string' ? parsed.name.trim() : ''
  const nextName = config.templateMode
    ? 'game-wiki-starter'
    : (!currentName || currentName === 'game-wiki-starter' ? deriveWorkerName(config.siteSlug) : currentName)
  const next = {
    $schema: parsed.$schema || 'https://raw.githubusercontent.com/cloudflare/workers-sdk/main/packages/wrangler/config-schema.json',
    name: nextName,
    compatibility_date: parsed.compatibility_date || '2026-12-16',
    workers_dev: parsed.workers_dev ?? false,
    preview_urls: parsed.preview_urls ?? false,
    observability: parsed.observability || {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      directory: './out',
      html_handling: 'auto-trailing-slash',
      not_found_handling: '404-page',
      ...(parsed.assets || {}),
    },
  }
  await writeFile(file, JSON.stringify(next, null, 2) + '\n', 'utf8')
}

async function readPageSummary(locale, route) {
  const localized = locale === 'en' ? route : '/' + locale + route
  const parts = localized.split('/').filter(Boolean)
  const file = parts.length ? path.join('out', ...parts, 'index.html') : path.join('out', 'index.html')
  try {
    const html = await readFile(file, 'utf8')
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim()
    const description = decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] || '').trim()
    const rootKind = html.match(/data-seo-root="(home|hub|article)"/i)?.[1] || 'article'
    return { title, description, rootKind }
  } catch {
    return null
  }
}

if (!enrich) {
  await syncHeaders()
  await syncWranglerConfig()
}

if (config.templateMode) {
  if (!enrich) {
    await writeFile(
      'public/llms.txt',
      '# Game Wiki Starter\n\nProtected neutral template. This file intentionally lists no production URLs.\n\nBefore launch, generate a project-specific llms.txt from the same route registry used by the sitemap and language alternates.\n',
    )
    console.log('Generated protected template llms.txt and synced _headers.')
  }
} else {
  if (!enrich) await ensureIndexNowKey()
  const locales = ['en', ...(config.translatedLocales || [])]
  const baseUrl = config.siteUrl.replace(/\/+$/, '')
  const url = (locale, route) => baseUrl + (locale === 'en' ? route : '/' + locale + route)
  const lines = ['# ' + config.siteName, '', '> Player guides and reference notes for ' + config.gameName + '.', '', '## Indexable routes']
  for (const locale of locales) {
    lines.push('', '### ' + locale)
    for (const route of routes.indexable) {
      const targetUrl = url(locale, route)
      const summary = enrich ? await readPageSummary(locale, route) : null
      if (summary?.title) {
        lines.push(`- [${summary.title}](${targetUrl})${summary.description ? ': ' + summary.description : ''}`)
      } else {
        lines.push('- ' + targetUrl)
      }
    }
  }
  lines.push('', 'Last updated: ' + config.verifiedDate + '.', '')
  const content = lines.join('\n')
  await writeFile('public/llms.txt', content)
  try {
    await access('out')
    await writeFile(path.join('out', 'llms.txt'), content)
  } catch {}
  console.log((enrich ? 'Enriched' : 'Generated') + ' production llms.txt for ' + locales.length + ' locale(s).')
}
