import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const config = JSON.parse(await readFile('project.config.json', 'utf8'))
const routes = JSON.parse(await readFile('site.routes.json', 'utf8'))
const navigationConfig = JSON.parse(await readFile('site.navigation.json', 'utf8'))
const root = path.resolve('out')
const entries = await readdir(root, { recursive: true, withFileTypes: true })
const files = entries
  .filter((entry) => entry.isFile() && entry.name === 'index.html')
  .map((entry) => path.join(entry.parentPath, entry.name))
  .filter((file) => !/[\\/](404|_not-found)[\\/]/.test(file))
const routeFor = (file) => {
  const relative = path.relative(root, path.dirname(file)).replaceAll('\\', '/')
  return relative === '' ? '/' : '/' + relative + '/'
}
const failures = []
const warnings = []
let indexableArticleCount = 0
let enEditorialArticleCount = 0
let articleWithContentImageCount = 0
const editorialArticleRoutes = new Set()
const articleOutlinkCounts = new Map()
const contextualInlinks = new Map()
const slugifyAscii = (value) =>
  String(value || '')
    .normalize('NFKD')
    .replace(/['’`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
const primaryGameSlug = slugifyAscii(config.gameName)
const altGameSlug = String(config.gameName || '')
  .normalize('NFKD')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
const shortBrand = String(config.shortSiteName || '').replace(/\s*(?:wiki|guides?|hub)\s*$/i, '').trim()
const shortBrandSlug = slugifyAscii(shortBrand)
const siteSlugNorm = slugifyAscii(config.siteSlug)
const gameSlugCandidates = [...new Set([primaryGameSlug, altGameSlug, shortBrandSlug, siteSlugNorm].filter(Boolean))]
const gameNameMarkers = [...new Set([String(config.gameName || '').trim(), shortBrand].filter((v) => v.length >= 2).map((v) => v.toLowerCase()))]
const enabledLocales = config.translatedLocales || []
const generatedLocalized = config.templateMode ? ['ja', 'ru', 'ko'] : enabledLocales
const registered = [...routes.indexable, ...routes.noindex]
const decode = (value) => value.replaceAll('&quot;', '"').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&#39;', "'")
const stripTags = (value) => decode(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
const attribute = (tag, name) => decode(tag.match(new RegExp('\\s' + name + '="([^"]*)"'))?.[1] ?? '')
const anchors = (html) => [...html.matchAll(/<a\b[^>]*>/gi)]
const hubGuides = new Map()
const dropdowns = []
const linksByRoute = new Map()
const titlesByLocale = new Map()
const descriptionsByLocale = new Map()
const h1sByLocale = new Map()
const fullUploadDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/
const dateOnly = /^\d{4}-\d{2}-\d{2}$/
const CJK_LOCALE_RE = /^(?:ja|ko|zh)(?:-|$)/i
const FULLWIDTH_CHAR_RE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe10-\ufe19\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]/

function displayWidth(text) {
  let width = 0
  for (const ch of String(text || '')) {
    width += FULLWIDTH_CHAR_RE.test(ch) ? 2 : 1
  }
  return width
}

function isValidDateOnly(value) {
  if (!dateOnly.test(value)) return false
  const parsed = new Date(value + 'T00:00:00Z')
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value
}

function localeOf(route) {
  return generatedLocalized.find((code) => route === '/' + code + '/' || route.startsWith('/' + code + '/')) || 'en'
}

function baseRoute(route) {
  const locale = generatedLocalized.find((code) => route === '/' + code + '/' || route.startsWith('/' + code + '/'))
  if (!locale) return route
  const stripped = route.slice(locale.length + 1)
  return !stripped || stripped === '/' ? '/' : stripped
}

function collectVideoObjects(value, found = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectVideoObjects(item, found)
    return found
  }
  if (!value || typeof value !== 'object') return found
  const types = Array.isArray(value['@type']) ? value['@type'] : [value['@type']]
  if (types.includes('VideoObject')) found.push(value)
  for (const child of Object.values(value)) collectVideoObjects(child, found)
  return found
}

function collectIdRefs(value, found = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectIdRefs(item, found)
    return found
  }
  if (!value || typeof value !== 'object') return found
  const keys = Object.keys(value)
  if (keys.length === 1 && keys[0] === '@id' && typeof value['@id'] === 'string') {
    found.push(value['@id'])
    return found
  }
  for (const child of Object.values(value)) collectIdRefs(child, found)
  return found
}

