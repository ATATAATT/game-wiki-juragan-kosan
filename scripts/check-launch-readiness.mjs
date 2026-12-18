import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
const routes = JSON.parse(await readFile('site.routes.json', 'utf8'))
const navigationConfig = JSON.parse(await readFile('site.navigation.json', 'utf8'))
const failures = []
if (config.templateMode) failures.push('templateMode is still true')
if (!/^https:\/\/(?!example\.invalid)([^/]+\.)+[^/]+$/.test(config.siteUrl)) failures.push('siteUrl is missing or placeholder')
if (!config.gameName || /template game/i.test(config.gameName)) failures.push('gameName is placeholder')
if (config.steamAppId) {
  if (!/^\d{3,}$/.test(config.steamAppId)) failures.push('steamAppId is invalid')
  const candidateSteamUrl = config.storeUrl || config.steamUrl || ''
  if (candidateSteamUrl && !candidateSteamUrl.includes('/app/' + config.steamAppId)) failures.push('steamUrl/storeUrl does not match steamAppId')
}
if (!config.developerName || /template developer/i.test(config.developerName)) failures.push('developerName is placeholder')
if (/example\.invalid/i.test(String(config.storeUrl || '') + String(config.officialSiteUrl || '') + String(config.developerUrl || ''))) {
  failures.push('store, official, or developer URL is placeholder')
}
if (/replace/i.test(config.verifiedDate)) failures.push('verifiedDate is placeholder')
if (config.mediaPath === '/template-media/') failures.push('neutral template media is still active')
if (!config.contactEmail || !config.contactEmail.includes('@')) failures.push('public contactEmail is missing')
if (!Number.isInteger(navigationConfig.minimumPrimaryItems) || navigationConfig.minimumPrimaryItems < 1) {
  failures.push('navigation must require at least one primary item')
}
if (
  !Number.isInteger(navigationConfig.maximumCategoryDropdownItems) ||
  navigationConfig.maximumCategoryDropdownItems < 3 ||
  navigationConfig.maximumCategoryDropdownItems > 5
) {
  failures.push('category dropdown size must stay between three and five')
}

const sameLanguageRegional = /^en-[a-z]{2}$/i
for (const locale of config.translatedLocales || []) {
  if (sameLanguageRegional.test(locale)) {
    failures.push('same-language regional locale ' + locale + ' is blocked unless explicitly differentiated')
  }
}

try {
  await access(path.join('app', '(en)', 'not-found.tsx'))
} catch {
  failures.push('custom 404 page app/(en)/not-found.tsx is missing')
}

try {
  const headers = await readFile(path.join('public', '_headers'), 'utf8')
  const expectedMediaRule = config.mediaPath.replace(/\/+$/, '') + '/*'
  if (!headers.includes(expectedMediaRule)) failures.push('public/_headers is missing cache rule for ' + expectedMediaRule)
} catch {
  failures.push('public/_headers is missing')
}

try {
  const wranglerRaw = await readFile('wrangler.jsonc', 'utf8')
  const wrangler = JSON.parse(wranglerRaw.replace(/^\s*\/\/.*$/gm, ''))
  if (!wrangler.name || wrangler.name === 'game-wiki-starter' || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(wrangler.name)) {
    failures.push('wrangler.jsonc name is missing, placeholder, or invalid for Cloudflare Workers')
  }
  const assetsDir = String(wrangler.assets?.directory || '').replace(/^\.\//, '').replace(/\/+$/, '')
  if (assetsDir !== 'out') failures.push('wrangler.jsonc assets.directory must point to ./out')
} catch {
  failures.push('wrangler.jsonc is missing or invalid JSON')
}

const allRoutes = [...routes.indexable, ...routes.noindex]
const primaryRoutes = navigationConfig.primaryRoutes ?? []
if (
  !Array.isArray(primaryRoutes) ||
  new Set(primaryRoutes).size !== primaryRoutes.length ||
  primaryRoutes.some((route) => route === '/' || !routes.indexable.includes(route))
) {
  failures.push('primaryRoutes must contain unique indexable guide or hub routes')
}
if (!Array.isArray(navigationConfig.fallbackRoutes) || navigationConfig.fallbackRoutes.some((route) => !allRoutes.includes(route))) {
  failures.push('navigation fallback routes must be registered')
}
if (new Set(allRoutes).size !== allRoutes.length) failures.push('site.routes.json contains duplicate routes')
for (const route of allRoutes) {
  if (route !== '/' && (!route.startsWith('/') || !route.endsWith('/'))) failures.push(route + ' must use leading and trailing slashes')
}
const contentSource = await readFile(path.join('lib', 'content.ts'), 'utf8')
for (const route of allRoutes.filter((route) => route !== '/')) {
  const escaped = route.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&')
  if (!new RegExp("route\\s*:\\s*['\"]" + escaped + "['\"]").test(contentSource)) {
    failures.push(route + ' is registered but absent from the content or category model')
  }
}

const assets = config.assets || {}
const heroMode = await readFile('hero-media.json', 'utf8').then(JSON.parse).then((manifest) => manifest.mode).catch(() => null)
const requiredAssetKeys = ['logoMark', 'ogImage', 'appIcon', 'favicon', ...(heroMode === 'none' ? [] : ['heroDesktop', 'heroMobile'])]
const mediaDirectory = path.join('public', ...String(config.mediaPath || '').split('/').filter(Boolean))
for (const key of requiredAssetKeys) {
  const file = assets[key]
  if (!file) {
    failures.push('assets.' + key + ' is missing')
    continue
  }
  if (/\.(?:png|jpe?g|gif|bmp|tiff?)$/i.test(file)) failures.push('assets.' + key + ' must be WebP or SVG in production')
  try {
    await access(path.join(mediaDirectory, file))
  } catch {
    failures.push('configured asset is missing: ' + path.join(mediaDirectory, file))
  }
}

const localizedSource = await readFile(path.join('lib', 'localized-content.ts'), 'utf8')
for (const locale of config.translatedLocales) {
  const emptyRecords = [...localizedSource.matchAll(new RegExp(locale + '\\s*:\\s*\\{\\s*\\}', 'g'))]
  if (emptyRecords.length) failures.push('enabled locale ' + locale + ' has empty localized page or category records')
}

const roots = ['app', 'components', 'lib', 'public']
for (const root of roots) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isFile()) continue
    const file = path.join(entry.parentPath, entry.name)
    if (/\.(png|jpe?g|webp|ico|woff2?)$/i.test(file)) continue
    const text = await readFile(file, 'utf8')
    if (text.includes('TEMPLATE_CONTENT')) failures.push(file + ' still contains TEMPLATE_CONTENT')
  }
}

const researchEntries = await readdir(path.join('docs', 'research'), { withFileTypes: true })
const projectResearch = researchEntries.filter((entry) => entry.isDirectory() && entry.name !== '_template')
if (!projectResearch.length) failures.push('no game-specific research directory exists')
let manifestMatched = false
for (const entry of projectResearch) {
  try {
    const manifest = await readFile(path.join('docs', 'research', entry.name, 'asset-manifest.md'), 'utf8')
    if (manifest.includes(config.mediaPath)) manifestMatched = true
  } catch {}
}
if (!manifestMatched) failures.push('no asset manifest references the configured production media path')

console.log('Production launch-readiness check completed for ' + routes.indexable.length + ' indexable and ' + routes.noindex.length + ' noindex routes.')
if (failures.length) throw new Error('Launch is blocked:\n- ' + [...new Set(failures)].join('\n- '))
