import Image from 'next/image'
import Link from 'next/link'

import type { VaultResource } from '@/lib/resources'
import type { Tag } from '@/payload-types'

import { DemoStage } from '../DemoStage'
import styles from './ResourceCard.module.scss'

// Relationships come back as an id when depth is 0 and as a document when it
// is 1. The queries in lib/resources use depth 1, but the type covers both.
const tagTitles = (resource: VaultResource): string[] =>
  (resource.tags ?? [])
    .filter((tag): tag is Tag => typeof tag === 'object' && tag !== null)
    .map((tag) => tag.title)

export function ResourceCard({ resource }: { resource: VaultResource }) {
  const thumbnail = typeof resource.thumbnail === 'object' ? resource.thumbnail : null
  const tags = tagTitles(resource)

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {thumbnail?.url ? (
          <Image
            src={thumbnail.url}
            alt={thumbnail.alt ?? ''}
            width={thumbnail.width ?? 960}
            height={thumbnail.height ?? 600}
            className={styles.image}
          />
        ) : (
          <DemoStage componentKey={resource.react?.componentKey} />
        )}

        {resource.locked ? (
          <span className={styles.badge} data-locked="true">
            <LockIcon />
            Locked
          </span>
        ) : (
          <span className={styles.badge}>Free</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          {/*
            Deliberately not a whole-card overlay link: the media area holds a
            live, hoverable demo, and that interaction is the entire point of
            the grid. Burying it under an anchor would kill it.
          */}
          <Link href={`/demo/${resource.slug}`} className={styles.link}>
            {resource.title}
          </Link>
        </h3>

        {tags.length > 0 && <p className={styles.tags}>{tags.join(', ')}</p>}
      </div>
    </article>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" className={styles.lockIcon}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}
