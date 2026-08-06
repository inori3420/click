import Link from 'next/link'

import { RollingText } from '@/components/motion/RollingText'
import { Button } from '@/components/ui/Button'
import { getNavigation } from '@/lib/pages'
import { countResources } from '@/lib/resources'

import { AptoLogo } from '../AptoLogo'
import { AccountIcon } from './AccountIcon'
import { HeaderReveal } from './HeaderReveal'
import { MobileMenu } from './MobileMenu'
import styles from './SiteHeader.module.scss'

/**
 * The navbar from the design: wordmark on the left, then a grouped pill of
 * links, a round account button and the Join call to action.
 *
 * Links and the CTA come from the Header global. The badge does not — it is the
 * live published-resource count, because it is the one thing on the bar that
 * would quietly go stale if an editor had to keep it in step by hand.
 */
export async function SiteHeader() {
  const navigation = await getNavigation()
  const links = navigation.links ?? []
  const cta = navigation.cta

  const resourceCount = links.some((link) => link.showResourceCount) ? await countResources() : 0

  return (
    <HeaderReveal>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="apto — home">
          <AptoLogo className={styles.logo} />
        </Link>

        <div className={styles.actions}>
          {links.length > 0 && (
            <nav className={styles.pill} aria-label="Main">
              {links.map((link) => (
                <Link key={link.id} href={link.href} className={styles.pillLink}>
                  <RollingText>{link.label}</RollingText>
                  {link.showResourceCount && <span className={styles.badge}>{resourceCount}</span>}
                </Link>
              ))}
            </nav>
          )}

          <Link href="/login" className={styles.account} aria-label="Account">
            <AccountIcon className={styles.icon} />
          </Link>

          {cta?.label && cta.href && (
            <Button href={cta.href} size="sm">
              {cta.label}
            </Button>
          )}
        </div>

        <MobileMenu links={links} cta={cta} resourceCount={resourceCount} />
      </div>
    </HeaderReveal>
  )
}
