import Link from 'next/link'

import styles from './ComingSoon.module.scss'

/**
 * Placeholder for routes the navbar links to but that depend on work not built
 * yet — member auth and billing. Better than a 404, and deliberately carries no
 * invented prices or fake sign-up form.
 */
export function ComingSoon({ title, body }: { title: string; body: string }) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.body}>{body}</p>

        <Link href="/demo" className={styles.cta}>
          Browse the collection
        </Link>
      </div>
    </main>
  )
}