function trackUnique(map, locale, key, route, label) {
  if (!key) return
  if (!map.has(locale)) map.set(locale, new Map())
  const bucket = map.get(locale)
  if (bucket.has(key)) failures.push(`${route} duplicates ${label} with ${bucket.get(key)}: "${key}"`)
  else bucket.set(key, route)
}

for (const file of files) {
  const html = await readFile(file, 'utf8')
  const route = routeFor(file)
  const routeBase = baseRoute(route)
  const locale = localeOf(route)
  if (!registered.includes(routeBase)) failures.push(route + ' is exported but absent from site.routes.json')

  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] || ''
  const expectedCanonical = config.siteUrl.replace(/\/+$/, '') + route
  if (canonical !== expectedCanonical) failures.push(route + ' canonical is ' + canonical + '; expected ' + expectedCanonical)

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
  if (h1Matches.length !== 1) failures.push(route + ' must contain one H1')
  else trackUnique(h1sByLocale, locale, stripTags(h1Matches[0][1]), route, 'H1')

  const footerHtml = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)?.[1] || ''
  if (/<h[1-6]\b/i.test(footerHtml)) failures.push(route + ' footer must not use heading elements (h1-h6)')

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim()
  const description = decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] || '').trim()
  trackUnique(titlesByLocale, locale, title, route, 'title')
  trackUnique(descriptionsByLocale, locale, description, route, 'meta description')

  const isNoindexRoute = routes.noindex.includes(routeBase)
  const shouldNoindex = config.templateMode || isNoindexRoute
  const hasNoindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(html)
  if (shouldNoindex && !hasNoindex) failures.push(route + ' must be noindex')
  if (!shouldNoindex && hasNoindex) failures.push(route + ' must be indexable')

  const internalTargets = new Set()
  for (const [anchorTag] of anchors(html)) {
    const href = attribute(anchorTag, 'href')
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const clean = href.split('#')[0].split('?')[0]
    if (clean && !path.extname(clean)) internalTargets.add(clean.endsWith('/') ? clean : clean + '/')
  }
  linksByRoute.set(route, internalTargets)

  const nav = html.match(/<nav\b[^>]*data-site-navigation[^>]*>([\s\S]*?)<\/nav>/i)?.[1] || ''
  const primaryItems = [...nav.matchAll(/<(?:a|div)\b[^>]*\bdata-primary-nav-item(?=[\s=>])[^>]*>/gi)]
  const primaryRoutes = primaryItems.map(([tag]) => attribute(tag, 'data-primary-nav-route'))
  const localePrefix = route.slice(0, route.length - routeBase.length)
  const indexableTargets = new Set(routes.indexable.map((target) => localePrefix + target))
  const configuredRoutes = (navigationConfig.primaryRoutes ?? []).map((target) => localePrefix + target)
  if (!nav) failures.push(route + ' is missing the primary navigation')
  if (primaryItems.length < navigationConfig.minimumPrimaryItems) {
    failures.push(route + ' has ' + primaryItems.length + ' primary navigation items; expected at least ' + navigationConfig.minimumPrimaryItems)
  }
  if (new Set(primaryRoutes).size !== primaryRoutes.length) failures.push(route + ' primary navigation contains duplicate routes')
  if (configuredRoutes.some((target, index) => target !== primaryRoutes[index])) {
    failures.push(route + ' primary navigation does not follow configured route order')
  }
  for (const [index, item] of primaryItems.entries()) {
    const tag = item[0]
    const target = primaryRoutes[index]
    if (attribute(tag, 'data-nav-source') === 'fallback') {
      if (
        attribute(tag, 'href') !== target ||
        !navigationConfig.fallbackRoutes.some((fallback) => localePrefix + fallback === target) ||
        !registered.includes(baseRoute(target))
      ) {
        failures.push(route + ' has an invalid fallback link ' + target)
      }
      continue
    }
    if (!indexableTargets.has(target)) failures.push(route + ' primary navigation links to an ineligible route ' + target)
    if (attribute(tag, 'data-nav-kind') === 'category') {
      const group = nav.slice(item.index, primaryItems[index + 1]?.index ?? nav.length)
      const links = anchors(group).map(([anchor]) => attribute(anchor, 'href'))
      if (links.at(-1) !== target || new Set(links).size !== links.length) {
        failures.push(route + ' has invalid static dropdown links to ' + target)
      }
      dropdowns.push({ route, hub: target, guides: links.slice(0, -1) })
    } else if (attribute(tag, 'href') !== target) {
      failures.push(route + ' primary navigation route ' + target + ' has no static link')
    }
  }
  if (routeBase === '/') {
    const taskLinks = anchors(html)
      .filter(([tag]) => /\bdata-primary-task-link(?=[\s=>])/.test(tag))
      .map(([tag]) => attribute(tag, 'href'))
    const expectedTasks = primaryItems
      .filter(([tag]) => attribute(tag, 'data-nav-source') !== 'fallback')
      .map(([tag]) => attribute(tag, 'data-primary-nav-route'))
    if (taskLinks.join('\n') !== expectedTasks.join('\n')) {
      failures.push(route + ' homepage task links do not match primary navigation')
    }
  }

  const expectsHreflang = config.templateMode || (!isNoindexRoute && enabledLocales.length > 0)
  if (expectsHreflang) {
    for (const code of ['en', 'x-default', ...enabledLocales]) {
      if (!new RegExp('hreflang="' + code + '"', 'i').test(html)) failures.push(route + ' lacks hreflang ' + code)
    }
  } else if (/<link[^>]+rel="alternate"[^>]+hreflang=/i.test(html)) {
    failures.push(route + ' must not emit hreflang on a noindex or single-language production route')
  }

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  if (blocks.length !== 1) failures.push(route + ' must contain one JSON-LD block')
  for (const [, raw] of blocks) {
    try {
      const value = JSON.parse(decode(raw))
      const graph = value['@graph']
      if (!Array.isArray(graph)) {
        failures.push(route + ' JSON-LD must use @graph')
        continue
      }
      const declaredIds = new Set(graph.map((node) => node?.['@id']).filter(Boolean))
      for (const refId of collectIdRefs(graph)) {
        if (!declaredIds.has(refId)) failures.push(route + ' JSON-LD references undeclared @id ' + refId)
      }
      if (html.includes('data-seo-root="hub"')) {
        const guideIndex = html.match(/class="hub-all-grid"[^>]*>([\s\S]*?)<\/section>/i)?.[1] ?? ''
        const guides = anchors(guideIndex).map(([tag]) => attribute(tag, 'href'))
        const list = graph.find((node) => node['@type'] === 'ItemList')
        const schemaUrls = list?.itemListElement?.map((item) => item.url) ?? []
        if (guides.length < 2 || new Set(guides).size !== guides.length || guides.some((guide) => !indexableTargets.has(guide))) {
          failures.push(route + ' hub requires at least two distinct indexable guides')
        }
        if (guides.length !== list?.numberOfItems || guides.some((guide, index) => config.siteUrl.replace(/\/+$/, '') + guide !== schemaUrls[index])) {
          failures.push(route + ' item list does not match its static guide index')
        }
        hubGuides.set(route, guides)
      }
      const faqNode = graph.find((node) => node['@type'] === 'FAQPage')
      if (faqNode) {
        const schemaQuestions = (faqNode.mainEntity || []).map((item) => String(item.name || '').trim())
        const visibleFaqBlock = html.match(/<section\b[^>]*id="faq"[^>]*>([\s\S]*?)<\/section>/i)?.[1] || ''
        const h3Questions = [...visibleFaqBlock.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)].map((match) => stripTags(match[1]))
        const summaryQuestions = [...visibleFaqBlock.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)].map((match) =>
          stripTags(match[1].replace(/<span\b[^>]*>\+<\/span>/gi, '')),
        )
        const visibleQuestions = h3Questions.length ? h3Questions : summaryQuestions
        if (
          schemaQuestions.length !== visibleQuestions.length ||
          schemaQuestions.some((question, index) => question !== visibleQuestions[index])
        ) {
          failures.push(route + ' FAQPage schema does not match visible FAQ questions')
        }
      }
      for (const video of collectVideoObjects(value)) {
        if (typeof video.uploadDate !== 'string' || !fullUploadDate.test(video.uploadDate)) {
          failures.push(route + ' VideoObject uploadDate must be a timezone-bearing ISO date-time')
        }
      }
    } catch (error) {
      failures.push(route + ' invalid JSON-LD: ' + error.message)
    }
  }

  if (!config.templateMode) {
    const isCjkLocale = CJK_LOCALE_RE.test(locale)
    if (isCjkLocale) {
      const titleWidth = displayWidth(title)
      const descWidth = displayWidth(description)
      if (!title || titleWidth < 18 || titleWidth > 68) {
        failures.push(`${route} CJK title display width is ${titleWidth} (${title.length} chars); expected 18-68 display units (~10-34 full-width chars)`)
      }
      if (!description || descWidth < 50 || descWidth > 180) {
        failures.push(`${route} CJK description display width is ${descWidth} (${description.length} chars); expected 50-180 display units (~25-90 full-width chars)`)
      }
    } else {
      if (!title || title.length < 15 || title.length > 60) failures.push(route + ' title length is ' + title.length + '; expected 15-60')
      if (!description || description.length < 50 || description.length > 160) {
        failures.push(route + ' description length is ' + description.length + '; expected 50-160')
      }
    }
    if (!isNoindexRoute) {
      const visibleBody = stripTags(html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' '))
      const bannedBoilerplate = [
        /\bsource-led\b/i,
        /\bevidence-led\b/i,
        /\bfield manual\b/i,
        /\bsource ledger\b/i,
        /\bno first-hand testing\b/i,
        /\bcommunity-reported\b/i,
        /\bnot yet verified\b/i,
        /\bnot confirmed in official\b/i,
        /\bnot stated on the official store page\b/i,
        /\baccording to a(?:n? \w+)? community guide\b/i,
        /\bverify after patches\b/i,
        /\b100%\s*verified\b/i,
      ]
      for (const pattern of bannedBoilerplate) {
        if (pattern.test(visibleBody)) {
          failures.push(`${route} contains AI-template or second-hand hedging boilerplate matching ${pattern}; rewrite in natural player-facing copy`)
        }
      }
      if (html.includes('data-seo-root="article"')) {
        indexableArticleCount++
        const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || ''
        if (/<img\b[^>]*src="[^"]+\.(?:webp|avif|png|jpe?g)"/i.test(mainHtml)) {
          articleWithContentImageCount++
        }
        const isEditorialArticle = routeBase !== '/about/'
        if (isEditorialArticle) {
          if (locale === 'en') enEditorialArticleCount++
          editorialArticleRoutes.add(route)
          const articleHtml = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] || ''
          const proseOnly = articleHtml
            .replace(/<nav\b[^>]*class="[^"]*(?:breadcrumbs|v3-related-block)[^"]*"[^>]*>[\s\S]*?<\/nav>/gi, ' ')
            .replace(/<details\b[^>]*class="[^"]*v3-toc[^"]*"[^>]*>[\s\S]*?<\/details>/gi, ' ')
            .replace(/<div\b[^>]*class="[^"]*source-note[^"]*"[^>]*>[\s\S]*?<\/div>/gi, ' ')
          const bodyOutlinks = new Set()
          for (const [anchorTag] of anchors(proseOnly)) {
            const hrefVal = attribute(anchorTag, 'href')
            if (!hrefVal.startsWith('/') || hrefVal.startsWith('//')) continue
            const clean = hrefVal.split('#')[0].split('?')[0]
            if (!clean || path.extname(clean)) continue
            const target = clean.endsWith('/') ? clean : clean + '/'
            if (target !== route && target !== localePrefix + '/' && indexableTargets.has(target)) {
              bodyOutlinks.add(target)
            }
          }
          articleOutlinkCounts.set(route, bodyOutlinks.size)
          for (const target of bodyOutlinks) {
            contextualInlinks.set(target, (contextualInlinks.get(target) || 0) + 1)
          }
          const baseSegments = routeBase.split('/').filter(Boolean)
          if (baseSegments.length !== 2) {
            failures.push(
              `${route} must use two-level category silo URL /<category>/<game-slug>-<topic>/ (e.g. /guides/${primaryGameSlug || 'game'}-tips/)`,
            )
          } else if (gameSlugCandidates.length && !gameSlugCandidates.some((slug) => baseSegments[1].includes(slug))) {
            failures.push(
              `${route} article slug "${baseSegments[1]}" must include the game slug "${primaryGameSlug || gameSlugCandidates[0]}" per Scheme A URL convention (/<category>/${primaryGameSlug || gameSlugCandidates[0]}-<topic>/)`,
            )
          }
          if (locale === 'en' && gameNameMarkers.length) {
            const h1Text = h1Matches[0] ? stripTags(h1Matches[0][1]) : ''
            const hasBrand = (str) => gameNameMarkers.some((marker) => str.toLowerCase().includes(marker))
            if (!hasBrand(title)) failures.push(`${route} title must include "${config.gameName}"`)
            if (!hasBrand(description)) failures.push(`${route} meta description must include "${config.gameName}"`)
            if (h1Text && !hasBrand(h1Text)) failures.push(`${route} H1 must include "${config.gameName}"`)
            const articleTag = html.match(/<article\b[^>]*>/i)?.[0] || ''
            const editorialRole = attribute(articleTag, 'data-editorial-role')
            const gameWordCount = String(config.gameName || '').split(/\s+/).filter(Boolean).length
            if (editorialRole === 'guide' && h1Text && h1Text.split(/\s+/).filter(Boolean).length <= Math.max(3, gameWordCount + 1)) {
              warnings.push(
                `${route} H1 "${h1Text}" is too bare; add a descriptive value subtitle (e.g. "${config.gameName} <Topic>: Complete Guide & Tips")`,
              )
            }
          }
        }
      }
    }
  }
}

