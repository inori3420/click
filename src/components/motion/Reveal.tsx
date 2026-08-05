'use client'

import { useRef } from 'react'

import { EASE, gsap, useGSAP } from '@/lib/gsap'

type RevealProps = {
  children: React.ReactNode
  /** Seconds between each child's entrance. 0 animates the block as one. */
  stagger?: number
  /** Extra delay before the first child moves. */
  delay?: number
  as?: 'div' | 'section' | 'ul' | 'header'
  className?: string
}

/**
 * Fades and lifts its children as they scroll into view.
 *
 * Two decisions worth knowing:
 *   - The initial hidden state is set by GSAP, not CSS. If it were CSS, a
 *     visitor with JS disabled — or one who hits a hydration error — would be
 *     left with permanently invisible content.
 *   - Under reduced motion the tween never runs, so children keep their natural
 *     appearance rather than being faded in quickly.
 */
export function Reveal({
  children,
  stagger = 0.08,
  delay = 0,
  as: Tag = 'div',
  className,
}: RevealProps) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const targets = stagger > 0 ? scope.current?.children : scope.current
      if (!targets) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(targets, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          delay,
          ease: EASE.out,
          stagger,
          scrollTrigger: {
            trigger: scope.current,
            // Fire a little before the block reaches the fold, so the motion
            // finishes about when the reader's eye arrives.
            start: 'top 85%',
            once: true,
          },
        })
      })
    },
    { scope, dependencies: [stagger, delay] },
  )

  return (
    <Tag ref={scope as React.Ref<never>} className={className}>
      {children}
    </Tag>
  )
}
