import type { Metadata } from 'next'
import Link from 'next/link'
import { WikiShell } from '@/components/WikiShell'
import { primaryNavigationForLocale } from '@/lib/navigation'
import { GAME_NAME, TEMPLATE_MODE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on this ' + GAME_NAME + ' guide.',
  robots: TEMPLATE_MODE ? { index: false, follow: false } : { index: false, follow: true },
}

export default function NotFound() {
  const navigation = primaryNavigationForLocale('en').filter((entry) => entry.kind === 'category' || entry.source !== 'fallback')
  return (
    <WikiShell locale="en" currentRoute="/">
      <section className="not-found-page page-frame">
        <span className="kicker">404 // ROUTE NOT FOUND</span>
        <h1>Page not found</h1>
        <p>The guide or category you requested does not exist or has moved. Return to the homepage or open one of the main sections below.</p>
        <div className="hero-actions">
          <Link className="primary-cta" href="/">Back to homepage <span>→</span></Link>
          {navigation.slice(0, 3).map((entry) => {
            const route = entry.kind === 'category' ? entry.category.route : entry.page.route
            const label = entry.kind === 'category' ? entry.category.navLabel : entry.label
            return <Link className="secondary-cta" href={route} key={route}>{label}</Link>
          })}
        </div>
      </section>
    </WikiShell>
  )
}
