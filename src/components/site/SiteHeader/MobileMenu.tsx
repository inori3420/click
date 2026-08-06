'use client'

import Link from 'next/link'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

import { Button } from '@/components/ui/Button'
import { EASE, gsap, useGSAP } from '@/lib/gsap'
import type { Navigation } from '@/payload-types'

import { AccountIcon } from './AccountIcon'
import styles from './MobileMenu.module.scss'

type MobileMenuProps = {
  links: NonNullable<Navigation['links']>
  cta: Navigation['cta']
  resourceCount: number
}

/**
 * The header below `md`: everything but the wordmark collapses into one round
 * button, and the links drop out of a panel that swings in from that button's
 * corner.
 *
 * The panel hangs off the toggle rather than the header, so it lines up with
 * the button it came from at any header height.
 *
 * The backdrop is the exception and has to be a portal. `HeaderReveal`
 * translates the bar on scroll, and a transformed ancestor becomes the
 * containing block for `position: fixed` descendants — a scrim rendered in
 * place would be exactly the size of the header rather than the viewport.
 */
/**
 * False while rendering on the server, true in the browser — without writing
 * state from an effect, which would render once with the portal missing and
 * then immediately again with it.
 */
const useIsClient = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

export function MobileMenu({ links, cta, resourceCount }: MobileMenuProps) {
  const [open, setOpen] = useState(false)

  const panel = useRef<HTMLDivElement>(null)
  const scrim = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const scope = useRef<HTMLDivElement>(null)

  const isClient = useIsClient()
  const lenis = useLenis()

  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  // Lenis translates the page rather than scrolling it, so `overflow: hidden`
  // on the body does nothing here — the instance itself has to be paused.
  useEffect(() => {
    if (!lenis) return

    if (open) lenis.stop()
    else lenis.start()

    return () => lenis.start()
  }, [open, lenis])

  useGSAP(
    () => {
      const panelEl = panel.current
      const scrimEl = scrim.current
      if (!panelEl || !scrimEl) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { motion } = context.conditions as { motion: boolean }

          gsap.killTweensOf([panelEl, scrimEl])

          if (!motion) {
            // A panel that swings and scales is decoration on top of a plain
            // show/hide. Under `reduce` only the fade survives.
            gsap.set(panelEl, { rotate: 0, scale: 1, x: 0, y: 0 })
            gsap.to([panelEl, scrimEl], { autoAlpha: open ? 1 : 0, duration: 0.12 })
            return
          }

          gsap.to(scrimEl, { autoAlpha: open ? 1 : 0, duration: 0.3 })

          // In from the right, not down from the top: the panel travels
          // sideways and only the rotation is left to suggest the hinge at the
          // toggle's corner. `y` stays at 0 in both directions — a vertical
          // component is what made it read as dropping.
          if (open) {
            gsap.fromTo(
              panelEl,
              { autoAlpha: 0, rotate: 10, scale: 0.94, x: 64, y: 0 },
              {
                autoAlpha: 1,
                rotate: 0,
                scale: 1,
                x: 0,
                y: 0,
                duration: 0.55,
                ease: EASE.out,
              },
            )
          } else {
            gsap.to(panelEl, {
              autoAlpha: 0,
              rotate: 8,
              scale: 0.96,
              x: 48,
              y: 0,
              duration: 0.3,
              ease: EASE.inOut,
            })
          }
        },
      )
    },
    { scope, dependencies: [open] },
  )

  return (
    <div className={styles.menu} ref={scope}>
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div
        id="mobile-menu"
        ref={panel}
        className={styles.panel}
        // Hidden from the tab order and from screen readers while closed. GSAP
        // owns visibility, so without this the links stay reachable by keyboard
        // through a panel nobody can see.
        inert={!open}
      >
        <nav aria-label="Main">
          <ul className={styles.list} role="list">
            {links.map((link) => (
              <li key={link.id}>
                <Link href={link.href} className={styles.link} onClick={close}>
                  {link.label}
                  {link.showResourceCount && <span className={styles.badge}>{resourceCount}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/login" className={styles.account} aria-label="Account" onClick={close}>
            <AccountIcon className={styles.icon} />
          </Link>

          {cta?.label && cta.href && (
            <Button href={cta.href} className={styles.join} onClick={close}>
              {cta.label}
            </Button>
          )}
        </div>
      </div>

      {isClient &&
        createPortal(
          <div ref={scrim} className={styles.scrim} onClick={close} aria-hidden="true" />,
          document.body,
        )}
    </div>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={styles.bars}>
      <path d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={styles.bars}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
