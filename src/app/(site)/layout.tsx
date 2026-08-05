import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'

import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { ThemeProvider, themeInitScript } from '@/components/providers/ThemeProvider'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'

import '@/styles/globals.scss'

/**
 * General Sans — the brand face. One variable file covers 200–700, so every
 * weight the design uses costs a single 38 KB request.
 *
 * The file lives in src/fonts rather than public/ on purpose: next/font
 * fingerprints and serves it itself, and a copy in public/ would be a second,
 * uncached route to the same bytes.
 *
 * `adjustFontFallback` scales the fallback face's metrics to match, so the swap
 * at load does not shove the layout around.
 */
const sans = localFont({
  src: '../../fonts/GeneralSans-Variable.woff2',
  variable: '--font-sans',
  display: 'swap',
  weight: '200 700',
  fallback: ['system-ui', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

const mono = Geist_Mono({ variable: '--font-mono', subsets: ['latin'], display: 'swap' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Apto — animated components for the web',
    template: '%s — Apto',
  },
  description:
    'A vault of copy-paste animated components built with GSAP. React first, with a Webflow port for every resource.',
}

/**
 * Root layout for the public site. Payload's admin panel has its own root
 * layout under src/app/(payload) — that is why there is no src/app/layout.tsx.
 */
export default function SiteLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint so a stored dark theme never flashes white. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScrollProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
