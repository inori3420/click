import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

import { RollingText } from '@/components/motion/RollingText'

import styles from './Button.module.scss'

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

type Shared = {
  children: React.ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

type AsLink = Shared & { href: string } & Omit<
    ComponentPropsWithoutRef<'a'>,
    'href' | 'className' | 'children'
  >

type AsButton = Shared & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<'button'>,
    'className' | 'children'
  >

/**
 * The one button. Renders a link when given `href`, a real `<button>` otherwise
 * — so a control that navigates is an anchor and a control that acts is a
 * button, without the caller having to restyle either.
 *
 * A plain string label is wrapped in <RollingText> automatically. That pairing
 * is easy to get wrong by hand: the roll needs both the `--roll` trigger on the
 * control *and* the duplicated label inside it, and the hero previously had the
 * trigger with no duplicate, so its buttons silently did not roll at all.
 *
 * Richer children (an icon beside text, a label that swaps on click) are passed
 * through untouched, since there is nothing sensible to duplicate.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: AsLink | AsButton) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ')

  const label = typeof children === 'string' ? <RollingText>{children}</RollingText> : children

  if (typeof rest.href === 'string') {
    const { href, ...linkProps } = rest as AsLink

    return (
      <Link href={href} className={classes} {...linkProps}>
        {label}
      </Link>
    )
  }

  // `href` is only ever `undefined` on this branch, and React omits undefined
  // attributes, so it does not need pulling out.
  const { type, ...buttonProps } = rest as AsButton

  // Defaults to "button": inside a form, an untyped <button> submits it, which
  // is never what a component called Button should do by accident.
  return (
    <button className={classes} type={type ?? 'button'} {...buttonProps}>
      {label}
    </button>
  )
}