if (!config.templateMode && routes.indexable.includes('/sources/')) {
  failures.push('/sources/ should be moved to site.routes.json noindex (not indexable) to avoid diluting site quality')
}

for (const { route, hub, guides } of dropdowns) {
  const fullIndex = hubGuides.get(hub)
  if (
    !fullIndex ||
    guides.length !== Math.min(fullIndex.length, navigationConfig.maximumCategoryDropdownItems) ||
    guides.some((guide) => !fullIndex.includes(guide))
  ) {
    failures.push(route + ' dropdown does not match the static guide index for ' + hub)
  }
}

let maxClickDepth = 0
let orphanCount = 0
for (const locale of ['en', ...generatedLocalized]) {
  const prefix = locale === 'en' ? '' : '/' + locale
  const start = prefix + '/'
  const depth = new Map([[start, 0]])
  const queue = [start]
  while (queue.length) {
    const current = queue.shift()
    const nextDepth = depth.get(current) + 1
    for (const target of linksByRoute.get(current) || []) {
      if (!linksByRoute.has(target) || depth.has(target)) continue
      depth.set(target, nextDepth)
      queue.push(target)
    }
  }
  for (const base of routes.indexable) {
    const target = prefix + base
    if (!depth.has(target)) {
      orphanCount++
      failures.push(target + ' is an orphan indexable route unreachable from ' + start)
    } else {
      const hops = depth.get(target)
      if (hops > maxClickDepth) maxClickDepth = hops
      if (hops > 2) failures.push(target + ' click depth is ' + hops + '; expected at most 2 from ' + start)
    }
  }
}

