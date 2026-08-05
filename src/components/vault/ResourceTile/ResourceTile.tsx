import Image from 'next/image'
import Link from 'next/link'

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
 * Not a link wrapping the whole card: the live-demo fallback renders a real
 * <button>, and interactive content inside an anchor is invalid HTML that
 * breaks keyboard navigation. The title carries the link instead.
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

      <h3 className={styles.title}>
        <Link href={`/demo/${resource.slug}`} className={styles.link}>
          {resource.title}
        </Link>
      </h3>
    </article>
  )
}
