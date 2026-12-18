import { contentCategories, homeMeta, pages, type ContentCategory, type ContentPage, type HomeMetadata } from './content'
import { TEMPLATE_MODE, type Locale, type LocalizedLocale } from './site'

export const localizedHomeMeta: Partial<Record<LocalizedLocale, HomeMetadata>> = {}

export function homeMetaForLocale(locale: Locale): HomeMetadata {
  if (locale === 'en') return homeMeta
  return localizedHomeMeta[locale] ?? homeMeta
}

// Localization routes are intentionally disabled in project.config.json.
// Add natural, evidence-consistent page records here before enabling a locale.
export const localizedPages: Record<LocalizedLocale, Record<string, ContentPage>> = {
  ja: {},
  ko: {},
  ru: {},
  pt: {},
  es: {},
  de: {},
  fr: {},
  'zh-tw': {},
}

// Category hubs must be translated as deliberately as articles. Production
// localized routes stay disabled until both records are complete.
export const localizedCategories: Record<LocalizedLocale, Record<string, ContentCategory>> = {
  ja: {},
  ko: {},
  ru: {},
  pt: {},
  es: {},
  de: {},
  fr: {},
  'zh-tw': {},
}

export function contentForLocale(locale: Locale) {
  if (locale === 'en') return { categories: contentCategories, pages }
  const categories = contentCategories
    .map(category => localizedCategories[locale][category.route] ?? (TEMPLATE_MODE ? category : undefined))
    .filter((category): category is ContentCategory => Boolean(category))
  const localized = localizedPages[locale]
  return { categories, pages: TEMPLATE_MODE ? { ...pages, ...localized } : localized }
}
