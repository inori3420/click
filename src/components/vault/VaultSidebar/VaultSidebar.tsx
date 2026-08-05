import Link from 'next/link'

import type { Category } from '@/payload-types'

import styles from './VaultSidebar.module.scss'

type VaultSidebarProps = {
  categories: Category[]
  activeSlug?: string
}

export function VaultSidebar({ categories, activeSlug }: VaultSidebarProps) {
  return (
    <nav className={styles.sidebar} aria-label="Categories">
      <p className={styles.heading}>Categories</p>

      <ul className={styles.list} role="list">
        <li>
          <Link
            href="/demo"
            className={styles.item}
            data-active={activeSlug ? undefined : 'true'}
            aria-current={activeSlug ? undefined : 'page'}
          >
            All
          </Link>
        </li>

        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/demo?category=${category.slug}`}
              className={styles.item}
              data-active={activeSlug === category.slug ? 'true' : undefined}
              aria-current={activeSlug === category.slug ? 'page' : undefined}
            >
              {category.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
