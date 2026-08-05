import Link from 'next/link'

import { ResourceCard } from '@/components/vault/ResourceCard'
import { listResources } from '@/lib/resources'

import styles from './page.module.scss'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const resources = await listResources({ limit: 6 })

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Components that earn their hover.</h1>
          <p className={styles.subtitle}>
            A vault of animated components built with GSAP. React first, with a Webflow port
            for every resource. Copy, paste, ship.
          </p>

          <Link href="/demo" className={styles.cta}>
            Browse the vault
          </Link>
        </div>
      </section>

      {resources.length > 0 && (
        <section className={styles.latest} aria-labelledby="latest">
          <div className={styles.latestInner}>
            <h2 id="latest" className={styles.sectionTitle}>
              Latest
            </h2>

            <ul className={styles.grid} role="list">
              {resources.map((resource) => (
                <li key={resource.id}>
                  <ResourceCard resource={resource} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  )
}
