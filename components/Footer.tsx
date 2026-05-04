'use client'

/**
 * Footer
 * ------
 * Layout:
 *   • Top grid — three columns at desktop: Navigate, Connect, Newsletter
 *     (no brand block; the brand mark already lives in the sticky topbar
 *     and reappears in the legal strip below)
 *   • Industry strip — booking/press/sync label on the left, email centre,
 *     social/streaming icons right-aligned on the same line
 *   • Legal strip — copyright + 6 legal links, stacks below 880px
 */

import Link from 'next/link'
import { SOCIAL, SITE, NAV_LINKS } from '@/data/site'
import NewsletterForm from './NewsletterForm'

const FOOTER_SOCIALS = [
  { key: 'facebook', label: 'Facebook', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h2.7l.4-3.1H13V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6a23.3 23.3 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H7v3.1h2.6V22z" /></svg> },
  { key: 'instagram', label: 'Instagram', svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg> },
  { key: 'tiktok', label: 'TikTok', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 8.5a6.5 6.5 0 0 1-3.8-1.2v7.4a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.5a3.1 3.1 0 1 0 2.2 3v-12h2.5a4 4 0 0 0 3.8 3.5z" /></svg> },
  { key: 'youtube', label: 'YouTube', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 7.5a3 3 0 0 0-2.1-2.1C18.6 5 12 5 12 5s-6.6 0-8.4.4A3 3 0 0 0 1.5 7.5C1.1 9.3 1.1 12 1.1 12s0 2.7.4 4.5a3 3 0 0 0 2.1 2.1C5.4 19 12 19 12 19s6.6 0 8.4-.4a3 3 0 0 0 2.1-2.1c.4-1.8.4-4.5.4-4.5s0-2.7-.4-4.5zM10 15.5v-7l5.5 3.5z" /></svg> },
  { key: 'apple', label: 'Apple Music', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.94-3.08.45-1.09-.5-2.08-.5-3.21 0-1.42.62-2.16.44-3.06-.34C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg> },
  { key: 'spotify', label: 'Spotify', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.44c-.19.3-.6.39-.89.2-2.44-1.49-5.52-1.83-9.14-1-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.96-.9 7.36-.52 10.11 1.14.29.18.39.59.21.89zm1.23-2.73c-.23.38-.73.49-1.11.26-2.8-1.72-7.06-2.22-10.37-1.21-.41.12-.85-.11-.97-.52-.12-.41.11-.85.52-.97 3.78-1.15 8.48-.59 11.67 1.38.38.23.49.73.26 1.06zm.1-2.84c-3.36-2-8.9-2.18-12.1-1.21-.51.15-1.05-.14-1.2-.65-.15-.51.14-1.05.65-1.2 3.68-1.12 9.8-.9 13.67 1.4.46.27.61.86.34 1.32-.27.46-.86.6-1.36.34z" /></svg> },
  { key: 'soundcloud', label: 'SoundCloud', svg: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.18 14.5c.05.05.1.05.13 0 .03-.02.05-.07.05-.13l-.18-2.13.18-2.18c0-.05-.02-.1-.05-.13-.03-.02-.08-.02-.13 0-.03.05-.05.08-.05.13L1 12.24l.18 2.13c0 .05.02.1.05.13zm.95.83c.06 0 .1-.05.1-.13l.23-2.96-.23-3.04c0-.05-.04-.1-.1-.1-.07 0-.1.05-.13.1L1.79 12.24l.21 2.96c.03.08.06.13.13.13zm1.04.18c.07 0 .13-.05.13-.13l.21-3.14-.21-3.24c0-.08-.06-.13-.13-.13-.08 0-.13.05-.13.13l-.18 3.24.18 3.14c0 .08.05.13.13.13zm1.06.05c.08 0 .15-.05.15-.15l.21-3.17-.21-3.32c0-.1-.07-.15-.15-.15-.1 0-.15.05-.15.15L4.05 12.24l.18 3.17c0 .1.05.15.15.15zm1.09 0c.1 0 .18-.08.18-.18l.18-3.14-.18-3.45c0-.1-.08-.18-.18-.18-.1 0-.18.08-.18.18l-.15 3.45.15 3.14c0 .1.08.18.18.18zm1.06-.03c.13 0 .2-.08.21-.21l.18-3.09-.18-3.5c-.01-.13-.08-.21-.21-.21s-.2.08-.21.21l-.15 3.5.15 3.09c.01.13.08.21.21.21zm1.09.03c.13 0 .23-.1.23-.23l.15-3.14-.15-3.45c0-.13-.1-.23-.23-.23-.13 0-.23.1-.23.23l-.13 3.45.13 3.14c0 .13.1.23.23.23zm1.11.05c.15 0 .26-.1.26-.26l.13-3.19-.13-3.4c0-.15-.11-.26-.26-.26-.15 0-.26.11-.26.26l-.1 3.4.1 3.19c0 .15.11.26.26.26zm1.16.03c.18 0 .29-.13.29-.29l.1-3.22-.1-3.4c0-.18-.11-.29-.29-.29-.18 0-.29.11-.29.29L9.59 12.27l.08 3.22c0 .18.11.29.29.29zm1.27.03c.18 0 .31-.13.31-.31V8.39c0-.18-.13-.31-.31-.31-.18 0-.31.13-.31.31l-.05 3.85.05 3.51c0 .18.13.31.31.31zm1.39.03c.21 0 .34-.13.34-.34V7.74c0-.21-.13-.34-.34-.34-.21 0-.34.13-.34.34v8.45c0 .21.13.34.34.34zm1.5 0c.23 0 .36-.13.36-.36V7.74c0-.23-.13-.36-.36-.36-.23 0-.36.13-.36.36v8.42c0 .23.13.36.36.36zm1.55-.03c.26 0 .39-.15.39-.39V7.65c0-.26-.13-.39-.39-.39-.26 0-.39.13-.39.39v8.45c0 .23.13.39.39.39zm1.61.03c.26 0 .42-.15.42-.42V7.41c0-.26-.16-.42-.42-.42s-.42.16-.42.42v8.78c0 .26.16.42.42.42zm6.84.06c1.28 0 2.32-1.04 2.32-2.32 0-1.27-1.04-2.31-2.32-2.31-.31 0-.6.06-.86.16-.18-2.04-1.89-3.65-3.97-3.65-.5 0-1 .1-1.45.27-.18.07-.21.13-.21.27v8.81c0 .15.1.26.26.27.05 0 8.23.01 8.23.01z"/></svg> },
] as const

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">

        {/* Top grid — Navigate · Connect · Newsletter */}
        <div className="footer-grid">

          <div className="footer-block">
            <h2 className="footer-col-title">Navigate</h2>
            <ul className="footer-link-list">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-block">
            <h2 className="footer-col-title">Connect</h2>
            <ul className="footer-link-list">
              <li><Link href="/support" className="footer-link">Fan Club</Link></li>
              <li><Link href="/signup" className="footer-link">Subscribe</Link></li>
              <li><a href={SOCIAL.ko_fi} target="_blank" rel="noopener noreferrer" className="footer-link">Ko-fi</a></li>
              <li><a href={SOCIAL.patreon} target="_blank" rel="noopener noreferrer" className="footer-link">Patreon</a></li>
              <li><a href={SOCIAL.discord} target="_blank" rel="noopener noreferrer" className="footer-link">Discord</a></li>
            </ul>
          </div>

          <div className="footer-block">
            <h2 className="footer-col-title">Newsletter</h2>
            <p className="footer-newsletter-copy">
              New tracks before they hit streaming. Tour dates as they&rsquo;re confirmed. Nothing else.
            </p>
            <NewsletterForm id="footer" />
          </div>

        </div>

        {/* Industry strip — booking label · email · socials right-aligned */}
        <div className="footer-industry">
          <div className="footer-industry-contact">
            <span className="footer-industry-label">Booking · Press · Sync</span>
            <a href={`mailto:${SITE.email.label}`} className="footer-industry-email">
              {SITE.email.label}
            </a>
          </div>
          <ul className="footer-socials" aria-label="Social and streaming platforms">
            {FOOTER_SOCIALS.map(({ key, label, svg }) => (
              <li key={key}>
                <a
                  href={SOCIAL[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Merchant on ${label}`}
                >
                  {svg}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal strip */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Anthera Music · Distributed by ONErpm · ASCAP
          </p>
          <nav className="footer-legal" aria-label="Legal">
            <Link href="/terms">Terms of Use</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/your-privacy-choices">Your Privacy Choices</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/reservation-of-rights">Reservation of Rights</Link>
          </nav>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--ink-deep);
          border-top: 1px solid var(--rule);
        }
        .footer-inner {
          max-width: var(--inner);
          margin: 0 auto;
          padding:
            clamp(56px, 8vw, 88px)
            var(--gutter)
            clamp(28px, 3.5vw, 40px);
        }

        /* ── Top grid — three columns, no brand block ── */
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(36px, 5vw, 56px) clamp(24px, 4vw, 48px);
          padding-bottom: clamp(36px, 4.5vw, 56px);
          border-bottom: 1px solid var(--rule);
        }
        @media (min-width: 640px) {
          .footer-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 960px) {
          /* Newsletter column gets slightly more width since it has a form. */
          .footer-grid { grid-template-columns: 1fr 1fr 1.4fr; }
        }

        .footer-block {
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-width: 0;
        }
        .footer-col-title {
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 600;
          margin: 0 0 4px;
          line-height: 1;
        }
        .footer-link-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .footer-link {
          font-size: 13.5px;
          color: var(--fg-muted);
          transition: color 0.15s;
          display: inline-block;
          padding: 4px 0;
          line-height: 1.4;
        }
        .footer-link:hover { color: var(--fg); }
        .footer-newsletter-copy {
          font-size: 13px;
          color: var(--fg-faint);
          line-height: 1.55;
          margin: 0 0 6px;
          max-width: 32ch;
        }

        /* ── Industry strip — booking on left, icons right ──
           Single horizontal row at ≥720px, stacks below.
           Booking label + email group together; icon row sits right. */
        .footer-industry {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 18px;
          padding: clamp(24px, 3vw, 32px) 0;
          border-bottom: 1px solid var(--rule);
        }
        @media (min-width: 720px) {
          .footer-industry {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
          }
        }

        .footer-industry-contact {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 6px 14px;
        }
        .footer-industry-label {
          font-size: 10.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--fg-faint);
          font-weight: 600;
        }
        .footer-industry-email {
          font-size: 14px;
          color: var(--accent);
          letter-spacing: 0.01em;
          transition: color 0.15s;
          text-decoration: none;
        }
        .footer-industry-email:hover { color: var(--paper); }

        .footer-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .footer-socials li { display: flex; }
        .footer-socials a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          color: var(--fg-muted);
          border: 1px solid var(--rule);
          border-radius: 8px;
          transition: color 0.18s, border-color 0.18s, background 0.18s;
        }
        .footer-socials a:hover,
        .footer-socials a:focus-visible {
          color: var(--fg);
          border-color: var(--rule-strong);
          background: rgba(242, 234, 214, 0.04);
          outline: none;
        }
        .footer-socials :global(svg) { width: 20px; height: 20px; }

        /* ── Legal strip ── */
        .footer-bottom {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 14px 32px;
          padding-top: clamp(20px, 2.5vw, 28px);
        }
        @media (max-width: 880px) {
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
        .footer-copyright {
          font-size: 11.5px;
          color: var(--fg-faint);
          letter-spacing: 0.04em;
          margin: 0;
          line-height: 1.5;
        }
        .footer-legal {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 22px;
        }
        .footer-legal :global(a) {
          font-size: 11.5px;
          color: var(--fg-faint);
          letter-spacing: 0.04em;
          transition: color 0.15s;
          white-space: nowrap;
          line-height: 1.4;
        }
        .footer-legal :global(a:hover) { color: var(--fg-muted); }
      `}</style>
    </footer>
  )
}
