'use client'

import { useState } from 'react'

import styles from './CodeBlock.module.scss'

type CodeBlockProps = {
  code?: string | null
  language?: string | null
}

/**
 * Unhighlighted on purpose for now — syntax highlighting means shipping a
 * tokeniser to the browser, and the copy button is what the page is actually
 * for. Revisit with a server-side highlighter (Shiki) once the design settles.
 */
export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  if (!code) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard can be blocked by permissions; the code is still selectable.
    }
  }

  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span className={styles.language}>{language}</span>

        <button type="button" onClick={copy} className={styles.copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <pre className={styles.pre}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