const expectedFileCount = registered.length * (1 + generatedLocalized.length)
if (files.length !== expectedFileCount) failures.push('exported ' + files.length + ' HTML routes; expected ' + expectedFileCount)

const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8')
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => decode(match[1]))
const sitemapLastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/gi)].map((match) => decode(match[1]))
const expectedIndexable = config.templateMode
  ? []
  : ['en', ...enabledLocales].flatMap((locale) =>
      routes.indexable.map((route) => config.siteUrl.replace(/\/+$/, '') + (locale === 'en' ? route : '/' + locale + route)),
    )
if (sitemapUrls.length !== expectedIndexable.length) failures.push('sitemap contains ' + sitemapUrls.length + ' URLs; expected ' + expectedIndexable.length)
if (sitemapLastmods.length !== expectedIndexable.length) failures.push('sitemap contains ' + sitemapLastmods.length + ' lastmod values; expected ' + expectedIndexable.length)
for (const value of sitemapLastmods) if (!isValidDateOnly(value)) failures.push('sitemap lastmod must be a valid YYYY-MM-DD date: ' + value)
for (const url of expectedIndexable) if (!sitemapUrls.includes(url)) failures.push('sitemap is missing ' + url)
for (const locale of ['en', ...enabledLocales]) {
  for (const route of routes.noindex) {
    const url = config.siteUrl.replace(/\/+$/, '') + (locale === 'en' ? route : '/' + locale + route)
    if (sitemapUrls.includes(url)) failures.push('sitemap includes noindex ' + url)
  }
}

