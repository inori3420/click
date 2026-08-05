'use client'

import { useRef } from 'react'

import { EASE, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

import styles from './SiteHeader.module.scss'

/**
 * Slides the bar out of view on the way down the page and brings it back on the
 * way up, so reading is uninterrupted but navigation is never more than a flick
 * away.
 *
 * Split out of SiteHeader because that component is async — it reads the
 * resource count on the server — and this needs to run in the browser.
 *
 * Under reduced motion the bar simply stays put. Hiding navigation is a
 * functional change, not decoration, and someone who asked for less movement
 * should not have to hunt for the menu.
 */
export function HeaderReveal({ children }: { children: React.ReactNode }) {
  const header = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const el = header.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const slide = gsap.quickTo(el, 'yPercent', { duration: 0.45, ease: EASE.out })
        let hidden = false

        const trigger = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            // Stay put until the page has scrolled past the bar's own height —
            // otherwise the smallest nudge at the top of the page hides it.
            const clearOfTheTop = self.scroll() > el.offsetHeight
            const shouldHide = self.direction === 1 && clearOfTheTop

            // Only act on a change of state, or every scroll frame restarts the
            // tween and it never settles.
            if (shouldHide === hidden) return

            hidden = shouldHide
            slide(shouldHide ? -100 : 0)
          },
        })

        return () => {
          trigger.kill()
          gsap.set(el, { yPercent: 0 })
        }
      })
    },
    { scope: header },
  )

  return (
    <header ref={header} className={styles.header}>
      {children}
    </header>
  )
}
