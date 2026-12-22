import Link from 'next/link'
import { ui } from '@/lib/i18n'
import { primaryNavigationForLocale } from '@/lib/navigation'
import {
  allRoutes,
  ASSETS,
  COMMUNITY_LINKS,
  FOOTER_INTRO,
  GAME_NAME,
  GAME_VERSION,
  indexableRoutes,
  languageNames,
  type Locale,
  localizedRoute,
  MEDIA,
  OFFICIAL_SITE_URL,
  PLATFORM_ID_LABEL,
  STORE_LABEL,
  STORE_URL,
  TEMPLATE_MODE,
  translatedLocales,
  VERIFIED_DATE,
} from '@/lib/site'

const navIcons: Record<string, string> = {
  guides: '▤',
  walkthroughs: '◈',
  gameplay: '⚔',
  bosses: '⚔',
  updates: '↗',
  platforms: '▣',
  maps: '▣',
  reviews: '★',
  tips: '★',
  characters: '◎',
  weapons: '✦',
  abilities: '✦',
  builds: '◈',
  online: '◈',
  collectibles: '◆',
  items: '❖',
  secrets: '✧',
  voice: '♪',
  issues: '⚑',
  videos: '▶',
}

function monogramFor(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return name.trim().slice(0, 2).toUpperCase() || 'GW'
}

