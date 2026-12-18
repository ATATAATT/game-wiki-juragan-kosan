import Link from 'next/link'
import { isHomeAdEligible } from '@/lib/ads'
import {
  homeContent,
  homeFaqs,
  isNavigablePage,
  pagesForCategory,
  type ContentCodeEntry,
  type ContentPage,
} from '@/lib/content'
import { ui } from '@/lib/i18n'
import { contentForLocale } from '@/lib/localized-content'
import { primaryNavigationForLocale } from '@/lib/navigation'
import { baseSchemaGraph } from '@/lib/schema'
import {
  allRoutes,
  ASSETS,
  DEVELOPER_NAME,
  GAME_GENRES,
  GAME_NAME,
  GAME_PLATFORMS,
  GAME_VERSION,
  HAS_HERO_MEDIA,
  type Locale,
  localizedRoute,
  MEDIA,
  PLATFORM_DISPLAY,
  SHORT_SITE_NAME,
  SITE_URL,
  STORE_LABEL,
  STORE_URL,
  TEMPLATE_MODE,
  VERIFIED_DATE,
} from '@/lib/site'
import { AdSlot, ResponsiveLeaderboard } from './ads/AdSlots'
import { DeferredYouTube } from './DeferredYouTube'
import { WikiShell } from './WikiShell'

const cardIcons = ['▤', '⚔', '◎', '✦', '▣', '★', '↗', '◈']
const FULL_ISO_UPLOAD_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/

type HomeTask = {
  route: string
  id: string
  label: string
  name: string
  description: string
  highlights: Array<{ title: string; body: string }>
  pages: ContentPage[]
  count: number
  isCategory: boolean
}

