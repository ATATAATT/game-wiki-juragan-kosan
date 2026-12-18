import { isNavigablePage, pagesForCategory, type ContentCategory, type ContentPage } from './content'
import { ui } from './i18n'
import { contentForLocale } from './localized-content'
import { allRoutes, type Locale } from './site'
import navigationConfig from '../site.navigation.json'

export const MIN_PRIMARY_NAV_ITEMS = navigationConfig.minimumPrimaryItems
export const MAX_CATEGORY_DROPDOWN_ITEMS = navigationConfig.maximumCategoryDropdownItems

export type CategoryNavigationEntry = {
  kind: 'category'
  category: ContentCategory
  pages: ContentPage[]
}

export type DirectNavigationEntry = {
  kind: 'direct'
  page: ContentPage
  label: string
  source: 'configured' | 'priority' | 'fallback'
}

export type PrimaryNavigationEntry = CategoryNavigationEntry | DirectNavigationEntry

type NavigationLabels = {
  about: string
  privacy: string
}

function pagesForNavigation(category: ContentCategory, pagesByRoute: Record<string, ContentPage>) {
  return pagesForCategory(category, pagesByRoute)
    .sort((left, right) => (right.navPriority ?? 0) - (left.navPriority ?? 0))
    .slice(0, MAX_CATEGORY_DROPDOWN_ITEMS)
}

export function buildPrimaryNavigation(
  categories: readonly ContentCategory[],
  pagesByRoute: Record<string, ContentPage>,
  labels: NavigationLabels,
): PrimaryNavigationEntry[] {
  const hubs = new Map<string, CategoryNavigationEntry>(categories.map(category => [category.route, {
    kind: 'category',
    category,
    pages: pagesForNavigation(category, pagesByRoute),
  }]))

  const configuredRoutes = navigationConfig.primaryRoutes ?? []
  const usedRoutes = new Set(configuredRoutes)
  if (usedRoutes.size !== configuredRoutes.length) throw new Error('Duplicate route in site.navigation.json primaryRoutes')

  const entries: PrimaryNavigationEntry[] = configuredRoutes.map(route => {
    const hub = hubs.get(route)
    if (hub) return hub
    const page = pagesByRoute[route]
    if (!page || !isNavigablePage(page)) {
      throw new Error('primaryRoutes must target an indexable guide or hub: ' + route)
    }
    return { kind: 'direct', page, label: page.navLabel || page.title, source: 'configured' }
  })
  for (const [route, hub] of hubs) {
    if (usedRoutes.has(route)) continue
    entries.push(hub)
    usedRoutes.add(route)
  }

  const directCandidates = Object.values(pagesByRoute)
    .filter(page => isNavigablePage(page) && (page.navPriority ?? 0) > 0)
    .sort((left, right) => (right.navPriority ?? 0) - (left.navPriority ?? 0) || left.route.localeCompare(right.route))

  for (const page of directCandidates) {
    if (entries.length >= MIN_PRIMARY_NAV_ITEMS) break
    if (usedRoutes.has(page.route)) continue
    entries.push({ kind: 'direct', page, label: page.navLabel || page.title, source: 'priority' })
    usedRoutes.add(page.route)
  }

  const fallbackLabels:Record<string,string>={'/about/':labels.about,'/privacy/':labels.privacy}
  for (const route of navigationConfig.fallbackRoutes) {
    if (entries.length >= MIN_PRIMARY_NAV_ITEMS) break
    const page = pagesByRoute[route]
    if (usedRoutes.has(route) || !page || !allRoutes.includes(route)) continue
    entries.push({ kind: 'direct', page, label: fallbackLabels[route] || page.navLabel || page.title, source: 'fallback' })
    usedRoutes.add(route)
  }

  return entries
}

export function primaryNavigationForLocale(locale: Locale) {
  const content = contentForLocale(locale)
  return buildPrimaryNavigation(content.categories, content.pages, ui[locale].utilityNav)
}
