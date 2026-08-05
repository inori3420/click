'use client'

import { useTheme } from '@/components/providers/ThemeProvider'

import styles from './ThemeToggle.module.scss'

export function ThemeToggle() {
  const { toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      className={styles.toggle}
      // The button flips whichever theme is showing, so a static label is
      // honest in a way "Switch to dark mode" would not be at first paint.
      aria-label="Toggle colour theme"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="5" className={styles.sun} />
        <path
          d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          className={styles.rays}
        />
        <path
          d="M20 13.5A8 8 0 0 1 10.5 4a7 7 0 1 0 9.5 9.5Z"
          className={styles.moon}
        />
      </svg>
    </button>
  )
}
