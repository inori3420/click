'use client'

import { createElement } from 'react'

import { getDemo } from '@/registry'

import styles from './DemoStage.module.scss'

type DemoStageProps = {
  componentKey?: string | null
  /** `card` is the compact stage used in the grid; `full` is the detail page. */
  size?: 'card' | 'full'
}

/**
 * Renders a registered demo on a neutral stage. Unknown keys render an empty
 * stage rather than throwing — a resource can be drafted in the CMS before its
 * component exists, and that should not take the grid down.
 */
export function DemoStage({ componentKey, size = 'card' }: DemoStageProps) {
  const demo = getDemo(componentKey)

  return (
    <div className={`${styles.stage} ${size === 'full' ? styles.full : ''}`}>
      {/*
        `createElement` rather than JSX: the lookup returns a module-level
        constant, so its identity is stable across renders, but a capitalised
        local read as JSX trips the "component created during render" lint.
      */}
      {demo ? createElement(demo) : <span className={styles.empty}>Preview coming soon</span>}
    </div>
  )
}
