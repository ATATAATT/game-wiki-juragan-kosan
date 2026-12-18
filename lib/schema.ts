import {
  allRoutes,
  ASSETS,
  DEVELOPER_NAME,
  DEVELOPER_URL,
  EDITORIAL_AUTHOR,
  GAME_GENRES,
  GAME_NAME,
  GAME_PLATFORMS,
  GAME_SAME_AS,
  type Locale,
  MEDIA,
  OFFICIAL_SITE_URL,
  PLATFORM_DISPLAY,
  schemaIds,
  SITE_NAME,
  SITE_URL,
  STORE_URL,
} from './site'

export function baseSchemaGraph(locale: Locale): Record<string, unknown>[] {
  const siteRoot = SITE_URL + '/'
  const platforms = GAME_PLATFORMS.length ? GAME_PLATFORMS : PLATFORM_DISPLAY ? [PLATFORM_DISPLAY] : []
  const gameNode: Record<string, unknown> = {
    '@type': 'VideoGame',
    '@id': schemaIds.game,
    name: GAME_NAME,
    url: STORE_URL || OFFICIAL_SITE_URL || siteRoot,
    applicationCategory: 'Game',
    author: { '@id': schemaIds.developer },
    publisher: { '@id': schemaIds.developer },
  }
  if (platforms.length) gameNode.gamePlatform = platforms.length === 1 ? platforms[0] : platforms
  if (GAME_GENRES.length) gameNode.genre = GAME_GENRES.length === 1 ? GAME_GENRES[0] : GAME_GENRES
  if (GAME_SAME_AS.length) gameNode.sameAs = GAME_SAME_AS

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': schemaIds.website,
      url: siteRoot,
      name: SITE_NAME,
      inLanguage: locale,
      publisher: { '@id': schemaIds.publisher },
    },
    {
      '@type': 'Organization',
      '@id': schemaIds.publisher,
      name: SITE_NAME,
      url: siteRoot,
      logo: { '@id': schemaIds.logo },
    },
    {
      '@type': 'ImageObject',
      '@id': schemaIds.logo,
      url: SITE_URL + MEDIA + (ASSETS.appIcon || ''),
      width: 512,
      height: 512,
    },
    {
      '@type': 'Organization',
      '@id': schemaIds.developer,
      name: DEVELOPER_NAME,
      url: DEVELOPER_URL,
    },
    gameNode,
  ]

  if (EDITORIAL_AUTHOR) {
    graph.push({
      '@type': 'Organization',
      '@id': schemaIds.author,
      name: EDITORIAL_AUTHOR,
      url: allRoutes.includes('/about/') ? SITE_URL + '/about/' : siteRoot,
      parentOrganization: { '@id': schemaIds.publisher },
    })
  }

  return graph
}
