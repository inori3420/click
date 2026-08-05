import Link from 'next/link'

import { ThemeToggle } from './ThemeToggle'
import styles from './SiteHeader.module.scss'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          Apto
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <Link href="/demo" className={styles.link}>
            Vault
          </Link>
          <Link href="/plans" className={styles.link}>
            Plans
          </Link>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
