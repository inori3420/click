import Link from 'next/link'

import { RollingText } from '@/components/motion/RollingText'
import { Button } from '@/components/ui/Button'
import { countResources } from '@/lib/resources'

import { AptoLogo } from '../AptoLogo'
import { HeaderReveal } from './HeaderReveal'
import styles from './SiteHeader.module.scss'

/**
 * The navbar from the design: wordmark on the left, then a grouped pill of
 * links, a round account button and the Join call to action.
 *
 * The badge is the live published-resource count rather than a hard-coded
 * number — it is the one thing on the bar that would quietly go stale.
 */
export async function SiteHeader() {
  const resourceCount = await countResources()

  return (
    <HeaderReveal>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="apto — home">
          <AptoLogo className={styles.logo} />
        </Link>

        <div className={styles.actions}>
          <nav className={styles.pill} aria-label="Main">
            <Link href="/demo" className={styles.pillLink}>
              <RollingText>Collection</RollingText>
              <span className={styles.badge}>{resourceCount}</span>
            </Link>

            <Link href="/plans" className={styles.pillLink}>
              <RollingText>Plan</RollingText>
            </Link>
          </nav>

          <Link href="/login" className={styles.account} aria-label="Account">
            <AccountIcon />
          </Link>

          <Button href="/join" size="sm">
            Join
          </Button>
        </div>
      </div>
    </HeaderReveal>
  )
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={styles.icon}>
      <circle cx="12" cy="12" r="9.25" />
      <circle cx="12" cy="9.75" r="3" />
      <path d="M5.9 19.4a6.6 6.6 0 0 1 12.2 0" />
    </svg>
  )
}
