import { pageMetadata, renderPage } from '@/lib/renderPage'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => pageMetadata('plans')

export default function PlansPage() {
  return renderPage('plans')
}
