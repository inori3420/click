import { pageMetadata, renderPage } from '@/lib/renderPage'

// The hero reads the live resource count and catalogue, and the paywall hook
// treats an unauthenticated build-time query as locked, so this renders per
// request rather than being baked at build.
export const dynamic = 'force-dynamic'

export const generateMetadata = () => pageMetadata('home')

export default function HomePage() {
  return renderPage('home')
}
