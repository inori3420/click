import type { Metadata } from 'next'
import Link from 'next/link'

import styles from './page.module.scss'

export const metadata: Metadata = {
  title: 'Plans',
  description: 'Membership options for the Apto vault.',
}

/**
 * Placeholder. Deliberately carries no prices or tier names — those are a
 * business decision, and inventing plausible-looking numbers here would mean
 * they eventually ship as if they were real.
 *
 * When pricing is decided this becomes the Stripe checkout entry point; the
 * `members` collection already models plan and subscription status.
 */
export default function PlansPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Plans</h1>
        <p className={styles.body}>
          Membership is not open yet. Free resources are available in the vault today, and
          Pro resources unlock when subscriptions launch.
        </p>

        <Link href="/demo" className={styles.cta}>
          Browse the vault
        </Link>
      </div>
    </main>
  )
}
