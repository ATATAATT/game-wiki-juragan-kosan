import Link from 'next/link'
import { isHubAdEligible } from '@/lib/ads'
import { pagesForCategory, type ContentCategory } from '@/lib/content'
import { ui } from '@/lib/i18n'
import { contentForLocale } from '@/lib/localized-content'
import { baseSchemaGraph } from '@/lib/schema'
import { GAME_NAME, localizedRoute, type Locale, schemaIds, SITE_URL, VERIFIED_DATE } from '@/lib/site'
import { AdSlot, ResponsiveLeaderboard } from './ads/AdSlots'
import { WikiShell } from './WikiShell'

export function CategoryPage({ category, locale = 'en' }: { category: ContentCategory; locale?: Locale }) {
  const t = ui[locale]
  const route = localizedRoute(locale, category.route)
  const url = SITE_URL + route
  const localized = contentForLocale(locale)
  const categoryPages = pagesForCategory(category, localized.pages)
  const featured = category.featuredRoutes
    .map((item) => categoryPages.find((page) => page.route === item))
    .filter(Boolean)
  const relatedCategories = (category.relatedCategoryIds ?? [])
    .map((id) => localized.categories.find((item) => item.id === id && item.id !== category.id))
    .filter((item): item is ContentCategory => Boolean(item))
  const highlights = category.highlights?.length ? category.highlights : []
  const hubAdEligible = isHubAdEligible(category.route)

  const graph = [
    ...baseSchemaGraph(locale),
    {
      '@type': 'CollectionPage',
      '@id': url + '#page',
      url,
      name: GAME_NAME + ' ' + category.name,
      description: category.description,
      inLanguage: locale,
      isPartOf: { '@id': schemaIds.website },
      about: { '@id': schemaIds.game },
      breadcrumb: { '@id': url + '#breadcrumb' },
      mainEntity: { '@id': url + '#list' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.homeLabel, item: SITE_URL + localizedRoute(locale, '/') },
        { '@type': 'ListItem', position: 2, name: category.name, item: url },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': url + '#list',
      name: GAME_NAME + ' ' + category.name,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: categoryPages.length,
      itemListElement: categoryPages.map((page, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: page.title,
        url: SITE_URL + localizedRoute(locale, page.route),
      })),
    },
  ]

  return (
    <WikiShell locale={locale} currentRoute={category.route}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />

      <div
        className={'category-page v3-hub-shell page-frame category-' + category.id}
        data-seo-root="hub"
        data-core-keyword={GAME_NAME + ' ' + category.name}
        data-category={category.id}
        data-ad-surface="hub"
        data-ad-eligible={hubAdEligible ? 'true' : undefined}
      >
        <div className="v3-narrow-column">
          <header className="v3-hub-header">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href={localizedRoute(locale, '/')}>{t.homeLabel}</Link></li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">{category.name}</li>
              </ol>
            </nav>
            <span className="v3-eyebrow">{category.kicker}</span>
            <h1>{GAME_NAME} {category.name}</h1>
            <p className="v3-hub-desc">{category.description}</p>
          </header>

          {/* HUB TOP AD SLOT (Highest-RPM Position): Native Banner right below H1 + intro */}
          {hubAdEligible ? <AdSlot name="hub-top-native" label={t.advertisement} banded /> : null}

          <section className="v3-hub-overview">
            <div className="v3-hub-overview-card">
              <h2><span aria-hidden="true">✦</span> {category.name} Overview</h2>
              <p>{category.purpose}</p>
              <div className="v3-hub-stat">
                <b>{categoryPages.length}</b>
                <span>{categoryPages.length === 1 ? 'guide' : 'guides'} in this section</span>
              </div>
            </div>
            {highlights.length ? (
              <div className="v3-hub-overview-card">
                <h2><span aria-hidden="true">◎</span> Key {category.name} Topics</h2>
                <ol className="v3-hub-highlights">
                  {highlights.slice(0, 3).map((item, idx) => (
                    <li key={item.title}>
                      <span className="v3-step-circle v3-step-circle--sm">{idx + 1}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </section>

          {/* HUB AD SLOT #1: 728x90 Desktop / 320x50 Mobile below Overview */}
          {hubAdEligible ? (
            <ResponsiveLeaderboard
              desktopSlot="hub-top-728x90"
              mobileSlot="hub-top-320x50"
              label={t.advertisement}
            />
          ) : null}

          {featured.length ? (
            <section className="v3-hub-section">
              <div className="hub-heading"><span>★</span><h2>Featured &amp; Essential</h2></div>
              <div className="hub-featured-grid">
                {featured.map((page) =>
                  page ? (
                    <Link href={localizedRoute(locale, page.route)} key={page.route}>
                      <div className="hub-card-body">
                        {page.image ? (
                          <div className="card-thumb">
                            <img src={page.image} alt={page.imageAlt || page.title} width="640" height="360" loading="lazy" />
                          </div>
                        ) : null}
                        <small>{page.label}</small>
                        <h3>{page.title}</h3>
                        <p>{page.description}</p>
                        <footer>
                          <span>{page.updatedLabel || (page.modifiedIso ? page.modifiedIso.slice(0, 10) : VERIFIED_DATE)}</span>
                          <b>Read guide →</b>
                        </footer>
                      </div>
                    </Link>
                  ) : null,
                )}
              </div>
            </section>
          ) : null}

          <section className="v3-hub-section">
            <div className="hub-heading"><span>▤</span><h2>All {category.name} Guides</h2></div>
            <div className="hub-all-grid">
              {categoryPages.map((page) => (
                <Link href={localizedRoute(locale, page.route)} key={page.route}>
                  <span>{page.label}</span>
                  <h3>{page.title}</h3>
                  <p>{page.description}</p>
                  <footer>
                    <small>{page.updatedLabel || (page.modifiedIso ? page.modifiedIso.slice(0, 10) : VERIFIED_DATE)}</small>
                    <b>Read {page.navLabel || page.title} →</b>
                  </footer>
                </Link>
              ))}
            </div>
          </section>

          {/* HUB AD SLOT #2: 300x250 Medium Rectangle below guide cards */}
          {hubAdEligible ? <AdSlot name="hub-mid-300x250" label={t.advertisement} banded /> : null}

          {relatedCategories.length ? (
            <section className="v3-hub-section" aria-label="Related categories">
              <div className="hub-heading"><span>↗</span><h2>Related Categories</h2></div>
              <div className="related-categories">
                {relatedCategories.map((related) => (
                  <Link href={localizedRoute(locale, related.route)} key={related.route}>
                    <span>{related.kicker}</span>
                    <h3>{related.name}</h3>
                    <p>{related.description}</p>
                    <b>Browse {related.name} →</b>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {/* HUB AD SLOT #3: 728x90 Desktop / 320x50 Mobile above Footer */}
          {hubAdEligible ? (
            <ResponsiveLeaderboard
              desktopSlot="hub-bottom-728x90"
              mobileSlot="hub-bottom-320x50"
              label={t.advertisement}
            />
          ) : null}
        </div>
      </div>
    </WikiShell>
  )
}
