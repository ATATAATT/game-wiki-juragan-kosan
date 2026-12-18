import Link from 'next/link'
import { Fragment } from 'react'
import { isAdEligiblePage, isNativeAdEligiblePage } from '@/lib/ads'
import { claimsFor } from '@/lib/claims'
import type { ContentCategory, ContentPage } from '@/lib/content'
import { ui } from '@/lib/i18n'
import { contentForLocale } from '@/lib/localized-content'
import { renderRichText } from '@/lib/rich-text'
import { baseSchemaGraph } from '@/lib/schema'
import {
  allRoutes,
  ASSETS,
  EDITORIAL_AUTHOR,
  GAME_NAME,
  GAME_VERSION,
  type Locale,
  localizedRoute,
  MEDIA,
  PLATFORM_DISPLAY,
  PLATFORM_ID_LABEL,
  schemaIds,
  SITE_NAME,
  SITE_URL,
  TEMPLATE_MODE,
  VERIFIED_DATE,
} from '@/lib/site'
import { AdSlot, ArticleSideRails, ResponsiveLeaderboard } from './ads/AdSlots'
import { DeferredYouTube } from './DeferredYouTube'
import { WikiShell } from './WikiShell'

const FULL_ISO_UPLOAD_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/

function StructuredData({
  page,
  locale,
  category,
}: {
  page: ContentPage
  locale: Locale
  category?: ContentCategory
}) {
  const route = localizedRoute(locale, page.route)
  const url = SITE_URL + route
  const imagePath = page.image || page.sections.find((section) => section.image)?.image?.src || MEDIA + (ASSETS.ogImage || '')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: ui[locale].homeLabel, item: SITE_URL + localizedRoute(locale, '/') },
    ...(category
      ? [{ '@type': 'ListItem', position: 2, name: category.name, item: SITE_URL + localizedRoute(locale, category.route) }]
      : []),
    { '@type': 'ListItem', position: category ? 3 : 2, name: page.title, item: url },
  ]
  const pageNode: Record<string, unknown> = {
    '@type': page.noindex ? 'WebPage' : 'Article',
    '@id': url + '#page',
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: page.title,
    name: page.title,
    description: page.description,
    datePublished: page.publishedIso || page.modifiedIso,
    dateModified: page.modifiedIso,
    inLanguage: locale,
    isPartOf: { '@id': schemaIds.website },
    about: { '@id': schemaIds.game },
    author: { '@id': EDITORIAL_AUTHOR ? schemaIds.author : schemaIds.publisher },
    publisher: { '@id': schemaIds.publisher },
    image: SITE_URL + imagePath,
    breadcrumb: { '@id': url + '#breadcrumb' },
  }
  const graph: Record<string, unknown>[] = [
    ...baseSchemaGraph(locale),
    pageNode,
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: breadcrumbItems },
  ]
  if (page.faqs?.length && (TEMPLATE_MODE || page.emitFaqSchema)) {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: page.faqs.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    })
  }
  page.sections.forEach((section, index) => {
    const video = section.video
    if (!video || !video.uploadDate || !FULL_ISO_UPLOAD_DATE.test(video.uploadDate)) return
    const safeId = video.youtubeId.replace(/[^A-Za-z0-9_-]/g, '')
    if (!safeId) return
    const videoNode: Record<string, unknown> = {
      '@type': 'VideoObject',
      '@id': `${url}#video-${index + 1}`,
      name: video.title,
      description: video.description || video.caption || page.description,
      thumbnailUrl: SITE_URL + video.poster,
      uploadDate: video.uploadDate,
      embedUrl: `https://www.youtube-nocookie.com/embed/${safeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${safeId}`,
    }
    if (video.duration) videoNode.duration = video.duration
    graph.push(videoNode)
  })
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  )
}

function PageLink({ href, label, locale }: { href: string; label: string; locale: Locale }) {
  return href.startsWith('/') ? (
    <Link href={localizedRoute(locale, href)}>{label}</Link>
  ) : (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {label}
    </a>
  )
}

function editorialRoleFor(page: ContentPage) {
  if (page.kind === 'quick-guide') return 'quick-guide'
  if (page.gameplayGuide || ['guide', 'comparison', 'checklist'].includes(page.kind)) return 'guide'
  if (page.kind === 'policy') return 'policy'
  return 'supporting'
}

