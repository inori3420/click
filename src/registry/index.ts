import type { ComponentType } from 'react'

import { MagneticButton } from './demos/MagneticButton'
import { TextSwapButton } from './demos/TextSwapButton'

/**
 * The map from a resource's `react.componentKey` to a real component in this
 * repo. The CMS stores code as text for the copy-paste blocks; the *running*
 * preview is always compiled code from here, never an evaluated string.
 *
 * Adding a demo means adding a key here and setting the same key on the
 * resource in /admin. A resource whose key is missing renders nothing rather
 * than crashing — see `getDemo`.
 */
/**
 * The stage always renders a demo with its default props, so every demo must
 * be usable with none. `Record<string, never>` states that contract: a demo may
 * declare optional props, but never a required one.
 */
export type DemoComponent = ComponentType<Record<string, never>>

export const demoRegistry = {
  'magnetic-button': MagneticButton,
  'text-swap-button': TextSwapButton,
} satisfies Record<string, DemoComponent>

export type DemoKey = keyof typeof demoRegistry

export const isDemoKey = (key: string | null | undefined): key is DemoKey =>
  typeof key === 'string' && key in demoRegistry

// The return type is widened deliberately: callers render the component, they
// never need to know which of the two concrete types came back.
export const getDemo = (key: string | null | undefined): DemoComponent | null =>
  isDemoKey(key) ? demoRegistry[key] : null
