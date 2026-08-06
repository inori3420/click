import { pageMetadata, renderPage } from '@/lib/renderPage'

export const dynamic = 'force-dynamic'

export const generateMetadata = () => pageMetadata('login')

export default function LoginPage() {
  return renderPage('login')
}
