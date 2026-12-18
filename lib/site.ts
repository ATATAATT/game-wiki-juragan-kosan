import config from '../project.config.json'
import routes from '../site.routes.json'

type AssetsConfig = {
  logoMark?: string | null
  heroDesktop?: string | null
  heroMobile?: string | null
  ogImage?: string | null
  appIcon?: string | null
  favicon?: string | null
}

type RawProjectConfig = Omit<typeof config, 'gamePlatforms' | 'genres' | 'sameAs' | 'assets'> & {
  shortSiteName?: string
  platform?: string
  platformGameId?: string
  storeUrl?: string
  storeLabel?: string
  gamePlatforms?: string[]
  genres?: string[]
  sameAs?: string[]
  gameVersion?: string
  editorialAuthor?: string
  footerIntro?: string
  assets?: AssetsConfig
}

const projectConfig = config as unknown as RawProjectConfig

export const TEMPLATE_MODE = projectConfig.templateMode
export const SITE_SLUG = projectConfig.siteSlug
export const SITE_URL = projectConfig.siteUrl.replace(/\/+$/, '')
export const SITE_NAME = projectConfig.siteName
export const SHORT_SITE_NAME = (projectConfig.shortSiteName || '').trim()
export const GAME_NAME = projectConfig.gameName
export const STEAM_APP_ID = (projectConfig.steamAppId || '').trim()
export const STEAM_URL = (projectConfig.steamUrl || '').trim()
export const OFFICIAL_SITE_URL = (projectConfig.officialSiteUrl || '').trim()
export const DEVELOPER_NAME = projectConfig.developerName
export const DEVELOPER_URL = projectConfig.developerUrl
export const VERIFIED_DATE = projectConfig.verifiedDate
export const MODIFIED_ISO = projectConfig.modifiedIso
export const GA_MEASUREMENT_ID = projectConfig.gaMeasurementId
export const CONTACT_EMAIL = projectConfig.contactEmail
export const MEDIA = projectConfig.mediaPath
export const ASSETS: AssetsConfig = projectConfig.assets || {}
export const HAS_HERO_MEDIA = Boolean(ASSETS.heroDesktop && ASSETS.heroMobile)

const rawPlatform = (projectConfig.platform || (STEAM_APP_ID ? 'steam' : '')).trim().toLowerCase()
export const PLATFORM = rawPlatform || 'game'
export const PLATFORM_GAME_ID = (projectConfig.platformGameId || STEAM_APP_ID || '').trim()
export const STORE_URL = (
  projectConfig.storeUrl ||
  (PLATFORM === 'steam' ? STEAM_URL : '') ||
  OFFICIAL_SITE_URL ||
  STEAM_URL
).trim()

const defaultStoreLabel: Record<string, string> = {
  steam: 'Steam Store ↗',
  roblox: 'Play on Roblox ↗',
  itch: 'itch.io Page ↗',
  epic: 'Epic Games Store ↗',
  web: 'Play Official Game ↗',
}

export const STORE_LABEL = (projectConfig.storeLabel || '').trim() || (
  TEMPLATE_MODE ? 'Official Store ↗' : (defaultStoreLabel[PLATFORM] || 'Official Page ↗')
)

const platformDisplayNames: Record<string, string> = {
  steam: 'Steam',
  roblox: 'Roblox',
  itch: 'itch.io',
  epic: 'Epic Games',
  web: 'Web',
  pc: 'PC',
  mobile: 'Mobile',
  console: 'Console',
}

export const PLATFORM_DISPLAY = platformDisplayNames[PLATFORM] || (PLATFORM === 'game' ? '' : PLATFORM.toUpperCase())
export const PLATFORM_ID_LABEL = PLATFORM_GAME_ID
  ? PLATFORM === 'steam'
    ? 'Steam App ' + PLATFORM_GAME_ID
    : PLATFORM === 'roblox'
      ? 'Roblox Experience ' + PLATFORM_GAME_ID
      : (PLATFORM_DISPLAY ? PLATFORM_DISPLAY + ' ID ' : 'Game ID ') + PLATFORM_GAME_ID
  : ''