const llms = await readFile(path.join(root, 'llms.txt'), 'utf8')
if (config.templateMode) {
  if (!llms.startsWith('# Game Wiki Starter') || /https:\/\/(?!example\.invalid)/i.test(llms)) {
    failures.push('llms.txt must remain neutral in template mode')
  }
} else {
  for (const url of expectedIndexable) if (!llms.includes(url)) failures.push('llms.txt is missing ' + url)
}

if (!config.templateMode) {
  for (const [hubRoute, guides] of hubGuides.entries()) {
    for (const guideRoute of guides) {
      if (!guideRoute.startsWith(hubRoute)) {
        failures.push(`${guideRoute} belongs to hub ${hubRoute} and must live under ${hubRoute}<game-slug>-<topic>/`)
      }
    }
  }
  const enHubCount = [...hubGuides.keys()].filter((hubRoute) => localeOf(hubRoute) === 'en').length
  if (enEditorialArticleCount >= 6 && enHubCount === 0) {
    failures.push(
      `Production site has ${enEditorialArticleCount} editorial articles but 0 category hubs; create 2–4 category hubs (min 2 guides each) so V3 dropdown nav, breadcrumbs, and sidebar tree work properly`,
    )
  } else if (enEditorialArticleCount >= 8 && enHubCount === 1) {
    warnings.push(
      `Production site has ${enEditorialArticleCount} editorial articles under only 1 category hub; consider 2–4 topic hubs for stronger silo clustering`,
    )
  }
  if (enEditorialArticleCount >= 4) {
    for (const [articleRoute, outCount] of articleOutlinkCounts.entries()) {
      if (outCount < 2) {
        failures.push(
          `${articleRoute} editorial body has only ${outCount} contextual internal link(s); include at least 2 descriptive inline links ([anchor](/route/)) to sibling guides or hubs inside paragraphs, steps, or FAQs`,
        )
      }
    }
    for (const articleRoute of editorialArticleRoutes) {
      if ((contextualInlinks.get(articleRoute) || 0) === 0) {
        failures.push(
          `${articleRoute} receives 0 contextual in-body internal links from sibling articles; add natural inline links pointing here from related guides to prevent "Discovered - currently not indexed"`,
        )
      }
    }
    for (const hubRoute of hubGuides.keys()) {
      if ((contextualInlinks.get(hubRoute) || 0) === 0) {
        warnings.push(
          `Category hub ${hubRoute} receives 0 contextual in-body links from articles; link back to parent hubs naturally inside guide prose or FAQs`,
        )
      }
    }
  }
}

if (!config.templateMode && indexableArticleCount >= 3 && articleWithContentImageCount === 0) {
  warnings.push(`0/${indexableArticleCount} indexable article pages include local WebP gameplay images; add real in-game screenshots to core guides when available`)
}

console.log(
  (config.templateMode ? 'Protected' : 'Production') +
    ' SEO output report: ' +
    files.length +
    ' pages, ' +
    sitemapUrls.length +
    ' sitemap URLs, ' +
    orphanCount +
    ' orphans, max click depth ' +
    maxClickDepth +
    (!config.templateMode ? `, ${articleWithContentImageCount}/${indexableArticleCount} articles with content images` : '') +
    '.',
)
if (warnings.length) console.warn('SEO output warnings:\n- ' + warnings.join('\n- '))
if (failures.length) throw new Error('SEO output failures:\n- ' + failures.join('\n- '))
