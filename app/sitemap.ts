import type { MetadataRoute } from 'next'
import { contentForLocale } from '@/lib/localized-content'
import { hreflangForLocale, indexableRoutes, localizedRoute, MODIFIED_ISO, SITE_URL, TEMPLATE_MODE, translatedLocales, type Locale, VERIFIED_DATE } from '@/lib/site'

export const dynamic = 'force-static'

const dateOnly = /^\d{4}-\d{2}-\d{2}$/
function toDateOnly(value?: string) {
  if (!value) return undefined
  const candidate = value.slice(0, 10)
  return dateOnly.test(candidate) ? candidate : undefined
}

function lastModifiedForRoute(locale: Locale, route: string) {
  const fallback = toDateOnly(VERIFIED_DATE) || toDateOnly(MODIFIED_ISO) || '2026-01-01'
  const { categories, pages } = contentForLocale(locale)
  const page = pages[route]
  if (page) return toDateOnly(page.modifiedIso) || fallback
  const category = categories.find((item) => item.route === route)
  if (category) {
    const dates = category.pageRoutes
      .map((memberRoute) => toDateOnly(pages[memberRoute]?.modifiedIso))
      .filter((item): item is string => Boolean(item))
      .sort()
    return dates.at(-1) || fallback
  }
  const allDates = Object.values(pages)
    .map((item) => toDateOnly(item.modifiedIso))
    .filter((item): item is string => Boolean(item))
    .sort()
  return allDates.at(-1) || fallback
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (TEMPLATE_MODE) return []
  const activeLocales: Locale[] = ['en', ...translatedLocales]
  return activeLocales.flatMap((locale) =>
    indexableRoutes.map((route) => {
      const alternates =
        translatedLocales.length > 0
          ? {
              languages: Object.fromEntries([
                ...activeLocales.map((code) => [hreflangForLocale(code), SITE_URL + localizedRoute(code, route)]),
                ['x-default', SITE_URL + localizedRoute('en', route)],
              ]),
            }
          : undefined
      return {
        url: SITE_URL + localizedRoute(locale, route),
        lastModified: lastModifiedForRoute(locale, route),
        ...(alternates ? { alternates } : {}),
      }
    }),
  )
}
