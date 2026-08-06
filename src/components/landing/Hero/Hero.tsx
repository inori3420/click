import { Marquee } from '@/components/motion/Marquee'
import { Button } from '@/components/ui/Button'
import { ResourceTile } from '@/components/vault/ResourceTile'
import { countResources, listResources, type VaultResource } from '@/lib/resources'
import { fillCountTokens } from '@/lib/pages'
import type { HeroBlock } from '@/payload-types'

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

/**
 * Copy comes from the CMS; the cards do not. They are the live catalogue, so
 * there is nothing to edit about them beyond whether the rows appear at all.
 */
export async function Hero({ block }: { block: HeroBlock }) {
  const showcase = block.showcase ?? true

  // Skip the catalogue query entirely when neither the rows nor a {count} token
  // needs it.
  const needsCount = (block.buttons ?? []).some((button) => button.label.includes('{count}'))

  const [resources, count] = await Promise.all([
    showcase ? listResources({ limit: 12 }) : Promise.resolve([]),
    needsCount ? countResources() : Promise.resolve(0),
  ])

  const topRow = fillRow(resources)
  // Offset by one so the two rows are not in phase; without it they read as a
  // single block sliding apart rather than two independent tracks.
  const bottomRow = fillRow(resources, 1)

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{block.heading}</h1>

        {block.paragraph && <p className={styles.subtitle}>{block.paragraph}</p>}

        {block.buttons && block.buttons.length > 0 && (
          <div className={styles.actions}>
            {block.buttons.map((button) => (
              <Button key={button.id} href={button.href} variant={button.variant ?? 'primary'}>
                {fillCountTokens(button.label, count)}
              </Button>
            ))}
          </div>
        )}
      </div>

      {showcase && topRow.length > 0 && (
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
