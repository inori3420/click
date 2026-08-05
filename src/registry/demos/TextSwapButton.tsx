'use client'

import { useRef } from 'react'

import { EASE, gsap, useGSAP } from '@/lib/gsap'

import styles from './TextSwapButton.module.scss'

type TextSwapButtonProps = {
  children?: string
}

/**
 * On hover the label rolls up and an identical copy rolls in from below, while
 * a fill wipes across from the left. The duplicate label is aria-hidden — a
 * screen reader should hear the text once, not twice.
 *
 * The stagger is what makes it read as one motion rather than two: letters
 * leave and arrive in sequence, so the eye follows a direction.
 */
export function TextSwapButton({ children = 'View resource' }: TextSwapButtonProps) {
  const root = useRef<HTMLButtonElement>(null)

  useGSAP(
    () => {
      const el = root.current
      if (!el) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const outgoing = el.querySelectorAll<HTMLElement>('[data-swap="out"] span')
        const incoming = el.querySelectorAll<HTMLElement>('[data-swap="in"] span')
        const fill = el.querySelector<HTMLElement>('[data-swap="fill"]')

        const tl = gsap
          .timeline({ paused: true, defaults: { ease: EASE.out, duration: 0.45 } })
          .to(outgoing, { yPercent: -110, stagger: 0.015 }, 0)
          .fromTo(incoming, { yPercent: 110 }, { yPercent: 0, stagger: 0.015 }, 0)
          .fromTo(fill, { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, 0)

        const play = () => tl.play()
        const reverse = () => tl.reverse()

        // Pointer for mice, focus for keyboards — the animation is the only
        // affordance saying the control is active, so both must trigger it.
        el.addEventListener('pointerenter', play)
        el.addEventListener('pointerleave', reverse)
        el.addEventListener('focus', play)
        el.addEventListener('blur', reverse)

        return () => {
          el.removeEventListener('pointerenter', play)
          el.removeEventListener('pointerleave', reverse)
          el.removeEventListener('focus', play)
          el.removeEventListener('blur', reverse)
          tl.kill()
        }
      })
    },
    { scope: root, dependencies: [children] },
  )

  const letters = [...children]

  return (
    <button ref={root} className={styles.button} type="button">
      <span className={styles.fill} data-swap="fill" aria-hidden="true" />

      <span className={styles.labels}>
        <span className={styles.line} data-swap="out">
          {letters.map((char, i) => (
            <span key={`out-${i}`}>{char === ' ' ? ' ' : char}</span>
          ))}
        </span>

        <span className={styles.line} data-swap="in" aria-hidden="true">
          {letters.map((char, i) => (
            <span key={`in-${i}`}>{char === ' ' ? ' ' : char}</span>
          ))}
        </span>
      </span>
    </button>
  )
}
