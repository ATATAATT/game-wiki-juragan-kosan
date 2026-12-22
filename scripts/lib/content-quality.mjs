import crypto from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const MIN_GUIDE_WORDS = 800
export const MIN_QUICK_GUIDE_WORDS = 350
export const MIN_DEEP_GUIDE_TABLES = 2
export const MIN_HOME_WIKI_MENTIONS = 8
export const MAX_HOME_WIKI_WARN_COUNT = 22
export const MAX_HOME_WIKI_FAIL_COUNT = 32
export const MAX_HOME_WIKI_WARN_PCT = 5.0
export const MAX_HOME_WIKI_FAIL_PCT = 7.5
export const MAX_SIBLING_OVERLAP_WARN_PCT = 15
export const MAX_SIBLING_OVERLAP_FAIL_PCT = 25
const LOCALE_WORD_MINIMUMS = {
  ko: { guide: 550, quickGuide: 240 },
  zh: { guide: 650, quickGuide: 300 },
}
const nativeSegmentation = new Set(['ja', 'zh', 'th', 'km', 'lo', 'my'])
const guideKinds = new Set(['guide', 'comparison', 'checklist'])
const structuredGuideBlock = /<(?:table\b|ol\b[^>]*class="[^"]*step-list|dl\b[^>]*class="[^"]*fact-grid|div\b[^>]*class="[^"]*code-list|ul\b[^>]*class="[^"]*check-list)/i
const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ')
const baseLanguage = (locale) => locale.toLowerCase().split('-')[0]
export function minWordsForLocale(locale, kind = 'guide') {
  const custom = LOCALE_WORD_MINIMUMS[baseLanguage(locale)]
  if (kind === 'quick-guide') return custom?.quickGuide ?? MIN_QUICK_GUIDE_WORDS
  return custom?.guide ?? MIN_GUIDE_WORDS
}
const withoutScripts = (html) => html.replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
const sha256 = (text) => crypto.createHash('sha256').update(text, 'utf8').digest('hex')

