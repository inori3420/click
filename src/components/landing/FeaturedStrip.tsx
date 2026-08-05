import Link from 'next/link'

import { Marquee } from '@/components/motion/Marquee'
import { DemoStage } from '@/components/vault/DemoStage'
import type { VaultResource } from '@/lib/resources'

import styles from './FeaturedStrip.module.scss'

/**
 * The live version of Osmo's featured carousel: instead of screenshots, each
 * tile renders the actual component. It is the shortest possible proof that
 * the vault contains working motion rather than static mockups.
 *
 * The tile is not a link. Demos render real `<button>` elements, and interactive
 * content inside an anchor is invalid HTML that breaks keyboard navigation —
 * so the caption carries the link instead.
 */
export function FeaturedStrip({ resources }: { resources: VaultResource[] }) {
  if (resources.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="featured">
      <h2 id="featured" className={styles.heading}>
        Live from the vault
      </h2>

      <Marquee duration={44}>
        {resources.map((resource) => (
          <div key={resource.id} className={styles.tile}>
            <div className={styles.stage}>
              <DemoStage componentKey={resource.react?.componentKey} />
            </div>

            <Link href={`/demo/${resource.slug}`} className={styles.caption}>
              {resource.title}
            </Link>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
