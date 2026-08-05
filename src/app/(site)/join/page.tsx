import type { Metadata } from 'next'

import { ComingSoon } from '@/components/site/ComingSoon'

export const metadata: Metadata = { title: 'Join' }

export default function JoinPage() {
  return (
    <ComingSoon
      title="Join apto"
      body="Membership opens once billing is wired up. Until then the free resources are open to everyone."
    />
  )
}
