import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * V3 Portal Monetized Wiki — Multi-Surface Ad Placement Registry
 *
 * High-RPM portal ad geometry with responsive desktop/mobile switching:
 * - Homepage (`home`): zero above-the-fold display ads; optional hero native slot (off by default);
 *   728x90/320x50 mid-top, 300x250 mid, 728x90/320x50 bottom.
 * - Category Hub (`hub`): 728x90/320x50 under intro, 300x250 under list, 728x90/320x50 bottom.
 * - Article Detail (`article`): fixed left 160x300 + right 160x600 skyscraper rails (>=1280px),
 *   300x250 (+ optional native) right after article body, 728x90/320x50 + 468x60 below Related Guides.
 *
 * Every slot is independently controlled by its snippet file under `ads/`.
 * Leaving any snippet file empty emits zero anchors, zero scripts, and zero network requests.
 */
export const adPlacements = {
  // Homepage placements
  'home-hero-native': {
    file: 'native-banner.html',
    surface: 'home',
    media: '',
    width: 0,
    height: 0,
    rail: '',
  },
  'home-top-728x90': {
    file: 'banner-728x90.html',
    surface: 'home',
    media: '(min-width: 768px)',
    width: 728,
    height: 90,
    rail: '',
  },
  'home-top-320x50': {
    file: 'banner-320x50.html',
    surface: 'home',
    media: '(max-width: 767px)',
    width: 320,
    height: 50,
    rail: '',
  },
  'home-mid-300x250': {
    file: 'banner-300x250.html',
    surface: 'home',
    media: '',
    width: 300,
    height: 250,
    rail: '',
  },
  'home-bottom-728x90': {
    file: 'banner-728x90.html',
    surface: 'home',
    media: '(min-width: 768px)',
    width: 728,
    height: 90,
    rail: '',
  },
  'home-bottom-320x50': {
    file: 'banner-320x50.html',
    surface: 'home',
    media: '(max-width: 767px)',
    width: 320,
    height: 50,
    rail: '',
  },

  // Category hub placements
  'hub-top-native': {
    file: 'native-banner.html',
    surface: 'hub',
    media: '',
    width: 0,
    height: 0,
    rail: '',
  },
  'hub-top-728x90': {
    file: 'banner-728x90.html',
    surface: 'hub',
    media: '(min-width: 768px)',
    width: 728,
    height: 90,
    rail: '',
  },
  'hub-top-320x50': {
    file: 'banner-320x50.html',
    surface: 'hub',
    media: '(max-width: 767px)',
    width: 320,
    height: 50,
    rail: '',
  },
  'hub-mid-300x250': {
    file: 'banner-300x250.html',
    surface: 'hub',
    media: '',
    width: 300,
    height: 250,
    rail: '',
  },
  'hub-bottom-728x90': {
    file: 'banner-728x90.html',
    surface: 'hub',
    media: '(min-width: 768px)',
    width: 728,
    height: 90,
    rail: '',
  },
  'hub-bottom-320x50': {
    file: 'banner-320x50.html',
    surface: 'hub',
    media: '(max-width: 767px)',
    width: 320,
    height: 50,
    rail: '',
  },

  // Article detail placements (primary monetization engine)
  'sidebar-160x300-left': {
    file: 'sidebar-160x300.html',
    surface: 'article',
    media: '(min-width: 1280px) and (min-height: 520px)',
    width: 160,
    height: 300,
    rail: 'left',
  },
  'sidebar-160x600-right': {
    file: 'sidebar-160x600.html',
    surface: 'article',
    media: '(min-width: 1280px) and (min-height: 700px)',
    width: 160,
    height: 600,
    rail: 'right',
  },
  'article-end-300x250': {
    file: 'banner-300x250.html',
    surface: 'article',
    media: '',
    width: 300,
    height: 250,
    rail: '',
  },
  'article-native': {
    file: 'native-banner.html',
    surface: 'article',
    media: '',
    width: 0,
    height: 0,
    rail: '',
  },
  'article-bottom-728x90': {
    file: 'banner-728x90.html',
    surface: 'article',
    media: '(min-width: 768px)',
    width: 728,
    height: 90,
    rail: '',
  },
  'article-bottom-320x50': {
    file: 'banner-320x50.html',
    surface: 'article',
    media: '(max-width: 767px)',
    width: 320,
    height: 50,
    rail: '',
  },
  'article-footer-468x60': {
    file: 'banner-468x60.html',
    surface: 'article',
    media: '(min-width: 520px)',
    width: 468,
    height: 60,
    rail: '',
  },
}

export function uniqueAdFiles() {
  return [...new Set(Object.values(adPlacements).map((placement) => placement.file))]
}

export function readAdTags() {
  const fileCache = new Map()
  return Object.fromEntries(
    Object.entries(adPlacements).map(([name, placement]) => {
      const file = join('ads', placement.file)
      let markup = fileCache.get(file)
      if (markup === undefined) {
        try {
          markup = readFileSync(file, 'utf8').trim()
        } catch {
          markup = ''
        }
        fileCache.set(file, markup)
      }
      const content = markup.replace(/<!--[\s\S]*?-->/g, '').trim()
      if (!content) return [name, '']
      if (!/<script\b[^>]*>[\s\S]*?<\/script\s*>/i.test(content)) {
        throw new Error(file + ' must contain the complete ad tag, including its script elements.')
      }

      const options = content.match(/\batOptions\s*=\s*\{([\s\S]*?)\}/)?.[1]
      const width = options?.match(/\bwidth['"]?\s*:\s*['"]?(\d+)/i)?.[1]
      const height = options?.match(/\bheight['"]?\s*:\s*['"]?(\d+)/i)?.[1]
      if (
        placement.width &&
        ((width && Number(width) !== placement.width) || (height && Number(height) !== placement.height))
      ) {
        throw new Error(file + ' must contain a ' + placement.width + 'x' + placement.height + ' banner tag.')
      }
      return [name, markup]
    }),
  )
}

export function encodeAdMarkup(markup) {
  return JSON.stringify(markup).replace(/</g, '\\u003c')
}
