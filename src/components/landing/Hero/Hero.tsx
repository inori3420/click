import Link from 'next/link'

import { Marquee } from '@/components/motion/Marquee'
import { ResourceTile } from '@/components/vault/ResourceTile'
import { countResources, listResources, type VaultResource } from '@/lib/resources'

import styles from './Hero.module.scss'

/** A marquee needs enough cards to span the viewport before it can loop. */
const MIN_PER_ROW = 6

/**
 * Repeats the catalogue until a row is wide enough to loop. With two resources
 * in the database, an un-padded row would leave most of the track empty and the
 * seam would be obvious.
 */
const fillRow = (resources: VaultResource[], offset = 0): VaultResource[] => {
  if (resources.length === 0) return []

  const rotated = [...resources.slice(offset), ...resources.slice(0, offset)]
  const row: VaultResource[] = []

  while (row.length < MIN_PER_ROW) row.push(...rotated)

  return row
}

export async function Hero() {
  const [resources, count] = await Promise.all([listResources({ limit: 12 }), countResources()])

  const topRow = fillRow(resources)
  // Offset by one so the two rows are not in phase; without it they read as a
  // single block sliding apart rather than two independent tracks.
  const bottomRow = fillRow(resources, 1)

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Your go to gallery for the work that get notices.</h1>

        <p className={styles.subtitle}>
          Production-grade GSAP. React and HTML/CSS/JS for each. A new free component joins the pack
          every week. No attribution, no expiration. We email it the moment you hit subscribe.
        </p>

        <div className={styles.actions}>
          <Link href="/demo" className={styles.primary}>
            Browse {count} {count === 1 ? 'component' : 'components'}
          </Link>

          <Link href="/join" className={styles.secondary}>
            Join the Free Tier
          </Link>
        </div>
      </div>

      {topRow.length > 0 && (
        <div className={styles.rows}>
          <Marquee duration={80}>
            {topRow.map((resource, index) => (
              <ResourceTile key={`top-${index}-${resource.id}`} resource={resource} />
            ))}
          </Marquee>

          <Marquee duration={80} reverse>
            {bottomRow.map((resource, index) => (
              <ResourceTile key={`bottom-${index}-${resource.id}`} resource={resource} />
            ))}
          </Marquee>
        </div>
      )}
    </section>
  )
}
