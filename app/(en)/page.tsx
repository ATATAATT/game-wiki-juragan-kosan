import type { Metadata } from 'next'
import { WikiHome } from '@/components/WikiHome'
import { homeContent, homeMeta } from '@/lib/content'
import { ASSETS, languageAlternates, MEDIA, SITE_URL, TEMPLATE_MODE } from '@/lib/site'

export const dynamic = 'force-static'
const homeLanguages = languageAlternates('/')
export const metadata: Metadata = {
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
  alternates: { canonical: '/', ...(homeLanguages ? { languages: homeLanguages } : {}) },
  robots: TEMPLATE_MODE ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.ogDescription ?? homeMeta.description,
    url: SITE_URL + '/',
    images: [{ url: MEDIA + ASSETS.ogImage, width: 1200, height: 630, alt: homeContent.heroImageAlt || homeMeta.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeMeta.title,
    description: homeMeta.ogDescription ?? homeMeta.description,
    images: [MEDIA + ASSETS.ogImage],
  },
}
export default function HomePage() {
  return <WikiHome />
}