export function ArticlePage({ page, locale = 'en' }: { page: ContentPage; locale?: Locale }) {
  const t = ui[locale]
  const href = (route: string) => localizedRoute(locale, route)
  const localized = contentForLocale(locale)
  const category = localized.categories.find(
    (item) => item.id === page.categoryId && item.pageRoutes.includes(page.route),
  )
  const attachedClaims = claimsFor(page.claimIds)
  if (!TEMPLATE_MODE && attachedClaims.length !== page.claimIds.length) {
    throw new Error(page.route + ' references an unknown claim ID')
  }

  const showAdvertising = isAdEligiblePage(page)
  const showNativeAdvertising = isNativeAdEligiblePage(page)
  const adEligibilityAttr = showAdvertising ? 'true' : showNativeAdvertising ? 'native-only' : undefined
  const versionText = page.gameVersion || GAME_VERSION
  const authorText = page.authorName || EDITORIAL_AUTHOR || (TEMPLATE_MODE ? '' : SITE_NAME + ' Team')
  const dateFromIso = page.modifiedIso ? page.modifiedIso.slice(0, 10) : ''
  const updatedText = page.updatedLabel || (/^\d{4}-\d{2}-\d{2}$/.test(dateFromIso) ? dateFromIso : VERIFIED_DATE)
  const hasSourcesRoute = allRoutes.includes('/sources/')

  // Enrich Related Guides cards with description from the target page when available (2x2 grid)
  const relatedCards = page.related.map(([relRoute, relLabel]) => {
    const target = localized.pages[relRoute]
    return {
      route: relRoute,
      title: target?.title || relLabel,
      description: target?.description || '',
      label: relLabel,
    }
  })

  const metaItems: Array<React.ReactNode> = TEMPLATE_MODE
    ? [
        <span key="checked">{t.checked}: <time dateTime={page.modifiedIso}>{updatedText}</time></span>,
        <span key="platform">{PLATFORM_ID_LABEL || 'Platform ID optional'}</span>,
        <span key="sources">{page.sourceIds.length ? t.evidenceIds(page.sourceIds.length) : t.policyLabel}</span>,
      ]
    : [
        <span key="updated"><time dateTime={page.modifiedIso}>{updatedText}</time></span>,
        ...(versionText ? [<span key="version">{versionText}</span>] : []),
        ...(PLATFORM_DISPLAY ? [<span key="platform">{PLATFORM_DISPLAY}</span>] : []),
        ...(authorText ? [<span key="author">{authorText}</span>] : []),
      ]

  return (
    <WikiShell locale={locale} currentRoute={page.route}>
      <div className="v3-article-stage page-frame">
        {/* DUAL FIXED SKYSCRAPER RAILS (>=1280px): Left 160x300 + Right 160x600 */}
        {showAdvertising ? <ArticleSideRails label={t.advertisement} /> : null}

        <article
          className="v3-article v3-narrow-column"
          data-seo-root="article"
          data-core-keyword={page.intent}
          data-page-kind={page.kind}
          data-editorial-role={editorialRoleFor(page)}
          data-ad-surface="article"
          data-ad-eligible={adEligibilityAttr}
        >
          <StructuredData page={page} locale={locale} category={category} />

          <header className="v3-article-header">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href={href('/')}>{t.homeLabel}</Link></li>
                {category ? <li aria-hidden="true">›</li> : null}
                {category ? <li><Link href={href(category.route)}>{category.name}</Link></li> : null}
                <li aria-hidden="true">›</li>
                <li aria-current="page">{page.navLabel || page.title}</li>
              </ol>
            </nav>

            <h1>{page.title}</h1>
            <p className="v3-article-lede" data-editorial-copy="">{renderRichText(page.lede, locale)}</p>

            <div className="article-meta">
              <span className="v3-cat-pill">{page.label}</span>
              {metaItems.map((item, idx) => (
                <Fragment key={idx}>
                  <span aria-hidden="true">·</span>
                  {item}
                </Fragment>
              ))}
            </div>
          </header>

          {/* TOP AD SLOT (Highest-RPM Above-the-Fold Position): Horizontal Native Banner right below H1 + lede + meta, above cover image */}
          {showNativeAdvertising ? <AdSlot name="article-native" label={t.advertisement} banded /> : null}

          {page.image ? (
            <figure className="v3-article-cover">
              <img
                src={page.image}
                alt={page.imageAlt || page.title}
                width="1280"
                height="720"
                fetchPriority="high"
              />
            </figure>
          ) : null}

          {/* Collapsible TOC (mobile/tablet focused — desktop outer rails are dedicated to high-viewability ads) */}
          <details className="v3-toc">
            <summary>{t.onThisPage}</summary>
            <nav aria-label="On this page">
              <a href="#quick-answer">{page.quickAnswerHeading || 'Quick Guide'}</a>
              {page.sections.map((section) => (
                <a href={'#' + section.id} key={section.id}>{section.heading}</a>
              ))}
              {page.faqs?.length ? <a href="#faq">{t.quickAnswers}</a> : null}
            </nav>
          </details>

          <section id="quick-answer" className="v3-quick-guide">
            <div className="v3-quick-guide-head">
              <i aria-hidden="true">i</i>
              <h2>{page.quickAnswerHeading || (TEMPLATE_MODE ? t.quickAnswerHeading : 'Quick Guide')}</h2>
            </div>
            <ul data-editorial-copy="">
              {page.quickAnswers.map((item) => (
                <li key={item}>{renderRichText(item, locale)}</li>
              ))}
            </ul>
          </section>

          {/* Clean uninterrupted prose flow (no mid-body display banner disruption) */}
          <div className="v3-article-prose">
            {page.sections.map((section) => {
              const activeCodes = (section.codes || []).filter((entry) => entry.status === 'active')
              const expiredCodes = (section.codes || []).filter((entry) => entry.status === 'expired')
              return (
                <section id={section.id} className="v3-article-section" key={section.id}>
                  <h2>{section.heading}</h2>

                  {section.image ? (
                    <figure className="article-figure">
                      <img
                        src={section.image.src}
                        alt={section.image.alt}
                        width={section.image.width}
                        height={section.image.height}
                        loading="lazy"
                      />
                      <figcaption>{section.image.caption}</figcaption>
                    </figure>
                  ) : null}

                  {section.paragraphs?.map((paragraph) => (
                    <p data-editorial-copy="" key={paragraph}>{renderRichText(paragraph, locale)}</p>
                  ))}

                  {section.codes?.length ? (
                    <div className="code-list">
                      {activeCodes.length ? (
                        <div className="content-table-wrap">
                          <table className="code-table">
                            <thead>
                              <tr>
                                <th>Code</th>
                                <th>Reward</th>
                                <th>Action</th>
                              </tr>
                            </thead>
                            <tbody data-editorial-copy="">
                              {activeCodes.map((entry) => (
                                <tr key={entry.code}>
                                  <td><code className="code-pill">{entry.code}</code></td>
                                  <td>
                                    {renderRichText(entry.reward, locale)}
                                    {entry.note ? <small className="code-note"> — {entry.note}</small> : null}
                                  </td>
                                  <td>
                                    <button
                                      type="button"
                                      className="copy-code-btn"
                                      data-copy-code={entry.code}
                                      data-copied-label={t.copied}
                                    >
                                      {t.copyCode}
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                      {expiredCodes.length ? (
                        <details className="expired-codes">
                          <summary>{t.expiredCodes} ({expiredCodes.length})</summary>
                          <ul>
                            {expiredCodes.map((entry) => (
                              <li key={entry.code}><code>{entry.code}</code> — {entry.reward}</li>
                            ))}
                          </ul>
                        </details>
                      ) : null}
                    </div>
                  ) : null}

                  {section.facts ? (
                    <dl className="fact-grid" data-editorial-copy="">
                      {section.facts.map(([label, value]) => (
                        <div key={label + '-' + value}>
                          <dt>{label}</dt>
                          <dd>{renderRichText(value, locale)}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {section.table ? (
                    <div className="content-table-wrap" data-filterable-table={section.table.filterable ? '' : undefined}>
                      {section.table.filterable ? (
                        <div className="table-filter-bar">
                          <input
                            type="search"
                            className="table-filter"
                            data-table-filter
                            placeholder={section.table.filterPlaceholder || t.filterTablePlaceholder}
                            aria-label={section.table.filterPlaceholder || t.filterTablePlaceholder}
                          />
                        </div>
                      ) : null}
                      <table>
                        <thead>
                          <tr>
                            {section.table.columns.map((column) => <th key={column}>{column}</th>)}
                          </tr>
                        </thead>
                        <tbody data-editorial-copy="">
                          {section.table.rows.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              {row.map((cell, cellIndex) => <td key={cellIndex}>{renderRichText(cell, locale)}</td>)}
                            </tr>
                          ))}
                        </tbody>
                        {section.table.caption ? <caption>{section.table.caption}</caption> : null}
                      </table>
                    </div>
                  ) : null}

                  {section.steps ? (
                    <ol className="step-list">
                      {section.steps.map((step, stepIndex) => (
                        <li key={step.title}>
                          <span>{String(stepIndex + 1).padStart(2, '0')}</span>
                          <div>
                            <h3>{step.title}</h3>
                            <p data-editorial-copy="">{renderRichText(step.body, locale)}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  {section.cards ? (
                    <div className="content-card-grid">
                      {section.cards.map((card) => (
                        <div className="content-card" key={card.title}>
                          <span>{card.label || 'GUIDE NOTE'}</span>
                          <h3>{card.title}</h3>
                          <p data-editorial-copy="">{renderRichText(card.body, locale)}</p>
                          {card.href ? (
                            <PageLink href={card.href} label={card.linkLabel || 'Explore ' + card.title + ' →'} locale={locale} />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {section.bullets ? (
                    <ul className="check-list" data-editorial-copy="">
                      {section.bullets.map((item) => <li key={item}>{renderRichText(item, locale)}</li>)}
                    </ul>
                  ) : null}

                  {section.spoilers?.length ? (
                    <div className="spoiler-list">
                      {section.spoilers.map((spoiler) => (
                        <details className="spoiler-box" key={spoiler.summary}>
                          <summary>{spoiler.summary}</summary>
                          <p data-editorial-copy="">{renderRichText(spoiler.body, locale)}</p>
                        </details>
                      ))}
                    </div>
                  ) : null}

                  {section.video ? (
                    <DeferredYouTube
                      youtubeId={section.video.youtubeId}
                      title={section.video.title}
                      poster={section.video.poster}
                      width={section.video.width}
                      height={section.video.height}
                      caption={section.video.caption}
                      playLabel={t.playVideo}
                    />
                  ) : null}

                  {section.note ? (
                    <aside className="editor-note">
                      <strong>{t.evidenceBoundary}</strong>
                      <p data-editorial-copy="">{renderRichText(section.note, locale)}</p>
                    </aside>
                  ) : null}

                  {section.links?.length ? (
                    <div className="section-links">
                      {section.links.map(([sectionHref, label]) => (
                        <PageLink href={sectionHref} label={label} locale={locale} key={sectionHref} />
                      ))}
                    </div>
                  ) : null}
                </section>
              )
            })}

            {page.faqs?.length ? (
              <section id="faq" className="article-faq">
                <h2>{t.quickAnswers}</h2>
                <div className="v3-faq-list">
                  {page.faqs.map(([q, a]) => (
                    <div className="v3-faq-item" key={q}>
                      <h3>{q}</h3>
                      <p data-editorial-copy="">{renderRichText(a, locale)}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {TEMPLATE_MODE ? (
            <div className="source-note">
              <strong>{t.evidenceNote}</strong>
              <p>
                {page.sourceIds.length
                  ? GAME_NAME + ': ' + page.sourceIds.join(', ') + ' · ' + updatedText + '.'
                  : 'No game evidence has been attached yet.'}
              </p>
              {hasSourcesRoute ? <Link href={href('/sources/')}>{t.sourceLedger}</Link> : null}
            </div>
          ) : null}

          {/* AD SLOT #3 (End-of-Article High-CTR Zone): 300x250 Medium Rectangle */}
          {showAdvertising ? <AdSlot name="article-end-300x250" label={t.advertisement} banded /> : null}

          {/* RELATED GUIDES 2x2 CARD GRID — Drives deeper pageviews per session */}
          {relatedCards.length ? (
            <nav className="v3-related-block" aria-label="Related guides">
              <p className="v3-related-heading">{t.continueReading}</p>
              <div className="v3-related-grid">
                {relatedCards.map((item) => (
                  <Link className="v3-related-card" href={href(item.route)} key={item.route}>
                    <span className="v3-related-icon" aria-hidden="true">⚔</span>
                    <strong>{item.title}</strong>
                    {item.description ? <p>{item.description}</p> : null}
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}

          {/* AD SLOT #4 (Post-Related Leaderboard): 728x90 Desktop / 320x50 Mobile */}
          {showAdvertising ? (
            <ResponsiveLeaderboard
              desktopSlot="article-bottom-728x90"
              mobileSlot="article-bottom-320x50"
              label={t.advertisement}
            />
          ) : null}

          {/* AD SLOT #5 (Secondary Footer Banner): 468x60 (>=520px) */}
          {showAdvertising ? <AdSlot name="article-footer-468x60" label={t.advertisement} banded="compact" /> : null}
        </article>
      </div>
    </WikiShell>
  )
}
