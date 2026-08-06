/**
 * Shared by the desktop bar and the mobile menu, which is the whole reason it
 * is a file rather than a local function in one of them.
 */
export function AccountIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.25" />
      <circle cx="12" cy="9.75" r="3" />
      <path d="M5.9 19.4a6.6 6.6 0 0 1 12.2 0" />
    </svg>
  )
}
