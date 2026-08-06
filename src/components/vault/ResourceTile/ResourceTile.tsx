import Image from 'next/image'

import { DemoStage } from '@/components/vault/DemoStage'
import type { VaultResource } from '@/lib/resources'

import styles from './ResourceTile.module.scss'

/**
 * The dark framed card from the hero: a preview panel with the resource name
 * beneath it.
 *
 * The preview falls back in three steps — silent video loop, then thumbnail,
 * then the live demo. No resource carries a video yet, so without the fallback
 * the hero would be a row of empty grey boxes on day one.
 *
 * Nothing here links anywhere: these cards are a showcase, and the marquee
 * duplicates each one, so linking would put every destination in the tab order
 * twice. The title is a plain label for the same reason it is not a heading —
 * two dozen of them would wreck the page's heading outline.
 */
export function ResourceTile({ resource }: { resource: VaultResource }) {
  const video = typeof resource.previewVideo === 'object' ? resource.previewVideo : null
  const thumbnail = typeof resource.thumbnail === 'object' ? resource.thumbnail : null

  return (
    <article className={styles.tile}>
      <div className={styles.preview}>
        {video?.url ? (
          <video
            className={styles.video}
            src={video.url}
            // Muted is what makes autoplay legal in every browser; without it
            // the loop simply never starts.
            muted
            loop
            autoPlay
            playsInline
            // The row can hold a lot of cards, so do not pull whole files in
            // before they are anywhere near the viewport.
            preload="metadata"
            aria-label={video.alt || `${resource.title} preview`}
          />
        ) : thumbnail?.url ? (
          <Image
            className={styles.image}
            src={thumbnail.url}
            alt={thumbnail.alt ?? ''}
            width={thumbnail.width ?? 960}
            height={thumbnail.height ?? 600}
          />
        ) : (
          <DemoStage componentKey={resource.react?.componentKey} />
        )}
      </div>

      <p className={styles.title}>{resource.title}</p>
    </article>
  )
}
