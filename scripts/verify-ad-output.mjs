import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { adPlacements, encodeAdMarkup, readAdTags } from '../lib/ad-tags.mjs'

const project = JSON.parse(await readFile('project.config.json', 'utf8'))
const routes = JSON.parse(await readFile('site.routes.json', 'utf8'))
const tags = readAdTags()
const configured = Object.keys(tags).filter((name) => tags[name])
const locales = project.templateMode ? ['ja', 'ru', 'ko'] : project.translatedLocales
const indexable = new Set(routes.indexable.flatMap((route) => [route, ...locales.map((locale) => '/' + locale + route)]))
const files = (await readdir('out', { recursive: true })).filter((file) => file.endsWith('.html'))
const failures = []
let eligiblePages = 0

if (project.templateMode && configured.length) failures.push('Clear the ad tag files in template mode.')

function expectedSlotsFor(surface, eligibility) {
  if (!eligibility) return []
  if (surface === 'article' && eligibility === 'native-only') {
    return configured.filter((name) => name === 'article-native')
  }
  return configured.filter((name) => adPlacements[name]?.surface === surface)
}

for (const file of files) {
  const html = await readFile(path.join('out', file), 'utf8')
  const route = '/' + file.replaceAll('\\', '/').replace(/index\.html$/, '')
  const isIndexable = !project.templateMode && indexable.has(route) && !/<meta[^>]+name="robots"[^>]+noindex/i.test(html)

  const surfaceMatch = isIndexable ? html.match(/\bdata-ad-surface="(home|hub|article)"/i)?.[1] || '' : ''
  const eligibilityMatch = isIndexable ? html.match(/\bdata-ad-eligible="(true|native-only)"/i)?.[1] || '' : ''
  const expected = expectedSlotsFor(surfaceMatch, eligibilityMatch)
  if (expected.length) eligiblePages++

  const loaderPattern = /<script\b[^>]*\bdata-ad-loader="([^"]+)"[^>]*>([\s\S]*?)<\/script>/gi
  const loaders = [...html.matchAll(loaderPattern)]
  const names = new Set(loaders.map(([, name]) => name))
  if (loaders.length !== expected.length || expected.some((name) => !names.has(name))) {
    failures.push(`${file} has an unexpected or duplicate ad loader (found ${loaders.length}, expected ${expected.length}).`)
  }

  const outsideLoaders = html.replace(loaderPattern, '')
  if (/<[^>]+\bdata-ad-slot=|<script\b[^>]*>[^<]*\batOptions\s*=|<script\b[^>]*\bsrc=[^>]*bauval\.org/i.test(outsideLoaders)) {
    failures.push(file + ' contains an ad tag outside its lazy viewport-checked loader.')
  }

  const anchorMatches = [...outsideLoaders.matchAll(/\bdata-ad-anchor="([^"]+)"/gi)].map(([, name]) => name)
  if (anchorMatches.length !== expected.length || expected.some((name) => !anchorMatches.includes(name))) {
    failures.push(file + ' has mismatched ad anchor placeholders.')
  }

  for (const [, name, code] of loaders) {
    const media = adPlacements[name]?.media
    if (
      !tags[name] ||
      !code.includes(encodeAdMarkup(tags[name]).slice(1, -1)) ||
      !code.includes('IntersectionObserver') ||
      (media && !code.includes('matchMedia(' + JSON.stringify(media) + ').matches'))
    ) {
      failures.push(file + ' has an invalid tag, missing lazy observer, or missing viewport guard for ' + name + '.')
    }
  }
}

if (!project.templateMode && configured.length && !eligiblePages) {
  failures.push('Ad tags are configured but no exported page is eligible.')
}
if (failures.length) throw new Error('Ad output verification failed:\n- ' + failures.join('\n- '))
console.log(
  'V3 Ad output verified across ' +
    files.length +
    ' HTML files (' +
    configured.length +
    ' configured display/native slots).',
)
