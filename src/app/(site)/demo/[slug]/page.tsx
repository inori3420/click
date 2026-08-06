import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CodeBlock } from '@/components/vault/CodeBlock'
import { DemoStage } from '@/components/vault/DemoStage'
import { LockedNotice } from '@/components/vault/LockedNotice'
import { ResourceCard } from '@/components/vault/ResourceCard'
import { getRelatedResources, getResourceBySlug } from '@/lib/resources'
import type { Tag } from '@/payload-types'

import styles from './page.module.scss'

// The paywall hook treats an unauthenticated build-time query as locked, so
// this page must render per request or subscribers would be served the locked
// shape from the cache.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: PageProps<'/demo/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const resource = await getResourceBySlug(slug)

  if (!resource) return {}

  return {
    title: resource.title,
    description: resource.excerpt,
  }
}

export default async function ResourcePage({ params }: PageProps<'/demo/[slug]'>) {
  const { slug } = await params
  const resource = await getResourceBySlug(slug)

  if (!resource) notFound()

  const related = await getRelatedResources(resource)
  const files = resource.react?.files ?? []
  const dependencies = resource.react?.dependencies ?? []
  const attributes = resource.attributes ?? []
  const tags = (resource.tags ?? []).filter(
    (tag): tag is Tag => typeof tag === 'object' && tag !== null,
  )

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <Link href="/demo" className={styles.back}>
            ← Vault
          </Link>

          <h1 className={styles.title}>{resource.title}</h1>
          <p className={styles.excerpt}>{resource.excerpt}</p>
        </header>

        <DemoStage componentKey={resource.react?.componentKey} size="full" />

        <div className={styles.body}>
          <section className={styles.main} aria-labelledby="implementation">
            <h2 id="implementation" className={styles.sectionTitle}>
              Implementation
            </h2>

            {resource.locked ? (
              <LockedNotice />
            ) : files.length > 0 ? (
              <ol className={styles.steps} role="list">
                {files.map((file, index) => (
                  <li key={file.id ?? index} className={styles.step}>
                    <p className={styles.stepLabel}>
                      <span className={styles.stepIndex}>{index + 1}</span>
                      {file.filename}
                    </p>
                    <CodeBlock code={file.code} language={file.language} />
                  </li>
                ))}
              </ol>
            ) : (
              <p className={styles.muted}>No code has been published for this resource yet.</p>
            )}

            {attributes.length > 0 && (
              <>
                <h2 className={styles.sectionTitle}>Options</h2>
                <dl className={styles.attributes}>
                  {attributes.map((attribute, index) => (
                    <div key={attribute.id ?? index} className={styles.attribute}>
                      <dt>
                        <code>{attribute.name}</code>
                        {attribute.type && (
                          <span className={styles.attrType}>{attribute.type}</span>
                        )}
                        {attribute.defaultValue && (
                          <span className={styles.attrDefault}>= {attribute.defaultValue}</span>
                        )}
                      </dt>
                      <dd>{attribute.description}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </section>

          <aside className={styles.side}>
            {dependencies.length > 0 && (
              <div className={styles.sideBlock}>
                <h2 className={styles.sideTitle}>Dependencies</h2>
                <ul className={styles.deps} role="list">
                  {dependencies.map((dependency, index) => (
                    <li key={dependency.id ?? index}>
                      <code>{dependency.name}</code>
                      {dependency.version && <span>{dependency.version}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tags.length > 0 && (
              <div className={styles.sideBlock}>
                <h2 className={styles.sideTitle}>Tags</h2>
                <ul className={styles.tags} role="list">
                  {tags.map((tag) => (
                    <li key={tag.id}>{tag.title}</li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="related">
            <h2 id="related" className={styles.sectionTitle}>
              Related
            </h2>
            <ul className={styles.relatedGrid} role="list">
              {related.map((item) => (
                <li key={item.id}>
                  <ResourceCard resource={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
