import { adPlacements, readAdTags } from './ad-tags.mjs'
import type { ContentPage } from './content'
import { indexableRoutes, TEMPLATE_MODE } from './site'

export type AdSlotName = keyof typeof adPlacements
export type AdSurface = 'home' | 'hub' | 'article'

export const adTags: Record<string, string> = TEMPLATE_MODE ? {} : readAdTags()

function estimateSubstantiveLength(page: ContentPage) {
  const chunks: string[] = [page.lede, ...page.quickAnswers]
  for (const section of page.sections) {
    if (section.paragraphs) chunks.push(...section.paragraphs)
    if (section.bullets) chunks.push(...section.bullets)
    if (section.steps) chunks.push(...section.steps.map((step) => `${step.title} ${step.body}`))
    if (section.cards) chunks.push(...section.cards.map((card) => `${card.title} ${card.body}`))
    if (section.facts) chunks.push(...section.facts.map(([k, v]) => `${k} ${v}`))
    if (section.table) chunks.push(...section.table.rows.flat())
    if (section.codes) chunks.push(...section.codes.map((entry) => `${entry.code} ${entry.reward} ${entry.note || ''}`))
    if (section.spoilers) chunks.push(...section.spoilers.map((item) => `${item.summary} ${item.body}`))
    if (section.note) chunks.push(section.note)
  }
  if (page.faqs) {
    chunks.push(...page.faqs.map(([q, a]) => `${q} ${a}`))
  }
  const text = chunks.join(' ').trim()
  const cjkChars = (text.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) || []).length
  const latinWords = text.split(/\s+/).filter(Boolean).length
  return Math.max(latinWords, cjkChars)
}

export function isHomeAdEligible() {
  return !TEMPLATE_MODE && indexableRoutes.includes('/')
}

export function isHubAdEligible(categoryRoute: string) {
  return !TEMPLATE_MODE && indexableRoutes.includes(categoryRoute)
}

export function isAdEligiblePage(page: ContentPage) {
  return !TEMPLATE_MODE
    && !page.noindex
    && indexableRoutes.includes(page.route)
    && page.kind !== 'policy'
    && page.kind !== 'evidence'
    && page.sections.length >= 1
    && estimateSubstantiveLength(page) >= 250
}

export function isNativeAdEligiblePage(page: ContentPage) {
  return isAdEligiblePage(page)
}

export function hasConfiguredTag(name: AdSlotName) {
  return Boolean(adTags[name])
}
