import { Button } from '@/components/ui/Button'
import type { MessageBlock } from '@/payload-types'

import styles from './Message.module.scss'

/**
 * A heading, a paragraph and one optional link.
 *
 * It currently stands in for the routes that depend on work not built yet —
 * member auth and billing — which is why /join and /plans carry no invented
 * prices and no fake sign-up form. That is now an editorial decision made in
 * the CMS rather than a component called ComingSoon that hard-codes it.
 */
export function Message({ block }: { block: MessageBlock }) {
  const button = block.button

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{block.heading}</h1>
        <p className={styles.body}>{block.body}</p>

        {button?.label && button.href && <Button href={button.href}>{button.label}</Button>}
      </div>
    </section>
  )
}
