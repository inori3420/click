import { Button } from '@/components/ui/Button'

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

        <Button href="/demo">Browse the collection</Button>
      </div>
    </main>
  )
}