export function WikiShell({
  children,
  locale = 'en',
  currentRoute = '/',
}: {
  children: React.ReactNode
  locale?: Locale
  currentRoute?: string
}) {
  const t = ui[locale]
  const href = (route: string) => localizedRoute(locale, route)
  const languages: Locale[] = ['en', ...translatedLocales]
  const f = t.footerLinks
  const navigation = primaryNavigationForLocale(locale)
  const hasRoute = (route: string) => allRoutes.includes(route)
  const hasStoreLink = Boolean(STORE_URL && !/example\.invalid/i.test(STORE_URL))
  const hasOfficialLink = Boolean(
    OFFICIAL_SITE_URL && !/example\.invalid/i.test(OFFICIAL_SITE_URL) && OFFICIAL_SITE_URL !== STORE_URL,
  )
  const brandMonogram = monogramFor(GAME_NAME)
  const wikiBrand = /\bwiki$/i.test(GAME_NAME.trim()) ? GAME_NAME.trim() : `${GAME_NAME} Wiki`

  return (
    <div className="wiki v3-shell" data-wiki-shell>
      {TEMPLATE_MODE ? (
        <div className="case-ribbon">
          <div className="page-frame">
            <b>TEMPLATE MODE · V3</b>
            <span>{t.evidenceChecked}</span>
            <i>{VERIFIED_DATE}</i>
          </div>
        </div>
      ) : null}

      <header className="site-header">
        <div className="header-inner page-frame">
          <Link href={href('/')} className="brand" aria-label={GAME_NAME + ' wiki home'}>
            <span className="brand-mark">
              {ASSETS.logoMark ? (
                <img src={MEDIA + ASSETS.logoMark} alt="" width="34" height="34" />
              ) : (
                <span className="brand-monogram" aria-hidden="true">{brandMonogram}</span>
              )}
            </span>
            <b>{wikiBrand}</b>
          </Link>

          <nav className="site-nav" data-site-navigation aria-label="Primary navigation">
            {navigation.map((entry) =>
              entry.kind === 'category' ? (
                <div
                  className="nav-group"
                  data-nav-group
                  data-primary-nav-item
                  data-nav-kind="category"
                  data-primary-nav-route={href(entry.category.route)}
                  key={entry.category.id}
                >
                  <button
                    className="nav-toggle"
                    type="button"
                    data-nav-toggle
                    aria-expanded="false"
                    aria-haspopup="true"
                    aria-controls={'nav-' + entry.category.id}
                  >
                    <i aria-hidden="true">{navIcons[entry.category.id] || '▤'}</i>
                    <span>{entry.category.navLabel}</span>
                    <b aria-hidden="true">⌄</b>
                  </button>
                  <div className="nav-dropdown" data-nav-dropdown id={'nav-' + entry.category.id}>
                    {entry.pages.map((page) => (
                      <Link href={href(page.route)} key={page.route}>
                        {page.navLabel || page.title}
                      </Link>
                    ))}
                    <Link className="nav-more" href={href(entry.category.route)}>
                      {t.viewAllGuides(entry.category.name)} <span>→</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  className="nav-link"
                  href={href(entry.page.route)}
                  data-primary-nav-item
                  data-nav-kind="direct"
                  data-nav-source={entry.source}
                  data-primary-nav-route={href(entry.page.route)}
                  key={entry.page.route}
                >
                  <i aria-hidden="true">✦</i>
                  <span>{entry.label}</span>
                </Link>
              ),
            )}
          </nav>

          <div className="header-tools">
            {languages.length > 1 ? (
              <details className="v3-lang-menu">
                <summary aria-label="Select language">
                  <span aria-hidden="true">🌐</span>
                  <span>{languageNames[locale]}</span>
                </summary>
                <div className="v3-lang-popover">
                  {languages.map((code) => (
                    <Link
                      href={localizedRoute(code, currentRoute)}
                      hrefLang={code}
                      lang={code}
                      key={code}
                      aria-current={code === locale ? 'page' : undefined}
                    >
                      <span>{languageNames[code]}</span>
                      {code === locale ? <i aria-hidden="true">✓</i> : null}
                    </Link>
                  ))}
                </div>
              </details>
            ) : null}

            <button
              type="button"
              className="theme-toggle"
              data-theme-toggle
              aria-label="Switch color theme"
              title="Toggle light/dark mode"
            >
              <span aria-hidden="true">☀</span>
            </button>

            <button className="menu-button" data-menu-toggle aria-label={t.menu} aria-expanded="false">
              {t.menu}
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="page-frame">
          <div className="v3-footer-promo">
            <div>
              <p className="v3-footer-promo-title">{wikiBrand}</p>
              <p className="v3-footer-promo-copy">{FOOTER_INTRO || t.footerIntro}</p>
            </div>
            {hasStoreLink || TEMPLATE_MODE ? (
              <a
                className="v3-footer-promo-link"
                href={STORE_URL || '#'}
                target="_blank"
                rel="noopener noreferrer"
              >
                {STORE_LABEL}
              </a>
            ) : null}
          </div>

          <p className="v3-footer-fan-banner">
            {TEMPLATE_MODE
              ? 'PROTECTED V3 WIKI STARTER · NOINDEX UNTIL LAUNCH CHECKS PASS.'
              : 'NON-OFFICIAL FAN WIKI. MADE BY PLAYERS, FOR PLAYERS.'}
          </p>

          <div className="footer-grid v3-footer-grid">
            <section className="v3-footer-bio">
              <div className="footer-brand">
                <span className="brand-mark">
                  {ASSETS.logoMark ? (
                    <img src={MEDIA + ASSETS.logoMark} alt="" width="34" height="34" />
                  ) : (
                    <span className="brand-monogram" aria-hidden="true">{brandMonogram}</span>
                  )}
                </span>
                <p className="footer-brand-title">{wikiBrand}</p>
              </div>
              <p className="v3-footer-bio-text">{FOOTER_INTRO || t.footerIntro}</p>
              {TEMPLATE_MODE ? <span className="footer-stamp">NOINDEX STARTER</span> : null}
            </section>

            <section>
              <p className="footer-col-title">{t.footerGuides}</p>
              {navigation.map((entry) =>
                entry.kind === 'category' ? (
                  <Link href={href(entry.category.route)} key={entry.category.route}>
                    {entry.category.navLabel}
                  </Link>
                ) : null,
              )}
              {navigation.map((entry) =>
                entry.kind === 'direct' && entry.source !== 'fallback' ? (
                  <Link href={href(entry.page.route)} key={entry.page.route}>
                    {entry.label}
                  </Link>
                ) : null,
              )}
            </section>

            <section>
              <p className="footer-col-title">{t.footerEvidence}</p>
              {hasStoreLink ? (
                <a href={STORE_URL} target="_blank" rel="noopener noreferrer">
                  {STORE_LABEL}
                </a>
              ) : null}
              {hasOfficialLink ? (
                <a href={OFFICIAL_SITE_URL} target="_blank" rel="noopener noreferrer">
                  Official Website ↗
                </a>
              ) : null}
              {COMMUNITY_LINKS.map((item) => (
                <a href={item.url} key={item.url} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ))}
              {PLATFORM_ID_LABEL && hasStoreLink ? <span className="footer-id">{PLATFORM_ID_LABEL}</span> : null}
              {(() => {
                const specsRoute = indexableRoutes.find(
                  (r) => r === '/system-requirements/' || r.endsWith('-system-requirements/') || r.endsWith('/system-requirements/'),
                )
                return specsRoute && !navigation.some((entry) => entry.kind === 'direct' && entry.page.route === specsRoute) ? (
                  <Link href={href(specsRoute)}>{f[5]}</Link>
                ) : null
              })()}
              {hasRoute('/sources/') ? <Link href={href('/sources/')}>{f[7]}</Link> : null}
              {hasRoute('/about/') ? <Link href={href('/about/')}>{f[8]}</Link> : null}
            </section>

            <section>
              <p className="footer-col-title">{t.footerSite}</p>
              {hasRoute('/contact/') ? <Link href={href('/contact/')}>{f[10]}</Link> : null}
              {hasRoute('/disclaimer/') ? <Link href={href('/disclaimer/')}>{f[9]}</Link> : null}
              {hasRoute('/privacy/') ? <Link href={href('/privacy/')}>{f[11]}</Link> : null}
              {hasRoute('/cookies/') ? <Link href={href('/cookies/')}>{f[12]}</Link> : null}
              {hasRoute('/terms/') ? <Link href={href('/terms/')}>{f[13]}</Link> : null}
              <a href="/sitemap.xml">{f[14]}</a>
            </section>
          </div>

          {languages.length > 1 ? (
            <nav className="language-switcher" aria-label="Language">
              {languages.map((code) => (
                <Link
                  href={localizedRoute(code, currentRoute)}
                  hrefLang={code}
                  lang={code}
                  key={code}
                  aria-current={code === locale ? 'page' : undefined}
                >
                  {languageNames[code]}
                </Link>
              ))}
            </nav>
          ) : null}

          <div className="footer-bottom">
            <span>{t.independent}</span>
            <span>
              {TEMPLATE_MODE
                ? `${t.lastCheck}: protected.`
                : `${wikiBrand}${GAME_VERSION ? ` · ${GAME_VERSION}` : ''}`}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
