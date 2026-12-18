import { readFile } from 'node:fs/promises'
import path from 'node:path'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
const routes = JSON.parse(await readFile('site.routes.json', 'utf8'))
const heroManifest = config.templateMode
  ? null
  : await readFile('hero-media.json', 'utf8').then(JSON.parse).catch(() => null)
const heroNoImage = !config.templateMode && (
  heroManifest?.mode === 'none' || (!config.assets?.heroDesktop && !config.assets?.heroMobile)
)
const registered = [...routes.indexable, ...routes.noindex]
const outputFile = (route) => (route === '/' ? path.join('out', 'index.html') : path.join('out', ...route.split('/').filter(Boolean), 'index.html'))
const htmlByRoute = new Map()
for (const route of registered) htmlByRoute.set(route, await readFile(outputFile(route), 'utf8'))
const home = htmlByRoute.get('/')
const homeInlineStyle = [...home.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
const combined = [...htmlByRoute.values()].join('\n')
const robots = await readFile(path.join('out', 'robots.txt'), 'utf8')
const checks = [
  ['configured canonical', home.includes('href="' + config.siteUrl.replace(/\/+$/, '') + '/')],
  ['one homepage H1', (home.match(/<h1\b/gi) || []).length === 1],
  ['no remote image', !/<img[^>]+src="https?:/i.test(combined)],
  ['no eager iframe', !/<iframe\b/i.test(combined)],
  [
    'critical CSS preserves active theme mode',
    config.theme?.mode !== 'light' || /data-theme-mode\s*=\s*["']?light["']?/i.test(homeInlineStyle),
  ],
]

if (!heroNoImage) {
  checks.push([
    'responsive local hero',
    Boolean(config.assets?.heroDesktop && config.assets?.heroMobile)
      && home.includes(config.mediaPath + config.assets.heroDesktop)
      && home.includes(config.mediaPath + config.assets.heroMobile),
  ])
  checks.push(['priority hero', /fetchpriority="high"/i.test(home)])
}

if (config.templateMode) {
  checks.push(['no analytics request', !/googletagmanager|google-analytics|gtag\(/i.test(combined)])
  checks.push(['all template routes noindex', [...htmlByRoute.values()].every((html) => /<meta[^>]+name="robots"[^>]+noindex/i.test(html))])
  checks.push(['robots blocks all', /Disallow:\s*\//i.test(robots)])
} else {
  checks.push(['analytics matches configuration', config.gaMeasurementId ? /googletagmanager\.com\/gtag\/js/i.test(home) : !/googletagmanager|google-analytics|gtag\(/i.test(combined)])
  checks.push(['robots allows crawling', /Allow:\s*\//i.test(robots) && !/Disallow:\s*\//i.test(robots)])
}

for (const [label, ok] of checks) if (!ok) throw new Error((config.templateMode ? 'Template' : 'Production') + ' output check failed: ' + label)
console.log((config.templateMode ? 'Template' : 'Production') + ' performance and publication-safety output verified.')
