'use client'

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'merchant_cookie_consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only show if no prior consent decision
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      // Small delay so it doesn't flash immediately on load
      const timer = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  return (
    <div
      className={`cookie-banner ${visible ? 'is-visible' : ''}`}
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="cookie-banner-inner">
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--fg-muted)', maxWidth: '64ch', lineHeight: 1.55 }}>
          One first-party cookie records your choice. Embedded streaming players
          (Spotify, YouTube, Apple Music) and Bandsintown set their own cookies only when
          you interact. No advertising cookies, no data sold.{' '}
          <a href="/cookies" style={{ color: 'var(--accent)' }}>
            Cookies policy
          </a>{' '}·{' '}
          <a href="/privacy" style={{ color: 'var(--accent)' }}>
            Privacy
          </a>
        </p>
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button
            onClick={decline}
            style={{
              padding: '9px 18px',
              fontSize: '12px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              border: '1px solid var(--rule-strong)',
              borderRadius: '100px',
              color: 'var(--fg-faint)',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            Decline
          </button>
          <button
            onClick={accept}
            style={{
              padding: '9px 20px',
              fontSize: '12px',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              background: 'var(--accent)',
              color: 'var(--ink)',
              border: 'none',
              borderRadius: '100px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
