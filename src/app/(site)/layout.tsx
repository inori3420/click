import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { ThemeProvider, themeInitScript } from '@/components/providers/ThemeProvider'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'

import '@/styles/globals.scss'

// Placeholder faces. Swap these for the real brand fonts — the rest of the app
// only ever reads --font-sans / --font-mono, so nothing else needs to change.
const sans = Geist({ variable: '--font-sans', subsets: ['latin'], display: 'swap' })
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