export const GAME_PLATFORMS = (projectConfig.gamePlatforms || []).map((item) => item.trim()).filter(Boolean)
export const GAME_GENRES = (projectConfig.genres || []).map((item) => item.trim()).filter(Boolean)
export const GAME_SAME_AS = [...new Set([
  ...(projectConfig.sameAs || []),
  STORE_URL,
  OFFICIAL_SITE_URL,
].map((item) => String(item || '').trim()).filter((item) => /^https:\/\//i.test(item) && !/example\.invalid/i.test(item)))]

const labelForOfficialLink = (url: string): string | null => {
  const lower = url.toLowerCase()
  if (/^https:\/\/(?:www\.)?(?:discord\.gg|discord\.com\/invite)\//.test(lower)) return 'Official Discord ↗'
  if (/^https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//.test(lower)) return 'Official YouTube ↗'
  if (/^https:\/\/steamcommunity\.com\//.test(lower)) return 'Steam Community ↗'
  if (/^https:\/\/(?:www\.)?reddit\.com\/r\//.test(lower)) return 'Community Subreddit ↗'
  if (/^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\//.test(lower)) return 'Official X ↗'
  if (/^https:\/\/(?:www\.)?twitch\.tv\//.test(lower)) return 'Official Twitch ↗'
  if (/^https:\/\/(?:www\.)?roblox\.com\/(?:communities|groups)\//.test(lower)) return 'Roblox Community ↗'
  return null
}

const normalizeUrlKey = (url: string) => url.trim().replace(/\/+$/, '').toLowerCase()

export const COMMUNITY_LINKS: Array<{ url: string; label: string }> = (() => {
  const seenUrls = new Set([normalizeUrlKey(STORE_URL), normalizeUrlKey(OFFICIAL_SITE_URL)].filter(Boolean))
  const seenLabels = new Set<string>()
  const result: Array<{ url: string; label: string }> = []
  for (const raw of projectConfig.sameAs || []) {
    const url = String(raw || '').trim()
    if (!/^https:\/\//i.test(url) || /example\.invalid/i.test(url)) continue
    const key = normalizeUrlKey(url)
    if (seenUrls.has(key)) continue
    const label = labelForOfficialLink(url)
    if (!label || seenLabels.has(label)) continue
    seenUrls.add(key)
    seenLabels.add(label)
    result.push({ url, label })
    if (result.length >= 4) break
  }
  return result
})()
export const GAME_VERSION = (projectConfig.gameVersion || '').trim()
export const EDITORIAL_AUTHOR = (projectConfig.editorialAuthor || '').trim()
export const FOOTER_INTRO = (projectConfig.footerIntro || '').trim()

type ThemeConfig = {
  mode: 'dark' | 'light'
  brand: string
  brandStrong: string
  accent: string
  onBrand: string
}

const rawTheme = (projectConfig as { theme?: Partial<ThemeConfig> }).theme
export const THEME: ThemeConfig = {
  mode: rawTheme?.mode === 'light' ? 'light' : 'dark',
  brand: rawTheme?.brand || '#3b82f6',
  brandStrong: rawTheme?.brandStrong || '#2563eb',
  accent: rawTheme?.accent || '#38bdf8',
  onBrand: rawTheme?.onBrand || '#ffffff',
}

export const themeRootStyle = {
  '--brand': THEME.brand,
  '--brand-strong': THEME.brandStrong,
  '--accent': THEME.accent,
  '--on-brand': THEME.onBrand,
} as Record<string, string>

export const schemaIds = {
  website: SITE_URL + '/#website',
  publisher: SITE_URL + '/#publisher',
  game: SITE_URL + '/#game',
  developer: SITE_URL + '/#developer',
  logo: SITE_URL + '/#logo',
  author: SITE_URL + '/#editorial-team',
}

export const indexableRoutes = routes.indexable as readonly string[]
export const noindexRoutes = routes.noindex as readonly string[]
export const allRoutes = [...indexableRoutes, ...noindexRoutes] as const

export const locales = ['en', 'ja', 'ko', 'ru', 'pt', 'es', 'de', 'fr', 'zh-tw'] as const
export type Locale = (typeof locales)[number]
export type LocalizedLocale = Exclude<Locale, 'en'>
export const supportedLocalizedLocales: readonly LocalizedLocale[] = ['ja', 'ko', 'ru', 'pt', 'es', 'de', 'fr', 'zh-tw']
export const translatedLocales = (projectConfig.translatedLocales as string[]).filter(
  (locale): locale is LocalizedLocale => (supportedLocalizedLocales as readonly string[]).includes(locale),
)

export const languageNames: Record<Locale, string> = {
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  ru: 'Русский',
  pt: 'Português',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
  'zh-tw': '繁體中文',
}

export function hreflangForLocale(locale: Locale): string {
  const parts = String(locale).split('-')
  if (parts.length === 2 && parts[1].length === 2) {
    return `${parts[0].toLowerCase()}-${parts[1].toUpperCase()}`
  }
  return locale
}

export function localizedRoute(locale: Locale, route: string) {
  return locale === 'en' ? route : '/' + locale + route
}

export function languageAlternates(route: string) {
  if (!TEMPLATE_MODE && translatedLocales.length === 0) return undefined
  const entries: Record<string, string> = {
    en: localizedRoute('en', route),
    'x-default': localizedRoute('en', route),
  }
  for (const locale of translatedLocales) entries[hreflangForLocale(locale)] = localizedRoute(locale, route)
  return entries
}

const FULLWIDTH_TITLE_CHAR_RE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe10-\ufe19\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]/
function titleDisplayWidth(value: string) {
  let width = 0
  for (const ch of value) width += FULLWIDTH_TITLE_CHAR_RE.test(ch) ? 2 : 1
  return width
}

export function pageDocumentTitle(rawTitle: string): string | { absolute: string } {
  const clean = rawTitle.trim()
  const brand = SHORT_SITE_NAME || SITE_NAME
  if (!brand) return { absolute: clean }
  const lower = clean.toLowerCase()
  const hasCjk = FULLWIDTH_TITLE_CHAR_RE.test(clean)
  const exceedsLimit = hasCjk
    ? titleDisplayWidth(`${clean} | ${brand}`) > 66
    : clean.length + 3 + brand.length > 60
  if (lower.includes(brand.toLowerCase()) || clean.includes('|') || exceedsLimit) {
    return { absolute: clean }
  }
  return { absolute: `${clean} | ${brand}` }
}

export type SiteRoute = string
export function routeToSlug(route: string) {
  return route === '/' ? [] : route.split('/').filter(Boolean)
}
