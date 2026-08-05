'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'

import styles from './VaultSearch.module.scss'

/**
 * Search box that writes to the `q` query param. The URL is the state, so a
 * filtered view is shareable and the back button behaves.
 *
 * Typing is debounced and dispatched inside a transition, which keeps the
 * previous results on screen (rather than flashing a fallback) while the server
 * re-queries.
 */
export function VaultSearch() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const input = useRef<HTMLInputElement>(null)

  const [value, setValue] = useState(searchParams.get('q') ?? '')

  useEffect(() => {
    const current = searchParams.get('q') ?? ''
    if (value === current) return

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams)
      if (value) params.set('q', value)
      else params.delete('q')

      startTransition(() => {
        router.replace(`/demo?${params.toString()}`, { scroll: false })
      })
    }, 250)

    return () => clearTimeout(timeout)
  }, [value, searchParams, router])

  // Cmd/Ctrl+K to focus, matching the shortcut hinted in the field.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      input.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={styles.wrap} data-pending={isPending ? 'true' : undefined}>
      <label htmlFor="vault-search" className={styles.label}>
        Search resources
      </label>

      <input
        id="vault-search"
        ref={input}
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search…"
        className={styles.input}
        autoComplete="off"
      />

      <kbd className={styles.kbd} aria-hidden="true">
        K
      </kbd>
    </div>
  )
}
