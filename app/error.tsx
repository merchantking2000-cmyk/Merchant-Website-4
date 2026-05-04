'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to your error reporting service here
    console.error(error)
  }, [error])

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
        textAlign: 'center',
        background: 'var(--bg)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-narrow)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <span className="wordmark" style={{ fontSize: 22, color: 'var(--fg-faint)' }}>Merchant</span>
        <h1
          className="h-display-2"
          style={{ margin: 0, color: 'var(--paper)' }}
        >
          Something went wrong.
        </h1>
        <p style={{ color: 'var(--fg-muted)', fontSize: 15, margin: 0, maxWidth: '38ch' }}>
          An error occurred loading this page. Try again, or head back home.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={reset}
            className="btn btn-primary"
          >
            Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Go home
          </Link>
        </div>
        {error.digest && (
          <p style={{ fontSize: 11, color: 'var(--fg-faint)', letterSpacing: '0.06em', margin: 0 }}>
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </div>
  )
}
