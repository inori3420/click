'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

const subscribe = (onChange: () => void) => {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

const getSnapshot = () => window.matchMedia(QUERY).matches

// Assume motion is fine during SSR: the server has no way to know, and
// starting from `false` matches what most visitors get.
const getServerSnapshot = () => false

/**
 * Live reduced-motion preference. Re-renders when the user changes the OS
 * setting mid-session, which a one-shot matchMedia read would miss.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
