import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'

import styles from './FinalCta.module.scss'

export function FinalCta() {
  return (
    <section className={styles.section}>
      <Reveal className={styles.inner} stagger={0.1}>
        <h2 className={styles.heading}>Ready to build with better motion?</h2>

        <p className={styles.body}>
          Start with the free resources. Upgrade when you want the rest.
        </p>

        <div className={styles.actions}>
          <Link href="/demo" className={styles.primary}>
            Browse the vault
          </Link>
          <Link href="/plans" className={styles.secondary}>
            See plans
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
