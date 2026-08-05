import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { Flip } from 'gsap/Flip'
import { Observer } from 'gsap/Observer'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// Every plugin here is free as of GSAP 3.13. Register once, in one place —
// registering twice is harmless but scattering the calls makes it impossible
// to tell what the app actually depends on.
//
// Guarded on `window` because plugins touch the DOM at registration time and
// this module is reachable from server-rendered module graphs.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, Observer, SplitText, Draggable, Flip)
}

/**
 * Shared motion vocabulary. These mirror the `$ease` map and `--duration-*`
 * custom properties in src/styles — when one side changes, change the other,
 * otherwise a CSS transition and a GSAP tween on the same element drift apart.
 */
export const EASE = {
  out: 'power4.out',
  inOut: 'power2.inOut',
  spring: 'back.out(1.7)',
} as const

export const DURATION = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
} as const

/**
 * True when the user has asked for reduced motion. Prefer gsap.matchMedia()
 * for anything that needs to respond to the setting changing mid-session.
 */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { Draggable, Flip, gsap, Observer, ScrollToPlugin, ScrollTrigger, SplitText, useGSAP }
