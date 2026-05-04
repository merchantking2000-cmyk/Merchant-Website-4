'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useCallback } from 'react'
import { NAV_LINKS, SOCIAL } from '@/data/site'

// Seven platform icons surfaced in the mobile nav drawer.
// Order: Facebook, Instagram, TikTok, YouTube, Apple Music, Spotify, SoundCloud.
const TOPBAR_SOCIALS: { key: keyof typeof SOCIAL; label: string; svg: React.ReactNode }[] = [
  {
    key: 'facebook',
    label: 'Facebook',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h2.7l.4-3.1H13V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6a23.3 23.3 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7v3.1h2.6V22z" /></svg>,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>,
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 8.5a6.5 6.5 0 0 1-3.8-1.2v7.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.5a3.1 3.1 0 1 0 2.2 3v-12h2.5a4 4 0 0 0 3.8 3.5z" /></svg>,
  },
  {
    key: 'youtube',
    label: 'YouTube',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 7.5a3 3 0 0 0-2.1-2.1C18.6 5 12 5 12 5s-6.6 0-8.4.4A3 3 0 0 0 1.5 7.5C1.1 9.3 1.1 12 1.1 12s0 2.7.4 4.5a3 3 0 0 0 2.1 2.1C5.4 19 12 19 12 19s6.6 0 8.4-.4a3 3 0 0 0 2.1-2.1c.4-1.8.4-4.5.4-4.5s0-2.7-.4-4.5zM10 15.5v-7l5.5 3.5z" /></svg>,
  },
  {
    key: 'apple',
    label: 'Apple Music',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.94-3.08.45-1.09-.5-2.08-.5-3.21 0-1.42.62-2.16.44-3.06-.34C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>,
  },
  {
    key: 'spotify',
    label: 'Spotify',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.44c-.19.3-.6.39-.89.2-2.44-1.49-5.52-1.83-9.14-1-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.96-.9 7.36-.52 10.11 1.14.29.18.39.59.21.89zm1.23-2.73c-.23.38-.73.49-1.11.26-2.8-1.72-7.06-2.22-10.37-1.21-.41.12-.85-.11-.97-.52-.12-.41.11-.85.52-.97 3.78-1.15 8.48-.59 11.67 1.38.38.23.49.73.26 1.06zm.1-2.84c-3.36-2-8.9-2.18-12.1-1.21-.51.15-1.05-.14-1.2-.65-.15-.51.14-1.05.65-1.2 3.68-1.12 9.8-.9 13.67 1.4.46.27.61.86.34 1.32-.27.46-.86.6-1.36.34z" /></svg>,
  },
  {
    key: 'soundcloud',
    label: 'SoundCloud',
    svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.18 14.5c.05.05.1.05.13 0 .03-.02.05-.07.05-.13l-.18-2.13.18-2.18c0-.05-.02-.1-.05-.13-.03-.02-.08-.02-.13 0-.03.05-.05.08-.05.13L1 12.24l.18 2.13c0 .05.02.1.05.13zm.95.83c.06 0 .1-.05.1-.13l.23-2.96-.23-3.04c0-.05-.04-.1-.1-.1-.07 0-.1.05-.13.1L1.79 12.24l.21 2.96c.03.08.06.13.13.13zm1.04.18c.07 0 .13-.05.13-.13l.21-3.14-.21-3.24c0-.08-.06-.13-.13-.13-.08 0-.13.05-.13.13l-.18 3.24.18 3.14c0 .08.05.13.13.13zm1.06.05c.08 0 .15-.05.15-.15l.21-3.17-.21-3.32c0-.1-.07-.15-.15-.15-.1 0-.15.05-.15.15L4.05 12.24l.18 3.17c0 .1.05.15.15.15zm1.09 0c.1 0 .18-.08.18-.18l.18-3.14-.18-3.45c0-.1-.08-.18-.18-.18-.1 0-.18.08-.18.18l-.15 3.45.15 3.14c0 .1.08.18.18.18zm1.06-.03c.13 0 .2-.08.21-.21l.18-3.09-.18-3.5c-.01-.13-.08-.21-.21-.21s-.2.08-.21.21l-.15 3.5.15 3.09c.01.13.08.21.21.21zm1.09.03c.13 0 .23-.1.23-.23l.15-3.14-.15-3.45c0-.13-.1-.23-.23-.23-.13 0-.23.1-.23.23l-.13 3.45.13 3.14c0 .13.1.23.23.23zm1.11.05c.15 0 .26-.1.26-.26l.13-3.19-.13-3.4c0-.15-.11-.26-.26-.26-.15 0-.26.11-.26.26l-.1 3.4.1 3.19c0 .15.11.26.26.26zm1.16.03c.18 0 .29-.13.29-.29l.1-3.22-.1-3.4c0-.18-.11-.29-.29-.29-.18 0-.29.11-.29.29L9.59 12.27l.08 3.22c0 .18.11.29.29.29zm1.27.03c.18 0 .31-.13.31-.31V8.39c0-.18-.13-.31-.31-.31-.18 0-.31.13-.31.31l-.05 3.85.05 3.51c0 .18.13.31.31.31zm1.39.03c.21 0 .34-.13.34-.34V7.74c0-.21-.13-.34-.34-.34-.21 0-.34.13-.34.34v8.45c0 .21.13.34.34.34zm1.5 0c.23 0 .36-.13.36-.36V7.74c0-.23-.13-.36-.36-.36-.23 0-.36.13-.36.36v8.42c0 .23.13.36.36.36zm1.55-.03c.26 0 .39-.15.39-.39V7.65c0-.26-.13-.39-.39-.39-.26 0-.39.13-.39.39v8.45c0 .23.13.39.39.39zm1.61.03c.26 0 .42-.15.42-.42V7.41c0-.26-.16-.42-.42-.42s-.42.16-.42.42v8.78c0 .26.16.42.42.42zm6.84.06c1.28 0 2.32-1.04 2.32-2.32 0-1.27-1.04-2.31-2.32-2.31-.31 0-.6.06-.86.16-.18-2.04-1.89-3.65-3.97-3.65-.5 0-1 .1-1.45.27-.18.07-.21.13-.21.27v8.81c0 .15.1.26.26.27.05 0 8.23.01 8.23.01z"/></svg>,
  },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const close = useCallback(() => {
    setOpen(false)
    document.body.style.overflow = ''
  }, [])

  const toggle = () => {
    if (open) {
      close()
    } else {
      setOpen(true)
      document.body.style.overflow = 'hidden'
    }
  }

  // Close on route change
  useEffect(() => {
    close()
  }, [pathname, close])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [close])

  return (
    <>
      <header className="topbar" role="banner">
        <Link href="/" className="topbar-logo" aria-label="Merchant — home">
          <span className="wordmark topbar-wordmark">Merchant</span>
        </Link>

        <nav className="topbar-nav" aria-label="Primary navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`topbar-link ${pathname === href ? 'topbar-link-active' : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link href="/signup" className="topbar-signup">
            Sign Up
          </Link>
        </nav>

        <button
          className="topbar-hamburger"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={toggle}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Mobile nav overlay */}
      {open && (
        <div
          className="mobile-overlay"
          aria-hidden="true"
          onClick={close}
        />
      )}

      {/* Mobile nav sheet */}
      <nav
        id="mobile-nav"
        className={`mobile-nav ${open ? 'mobile-nav-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-nav-inner">
          <button
            className="mobile-nav-close"
            aria-label="Close navigation"
            onClick={close}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              width={20}
              height={20}
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <ul className="mobile-nav-list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`mobile-nav-link ${pathname === href ? 'mobile-nav-link-active' : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/signup" className="mobile-nav-link mobile-nav-signup">
                Sign Up
              </Link>
            </li>
          </ul>

          <div className="mobile-nav-footer">
            <span className="mobile-nav-socials-label">Listen & follow</span>
            <div className="mobile-nav-socials" aria-label="Social and streaming platforms">
              {TOPBAR_SOCIALS.map(({ key, label, svg }) => (
                <a
                  key={key}
                  href={SOCIAL[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Merchant on ${label}`}
                  className="mobile-nav-social"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        /* ── TOPBAR ── */
        .topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 30;
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 0 var(--gutter);
          height: 64px;
          background: rgba(5, 4, 3, 0.92);
          backdrop-filter: blur(20px) saturate(1.4);
          -webkit-backdrop-filter: blur(20px) saturate(1.4);
          border-bottom: 1px solid var(--rule);
        }

        .topbar-logo { flex-shrink: 0; }

        .topbar-wordmark {
          font-size: 22px;
          color: var(--paper);
          letter-spacing: 0.01em;
        }

        .topbar-nav {
          display: none;
          align-items: center;
          gap: 28px;
          margin-left: auto;
        }
        @media (min-width: 900px) {
          .topbar-nav { display: flex; }
        }

        .topbar-link {
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--fg-muted);
          transition: color 0.2s;
        }
        .topbar-link:hover,
        .topbar-link-active {
          color: var(--fg);
        }

        .topbar-signup {
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent);
          border: 1px solid var(--accent);
          padding: 8px 16px;
          border-radius: 100px;
          transition: all 0.2s;
        }
        .topbar-signup:hover {
          background: var(--accent);
          color: var(--ink);
        }

        .topbar-hamburger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--fg);
          border-radius: 8px;
          transition: background 0.15s;
          margin-left: auto;
        }
        .topbar-hamburger:hover { background: var(--bg-raised); }
        .topbar-hamburger svg { width: 22px; height: 22px; }
        @media (min-width: 900px) {
          .topbar-hamburger { display: none; }
        }

        /* ── MOBILE OVERLAY ── */
        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 39;
          background: rgba(5, 4, 3, 0.7);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        /* ── MOBILE NAV SHEET ── */
        .mobile-nav {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 40;
          width: min(360px, 100vw);
          background: var(--ink-raised);
          border-left: 1px solid var(--rule-strong);
          transform: translateX(100%);
          transition: transform 0.3s var(--ease-out);
          overflow-y: auto;
        }
        .mobile-nav-open {
          transform: translateX(0);
        }

        .mobile-nav-inner {
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 24px;
        }

        .mobile-nav-close {
          align-self: flex-end;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          color: var(--fg-muted);
          transition: color 0.2s, background 0.2s;
          margin-bottom: 32px;
        }
        .mobile-nav-close:hover {
          color: var(--fg);
          background: rgba(255, 255, 255, 0.05);
        }

        .mobile-nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .mobile-nav-link {
          display: block;
          padding: 14px 16px;
          font-size: 15px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--fg-muted);
          border-radius: 10px;
          transition: all 0.15s;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link-active {
          color: var(--fg);
          background: rgba(242, 234, 214, 0.06);
        }

        .mobile-nav-signup {
          color: var(--accent) !important;
          border: 1px solid rgba(212, 162, 76, 0.3);
          margin-top: 8px;
        }
        .mobile-nav-signup:hover {
          background: var(--gold-tint-strong) !important;
        }

        .mobile-nav-footer {
          padding-top: 24px;
          border-top: 1px solid var(--rule);
          margin-top: 24px;
        }

        .mobile-nav-socials-label {
          display: block;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--fg-faint);
          font-weight: 600;
          margin-bottom: 14px;
        }

        .mobile-nav-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .mobile-nav-social {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--fg-muted);
          border: 1px solid var(--rule);
          border-radius: 8px;
          transition: color 0.18s var(--ease-out), border-color 0.18s var(--ease-out), background 0.18s var(--ease-out);
        }
        .mobile-nav-social:hover {
          color: var(--fg);
          border-color: var(--accent);
          background: rgba(212, 162, 76, 0.06);
        }
        .mobile-nav-social svg {
          width: 18px;
          height: 18px;
        }
      `}</style>
    </>
  )
}
