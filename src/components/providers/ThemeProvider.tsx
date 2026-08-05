'use client'

import { createContext, use, useCallback, useMemo, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'apto-theme'

type ThemeContextValue = {
  /** The user's choice. `system` means "follow the OS". */
  theme: Theme
  setTheme: (theme: Theme) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Inline script that runs before first paint, so a dark-mode visitor never sees
 * a white flash. It writes the same `data-theme` attribute the provider reads
 * afterwards — keep the two in sync.
 */
export const themeInitScript = `
(function(){try{
var t=localStorage.getItem('${STORAGE_KEY}');
if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}
}catch(e){}})();
`

/**
 * `<html data-theme>` is the source of truth, not React state. The inline
 * script above sets it before React exists, so reading the DOM avoids the
 * usual "render light, then correct to dark" flash — and avoids a setState in
 * an effect just to catch up with what the page already shows.
 */
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  // Keep other tabs in step.
  window.addEventListener('storage', onChange)

  return () => {
    observer.disconnect()
    window.removeEventListener('storage', onChange)
  }
}

const getSnapshot = (): Theme => (document.documentElement.dataset.theme as Theme) ?? 'system'

// The server cannot know the stored preference; `system` matches the markup it
// renders, so hydration is stable.
const getServerSnapshot = (): Theme => 'system'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement

    // Mutating the attribute is what triggers a re-render, via the observer.
    if (next === 'system') delete root.dataset.theme
    else root.dataset.theme = next

    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Private mode or blocked storage — the theme still applies this session.
    }
  }, [])

  const toggle = useCallback(() => {
    // The site renders light unless `data-theme` says dark — the OS preference
    // is deliberately not consulted, so it must not be consulted here either.
    const isDark = document.documentElement.dataset.theme === 'dark'

    setTheme(isDark ? 'light' : 'dark')
  }, [setTheme])

  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle])

  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme(): ThemeContextValue {
  const context = use(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>.')
  return context
}
