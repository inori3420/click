import { pageMetadata, renderPage } from '@/lib/renderPage'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => pageMetadata('join')

export default function JoinPage() {
  return renderPage('join')
}
