'use client'

import { useRef } from 'react'

import { DURATION, EASE, gsap, useGSAP } from '@/lib/gsap'

import styles from './MagneticButton.module.scss'

type MagneticButtonProps = {
  children?: React.ReactNode
  /** How far the button may drift from centre, in pixels. */
  strength?: number
}

/**
 * A button that leans toward the cursor while it is nearby and springs back on
 * leave. The label trails the button at a lower strength, which is what sells
 * the depth — a single rigid translate reads as a slide, not a pull.
 */
export function MagneticButton({ children = 'Hover me', strength = 18 }: MagneticButtonProps) {
  const root = useRef<HTMLButtonElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = root.current
      const labelEl = label.current
      if (!el || !labelEl) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
        // quickTo keeps a single interpolating tween per property instead of
        // spawning a new tween on every mousemove.
        const moveX = gsap.quickTo(el, 'x', { duration: DURATION.base, ease: EASE.out })
        const moveY = gsap.quickTo(el, 'y', { duration: DURATION.base, ease: EASE.out })
        const labelX = gsap.quickTo(labelEl, 'x', { duration: DURATION.slow, ease: EASE.out })
        const labelY = gsap.quickTo(labelEl, 'y', { duration: DURATION.slow, ease: EASE.out })

        const onMove = (event: PointerEvent) => {
          const bounds = el.getBoundingClientRect()
          // -0.5..0.5 relative to the button's centre.
          const relX = (event.clientX - bounds.left) / bounds.width - 0.5
          const relY = (event.clientY - bounds.top) / bounds.height - 0.5

          moveX(relX * strength * 2)
          moveY(relY * strength * 2)
          labelX(relX * strength)
          labelY(relY * strength)
        }

        const onLeave = () => {
          moveX(0)
          moveY(0)
          labelX(0)
          labelY(0)
        }

        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)

        return () => {
          el.removeEventListener('pointermove', onMove)
          el.removeEventListener('pointerleave', onLeave)
        }
      })
    },
    { scope: root, dependencies: [strength] },
  )

  return (
    <button ref={root} className={styles.button} type="button">
      <span ref={label} className={styles.label}>
        {children}
      </span>
    </button>
  )
}
