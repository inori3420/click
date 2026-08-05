import Link from 'next/link'

import { ThemeToggle } from './ThemeToggle'
import styles from './SiteFooter.module.scss'

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Collection', href: '/demo' },
      { label: 'Plan', href: '/plans' },
      { label: 'Join', href: '/join' },
    ],
  },
  {
    heading: 'Categories',
    links: [{ label: 'Buttons', href: '/demo?category=buttons' }],
  },
] as const

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>Apto</p>
          <p className={styles.tagline}>Animated components, built with GSAP.</p>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.heading} className={styles.column}>
              <p className={styles.columnHeading}>{column.heading}</p>
              <ul role="list" className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} apto</p>
        {/* The navbar design has no room for this, so the control lives here. */}
        <ThemeToggle />
      </div>
    </footer>
  )
}
