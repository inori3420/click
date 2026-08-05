'use client'

import Link from 'next/link'
import { useRef } from 'react'

import { EASE, gsap, SplitText, useGSAP } from '@/lib/gsap'

import styles from './Hero.module.scss'

/**
 * The headline animates in per line rather than per character: at display size
 * a character stagger reads as noise, while lines read as someone writing.
 *
 * SplitText is reverted on cleanup so the DOM goes back to plain text — leaving
 * the split wrappers behind would break text selection and copy.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const heading = scope.current?.querySelector<HTMLElement>('[data-hero-title]')
      if (!heading) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText(heading, {
          type: 'lines',
          linesClass: styles.line,
          // Wrap each line so the mask has something to clip against.
          mask: 'lines',
        })

        const tl = gsap.timeline({ defaults: { ease: EASE.out } })

        tl.from(split.lines, { yPercent: 115, duration: 1, stagger: 0.08 })
          .from(
            '[data-hero-reveal]',
            { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 },
            '-=0.6',
          )

        return () => {
          split.revert()
          tl.kill()
        }
      })
    },
    { scope },
  )

  return (
    <section ref={scope} className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.eyebrow} data-hero-reveal>
          Animated components · GSAP
        </p>

        <h1 className={styles.title} data-hero-title>
          Components that earn their hover.
        </h1>

        <p className={styles.subtitle} data-hero-reveal>
          A growing vault of production-ready motion. Every resource ships a React
          implementation and a framework-free Webflow port, so you can copy it into whatever
          you are actually building.
        </p>

        <div className={styles.actions} data-hero-reveal>
          <Link href="/demo" className={styles.primary}>
            Browse the vault
          </Link>
          <Link href="/plans" className={styles.secondary}>
            See plans
          </Link>
        </div>
      </div>
    </section>
  )
}
