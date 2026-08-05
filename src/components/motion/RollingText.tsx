import styles from './RollingText.module.scss'

/**
 * Label that rolls up and is replaced by an identical copy from below.
 *
 * Driven by CSS, not GSAP: there is no stagger and no timeline to coordinate,
 * so a transform transition does the whole job without shipping JavaScript or
 * waiting for hydration.
 *
 * The trigger is the `--roll` custom property, set by whichever ancestor owns
 * the hover area via the `roll-trigger` mixin — the hover target should be the
 * whole link, padding included, not just the glyphs. A custom property is what
 * lets that cross the file boundary: CSS Modules hashes these class names, so
 * the parent's stylesheet cannot name them.
 *
 * The duplicate is aria-hidden so the label is announced once.
 */
export function RollingText({ children }: { children: string }) {
  return (
    <span className={styles.roll}>
      <span className={styles.line}>{children}</span>
      <span className={styles.line} aria-hidden="true">
        {children}
      </span>
    </span>
  )
}
