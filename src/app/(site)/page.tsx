import styles from './page.module.scss'

/**
 * Placeholder home page. The real UI gets built on top of this scaffold —
 * see docs/ROADMAP.md.
 */
export default function HomePage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Apto</h1>
      <p className={styles.subtitle}>
        Infrastructure is in place. Admin panel lives at <code>/admin</code>.
      </p>
    </main>
  )
}
