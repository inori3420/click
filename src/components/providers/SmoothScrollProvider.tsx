'use client'

import type Lenis from 'lenis'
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
    // Resolved per frame rather than once up front. Reading the ref at effect
    // time and bailing when it is empty would silently disable scrolling for
    // good — Lenis has `autoRaf` off, so if this loop never starts, nothing
    // drives it.
    let synced: Lenis | null = null

    const update = (time: number) => {
      const lenis = lenisRef.current?.lenis
      if (!lenis) return

      if (synced !== lenis) {
        synced?.off('scroll', ScrollTrigger.update)
        // ScrollTrigger must recalculate on Lenis' event, not the native one:
        // Lenis moves the page, so the native event reports a stale position.
        lenis.on('scroll', ScrollTrigger.update)
        synced = lenis
      }

      // gsap.ticker reports seconds; Lenis expects milliseconds.
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    // Lag smoothing skips ahead after a stall, which under smooth scroll reads
    // as the page jumping. Off while Lenis owns the loop.
    gsap.ticker.lagSmoothing(0)

    // Webfonts swap in after ScrollTrigger has already measured the page, and
    // the reflow shifts every trigger below the swap. Without this, reveals
    // fire at the wrong scroll positions on a cold load.
    void document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      synced?.off('scroll', ScrollTrigger.update)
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
