'use client'

import { Children, useRef } from 'react'

import { gsap, useGSAP } from '@/lib/gsap'

import styles from './Marquee.module.scss'

type MarqueeProps = {
  children: React.ReactNode
  /** Seconds for one full pass of the track. Larger is slower. */
  duration?: number
  /** Travel right instead of left. */
  reverse?: boolean
}

/**
 * Seamless horizontal marquee.
 *
 * The track is duplicated once and animated by exactly -50%, so the instant the
 * first copy leaves, the second is pixel-aligned where it started — no gap, no
 * jump, and no measuring of element widths.
 *
 * The duplicate is aria-hidden: the same items twice would make a screen reader
 * read every card name twice.
 */
export function Marquee({ children, duration = 60, reverse = false }: MarqueeProps) {
  const scope = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)

  useGSAP(
    () => {
      const track = scope.current?.querySelector<HTMLElement>('[data-marquee-track]')
      if (!track) return

      const mm = gsap.matchMedia()

      // Continuous motion with no way to pause is exactly what reduced motion
      // asks us to drop. Under `reduce` the row simply sits still.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(track, { xPercent: reverse ? -50 : 0 })

        const tween = gsap.to(track, {
          xPercent: reverse ? 0 : -50,
          duration,
          ease: 'none',
          repeat: -1,
        })

        return () => tween.kill()
      })
    },
    { scope, dependencies: [duration, reverse] },
  )

  return (
    <div ref={scope} className={styles.marquee}>
      <div className={styles.track} data-marquee-track>
        <div className={styles.group}>{items}</div>
        <div className={styles.group} aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  )
}
