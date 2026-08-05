'use client'

import { useRef } from 'react'

import { gsap, SplitText, useGSAP } from '@/lib/gsap'

import styles from './Manifesto.module.scss'

/**
 * The statement section. Words brighten as the block scrolls through the
 * viewport, which turns a paragraph nobody would read into one people finish.
 *
 * Scrubbed rather than triggered once: the effect is a reading pace, so it has
 * to follow the scroll position rather than fire and forget.
 */
export function Manifesto() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const target = scope.current?.querySelector<HTMLElement>('[data-manifesto]')
      if (!target) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText(target, { type: 'words' })

        const tween = gsap.from(split.words, {
          opacity: 0.18,
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          split.revert()
        }
      })
    },
    { scope },
  )

  return (
    <section ref={scope} className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.statement} data-manifesto>
          Most component libraries hand you a shape. Apto hands you the motion — the timing,
          the easing, the small decisions that separate a page that works from one people
          remember. Every resource is code you own, not a dependency you inherit.
        </p>
      </div>
    </section>
  )
}
