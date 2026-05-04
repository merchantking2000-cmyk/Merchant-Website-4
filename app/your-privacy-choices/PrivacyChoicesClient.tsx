'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const SECTIONS = [
  { id: 'summary',         label: 'At-a-glance summary' },
  { id: 'no-sell',         label: 'We do not sell or share' },
  { id: 'definitions',     label: 'What "sell" and "share" mean' },
  { id: 'cookies',         label: 'Cookies on this Site' },
  { id: 'gpc',             label: 'Global Privacy Control (GPC)' },
  { id: 'dnt',             label: 'Do Not Track (DNT)' },
  { id: 'controls',        label: 'Your controls' },
  { id: 'california',      label: 'California residents (CCPA / CPRA)' },
  { id: 'other-states',    label: 'Other U.S. state rights' },
  { id: 'eu-uk',           label: 'EU / UK / Bahamas residents' },
  { id: 'verification',    label: 'How we verify a request' },
  { id: 'contact',         label: 'Contact' },
]

export default function PrivacyChoicesClient() {
  const [consent, setConsent] = useState<string | null>(null)
  const [gpcDetected, setGpcDetected] = useState<boolean>(false)
  const [dntDetected, setDntDetected] = useState<boolean>(false)
  const [cleared, setCleared] = useState<boolean>(false)

  // On mount, read current consent state and signal detection
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('merchant_cookie_consent')
      setConsent(stored)
    } catch {
      setConsent(null)
    }

    // GPC — Global Privacy Control browser signal (Sec-GPC: 1)
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
    setGpcDetected(gpc === true)

    // DNT — Do Not Track header
    const dnt = (navigator as Navigator & { doNotTrack?: string }).doNotTrack
      ?? (window as Window & { doNotTrack?: string }).doNotTrack
    setDntDetected(dnt === '1' || dnt === 'yes')
  }, [])

  function clearConsent() {
    try {
      window.localStorage.removeItem('merchant_cookie_consent')
      setConsent(null)
      setCleared(true)
      // Restore the banner on next page load by setting a flag
      setTimeout(() => setCleared(false), 4000)
    } catch {
      // localStorage blocked
    }
  }

  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/editorial-frame.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Your Privacy Choices</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Your Privacy Choices.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            What we collect, what we don&apos;t sell, what cookies we set, and how to exercise
            your rights — including the California &ldquo;Do Not Sell or Share My Personal
            Information&rdquo; right.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 02 May 2026</span>
            <span><strong>Last updated</strong> 02 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Your privacy choices">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Honest framing</span>
            <p>
              <strong>Anthera Music does not sell or share your personal information.</strong>{' '}
              Under the California Consumer Privacy Act (as amended by the CPRA) and equivalent
              state laws, that means we do not need to provide a &ldquo;Do Not Sell or Share My
              Personal Information&rdquo; mechanism. We provide this page anyway, in good faith,
              so the posture is documented and your controls are in one place. Where this page
              and our <Link href="/privacy">Privacy Policy</Link> differ, the Privacy Policy
              controls.
            </p>
          </div>

          <div className="legal-layout">
            <aside className="legal-toc" aria-label="Table of contents">
              <div className="legal-toc-title">Contents</div>
              <ol>
                {SECTIONS.map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ol>
            </aside>

            <div className="legal-content">

              <section className="legal-section" id="summary">
                <span className="legal-section-num">Section 1</span>
                <h2 className="legal-h2">At-a-glance summary</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">The short version</span>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 22 }}>
                    <li>We do not sell your personal information.</li>
                    <li>We do not share your personal information for cross-context behavioral advertising.</li>
                    <li>We do not run advertising trackers, remarketing pixels, or third-party analytics that profile you across sites.</li>
                    <li>We set <strong>one</strong> cookie/storage value, and only after you accept the consent banner: <code>merchant_cookie_consent</code>. It records your consent choice. That&apos;s it.</li>
                    <li>We honor the Global Privacy Control (GPC) signal where your browser sends one.</li>
                    <li>You can exercise your privacy rights by emailing <a href="mailto:antheramusichq@gmail.com?subject=Privacy%20Request">antheramusichq@gmail.com</a>.</li>
                  </ul>
                </div>
              </section>

              <section className="legal-section" id="no-sell">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">We do not sell or share</h2>
                <p>
                  Anthera Music does not, and has not within the preceding twelve (12) months,
                  sold or shared (as those terms are defined in the California Consumer Privacy
                  Act of 2018 as amended by the California Privacy Rights Act of 2020, codified
                  at Cal. Civ. Code §§ 1798.100 <em>et seq.</em>) the personal information of any
                  consumer.
                </p>
                <p>
                  This posture also applies under the equivalent definitions and rights frameworks
                  of:
                </p>
                <ul>
                  <li>Virginia Consumer Data Protection Act (VCDPA);</li>
                  <li>Colorado Privacy Act (CPA);</li>
                  <li>Connecticut Data Privacy Act (CTDPA);</li>
                  <li>Utah Consumer Privacy Act (UCPA);</li>
                  <li>Texas Data Privacy and Security Act (TDPSA);</li>
                  <li>Oregon Consumer Privacy Act (OCPA);</li>
                  <li>Montana Consumer Data Privacy Act (MCDPA);</li>
                  <li>Iowa Consumer Data Protection Act (ICDPA);</li>
                  <li>Tennessee Information Protection Act (TIPA);</li>
                  <li>Delaware Personal Data Privacy Act (DPDPA);</li>
                  <li>Maryland Online Data Privacy Act (MODPA);</li>
                  <li>Minnesota Consumer Data Privacy Act (MCDPA);</li>
                  <li>EU/UK General Data Protection Regulation (GDPR / UK GDPR);</li>
                  <li>Bahamas Data Protection (Privacy of Personal Information) Act, 2003.</li>
                </ul>
                <p>
                  We commit to update this page if that posture ever changes. If we begin selling
                  or sharing personal information at any future date, we will: (a) update this
                  page; (b) update our Privacy Policy; (c) implement a functional &ldquo;Do Not
                  Sell or Share&rdquo; mechanism on this page; and (d) where required, provide
                  advance notice to consumers before any change takes effect.
                </p>
              </section>

              <section className="legal-section" id="definitions">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">What &ldquo;sell&rdquo; and &ldquo;share&rdquo; mean here</h2>
                <p>
                  These terms have specific legal meanings that are broader than &ldquo;handing
                  over a database for cash.&rdquo; We use them as defined under California law:
                </p>
                <ul>
                  <li>
                    <strong>Sell</strong> — selling, renting, releasing, disclosing, disseminating,
                    making available, transferring, or otherwise communicating personal information
                    to a third party for monetary or other valuable consideration. (Cal. Civ. Code
                    § 1798.140(ad).)
                  </li>
                  <li>
                    <strong>Share</strong> — disclosing personal information to a third party for
                    cross-context behavioral advertising, whether or not for monetary or other
                    valuable consideration. (Cal. Civ. Code § 1798.140(ah).)
                  </li>
                  <li>
                    <strong>Cross-context behavioral advertising</strong> — targeting advertising
                    based on personal information obtained from your activity across distinct
                    businesses, services, or platforms. (Cal. Civ. Code § 1798.140(k).)
                  </li>
                </ul>
                <p>
                  Anthera Music does none of the above with personal information collected through
                  this Site.
                </p>
                <p>
                  Activities that are <em>not</em> sales or shares under California law and that we
                  do engage in (for completeness):
                </p>
                <ul>
                  <li>
                    Sharing your email address with our newsletter service provider (MailerLite)
                    for the purpose of delivering messages you have explicitly requested. This is
                    a service-provider relationship under § 1798.140(ag), not a sale or share.
                  </li>
                  <li>
                    Routing your form submissions to our hosting provider (Vercel) to deliver the
                    Site. Same status — service provider, not sale.
                  </li>
                  <li>
                    Disclosing personal information at your direction or with your consent (for
                    example, if you choose to forward our content).
                  </li>
                  <li>
                    Disclosure required by law (subpoena, court order, valid legal process).
                  </li>
                </ul>
              </section>

              <section className="legal-section" id="cookies">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">Cookies on this Site</h2>
                <p>
                  We use a single client-side storage value. This is described in detail in our{' '}
                  <Link href="/privacy#cookies">Privacy Policy, Section 10</Link>; the short
                  version follows.
                </p>

                <table className="legal-table" style={{ marginTop: 20 }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                      <th>Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>merchant_cookie_consent</code></td>
                      <td>localStorage</td>
                      <td>Records your acceptance of the cookie banner so we don&apos;t prompt you again.</td>
                      <td>Until you clear it</td>
                      <td>Strictly necessary</td>
                    </tr>
                  </tbody>
                </table>

                <p style={{ marginTop: 20 }}>
                  We do not use:
                </p>
                <ul>
                  <li>Advertising cookies;</li>
                  <li>Cross-site tracking pixels (Facebook Pixel, TikTok Pixel, etc.);</li>
                  <li>Third-party analytics that profile you across sites (no Google Analytics, no Hotjar, no FullStory);</li>
                  <li>Fingerprinting libraries;</li>
                  <li>Session-replay tools.</li>
                </ul>

                <p>
                  Embedded media players (Spotify, YouTube, Apple Music) on release pages may set
                  their own cookies once you choose to load and play them. Those cookies are
                  governed by the privacy policies of those providers, not ours. Where you have
                  not interacted with an embed, the embed does not load tracking cookies on a
                  &ldquo;cold&rdquo; page view in our default configuration.
                </p>
              </section>

              <section className="legal-section" id="gpc">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Global Privacy Control (GPC)</h2>
                <p>
                  We honor the{' '}
                  <a href="https://globalprivacycontrol.org/" target="_blank" rel="noopener noreferrer">
                    Global Privacy Control
                  </a>{' '}
                  signal. GPC is a browser-level setting that communicates an opt-out preference
                  to every site you visit, recognized under the CCPA/CPRA and equivalent
                  state laws as a valid opt-out signal.
                </p>
                <p>
                  Because we do not sell or share personal information in the first place, the
                  practical effect of receiving a GPC signal on this Site is:
                </p>
                <ul>
                  <li>We log no additional opt-out request (there is nothing to opt out of).</li>
                  <li>If we ever introduce sale or share activity, we will implement GPC respect at the technical level before any such activity begins.</li>
                </ul>

                <div className="legal-callout" style={{ marginTop: 24 }}>
                  <span className="legal-callout-label">Your browser&apos;s GPC status</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 0 }}>
                    {gpcDetected
                      ? '✓ Your browser is sending a Global Privacy Control signal. We honor it.'
                      : '· Your browser is not currently sending a GPC signal. You can enable GPC in browser settings (Brave, Firefox, DuckDuckGo) or via privacy extensions.'}
                  </p>
                </div>
              </section>

              <section className="legal-section" id="dnt">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Do Not Track (DNT)</h2>
                <p>
                  &ldquo;Do Not Track&rdquo; is an older browser header that signals a tracking
                  opt-out preference. It was never adopted as a binding standard, has been
                  removed from many modern browsers, and is generally superseded by GPC. We
                  detect it where present, but we do not rely on it as a primary signal.
                </p>

                <div className="legal-callout" style={{ marginTop: 16 }}>
                  <span className="legal-callout-label">Your browser&apos;s DNT status</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 0 }}>
                    {dntDetected
                      ? '✓ Your browser is sending a Do Not Track header.'
                      : '· No DNT signal detected.'}
                  </p>
                </div>

                <p style={{ marginTop: 20 }}>
                  Because this Site does not engage in tracking advertising or cross-context
                  behavioral profiling, the practical effect of DNT here is the same regardless
                  of the signal&apos;s state.
                </p>
              </section>

              <section className="legal-section" id="controls">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Your controls</h2>
                <p>The following controls are available to you on this Site:</p>

                <h3 className="legal-h3">7.1 Clear your cookie consent</h3>
                <p>
                  Pressing the button below removes the <code>merchant_cookie_consent</code>{' '}
                  value from this browser&apos;s local storage. The cookie banner will reappear on
                  your next visit so you can make a fresh choice.
                </p>

                <div className="legal-callout" style={{ marginTop: 16 }}>
                  <span className="legal-callout-label">
                    Current consent state: {consent === 'accepted' ? 'Accepted' : consent === 'declined' ? 'Declined' : 'Not yet recorded'}
                  </span>
                  <p style={{ marginBottom: 16, color: 'var(--fg-muted)' }}>
                    Clear the stored consent on this device. This affects only the browser you are using right now.
                  </p>
                  <button
                    type="button"
                    onClick={clearConsent}
                    className="btn btn-primary"
                    style={{ marginRight: 12 }}
                  >
                    {cleared ? '✓ Cleared — banner will return next visit' : 'Clear cookie consent'}
                  </button>
                </div>

                <h3 className="legal-h3" style={{ marginTop: 32 }}>7.2 Unsubscribe from newsletters</h3>
                <p>
                  Every newsletter we send carries an unsubscribe link in the footer (handled
                  through MailerLite). You can also email us directly and we will remove you from
                  every list manually.
                </p>

                <h3 className="legal-h3">7.3 Browser-level controls</h3>
                <p>For controls outside our Site:</p>
                <ul>
                  <li><strong>Block all storage</strong> — your browser&apos;s privacy settings can refuse cookies and localStorage entirely. This is the strongest control available to you and we respect it; the Site degrades gracefully if storage is unavailable.</li>
                  <li><strong>Use private/incognito mode</strong> — storage is sandboxed and cleared when the window closes.</li>
                  <li><strong>Enable GPC</strong> — Brave, Firefox, and DuckDuckGo support it natively; other browsers via extensions.</li>
                  <li><strong>Block third-party cookies</strong> — affects embedded YouTube/Spotify/Apple Music players if you choose to load them.</li>
                </ul>

                <h3 className="legal-h3">7.4 Exercise your statutory rights</h3>
                <p>
                  To exercise rights of access, correction, deletion, portability, opt-out of
                  profiling, or any other right under any applicable privacy law, contact us by
                  email per <Link href="#contact">Section 12</Link>. We respond regardless of
                  whether the law of your jurisdiction strictly requires us to.
                </p>
              </section>

              <section className="legal-section" id="california">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">California residents — CCPA / CPRA rights</h2>
                <p>
                  If you are a California resident, you have the rights set out below under the
                  California Consumer Privacy Act of 2018 as amended by the California Privacy
                  Rights Act of 2020 (collectively, &ldquo;CCPA/CPRA&rdquo;), codified at Cal.
                  Civ. Code §§ 1798.100 <em>et seq.</em>:
                </p>

                <ul>
                  <li>
                    <strong>Right to know</strong> what personal information we collect, the
                    sources we collect from, the business or commercial purpose for collecting
                    it, the categories of third parties we share it with, and the specific pieces
                    of personal information we hold about you. (§ 1798.100, § 1798.110.)
                  </li>
                  <li>
                    <strong>Right to delete</strong> personal information we have collected from
                    you, subject to enumerated exceptions. (§ 1798.105.)
                  </li>
                  <li>
                    <strong>Right to correct</strong> inaccurate personal information.
                    (§ 1798.106.)
                  </li>
                  <li>
                    <strong>Right to opt out of sale or sharing</strong> — not applicable here
                    because we do not sell or share, but the right exists if our posture changes.
                    (§ 1798.120.)
                  </li>
                  <li>
                    <strong>Right to limit use of sensitive personal information</strong> —
                    we do not use sensitive personal information for purposes that trigger this
                    right. (§ 1798.121.)
                  </li>
                  <li>
                    <strong>Right to non-discrimination</strong> — we will not deny you services,
                    charge you a different price, or provide a different level of quality because
                    you exercised any of these rights. (§ 1798.125.)
                  </li>
                  <li>
                    <strong>Right to opt out of automated decision-making</strong> and to access
                    information about logic — we do not currently subject you to automated
                    decision-making. (CCPA Regulations, Title 11, § 7220 <em>et seq.</em>)
                  </li>
                </ul>

                <p>
                  <strong>How to exercise.</strong> Email <a href="mailto:antheramusichq@gmail.com?subject=California%20Privacy%20Request">antheramusichq@gmail.com</a> with
                  the subject line &ldquo;California Privacy Request&rdquo; and tell us which
                  right you wish to exercise. We will respond within 45 calendar days, with up
                  to a 45-day extension where reasonably necessary and with notice to you, per
                  § 1798.130(a)(2).
                </p>

                <p>
                  <strong>Authorized agents.</strong> You may designate an authorized agent to
                  make a request on your behalf, per § 1798.135(c). We may require: (a) proof of
                  the agent&apos;s registration with the California Secretary of State; (b)
                  written permission from you authorizing the request; and (c) verification of
                  your identity directly with you.
                </p>

                <p>
                  <strong>Notice of financial incentive.</strong> We do not offer financial
                  incentives in exchange for personal information.
                </p>
              </section>

              <section className="legal-section" id="other-states">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">Other U.S. state rights</h2>
                <p>
                  If you reside in Virginia, Colorado, Connecticut, Utah, Texas, Oregon, Montana,
                  Iowa, Tennessee, Delaware, Maryland, Minnesota, or another state with a
                  comprehensive privacy law in effect, you have substantially similar rights
                  to access, correct, delete, port, and opt out of certain processing.
                </p>
                <p>
                  Several of these laws require us to provide an internal appeal mechanism if we
                  decline a rights request. To appeal a denial of a rights request, reply to our
                  decision email with the subject line &ldquo;Privacy Rights Appeal&rdquo;
                  within 60 days of our decision. We will respond to appeals within 60 days. If
                  the appeal is denied, you may complain to your state Attorney General.
                </p>
              </section>

              <section className="legal-section" id="eu-uk">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">EU / UK / Bahamas residents</h2>
                <p>
                  If you reside in the European Economic Area, the United Kingdom, or The
                  Bahamas, your rights are described in our <Link href="/privacy">Privacy
                  Policy</Link>:
                </p>
                <ul>
                  <li><strong>EU GDPR</strong> — Articles 15 (access), 16 (rectification), 17 (erasure / right to be forgotten), 18 (restriction), 20 (portability), 21 (objection), 22 (automated decision-making), and 77 (lodge complaint with supervisory authority). See <Link href="/privacy#gdpr">Privacy Policy, Section 17</Link>.</li>
                  <li><strong>UK GDPR and Data Protection Act 2018</strong> — equivalent rights, with the ICO as supervisory authority.</li>
                  <li><strong>Bahamas Data Protection Act 2003</strong> — rights of access (s. 8), rectification and erasure (s. 9), and complaint to the Data Protection Commissioner (s. 13). See <Link href="/privacy#bahamas">Privacy Policy, Section 21</Link>.</li>
                </ul>
              </section>

              <section className="legal-section" id="verification">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">How we verify a request</h2>
                <p>
                  Privacy law requires us to verify your identity before disclosing or deleting
                  personal information, to prevent fraudulent requests. Our verification approach
                  is proportionate to the sensitivity of the request:
                </p>
                <ul>
                  <li>
                    <strong>Low-sensitivity requests</strong> (e.g., unsubscribe, deletion of a
                    newsletter subscription) — we verify by sending a confirmation link to the
                    email address on file. If you can click the link, you control the address.
                  </li>
                  <li>
                    <strong>Medium-sensitivity requests</strong> (e.g., access to a copy of all
                    personal information we hold about you) — we verify the request by
                    confirmation link plus a request-specific reference code that we share only
                    via the verified channel.
                  </li>
                  <li>
                    <strong>Higher-sensitivity requests</strong> — where the data is more
                    sensitive (e.g., the rare cases where we hold metadata about a more detailed
                    contact form or business inquiry), we may ask for additional information to
                    verify identity. We will not ask for government ID by default.
                  </li>
                </ul>
                <p>
                  We do not retain verification information beyond what is necessary to process
                  the request and to maintain a record of compliance.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">Contact</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">Privacy contact</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music — Privacy</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Email: <a href="mailto:antheramusichq@gmail.com?subject=Privacy%20Request">antheramusichq@gmail.com</a><br />
                    Subject lines: &ldquo;Privacy Request,&rdquo; &ldquo;California Privacy Request,&rdquo; &ldquo;Privacy Rights Appeal,&rdquo; or &ldquo;GDPR Request&rdquo; as appropriate<br />
                    Response time: As specified by the applicable law (45 days CCPA/CPRA; 30 days GDPR; 40 days Bahamas DPA)<br />
                    Web: <Link href="/">musicalymerchant.com</Link><br />
                    Related pages: <Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms of Use</Link> · <Link href="/accessibility">Accessibility</Link> · <Link href="/reservation-of-rights">Reservation of Rights</Link>
                  </p>
                </div>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. We don&apos;t sell what we don&apos;t collect — and we collect the minimum necessary.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
