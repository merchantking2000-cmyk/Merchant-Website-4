'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ background: '#050403', color: '#F2EAD6', fontFamily: 'system-ui, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', margin: 0, padding: 24, textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, letterSpacing: '0.08em' }}>MERCHANT</div>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', margin: '0 0 16px', letterSpacing: '-0.02em' }}>Something went wrong.</h1>
          <p style={{ color: 'rgba(242,234,214,0.6)', marginBottom: 24, maxWidth: '36ch', margin: '0 auto 24px' }}>A critical error occurred. Please try refreshing the page.</p>
          <button
            onClick={reset}
            style={{ padding: '12px 24px', background: '#D4A24C', color: '#050403', border: 'none', borderRadius: 100, fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
