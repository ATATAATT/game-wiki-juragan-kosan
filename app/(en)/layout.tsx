import type { CSSProperties } from 'react'
import type { Metadata, Viewport } from 'next'
import '../globals.css'
import '../game-home.css'
import { ASSETS, GA_MEASUREMENT_ID, GAME_NAME, MEDIA, SITE_NAME, SITE_URL, TEMPLATE_MODE, THEME, themeRootStyle } from '@/lib/site'

const THEME_INIT_SCRIPT = "try{var m=localStorage.getItem('wiki-theme');if(m==='light'||m==='dark')document.documentElement.setAttribute('data-theme-mode',m);}catch(e){}"
const buildDeferredGaScript = (id: string) =>
  `(function(id){window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',id);var l=false,f=function(){if(l)return;l=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s)};['pointerdown','keydown','scroll','touchstart'].forEach(function(e){window.addEventListener(e,f,{once:true,passive:true})});window.addEventListener('load',function(){setTimeout(f,4500)},{once:true})})(${JSON.stringify(id)});`

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: '%s | ' + SITE_NAME },
  description: TEMPLATE_MODE
    ? 'Protected, source-led game wiki starter with reusable content hubs, answer routes, and launch checks.'
    : 'Independent guides, gameplay help, updates, platform information, and reviews for ' + GAME_NAME + '.',
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  robots: TEMPLATE_MODE ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: MEDIA + (ASSETS.ogImage || ''), width: 1200, height: 630, alt: TEMPLATE_MODE ? 'Neutral game wiki starter' : GAME_NAME + ' guide' }],
  },
  twitter: { card: 'summary_large_image', images: [MEDIA + (ASSETS.ogImage || '')] },
  icons: { icon: [{ url: MEDIA + (ASSETS.favicon || '') }], apple: [{ url: MEDIA + (ASSETS.appIcon || '') }] },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: THEME.mode === 'light' ? '#f8fafc' : '#0d0d0d', colorScheme: THEME.mode }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme-mode={THEME.mode} style={themeRootStyle as CSSProperties}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {GA_MEASUREMENT_ID && !TEMPLATE_MODE ? (
          <script dangerouslySetInnerHTML={{ __html: buildDeferredGaScript(GA_MEASUREMENT_ID) }} />
        ) : null}
        <script defer src="/site-runtime.js" />
      </head>
      <body>{children}</body>
    </html>
  )
}
