import type { Metadata } from 'next'

import { ComingSoon } from '@/components/site/ComingSoon'

export const metadata: Metadata = { title: 'Plan' }

export default function PlansPage() {
  return (
    <ComingSoon
      title="Plan"
      body="Pricing is not decided yet. Free resources are available today; Pro resources unlock when subscriptions launch."
    />
  )
}
