import { Button } from '@/components/ui/Button'

import styles from './LockedNotice.module.scss'

/**
 * Shown wherever code would be, when the server withheld it. This component
 * never receives the code in the first place — the gate strips it upstream.
 */
export function LockedNotice() {
  return (
    <div className={styles.notice}>
      <p className={styles.title}>This resource is part of Apto Pro</p>
      <p className={styles.copy}>
        Subscribe to unlock the code for this and every other Pro resource in the vault.
      </p>

      <Button href="/plans">See plans</Button>
    </div>
  )
}
