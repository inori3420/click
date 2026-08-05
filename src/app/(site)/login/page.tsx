import type { Metadata } from 'next'

import { ComingSoon } from '@/components/site/ComingSoon'

export const metadata: Metadata = { title: 'Log in' }

export default function LoginPage() {
  return (
    <ComingSoon
      title="Log in"
      body="Member accounts are not open yet. The free resources in the collection need no account."
    />
  )
}
