import type { Metadata } from 'next'

import { VaultSearch } from '@/components/vault/VaultSearch'
import { VaultSidebar } from '@/components/vault/VaultSidebar'
import { ResourceCard } from '@/components/vault/ResourceCard'
import { listCategories, listResources } from '@/lib/resources'

import styles from './page.module.scss'

export const metadata: Metadata = {
  title: 'Vault',
  description: 'Every Apto resource: animated components you can copy into any project.',
}

/**
 * Rendered per request rather than prerendered. The paywall hook treats an
 * unauthenticated build-time query as locked, so a static page would serve the
 * locked shape to subscribers too.
 */
export const dynamic = 'force-dynamic'

export default async function VaultPage({ searchParams }: PageProps<'/demo'>) {
  const params = await searchParams
  const categorySlug = typeof params.category === 'string' ? params.category : undefined
  const search = typeof params.q === 'string' ? params.q : undefined

  const [categories, resources] = await Promise.all([
    listCategories(),
    listResources({ categorySlug, search }),
  ])

  const activeCategory = categories.find((category) => category.slug === categorySlug)

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <VaultSidebar categories={categories} activeSlug={categorySlug} />

        <main className={styles.content}>
          <header className={styles.header}>
            <div>
              <h1 className={styles.title}>{activeCategory?.title ?? 'The vault'}</h1>
              <p className={styles.count}>
                {resources.length} {resources.length === 1 ? 'resource' : 'resources'}
              </p>
            </div>

            <VaultSearch />
          </header>

          {resources.length > 0 ? (
            <ul className={styles.grid} role="list">
              {resources.map((resource) => (
                <li key={resource.id}>
                  <ResourceCard resource={resource} />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.empty}>
              {search
                ? `We couldn't find a match for "${search}".`
                : 'Nothing here yet.'}
            </p>
          )}
        </main>
      </div>
    </div>
  )
}