export function WikiHome({ locale = 'en' }: { locale?: Locale }) {
  const t = ui[locale]
  const href = (route: string) => localizedRoute(locale, route)
  const { categories, pages } = contentForLocale(locale)
  const homeAdEligible = isHomeAdEligible()

  const tasks: HomeTask[] = primaryNavigationForLocale(locale).flatMap((entry): HomeTask[] => {
    if (entry.kind === 'category') {
      const category = entry.category
      const memberPages = pagesForCategory(category, pages)
      return [{
        route: category.route,
        id: category.id,
        label: category.navLabel,
        name: category.name,
        description: category.description,
        highlights: category.highlights || [],
        pages: memberPages,
        count: memberPages.length,
        isCategory: true,
      }]
    }
    if (entry.source === 'fallback') return []
    const { page, label } = entry
    return [{
      route: page.route,
      id: page.route.replace(/^\/|\/$/g, ''),
      label,
      name: page.title,
      description: page.description,
      highlights: [],
      pages: [page],
      count: 1,
      isCategory: false,
    }]
  })

  const firstTask = tasks[0]
  const allNavigablePages = Object.values(pages)
    .filter((page) => isNavigablePage(page) && page.kind !== 'evidence')
    .sort((a, b) => (b.navPriority ?? 0) - (a.navPriority ?? 0) || b.modifiedIso.localeCompare(a.modifiedIso))

  const recentPages = allNavigablePages.slice(0, 4)
  const marqueePages = allNavigablePages.length ? allNavigablePages : Object.values(pages).filter(isNavigablePage)

  const totalRoutes = new Set([
    ...categories.flatMap((category) => pagesForCategory(category, pages).map((page) => page.route)),
    ...tasks.filter((task) => !task.isCategory).map((task) => task.route),
  ]).size

  // Extract active redeem codes from any page automatically for the Sticky Sidebar Active Codes widget
  const collectedCodes: Array<ContentCodeEntry & { route: string }> = []
  for (const page of allNavigablePages) {
    for (const section of page.sections) {
      for (const entry of section.codes || []) {
        if (entry.status === 'active') collectedCodes.push({ ...entry, route: page.route })
      }
    }
  }
  const codesRoute =
    collectedCodes[0]?.route ||
    allNavigablePages.find((page) => /(?:^|[-/])codes\/$/i.test(page.route))?.route ||
    ''

  const graph: Record<string, unknown>[] = [...baseSchemaGraph(locale)]
  if (homeFaqs.length && (TEMPLATE_MODE || homeContent.emitFaqSchema)) {
    graph.push({
      '@type': 'FAQPage',
      '@id': SITE_URL + href('/') + '#faq',
      mainEntity: homeFaqs.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    })
  }

  const trailer = homeContent.trailer
  const safeTrailerId = trailer ? trailer.youtubeId.replace(/[^A-Za-z0-9_-]/g, '') : ''
  if (trailer && safeTrailerId && trailer.uploadDate && FULL_ISO_UPLOAD_DATE.test(trailer.uploadDate)) {
    const videoNode: Record<string, unknown> = {
      '@type': 'VideoObject',
      '@id': SITE_URL + href('/') + '#trailer',
      name: trailer.title,
      description: trailer.description || trailer.caption || homeContent.heroLede,
      thumbnailUrl: SITE_URL + trailer.poster,
      uploadDate: trailer.uploadDate,
      embedUrl: `https://www.youtube-nocookie.com/embed/${safeTrailerId}`,
      contentUrl: `https://www.youtube.com/watch?v=${safeTrailerId}`,
    }
    if (trailer.duration) videoNode.duration = trailer.duration
    graph.push(videoNode)
  }

  const hasSecondaryRoute = Boolean(
    homeContent.secondaryCtaHref &&
    homeContent.secondaryCtaLabel &&
    (!homeContent.secondaryCtaHref.startsWith('/') || allRoutes.includes(homeContent.secondaryCtaHref)),
  )
  const hasStoreCta = Boolean(STORE_URL && !/example\.invalid/i.test(STORE_URL))
  const seenGallerySrc = new Set<string>()
  const gallery = (homeContent.gallery || []).filter((item) => {
    if (!item?.src || !item?.alt || seenGallerySrc.has(item.src)) return false
    seenGallerySrc.add(item.src)
    return true
  })
  const showGallery = gallery.length >= 2

  const heroPills = [
    categories.length ? `${categories.length} Topic Hubs` : null,
    `${totalRoutes} Guides`,
    PLATFORM_DISPLAY || 'Multi-Platform',
    GAME_VERSION || VERIFIED_DATE,
  ].filter((pill): pill is string => Boolean(pill))

  const aboutParagraphs = homeContent.aboutParagraphs?.length
    ? homeContent.aboutParagraphs
    : [
        homeContent.heroLede,
        homeContent.atlasSummary,
      ]

  const aboutStats = homeContent.aboutStats?.length
    ? homeContent.aboutStats
    : [
        { label: 'Developer', value: DEVELOPER_NAME },
        { label: 'Platform', value: GAME_PLATFORMS[0] || PLATFORM_DISPLAY || 'PC' },
        { label: 'Genre', value: GAME_GENRES[0] || 'Guide Wiki' },
        { label: 'Guides', value: String(totalRoutes) },
        { label: 'Topic Hubs', value: String(categories.length) },
        { label: GAME_VERSION ? 'Version' : 'Updated', value: GAME_VERSION || VERIFIED_DATE },
      ]

  const stripInlineLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim()

  const extractPageHighlights = (page: ContentPage): Array<{ title: string; body: string }> => {
    const fromSections = page.sections
      .filter((section) => section.heading && !/template launch gate/i.test(section.heading))
      .slice(0, 4)
      .map((section) => {
        const rawBody =
          section.paragraphs?.[0] ||
          section.steps?.[0]?.body ||
          section.cards?.[0]?.body ||
          section.bullets?.[0] ||
          section.note ||
          page.description
        const clean = stripInlineLinks(rawBody)
        const trimmed = clean.length > 135 ? clean.slice(0, 132).replace(/\s+\S*$/, '') + '…' : clean
        return { title: section.heading, body: trimmed }
      })
    if (fromSections.length >= 2) return fromSections
    return (page.quickAnswers || []).slice(0, 4).map((answer, idx) => {
      const clean = stripInlineLinks(answer)
      const splitIdx = clean.indexOf(':')
      if (splitIdx > 2 && splitIdx < 42) {
        return { title: clean.slice(0, splitIdx).trim(), body: clean.slice(splitIdx + 1).trim() }
      }
      return { title: `Key Takeaway ${idx + 1}`, body: clean }
    })
  }

  const brandLeadWord = (() => {
    const first = GAME_NAME.trim().split(/\s+/)[0] || ''
    const stop = new Set(['the', 'a', 'an', 'my', 'super', 'new', 'old', 'dark', 'little', 'big', 'best', 'game'])
    return first.length >= 4 && !stop.has(first.toLowerCase()) ? first.toLowerCase() : ''
  })()
  const shortBrand = SHORT_SITE_NAME.replace(/\s*(?:wiki|guides?|hub)\s*$/i, '').trim().toLowerCase()

  const formatModuleTitle = (name: string) => {
    const trimmed = name.trim()
    const lower = trimmed.toLowerCase()
    if (lower.includes(GAME_NAME.toLowerCase())) return trimmed
    if (shortBrand.length >= 4 && (lower.startsWith(shortBrand + ' ') || lower.startsWith(shortBrand + ':'))) return trimmed
    if (brandLeadWord && (lower.startsWith(brandLeadWord + ' ') || lower.startsWith(brandLeadWord + ':'))) return trimmed
    return `${GAME_NAME} ${trimmed}`
  }

  type RenderedExploreModule = {
    key: string
    route: string
    title: string
    summary: string
    style: 'steps' | 'cards'
    items: Array<{ title: string; body: string }>
    sublinks: ContentPage[]
    ctaLabel: string
  }

  const customExploreModules: RenderedExploreModule[] = (homeContent.exploreModules || [])
    .filter((mod) => mod.route && allRoutes.includes(mod.route) && mod.items?.length)
    .map((mod, idx) => ({
      key: 'custom-' + mod.route + '-' + idx,
      route: mod.route,
      title: formatModuleTitle(mod.title),
      summary: mod.summary,
      style: mod.style || (idx % 2 === 0 ? 'steps' : 'cards'),
      items: mod.items.slice(0, 6),
      sublinks: [],
      ctaLabel: mod.ctaLabel || 'Read Full Guide',
    }))

  const synthesizedModules: RenderedExploreModule[] = (() => {
    const usedRoutes = new Set<string>()
    const modules: RenderedExploreModule[] = []
    for (const task of tasks) {
      usedRoutes.add(task.route)
      const derivedItems = task.highlights.length
        ? task.highlights.slice(0, 6)
        : !task.isCategory && task.pages[0]
          ? extractPageHighlights(task.pages[0])
          : []
      modules.push({
        key: 'task-' + task.route,
        route: task.route,
        title: formatModuleTitle(task.name),
        summary: task.description,
        style: modules.length % 2 === 0 ? 'steps' : 'cards',
        items: derivedItems,
        sublinks: task.isCategory ? task.pages.slice(0, 4) : [],
        ctaLabel: task.isCategory ? `Browse All ${task.name}` : 'Read Full Guide',
      })
    }
    const extraPages = allNavigablePages.filter((page) => !usedRoutes.has(page.route))
    for (const page of extraPages) {
      if (modules.length >= 6) break
      const highlights = extractPageHighlights(page)
      if (!highlights.length) continue
      usedRoutes.add(page.route)
      modules.push({
        key: 'guide-' + page.route,
        route: page.route,
        title: formatModuleTitle(page.title),
        summary: page.description,
        style: modules.length % 2 === 0 ? 'steps' : 'cards',
        items: highlights,
        sublinks: [],
        ctaLabel: 'Read Full Guide',
      })
    }
    return modules
  })()

  const exploreCards = customExploreModules.length ? customExploreModules : synthesizedModules

  const primaryGuideRoute = firstTask
    ? firstTask.route
    : categories[0]?.route || Object.values(pages).find((page) => !page.noindex && page.kind !== 'policy')?.route || '/'

  return (
    <WikiShell locale={locale} currentRoute="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />

      <div
        className="v3-home-shell page-frame"
        data-seo-root="home"
        data-core-keyword={GAME_NAME + ' wiki'}
        data-ad-surface="home"
        data-ad-eligible={homeAdEligible ? 'true' : undefined}
      >
        <div className="v3-home-grid">
          {/* ==================== LEFT MAIN PORTAL COLUMN ==================== */}
          <div className="v3-home-main">
            {/* 1. HERO SPOTLIGHT — Zero display ads above the fold */}
            <section className="v3-hero" data-hero-region>
              <div className="v3-hero-head">
                <h1>{GAME_NAME} Wiki</h1>
                <span className="v3-hero-badge">{homeContent.badgeText}</span>
              </div>

              {HAS_HERO_MEDIA ? (
                <div
                  className={safeTrailerId ? 'v3-hero-media v3-hero-media--video' : 'v3-hero-media'}
                  data-youtube-embed={safeTrailerId ? '' : undefined}
                  data-youtube-id={safeTrailerId || undefined}
                  data-youtube-title={trailer?.title || `${GAME_NAME} trailer`}
                >
                  <picture>
                    <source media="(max-width: 640px)" srcSet={MEDIA + ASSETS.heroMobile} />
                    <img
                      src={MEDIA + ASSETS.heroDesktop}
                      width="1600"
                      height="900"
                      alt={homeContent.heroImageAlt}
                      fetchPriority="high"
                    />
                  </picture>
                  {safeTrailerId ? (
                    <>
                      <button
                        type="button"
                        className="v3-hero-play"
                        data-youtube-trigger
                        aria-label={`${t.playVideo}: ${trailer?.title || GAME_NAME}`}
                      >
                        <span className="v3-hero-play-ring">
                          <span className="v3-hero-play-core" aria-hidden="true">▶</span>
                        </span>
                      </button>
                      <span className="v3-video-tag" aria-hidden="true">YouTube</span>
                    </>
                  ) : null}
                </div>
              ) : trailer && safeTrailerId ? (
                <div className="v3-hero-media">
                  <DeferredYouTube
                    youtubeId={safeTrailerId}
                    title={trailer.title}
                    poster={trailer.poster}
                    width={trailer.width}
                    height={trailer.height}
                    caption={trailer.caption}
                    playLabel={t.playVideo}
                  />
                </div>
              ) : null}

              <p className="v3-hero-desc">{homeContent.heroLede}</p>

              <div className="v3-hero-pills">
                {heroPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </section>

            {/* 2. LATEST UPDATES (Left scrollable card) + START HERE JOURNEY (Right 2x2 numbered cards) */}
            <section className="v3-portal-split">
              <div className="v3-updates-card">
                <h2>Latest Updates</h2>
                <div className="v3-updates-scroll">
                  {recentPages.map((page) => {
                    const catName = categories.find((c) => c.id === page.categoryId)?.navLabel || page.label
                    const dateStr = page.updatedLabel || (page.modifiedIso ? page.modifiedIso.slice(0, 10) : VERIFIED_DATE)
                    return (
                      <Link className="v3-update-item" href={href(page.route)} key={page.route}>
                        <div className="v3-update-meta">
                          <span className="v3-cat-pill">{catName}</span>
                          <time dateTime={page.modifiedIso}>{dateStr}</time>
                        </div>
                        <p>{page.title}</p>
                      </Link>
                    )
                  })}
                </div>
                <Link className="v3-btn-outline v3-btn-full" href={href(primaryGuideRoute)}>
                  Browse All Guides
                </Link>
              </div>

              <div className="v3-journey-col">
                <span className="v3-eyebrow">{homeContent.loopKicker || 'Start Here'}</span>
                <h2>{homeContent.loopHeading}</h2>
                <div className="v3-journey-grid">
                  {homeContent.loopSteps.slice(0, 4).map((step, index) => (
                    <div className="v3-journey-card" key={step.title}>
                      <span className="v3-step-circle">{index + 1}</span>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* AD SLOT #1 (Homepage First Ad — below Latest Updates & Start Here): Horizontal Native Banner */}
            {homeAdEligible ? <AdSlot name="home-hero-native" label={t.advertisement} banded /> : null}

            {/* 3. TRENDING NOW INFINITE MARQUEE — Exposes 100% of navigable guides at click depth 1 */}
            {marqueePages.length ? (
              <section className="v3-trending-section">
                <div className="v3-trending-head">
                  <div>
                    <span className="v3-eyebrow">{homeContent.featuredKicker || 'Popular Pages'}</span>
                    <h2>{homeContent.featuredHeading || 'Trending Now'}</h2>
                  </div>
                  <div className="v3-quick-tags">
                    {marqueePages.slice(0, 4).map((page) => (
                      <Link href={href(page.route)} key={'tag-' + page.route}>
                        {page.navLabel || page.title}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="v3-marquee-viewport">
                  <div className="v3-marquee-fade v3-marquee-fade--left" aria-hidden="true" />
                  <div className="v3-marquee-fade v3-marquee-fade--right" aria-hidden="true" />
                  <div className="v3-marquee-track">
                    {/* Primary indexable track */}
                    {marqueePages.map((page, index) => (
                      <Link className="v3-marquee-card" href={href(page.route)} key={page.route}>
                        <div className="v3-marquee-card-top">
                          <span className="v3-icon-box" aria-hidden="true">{cardIcons[index % cardIcons.length]}</span>
                          <span className="v3-card-label">{page.label}</span>
                        </div>
                        <strong className="v3-marquee-title">{page.title}</strong>
                        <p>{page.description}</p>
                      </Link>
                    ))}
                    {/* Duplicate track for seamless infinite CSS loop — hidden from screen readers & no duplicate headings */}
                    {marqueePages.length >= 3
                      ? marqueePages.map((page, index) => (
                          <Link
                            className="v3-marquee-card"
                            href={href(page.route)}
                            key={'dup-' + page.route}
                            aria-hidden="true"
                            tabIndex={-1}
                          >
                            <div className="v3-marquee-card-top">
                              <span className="v3-icon-box" aria-hidden="true">{cardIcons[index % cardIcons.length]}</span>
                              <span className="v3-card-label">{page.label}</span>
                            </div>
                            <span className="v3-marquee-title">{page.title}</span>
                            <p>{page.description}</p>
                          </Link>
                        ))
                      : null}
                  </div>
                </div>
              </section>
            ) : null}

            {/* AD SLOT #2 (Homepage Below Marquee): 728x90 Desktop / 320x50 Mobile */}
            {homeAdEligible ? (
              <ResponsiveLeaderboard
                desktopSlot="home-top-728x90"
                mobileSlot="home-top-320x50"
                label={t.advertisement}
              />
            ) : null}

            {/* 4. WHAT IS GAME? ENCYCLOPEDIA DEFINITION + STRUCTURED METADATA PANEL */}
            <section className="v3-about-card">
              <div className="v3-about-copy">
                <h2>{homeContent.aboutHeading || `What is ${GAME_NAME}?`}</h2>
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link className="v3-btn-primary" href={href(primaryGuideRoute)}>
                  Explore All Guides
                </Link>
              </div>
              <dl className="v3-about-stats">
                {aboutStats.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* AD SLOT #3 (Homepage Mid): 300x250 Medium Rectangle */}
            {homeAdEligible ? <AdSlot name="home-mid-300x250" label={t.advertisement} banded /> : null}

            {/* 5. EXPLORE TOPIC MATRIX (Quick-jump pills matching primary nav + Expanded Module Cards) */}
            <section className="v3-explore-section">
              <h2>{homeContent.atlasHeading || `Explore ${GAME_NAME}`}</h2>
              <p className="v3-section-sub">{homeContent.atlasSummary}</p>

              {/* Quick-jump pill strip — carries data-primary-task-link in exact primary nav order */}
              <div className="v3-explore-pills">
                {tasks.map((task) => (
                  <Link
                    className="v3-explore-pill"
                    data-primary-task-link
                    href={href(task.route)}
                    key={task.route}
                  >
                    {task.label}
                  </Link>
                ))}
              </div>

              {/* Expanded hub & core pillar topic cards (alternating step-list and card-grid) */}
              <div className="v3-module-list">
                {exploreCards.map((mod) => (
                  <div className="v3-module-card" key={mod.key}>
                    <div className="v3-module-head">
                      <h3>{mod.title}</h3>
                      <p>{mod.summary}</p>
                    </div>
                    <div className="v3-module-body">
                      {mod.items.length ? (
                        <div className={mod.style === 'cards' ? 'v3-module-grid v3-module-grid--cards' : 'v3-module-grid'}>
                          {mod.items.map((item, idx) => (
                            <div className={mod.style === 'cards' ? 'v3-module-item v3-module-item--card' : 'v3-module-item'} key={item.title + '-' + idx}>
                              {mod.style === 'steps' ? (
                                <span className="v3-step-circle v3-step-circle--sm">{idx + 1}</span>
                              ) : null}
                              <div>
                                <strong>{item.title}</strong>
                                <p>{item.body}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                      {mod.sublinks.length ? (
                        <div className={mod.items.length ? 'v3-module-sublinks-row' : 'v3-module-grid'}>
                          {mod.sublinks.map((member) => (
                            <Link className="v3-module-sublink" href={href(member.route)} key={member.route}>
                              <strong>{member.navLabel || member.title}</strong>
                              <span>{member.description}</span>
                            </Link>
                          ))}
                        </div>
                      ) : null}
                      <Link className="v3-read-full" href={href(mod.route)}>
                        {mod.ctaLabel} <span aria-hidden="true">›</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* OPTIONAL GAMEPLAY GALLERY */}
            {showGallery ? (
              <section className="v3-gallery-section">
                <span className="v3-eyebrow">{homeContent.galleryKicker || 'Gameplay Screenshots'}</span>
                <h2>{homeContent.galleryHeading || `Inside ${GAME_NAME}`}</h2>
                <p className="v3-section-sub">
                  {homeContent.gallerySummary || `Verified in-game scenes and core mechanics from ${GAME_NAME}.`}
                </p>
                <div className="gallery-grid">
                  {gallery.map((item) => {
                    const validHref =
                      item.href && (!item.href.startsWith('/') || allRoutes.includes(item.href)) ? item.href : ''
                    const cardInner = (
                      <>
                        <div className="gallery-media">
                          <img
                            src={item.src}
                            alt={item.alt}
                            width={item.width || 1280}
                            height={item.height || 720}
                            loading="lazy"
                          />
                        </div>
                        {item.caption || validHref ? (
                          <figcaption>
                            <span>{item.caption || item.alt}</span>
                            {validHref ? <span className="gallery-guide-cta">Guide →</span> : null}
                          </figcaption>
                        ) : null}
                      </>
                    )
                    return (
                      <figure className="gallery-card" key={item.src + '-' + item.alt}>
                        {validHref ? (
                          <Link className="gallery-card-link" href={href(validHref)}>
                            {cardInner}
                          </Link>
                        ) : (
                          cardInner
                        )}
                      </figure>
                    )
                  })}
                </div>
              </section>
            ) : null}

            {/* 6. FREQUENTLY ASKED QUESTIONS ACCORDION */}
            {homeFaqs.length ? (
              <section id="faq" className="v3-faq-section">
                <h2>{homeContent.faqHeading || 'Frequently Asked Questions'}</h2>
                <p className="v3-section-sub">{homeContent.faqSummary}</p>
                <div className="v3-faq-card">
                  {homeFaqs.map(([q, a]) => (
                    <details key={q}>
                      <summary>
                        {q}
                        <span>+</span>
                      </summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {/* 7. GRADIENT FINAL CTA BANNER */}
            <section className="v3-final-cta">
              <h2>{homeContent.finalCtaHeading}</h2>
              <p>{homeContent.finalCtaSummary}</p>
              <div className="v3-final-cta-actions">
                <Link className="v3-btn-white" href={href(primaryGuideRoute)}>
                  {firstTask ? firstTask.label : 'Read the Beginner Guide'} →
                </Link>
                {hasSecondaryRoute ? (
                  <Link className="v3-btn-ghost-white" href={href(homeContent.secondaryCtaHref!)}>
                    {homeContent.secondaryCtaLabel}
                  </Link>
                ) : hasStoreCta ? (
                  <a className="v3-btn-ghost-white" href={STORE_URL} target="_blank" rel="noopener noreferrer">
                    {STORE_LABEL}
                  </a>
                ) : null}
              </div>
            </section>

            {/* AD SLOT #3 (Homepage Bottom): 728x90 Desktop / 320x50 Mobile */}
            {homeAdEligible ? (
              <ResponsiveLeaderboard
                desktopSlot="home-bottom-728x90"
                mobileSlot="home-bottom-320x50"
                label={t.advertisement}
              />
            ) : null}

            <p className="v3-updated-note">{homeContent.updatedNote}</p>
          </div>

          {/* ==================== RIGHT STICKY WIKI SIDEBAR (300px) ==================== */}
          <aside className="v3-home-sidebar" aria-label="Wiki navigation sidebar">
            <section className="v3-sidebar-card">
              <p className="v3-sidebar-heading">WIKI NAVIGATION</p>
              <div className="v3-sidebar-tree">
                {categories.length ? (
                  categories.map((category, idx) => {
                    const catPages = pagesForCategory(category, pages)
                    const initial = category.navLabel.trim().charAt(0).toUpperCase() || 'G'
                    return (
                      <details className="v3-nav-branch" key={category.id} open={idx === 0}>
                        <summary>
                          <span className="v3-branch-initial" aria-hidden="true">{initial}</span>
                          <span className="v3-branch-title">{category.navLabel}</span>
                          <span className="v3-branch-count">({catPages.length})</span>
                          <span className="v3-branch-caret" aria-hidden="true">⌄</span>
                        </summary>
                        <ul>
                          <li>
                            <Link className="v3-branch-hub-link" href={href(category.route)}>
                              All {category.name} →
                            </Link>
                          </li>
                          {catPages.map((member) => (
                            <li key={member.route}>
                              <Link href={href(member.route)}>{member.navLabel || member.title}</Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )
                  })
                ) : (
                  <details className="v3-nav-branch" open>
                    <summary>
                      <span className="v3-branch-initial" aria-hidden="true">G</span>
                      <span className="v3-branch-title">All Guides</span>
                      <span className="v3-branch-count">({allNavigablePages.length})</span>
                      <span className="v3-branch-caret" aria-hidden="true">⌄</span>
                    </summary>
                    <ul>
                      {allNavigablePages.map((member) => (
                        <li key={member.route}>
                          <Link href={href(member.route)}>{member.navLabel || member.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </section>

            {collectedCodes.length || TEMPLATE_MODE || Boolean(homeContent.activeCodesNote?.trim()) ? (
              <section className="v3-sidebar-card">
                <div className="v3-sidebar-title-row">
                  <p className="v3-sidebar-title">{homeContent.codesCardTitle || t.activeCodes}</p>
                  {collectedCodes.length > 0 && codesRoute ? (
                    <Link className="v3-sidebar-more" href={href(codesRoute)}>
                      More →
                    </Link>
                  ) : null}
                </div>
                {collectedCodes.length ? (
                  <div className="v3-codes-stack">
                    {collectedCodes.slice(0, 3).map((entry) => (
                      <div className="v3-code-box" key={entry.code}>
                        <div className="v3-code-row">
                          <code className="code-pill">{entry.code}</code>
                          <button
                            type="button"
                            className="copy-code-btn"
                            data-copy-code={entry.code}
                            data-copied-label={t.copied}
                          >
                            {t.copyCode}
                          </button>
                        </div>
                        <p>{entry.reward}</p>
                      </div>
                    ))}
                    {collectedCodes.length > 3 && codesRoute ? (
                      <Link className="v3-codes-more-btn" href={href(codesRoute)}>
                        View all {collectedCodes.length} codes →
                      </Link>
                    ) : null}
                  </div>
                ) : (
                  <div className="v3-codes-stack">
                    <div className="v3-code-box">
                      <strong>No codes yet</strong>
                      <p>
                        {homeContent.activeCodesNote ||
                          `${GAME_NAME} currently has no active redeemable codes.`}
                      </p>
                    </div>
                    <div className="v3-code-box">
                      <strong>Stay tuned</strong>
                      <p>We update this list whenever new promotional or community codes release.</p>
                    </div>
                  </div>
                )}
              </section>
            ) : homeContent.spotlightLinks?.length ? (
              <section className="v3-sidebar-card">
                <p className="v3-sidebar-heading">{homeContent.spotlightCardTitle || 'QUICK ANSWERS'}</p>
                <div className="v3-quick-links">
                  {homeContent.spotlightLinks
                    .filter(([route]) => allRoutes.includes(route))
                    .slice(0, 5)
                    .map(([route, label]) => (
                      <Link className="v3-quick-link-item" href={href(route)} key={route}>
                        <span>{label}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ))}
                </div>
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    </WikiShell>
  )
}
