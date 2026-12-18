import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/ArticlePage'
import { CategoryPage } from '@/components/CategoryPage'
import { categoryByRoute, pages } from '@/lib/content'
import { allRoutes, ASSETS, languageAlternates, MEDIA, noindexRoutes, pageDocumentTitle, routeToSlug, SITE_URL, TEMPLATE_MODE } from '@/lib/site'

export const dynamic = 'force-static'
export function generateStaticParams() {
  return allRoutes.filter((route) => route !== '/').map((route) => ({ slug: routeToSlug(route) }))
}
const pathFromSlug = (slug: string[]) => '/' + slug.join('/') + '/'

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params
  const route = pathFromSlug(slug)
  const page = pages[route]
  const category = categoryByRoute[route]
  if (!page && !category) return {}

  const title = page?.metaTitle || category!.metaTitle
  const description = page?.description || category!.description
  const isNoindex = Boolean(page?.noindex) || noindexRoutes.includes(route)
  const firstSectionImage = page?.sections.find((section) => section.image)?.image
  const imagePath = page?.image || firstSectionImage?.src || MEDIA + ASSETS.ogImage
  const imageAlt = page?.image ? (page.imageAlt || page.title) : (firstSectionImage?.alt || title)

  const languages = TEMPLATE_MODE || !isNoindex ? languageAlternates(route) : undefined

  return {
    title: pageDocumentTitle(title),
    description,
    alternates: {
      canonical: route,
      ...(languages ? { languages } : {}),
    },
    robots: TEMPLATE_MODE
      ? { index: false, follow: false }
      : isNoindex
        ? { index: false, follow: true }
        : { index: true, follow: true },
    openGraph: {
      type: page && !isNoindex ? 'article' : 'website',
      title,
      description,
      url: SITE_URL + route,
      ...(page && !isNoindex ? { publishedTime: page.publishedIso || page.modifiedIso, modifiedTime: page.modifiedIso } : {}),
      images: [{ url: imagePath, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imagePath],
    },
  }
}

export default async function ContentRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const route = pathFromSlug(slug)
  const page = pages[route]
  const category = categoryByRoute[route]
  if (category) return <CategoryPage category={category} />
  if (!page) notFound()
  return <ArticlePage page={page} />
}
