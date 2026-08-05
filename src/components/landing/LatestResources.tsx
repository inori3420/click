import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { ResourceCard } from '@/components/vault/ResourceCard'
import type { VaultResource } from '@/lib/resources'

import styles from './LatestResources.module.scss'

export function LatestResources({ resources }: { resources: VaultResource[] }) {
  if (resources.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="latest">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="latest" className={styles.heading}>
            Latest resources
          </h2>

          <Link href="/demo" className={styles.all}>
            View all →
          </Link>
        </header>

        <Reveal as="ul" className={styles.grid} stagger={0.09}>
          {resources.map((resource) => (
            <li key={resource.id}>
              <ResourceCard resource={resource} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
