import { FeaturedStrip } from '@/components/landing/FeaturedStrip'
import { FinalCta } from '@/components/landing/FinalCta'
import { Hero } from '@/components/landing/Hero'
import { LatestResources } from '@/components/landing/LatestResources'
import { Manifesto } from '@/components/landing/Manifesto'
import { ValueProps } from '@/components/landing/ValueProps'
import { listResources } from '@/lib/resources'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const resources = await listResources({ limit: 6 })

  return (
    <main>
      <Hero />
      <FeaturedStrip resources={resources} />
      <Manifesto />
      <ValueProps />
      <LatestResources resources={resources} />
      <FinalCta />
    </main>
  )
}
