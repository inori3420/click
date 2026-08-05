'use client'

import { ReactLenis, type LenisRef } from 'lenis/react'
import { useEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Wraps the site in Lenis and hands the animation loop to GSAP.
 *
 * Two things have to be true or scroll-driven animation desyncs from the page:
 *   1. One RAF loop, not two. Lenis' own loop is disabled (`autoRaf: false`)
 *      and gsap.ticker drives it instead, so tweens and scroll advance in the
 *      same frame.
 *   2. ScrollTrigger recalculates on Lenis' scroll event, not the native one —
 *      Lenis translates the page, so the native event fires at the wrong time.
 *
 * Lenis stays mounted for reduced-motion users, with interpolation switched
 * off. Unmounting it instead would tear down ScrollTrigger's scroll source
 * mid-session when the OS setting changes.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const lenis = lenisRef.current?.lenis
    if (!lenis) return

    const update = (time: number) => {
      // gsap.ticker reports seconds; Lenis expects milliseconds.
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    // Lag smoothing skips frames to "catch up" after a stall, which makes
    // scroll position jump. Off while Lenis owns the loop.
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(update)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        duration: 1.2,
        // expo.out — the same curve as --ease-out in src/styles/_root.scss.
        easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
        smoothWheel: !reducedMotion,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  )
}