function decode(text) {
  const named = { amp: '&', quot: '"', apos: "'", nbsp: ' ', lt: '<', gt: '>', ndash: '–', mdash: '—', hellip: '…' }
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, key) => {
    if (!key.startsWith('#')) return named[key.toLowerCase()] ?? entity
    const value = key[1].toLowerCase() === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1))
    return value > 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity
  })
}
const attribute = (tag, name) => decode(tag.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i'))?.slice(1).find((value) => value !== undefined) ?? '')
const visibleText = (html) => decode(withoutScripts(html).replace(/<(pre|code|h[1-6])\b[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const extractFullVisibleText = (html) =>
  decode(
    withoutScripts(html)
      .replace(/<(noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()

const HOME_STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'for', 'of', 'to', 'in', 'on', 'at', 'by', 'with', 'from',
  'is', 'are', 'was', 'were', 'be', 'been', 'being', 'this', 'that', 'these', 'those', 'it', 'its',
  'as', 'all', 'how', 'what', 'when', 'where', 'why', 'which', 'who', 'your', 'you', 'we', 'our',
  'they', 'their', 'can', 'will', 'do', 'does', 'did', 'has', 'have', 'had', 'not', 'no', 'but',
  'if', 'so', 'into', 'out', 'up', 'down', 'more', 'most', 'every', 'each', 'about', 'after',
  'before', 'than', 'then', 'also', 'just', 'only', 'very', 'here', 'there', 'any', 'some',
])

function buildNgramCounts(tokens, size) {
  const counts = new Map()
  if (size <= 0 || tokens.length < size) return counts
  for (let i = 0; i <= tokens.length - size; i++) {
    const gram = tokens.slice(i, i + size).join(' ')
    counts.set(gram, (counts.get(gram) || 0) + 1)
  }
  return counts
}

function containsExactPhrase(text, phrase) {
  const hay = normalize(text)
  const needle = normalize(phrase)
  if (!hay || !needle) return false
  return (' ' + hay + ' ').includes(' ' + needle + ' ')
}

function auditHomepageNgrams(safeHtml, { route, gameName, primaryKeyword }) {
  const failures = []
  const warnings = []
  const resolvedGame = String(gameName || '').trim() || String(primaryKeyword || '').replace(/\s+wiki$/i, '').trim()
  const gameTokens = normalize(resolvedGame).split(' ').filter(Boolean)
  if (!gameTokens.length) return { failures, warnings, summary: null }

  const gamePhrase = gameTokens.join(' ')
  const wikiTokens = gameTokens.at(-1) === 'wiki' ? gameTokens : [...gameTokens, 'wiki']
  const wikiPhrase = wikiTokens.join(' ')
  const nGame = gameTokens.length
  const nWiki = wikiTokens.length

  const bodyOnlyHtml = safeHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || safeHtml
  const fullVisible = extractFullVisibleText(bodyOnlyHtml)
  const tokens = normalize(fullVisible).split(' ').filter(Boolean)
  const totalWords = tokens.length

  const titleText = decode(safeHtml.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim()
  const descText = decode(safeHtml.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] || '').trim()
  const h1Text = decode((safeHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
  const heroDescMatch = safeHtml.match(/<p\b[^>]*class="[^"]*v3-hero-desc[^"]*"[^>]*>([\s\S]*?)<\/p>/i)?.[1]
  const mainHtml = safeHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || bodyOnlyHtml
  const mainWithoutH1 = mainHtml.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, ' ')
  const openingMainText = heroDescMatch
    ? extractFullVisibleText(heroDescMatch)
    : extractFullVisibleText(mainWithoutH1).split(/\s+/).slice(0, 120).join(' ')

  if (titleText && !containsExactPhrase(titleText, wikiPhrase)) {
    failures.push(`${route} homepage <title> "${titleText}" must include "${wikiPhrase}"`)
  }
  if (h1Text && !containsExactPhrase(h1Text, wikiPhrase)) {
    failures.push(`${route} homepage <h1> "${h1Text}" must include "${wikiPhrase}"`)
  }
  if (descText && !containsExactPhrase(descText, wikiPhrase)) {
    failures.push(`${route} homepage meta description must include "${wikiPhrase}"`)
  }
  if (openingMainText && !containsExactPhrase(openingMainText, wikiPhrase)) {
    failures.push(`${route} homepage hero/opening copy must include "${wikiPhrase}"`)
  }

  const isPureNumberGram = (gram) => gram.split(' ').every((part) => /^\d+$/.test(part))
  const isStopwordBounded = (gram) => {
    const parts = gram.split(' ')
    return HOME_STOPWORDS.has(parts[0]) || HOME_STOPWORDS.has(parts[parts.length - 1])
  }
  const isGameSubphrase = (gram) => (' ' + gamePhrase + ' ').includes(' ' + gram + ' ')
  const isGameExtendedGram = (gram) =>
    gram !== wikiPhrase && (gram.startsWith(gamePhrase + ' ') || gram.endsWith(' ' + gamePhrase))

  // 1) Check sub-phrases 1..(N-1) so game-name components lead lower n-gram tiers
  for (let k = 1; k < nGame; k++) {
    const kMap = buildNgramCounts(tokens, k)
    let bestGameSub = { gram: '', count: 0 }
    let bestNonGame = { gram: '', count: 0 }
    for (const [gram, count] of kMap.entries()) {
      if (isPureNumberGram(gram)) continue
      if (isGameSubphrase(gram)) {
        if (count > bestGameSub.count) bestGameSub = { gram, count }
      } else if (!isStopwordBounded(gram)) {
        if (count > bestNonGame.count) bestNonGame = { gram, count }
      }
    }
    if (bestNonGame.count > bestGameSub.count) {
      failures.push(
        `${route} homepage ${k}-gram #1 is "${bestNonGame.gram}" (${bestNonGame.count}x), outranking game-name sub-phrase "${bestGameSub.gram || gamePhrase}" (${bestGameSub.count}x); trim repeated non-game boilerplate on the homepage`,
      )
    }
  }

  // 2) Exact N-gram: gameName MUST be #1
  const nGameMap = buildNgramCounts(tokens, nGame)
  const gameCount = nGameMap.get(gamePhrase) || 0
  let topGameCompetitor = { gram: '', count: 0 }
  for (const [gram, count] of nGameMap.entries()) {
    if (gram === gamePhrase || isPureNumberGram(gram) || isStopwordBounded(gram)) continue
    if (count > topGameCompetitor.count) topGameCompetitor = { gram, count }
  }
  if (gameCount === 0 || gameCount <= topGameCompetitor.count) {
    failures.push(
      `${route} homepage ${nGame}-gram #1 must be "${gamePhrase}" (${gameCount}x), but "${topGameCompetitor.gram}" has ${topGameCompetitor.count}x`,
    )
  }

  // 3) Exact (N+1)-gram: "<gameName> wiki" MUST be strict #1
  let wikiCount = 0
  let wikiOccupancyPct = 0
  let topWikiCompetitor = { gram: '', count: 0 }
  if (nWiki > nGame) {
    const nWikiMap = buildNgramCounts(tokens, nWiki)
    wikiCount = nWikiMap.get(wikiPhrase) || 0
    wikiOccupancyPct = totalWords ? Number(((wikiCount * nWiki / totalWords) * 100).toFixed(2)) : 0
    for (const [gram, count] of nWikiMap.entries()) {
      if (gram === wikiPhrase || isPureNumberGram(gram)) continue
      if (!isStopwordBounded(gram) || isGameExtendedGram(gram)) {
        if (count > topWikiCompetitor.count) topWikiCompetitor = { gram, count }
      }
    }
    if (wikiCount < MIN_HOME_WIKI_MENTIONS) {
      failures.push(
        `${route} homepage mentions "${wikiPhrase}" only ${wikiCount}x (minimum is ${MIN_HOME_WIKI_MENTIONS}x so "${wikiPhrase}" cleanly leads ${nWiki}-gram density)`,
      )
    }
    if (topWikiCompetitor.count > 0 && wikiCount <= topWikiCompetitor.count) {
      failures.push(
        `${route} homepage ${nWiki}-gram #1 must be "${wikiPhrase}" (${wikiCount}x), but "${topWikiCompetitor.gram}" has ${topWikiCompetitor.count}x; reduce competing subtopic repetition and strengthen natural "${wikiPhrase}" mentions`,
      )
    } else if (topWikiCompetitor.count > 0 && wikiCount - topWikiCompetitor.count < 2) {
      warnings.push(
        `${route} homepage "${wikiPhrase}" (${wikiCount}x) leads runner-up "${topWikiCompetitor.gram}" (${topWikiCompetitor.count}x) by only ${wikiCount - topWikiCompetitor.count}; aim for at least +2 margin`,
      )
    }
    if (wikiCount > MAX_HOME_WIKI_FAIL_COUNT || wikiOccupancyPct > MAX_HOME_WIKI_FAIL_PCT) {
      failures.push(
        `${route} homepage over-repeats "${wikiPhrase}" (${wikiCount}x / ${wikiOccupancyPct}%); keep <= ${MAX_HOME_WIKI_FAIL_COUNT}x and <= ${MAX_HOME_WIKI_FAIL_PCT}% to avoid keyword stuffing`,
      )
    } else if (wikiCount > MAX_HOME_WIKI_WARN_COUNT || wikiOccupancyPct > MAX_HOME_WIKI_WARN_PCT) {
      warnings.push(
        `${route} homepage has high "${wikiPhrase}" density (${wikiCount}x / ${wikiOccupancyPct}%); review naturalness`,
      )
    }
  }

  return {
    failures,
    warnings,
    summary: {
      totalWords,
      nGame,
      gamePhrase,
      gameCount,
      topGameCompetitor,
      nWiki,
      wikiPhrase,
      wikiCount,
      wikiOccupancyPct,
      topWikiCompetitor,
    },
  }
}

export function extractEditorialCopy(article) {
  const parts = []
  // These countable containers are not nested in ArticlePage. All shared UI,
  // headings, related links and source boilerplate remain outside the markers.
  for (const match of withoutScripts(article).matchAll(/<(p|ul|dl|tbody|summary)\b([^>]*\bdata-editorial-copy(?:\s*=\s*(?:"[^"]*"|'[^']*'))?[^>]*)>([\s\S]*?)<\/\1>/gi)) {
    if (/\bhidden(?:\s|=|$)|aria-hidden\s*=\s*["']true|(?:display\s*:\s*none|visibility\s*:\s*hidden)/i.test(match[2])) continue
    parts.push(visibleText(match[3]))
  }
  return parts.filter(Boolean).join(' ')
}

export function countWords(text, locale) {
  if (nativeSegmentation.has(baseLanguage(locale))) {
    return [...new Intl.Segmenter(locale, { granularity: 'word' }).segment(text)].filter((part) => part.isWordLike).length
  }
  return text.split(/\s+/u).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'of', 'in', 'on', 'to', 'for', 'and', 'or', 'with', 'is', 'are', 'be', 'at', 'by', 'from', 'as',
  'how', 'what', 'do', 'does', 'can', 'you', 'your',
])

function extractKeywordTokens(keyword, locale) {
  const compact = nativeSegmentation.has(baseLanguage(locale))
  const norm = normalize(keyword)
  if (!norm) return []
  if (compact) {
    return [...new Set([...new Intl.Segmenter(locale, { granularity: 'word' }).segment(norm)].filter((part) => part.isWordLike).map((part) => part.segment))]
  }
  const raw = [...new Set(norm.split(' ').filter(Boolean))]
  const filtered = raw.filter((token) => !STOPWORDS.has(token))
  return filtered.length ? filtered : raw
}

function tokenMatchesWord(token, word, locale) {
  if (word === token) return true
  if (baseLanguage(locale) === 'ko') return word.includes(token)
  if (token.length >= 4 && word.startsWith(token)) return true
  if (word.length >= 4 && token.startsWith(word)) return true
  return false
}

function coversKeywordTokens(text, tokens, locale) {
  if (!tokens.length) return true
  const compact = nativeSegmentation.has(baseLanguage(locale))
  if (compact) {
    const compactText = normalize(text).replace(/\s/g, '')
    return tokens.every((token) => compactText.includes(token))
  }
  const words = normalize(text).split(' ').filter(Boolean)
  return tokens.every((token) => words.some((word) => tokenMatchesWord(token, word, locale)))
}

function buildBodyShingles(text, locale) {
  const compact = nativeSegmentation.has(baseLanguage(locale))
  const set = new Set()
  if (compact) {
    const chars = [...normalize(text).replace(/\s/g, '')]
    for (let i = 0; i <= chars.length - 10; i++) set.add(chars.slice(i, i + 10).join(''))
    return set
  }
  const words = normalize(text).split(' ').filter(Boolean)
  for (let i = 0; i <= words.length - 5; i++) set.add(words.slice(i, i + 5).join(' '))
  return set
}

function naturalPhraseOccurrences(text, keyword, locale) {
  const tokens = extractKeywordTokens(keyword, locale)
  if (!tokens.length) return 0
  const compact = nativeSegmentation.has(baseLanguage(locale))
  const sentences = text.split(/(?<=[.!?。！？\n])\s+|[\n。！？]+/).map((s) => s.trim()).filter(Boolean)
  let count = 0
  for (const sentence of sentences) {
    if (compact) {
      const compactSentence = normalize(sentence).replace(/\s/g, '')
      if (tokens.every((token) => compactSentence.includes(token))) count++
    } else {
      const words = normalize(sentence).split(' ').filter(Boolean)
      if (tokens.every((token) => words.some((word) => tokenMatchesWord(token, word, locale)))) count++
    }
  }
  return count
}

function phraseObservation(text, keyword, locale) {
  const compact = nativeSegmentation.has(baseLanguage(locale))
  let haystack = normalize(text), needle = normalize(keyword)
  if (compact) { haystack = haystack.replace(/\s/g, ''); needle = needle.replace(/\s/g, '') }
  let occurrences = 0, cursor = 0
  while (needle) {
    const index = haystack.indexOf(needle, cursor)
    if (index < 0) break
    const before = index === 0 || haystack[index - 1] === ' '
    const after = index + needle.length === haystack.length || haystack[index + needle.length] === ' '
    if (compact || baseLanguage(locale) === 'ko' || before && after) occurrences++
    cursor = index + needle.length
  }
  const naturalOccurrences = naturalPhraseOccurrences(text, keyword, locale)
  const effectiveOccurrences = Math.max(occurrences, naturalOccurrences)
  const total = compact ? haystack.length : countWords(text, locale)
  const phraseUnits = compact ? needle.length : countWords(keyword, locale)
  return {
    occurrences,
    naturalOccurrences,
    effectiveOccurrences,
    phraseOccupancyPct: total ? Number((occurrences * phraseUnits / total * 100).toFixed(2)) : 0,
    effectiveOccupancyPct: total ? Number((effectiveOccurrences * phraseUnits / total * 100).toFixed(2)) : 0,
    densityMethod: compact ? 'normalized character occupancy' : 'complete-phrase word occupancy',
  }
}

export function auditPage(html, { route, locale = 'en', templateMode = false, indexable = true, gameName = '' }) {
  const failures = [], warnings = [], safeHtml = withoutScripts(html)
  const rootTag = safeHtml.match(/<[^>]+\bdata-seo-root="(?:home|hub|article)"[^>]*>/i)?.[0] || ''
  const rootType = attribute(rootTag, 'data-seo-root')
  const primaryKeyword = attribute(rootTag, 'data-core-keyword')
  const role = rootType === 'article' ? attribute(rootTag, 'data-editorial-role') : rootType
  const pageKind = attribute(rootTag, 'data-page-kind')
  if (!rootType) failures.push(route + ' has no recognized content root')
  if ((safeHtml.match(/<h1\b/gi) || []).length !== 1) failures.push(route + ' must have exactly one H1')
  if (templateMode && !html.includes('TEMPLATE_CONTENT:')) failures.push(route + ' lost its protected template marker')
  if (!templateMode && html.includes('TEMPLATE_CONTENT')) failures.push(route + ' still contains template content')
  if (!templateMode && !primaryKeyword.trim()) failures.push(route + ' is missing its primary keyword/intent')
  const article = safeHtml.match(/<article\b[^>]*data-seo-root="article"[^>]*>([\s\S]*?)<\/article>/i)?.[1] || ''
  const body = rootType === 'article' ? extractEditorialCopy(article) : ''
  const bodyWords = rootType === 'article' ? countWords(body, locale) : null
  const tableCount = rootType === 'article' ? (article.match(/<table\b/gi) || []).length : 0
  const isDeepGuide = !templateMode && indexable && role === 'guide'
  const isQuickGuide = !templateMode && indexable && role === 'quick-guide'
  const minimumGuideWords = isDeepGuide
    ? minWordsForLocale(locale, 'guide')
    : isQuickGuide
      ? minWordsForLocale(locale, 'quick-guide')
      : null
  if (!templateMode && rootType === 'article') {
    if (!['guide', 'quick-guide', 'supporting', 'policy'].includes(role)) failures.push(route + ' has no valid editorial role')
    if (guideKinds.has(pageKind) && role !== 'guide') failures.push(route + ' cannot relabel a gameplay guide to bypass its word minimum')
    if (!body) failures.push(route + ' has no marked substantive body copy')
  }
  if (isDeepGuide && bodyWords < minimumGuideWords) {
    failures.push(`${route} guide body has ${bodyWords} words; minimum is ${minimumGuideWords} (${locale})`)
  }
  if (isDeepGuide && tableCount < MIN_DEEP_GUIDE_TABLES) {
    failures.push(
      `${route} deep guide has ${tableCount} HTML table(s); minimum is ${MIN_DEEP_GUIDE_TABLES} (include 2–3 distinct structured tables such as workflow, stat comparison, or troubleshooting matrices)`,
    )
  }
  if (isQuickGuide) {
    if (bodyWords < minimumGuideWords) {
      failures.push(`${route} quick-guide body has ${bodyWords} words; minimum is ${minimumGuideWords} (${locale})`)
    }
    if (!structuredGuideBlock.test(article)) {
      failures.push(`${route} quick-guide requires at least one structured actionable block (table, codes list, steps, facts, or checklist)`)
    }
  }
  const observation = phraseObservation(body, primaryKeyword, locale)
  let homeNgrams = null
  if (!templateMode && indexable && rootType === 'home' && baseLanguage(locale) === 'en' && (String(gameName || '').trim() || /\bwiki$/i.test(primaryKeyword.trim()))) {
    const homeAudit = auditHomepageNgrams(safeHtml, { route, gameName, primaryKeyword })
    failures.push(...homeAudit.failures)
    warnings.push(...homeAudit.warnings)
    homeNgrams = homeAudit.summary
  }
  if ((isDeepGuide || isQuickGuide) && primaryKeyword.trim()) {
    const kwTokens = extractKeywordTokens(primaryKeyword, locale)
    if (kwTokens.length) {
      const titleText = decode(safeHtml.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim()
      const descText = decode(safeHtml.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] || '').trim()
      const h1Text = decode((article.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
      const compact = nativeSegmentation.has(baseLanguage(locale))
      const openingSlice = compact ? body.slice(0, 300) : body.split(/\s+/).slice(0, 120).join(' ')
      if (titleText && !coversKeywordTokens(titleText, kwTokens, locale)) {
        failures.push(`${route} <title> "${titleText}" does not cover primary keyword "${primaryKeyword}" (One-Page SEO alignment)`)
      }
      if (descText && !coversKeywordTokens(descText, kwTokens, locale)) {
        failures.push(`${route} meta description does not cover primary keyword "${primaryKeyword}" (One-Page SEO alignment)`)
      }
      if (h1Text && !coversKeywordTokens(h1Text, kwTokens, locale)) {
        failures.push(`${route} <h1> "${h1Text}" does not cover primary keyword "${primaryKeyword}" (One-Page SEO alignment)`)
      }
      if (openingSlice && !coversKeywordTokens(openingSlice, kwTokens, locale)) {
        failures.push(`${route} opening ~120 words do not cover primary keyword "${primaryKeyword}"; answer the target long-tail query directly in the lede/opening Quick Answer`)
      }
      if (locale === 'en' && /^[a-z0-9\s-]+$/i.test(primaryKeyword)) {
        const slugText = route.split('/').filter(Boolean).pop() || ''
        if (slugText && !coversKeywordTokens(slugText.replace(/-/g, ' '), kwTokens, locale)) {
          warnings.push(`${route} URL slug "${slugText}" only partially matches primary keyword "${primaryKeyword}"; align slug tightly to the page's long-tail keyword`)
        }
      }
    }
  }
  if (isDeepGuide && primaryKeyword.trim()) {
    if (observation.effectiveOccurrences < 2) {
      failures.push(
        `${route} deep guide has only ${observation.effectiveOccurrences} natural body mention(s) of "${primaryKeyword}" (${observation.effectiveOccupancyPct}%); include at least 2 natural mentions across the opening 100 words, body, and FAQs (target 0.8%–2.2%)`,
      )
    } else if (observation.effectiveOccupancyPct < 0.5) {
      warnings.push(
        `${route} has low primary-keyword coverage (${observation.effectiveOccurrences} natural mentions / ${observation.effectiveOccupancyPct}%); target ~0.8%–2.2% across opening, H2s, body, and FAQs`,
      )
    }
    const h2Texts = [...article.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim())
    if (h2Texts.length < 3) {
      warnings.push(`${route} deep guide has only ${h2Texts.length} H2 section(s); aim for 4–6 scannable H2 sections`)
    } else {
      const kwTokens = extractKeywordTokens(primaryKeyword, locale)
      if (kwTokens.length) {
        const compact = nativeSegmentation.has(baseLanguage(locale))
        const anyH2Matches = h2Texts.some((h2) => {
          if (compact) return kwTokens.some((tok) => normalize(h2).replace(/\s/g, '').includes(tok))
          const words = normalize(h2).split(' ').filter(Boolean)
          return kwTokens.some((tok) => words.some((word) => tokenMatchesWord(tok, word, locale)))
        })
        if (!anyH2Matches) {
          warnings.push(`${route} has no H2 heading referencing "${primaryKeyword}" terms; use direct search-intent H2 headings instead of metaphorical titles`)
        }
      }
    }
  }
  if (isQuickGuide && primaryKeyword.trim() && observation.effectiveOccurrences < 1) {
    failures.push(`${route} quick-guide has 0 natural body mentions of "${primaryKeyword}"; include at least 1 natural mention in the opening answer or body`)
  }
  if ((isDeepGuide || isQuickGuide) && observation.phraseOccupancyPct > 3.5) {
    warnings.push(route + ' has ' + observation.phraseOccupancyPct + '% primary-phrase occupancy (>3.5%); review naturalness in context')
  }
  return {
    route,
    locale,
    role,
    pageKind,
    indexable,
    primaryKeyword,
    bodyWords,
    tableCount,
    countingMethod: nativeSegmentation.has(baseLanguage(locale)) ? 'Intl.Segmenter native lexical words' : 'space-delimited lexical words',
    minimumGuideWords,
    homeNgrams,
    ...observation,
    failures,
    warnings,
  }
}

async function verifiedPostStripReport(root, config, routes) {
  if (config.templateMode) return null
  try {
    const manifest = JSON.parse(await readFile(path.join(root, '.next', 'audit-integrity.json'), 'utf8'))
    const savedReport = JSON.parse(await readFile(path.join(root, '.next', 'content-quality-report.json'), 'utf8'))
    if (!manifest?.files || !savedReport || savedReport.templateMode !== false) return null
    const expectedRoutes = []
    for (const locale of ['en', ...(config.translatedLocales || [])]) {
      for (const baseRoute of [...routes.indexable, ...routes.noindex]) {
        const route = locale === 'en' ? baseRoute : '/' + locale + baseRoute
        expectedRoutes.push(route)
      }
    }
    if (Object.keys(manifest.files).length !== expectedRoutes.length) return null
    for (const route of expectedRoutes) {
      const parts = route.split('/').filter(Boolean)
      const file = path.join(root, 'out', ...parts, 'index.html')
      const html = await readFile(file, 'utf8')
      if (manifest.files[route] !== sha256(html)) return null
    }
    return savedReport
  } catch {
    return null
  }
}

export async function auditContentOutput(root = process.cwd()) {
  const config = JSON.parse(await readFile(path.join(root, 'project.config.json'), 'utf8'))
  const routes = JSON.parse(await readFile(path.join(root, 'site.routes.json'), 'utf8'))
  const verifiedSnapshot = await verifiedPostStripReport(root, config, routes)
  if (verifiedSnapshot) return verifiedSnapshot

  const reports = [], failures = [], warnings = []
  for (const locale of ['en', ...(config.translatedLocales || [])]) {
    const intents = new Map()
    const localeArticleShingles = []
    for (const baseRoute of [...routes.indexable, ...routes.noindex]) {
      const route = locale === 'en' ? baseRoute : '/' + locale + baseRoute
      const parts = route.split('/').filter(Boolean)
      if (parts.some((part) => part === '.' || part === '..' || part.includes('\\'))) { failures.push(route + ' has an unsafe route path'); continue }
      const file = path.join(root, 'out', ...parts, 'index.html')
      let html
      try { html = await readFile(file, 'utf8') } catch { failures.push(route + ' has no exported HTML'); continue }
      const report = auditPage(html, {
        route,
        locale,
        templateMode: config.templateMode,
        indexable: routes.indexable.includes(baseRoute),
        gameName: config.gameName || '',
      })
      reports.push(report)
      failures.push(...report.failures)
      warnings.push(...report.warnings)
      if (!config.templateMode && report.indexable && (report.role === 'guide' || report.role === 'quick-guide')) {
        const articleHtml = withoutScripts(html).match(/<article\b[^>]*data-seo-root="article"[^>]*>([\s\S]*?)<\/article>/i)?.[1] || ''
        const shingles = buildBodyShingles(extractEditorialCopy(articleHtml), locale)
        if (shingles.size >= 50) localeArticleShingles.push({ route, shingles })
      }
      if (!config.templateMode && report.indexable && report.primaryKeyword) {
        const key = normalize(report.primaryKeyword)
        if (intents.has(key)) failures.push(route + ' duplicates the primary keyword/intent of ' + intents.get(key))
        intents.set(key, route)
      }
    }
    for (let i = 0; i < localeArticleShingles.length; i++) {
      for (let j = i + 1; j < localeArticleShingles.length; j++) {
        const left = localeArticleShingles[i], right = localeArticleShingles[j]
        let shared = 0
        for (const sh of left.shingles) if (right.shingles.has(sh)) shared++
        const overlapPct = Number((shared / Math.min(left.shingles.size, right.shingles.size) * 100).toFixed(1))
        if (overlapPct >= MAX_SIBLING_OVERLAP_FAIL_PCT) {
          failures.push(`${left.route} and ${right.route} share ${overlapPct}% identical body phrases (max ${MAX_SIBLING_OVERLAP_FAIL_PCT}%); rewrite duplicated copy and use contextual links instead`)
        } else if (overlapPct >= MAX_SIBLING_OVERLAP_WARN_PCT) {
          warnings.push(`${left.route} and ${right.route} share ${overlapPct}% body phrase overlap (>${MAX_SIBLING_OVERLAP_WARN_PCT}%); review for sibling duplication or cannibalization`)
        }
      }
    }
  }
  return {
    templateMode: config.templateMode,
    minimumGuideWords: MIN_GUIDE_WORDS,
    minimumQuickGuideWords: MIN_QUICK_GUIDE_WORDS,
    densityPolicy: 'Target ~0.8%–2.2% natural primary-keyword coverage across Title, Description, H1, opening 100 words, 1–2 H2s, body, and FAQs; fail on <2 natural mentions (deep guide) or <1 (quick-guide), warn <0.5% or >3.5% exact-phrase occupancy.',
    reports,
    failures,
    warnings,
  }
}
