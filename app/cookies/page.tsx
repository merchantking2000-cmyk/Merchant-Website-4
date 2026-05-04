import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookies Policy',
  description: 'How musicalymerchant.com uses cookies and storage. One first-party value, third-party cookies only when you interact with embeds. No advertising trackers.',
  openGraph: { url: '/cookies', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
  alternates: { canonical: '/cookies' },
}

const SECTIONS = [
  { id: 'summary',          label: 'At-a-glance summary' },
  { id: 'what-are',         label: 'What cookies and similar technologies are' },
  { id: 'legal-basis',      label: 'Legal basis and governing law' },
  { id: 'first-party',      label: 'First-party cookies and storage' },
  { id: 'third-party',      label: 'Third-party cookies (only when you interact)' },
  { id: 'planned',          label: 'Planned cookies for future features' },
  { id: 'do-not-use',       label: 'Cookies and trackers we do NOT use' },
  { id: 'consent',          label: 'How we obtain consent' },
  { id: 'controls',         label: 'How to control or remove cookies' },
  { id: 'browser-controls', label: 'Browser-level controls' },
  { id: 'gpc-dnt',          label: 'GPC and Do Not Track' },
  { id: 'children',         label: 'Children' },
  { id: 'changes',          label: 'Changes and change log' },
  { id: 'contact',          label: 'Contact' },
]

export default function CookiesPolicyPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/in-studio.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Cookies Policy</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Cookies.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            How musicalymerchant.com uses cookies and similar browser-storage technologies. One
            first-party value, a small number of third-party cookies that activate only when
            you interact with embedded media, and nothing for advertising.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 03 May 2026</span>
            <span><strong>Last updated</strong> 03 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Cookies Policy">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Plain-English summary</span>
            <p>
              <strong>We use one cookie of our own.</strong> It records whether you accepted
              the cookie banner so we don&apos;t prompt you again. Embedded streaming players
              (Spotify, YouTube, Apple Music), the Bandsintown widget, and the newsletter form
              set their own cookies <em>only when you interact with them</em>. We use no
              advertising cookies, no cross-site tracking pixels, no profiling. Where this
              page and our <Link href="/privacy">Privacy Policy</Link> differ, the Privacy
              Policy controls.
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
                  <span className="legal-summary-label">If you only read one section, read this</span>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 22, lineHeight: 1.75 }}>
                    <li><strong>One first-party storage value</strong> — <code>merchant_cookie_consent</code> in localStorage, used to remember your cookie banner choice.</li>
                    <li><strong>Strictly necessary only.</strong> No first-party analytics cookies, no advertising cookies, no fingerprinting, no session-replay.</li>
                    <li><strong>Third-party cookies are dormant by default.</strong> Embedded YouTube, Spotify, Apple Music, and Bandsintown only set cookies when you actually click play, track an event, or otherwise interact with them.</li>
                    <li><strong>Newsletter form (MailerLite)</strong> sets cookies only when you submit it — to prevent duplicate submissions and to deliver the requested confirmation.</li>
                    <li><strong>You can clear our cookie at any time</strong> via <Link href="/your-privacy-choices">Your Privacy Choices</Link>.</li>
                  </ul>
                </div>
              </section>

              <section className="legal-section" id="what-are">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">What cookies and similar technologies are</h2>
                <p>
                  &ldquo;Cookies&rdquo; are small text files placed on your device by a website
                  to remember information between page loads or visits. They are read only by
                  the domain that set them (or, for third-party cookies, by the domain whose
                  resources are loaded into the page).
                </p>
                <p>
                  This Policy uses the term &ldquo;cookies&rdquo; loosely to cover the full
                  set of browser-storage and tracking technologies a website may rely on:
                </p>
                <ul>
                  <li><strong>HTTP cookies</strong> — the classic mechanism, sent with every request to the issuing domain;</li>
                  <li><strong>localStorage and sessionStorage</strong> — browser-side storage that does not transmit with HTTP requests but persists across (or, for sessionStorage, within) sessions;</li>
                  <li><strong>IndexedDB</strong> — a structured storage API used by some web applications;</li>
                  <li><strong>Web Beacons / Pixels</strong> — typically a 1×1 image or script tag used to record that a particular page or message was viewed;</li>
                  <li><strong>Fingerprinting</strong> — the act of inferring a unique device identifier from properties of the browser and device (we do not do this);</li>
                  <li><strong>Embedded third-party scripts</strong> that may set any of the above when they load.</li>
                </ul>
                <p>
                  Where regulators use the broader term &ldquo;cookies and similar technologies&rdquo;
                  to cover all of the above, this Policy follows that convention.
                </p>
              </section>

              <section className="legal-section" id="legal-basis">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">Legal basis and governing law</h2>
                <p>
                  The use of cookies and similar storage on this Site is governed by, and
                  intended to comply with, the following frameworks where they apply to a
                  particular visitor:
                </p>
                <ul>
                  <li>
                    <strong>EU ePrivacy Directive 2002/58/EC</strong> (as amended by Directive
                    2009/136/EC, the &ldquo;Cookies Directive&rdquo;), which requires informed
                    consent before storing or accessing information on a user&apos;s device, with a
                    narrow exemption for cookies that are <em>strictly necessary</em> to deliver
                    a service the user has requested;
                  </li>
                  <li>
                    <strong>UK Privacy and Electronic Communications (EC Directive) Regulations 2003 (PECR)</strong>,
                    which substantially mirrors the ePrivacy framework for UK visitors;
                  </li>
                  <li>
                    <strong>EU/UK GDPR</strong>, which governs any personal data processed via cookies
                    (Article 6 lawful bases — primarily Article 6(1)(a) consent and Article 6(1)(f)
                    legitimate interests as applicable);
                  </li>
                  <li>
                    <strong>California Consumer Privacy Act of 2018 as amended by the CPRA</strong>,
                    which classifies cookies that personally identify a consumer as personal information
                    subject to CCPA rights, and requires opt-out for &ldquo;sale&rdquo; or &ldquo;sharing&rdquo;
                    via cookies (we do neither — see <Link href="/your-privacy-choices">Your Privacy Choices</Link>);
                  </li>
                  <li>
                    <strong>Bahamas Data Protection (Privacy of Personal Information) Act, 2003</strong>,
                    which governs the data processing aspects of cookie use for visitors in The Bahamas;
                  </li>
                  <li>
                    <strong>Other state and national privacy laws</strong> as identified in our{' '}
                    <Link href="/privacy">Privacy Policy</Link>.
                  </li>
                </ul>
                <p>
                  For visitors in jurisdictions that distinguish between strictly-necessary cookies
                  (no consent required) and other cookies (consent required), the only cookie
                  this Site sets first-party is treated as strictly necessary — see{' '}
                  <Link href="#first-party">Section 4</Link>. Third-party cookies activated by
                  your interaction with embedded media are governed by the consent mechanism of
                  the respective provider.
                </p>
              </section>

              <section className="legal-section" id="first-party">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">First-party cookies and storage</h2>
                <p>
                  We set exactly one first-party storage value. This value is created by code
                  running on musicalymerchant.com itself — not by any third party.
                </p>

                <table className="legal-table" style={{ marginTop: 20 }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Mechanism</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                      <th>Category</th>
                      <th>Consent required?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>merchant_cookie_consent</code></td>
                      <td>localStorage</td>
                      <td>Records whether you have accepted, declined, or dismissed our cookie banner so we do not prompt you again on subsequent visits.</td>
                      <td>Persistent, until you clear it</td>
                      <td>Strictly necessary</td>
                      <td>No (ePrivacy Art. 5(3) exemption applies)</td>
                    </tr>
                  </tbody>
                </table>

                <p style={{ marginTop: 20 }}>
                  <strong>Why this is &ldquo;strictly necessary.&rdquo;</strong> Recording your
                  consent decision is the mechanism that lets us honor that decision on subsequent
                  visits. Without it, we would have to re-prompt you on every page load, which
                  would be both worse for privacy and worse for usability. The ePrivacy Directive
                  Article 5(3) recognises this category as exempt from prior consent.
                </p>
                <p>
                  <strong>This value never leaves your browser.</strong> Because it is stored in
                  localStorage rather than as an HTTP cookie, it is never transmitted to our
                  servers, our hosting provider, our newsletter provider, or any third party. It
                  exists only in the browser instance you are reading this in.
                </p>
                <p>
                  <strong>You can remove it at any time.</strong> Use the &ldquo;Clear cookie consent&rdquo;
                  button on <Link href="/your-privacy-choices#controls">Your Privacy Choices, Section 7</Link>.
                  The banner will reappear on your next visit so you can make a fresh choice.
                </p>
              </section>

              <section className="legal-section" id="third-party">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Third-party cookies (only when you interact)</h2>
                <p>
                  We embed third-party services on the Site for legitimate reasons — to let you
                  listen to music, watch videos, follow tour dates, and subscribe to the
                  newsletter. Those services are run by independent companies. When you interact
                  with one of their embeds, that company may set cookies on your device under
                  its own privacy policy.
                </p>
                <p>
                  We have configured these embeds to defer loading where the platform supports it,
                  so cookies are <em>not</em> set merely by you scrolling past an embed on a cold
                  page view. Cookies are set only when you interact — you click play, you tap a
                  Bandsintown event, you submit the newsletter form.
                </p>

                <h3 className="legal-h3">5.1 YouTube embeds (videos page, release pages)</h3>
                <p>
                  Music videos and lyric videos are embedded via YouTube&apos;s standard iframe
                  player. We use <code>youtube-nocookie.com</code> where supported, which defers
                  Google&apos;s tracking cookies until after the user interacts with the player.
                </p>
                <ul>
                  <li><strong>Set by:</strong> Google LLC (YouTube)</li>
                  <li><strong>When:</strong> Only when you press play on an embedded video</li>
                  <li><strong>Purpose:</strong> Playback state, recommendation logic, analytics on YouTube&apos;s side</li>
                  <li><strong>Governed by:</strong> <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
                  <li><strong>Cookie names typically include:</strong> <code>VISITOR_INFO1_LIVE</code>, <code>YSC</code>, <code>PREF</code>, <code>CONSENT</code>, others as YouTube&apos;s implementation evolves</li>
                </ul>

                <h3 className="legal-h3">5.2 Spotify embeds (release pages)</h3>
                <p>
                  Each release page on this Site embeds the Spotify standard iframe player so you
                  can preview the recording in place.
                </p>
                <ul>
                  <li><strong>Set by:</strong> Spotify AB</li>
                  <li><strong>When:</strong> Only when you press play in the Spotify embed</li>
                  <li><strong>Purpose:</strong> Authentication if you are logged into Spotify, playback state, analytics on Spotify&apos;s side</li>
                  <li><strong>Governed by:</strong> <a href="https://www.spotify.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Spotify Privacy Policy</a></li>
                  <li><strong>Cookie names typically include:</strong> <code>sp_t</code>, <code>sp_tr</code>, <code>sp_landing</code>, others as Spotify&apos;s implementation evolves</li>
                </ul>

                <h3 className="legal-h3">5.3 Apple Music embeds (release pages)</h3>
                <p>
                  Where Apple Music embed is present, the player is loaded from Apple&apos;s
                  embed domain.
                </p>
                <ul>
                  <li><strong>Set by:</strong> Apple Inc.</li>
                  <li><strong>When:</strong> Only when you press play</li>
                  <li><strong>Purpose:</strong> Playback state, account integration if logged in</li>
                  <li><strong>Governed by:</strong> <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Apple Privacy Policy</a></li>
                </ul>

                <h3 className="legal-h3">5.4 Bandsintown widget (tour page)</h3>
                <p>
                  The Tour page embeds the Bandsintown public widget to display confirmed live
                  dates with RSVP and ticket links. The widget script is loaded from
                  <code> widgetv3.bandsintown.com</code> when the page enters the browser&apos;s
                  idle state, and the widget itself fetches event data from{' '}
                  <code>rest.bandsintown.com</code>.
                </p>
                <ul>
                  <li><strong>Set by:</strong> Bandsintown Inc. (BIT.LIVE)</li>
                  <li><strong>When:</strong> When the widget loads on the Tour page; additional cookies set when you click Track, RSVP, or buy tickets</li>
                  <li><strong>Purpose:</strong> Tracking which events you have RSVP&apos;d to, follower preferences, ticket purchase flow</li>
                  <li><strong>Governed by:</strong> <a href="https://www.bandsintown.com/privacy" target="_blank" rel="noopener noreferrer">Bandsintown Privacy Policy</a></li>
                </ul>

                <h3 className="legal-h3">5.5 MailerLite (newsletter form, all pages)</h3>
                <p>
                  Newsletter signups are handled by MailerLite, the email service provider we use
                  to send subscriber communications. The MailerLite form posts your email address
                  to MailerLite&apos;s servers and may set cookies to prevent duplicate submissions
                  or detect abuse.
                </p>
                <ul>
                  <li><strong>Set by:</strong> MailerLite Limited</li>
                  <li><strong>When:</strong> When you submit the newsletter form (cookies are not set on cold page load)</li>
                  <li><strong>Purpose:</strong> Anti-abuse, deduplication, confirming your subscription</li>
                  <li><strong>Governed by:</strong> <a href="https://www.mailerlite.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">MailerLite Privacy Policy</a></li>
                </ul>

                <h3 className="legal-h3">5.6 Vercel (hosting)</h3>
                <p>
                  The Site is hosted by Vercel. Vercel may set technical cookies in support of
                  its content delivery network, request routing, and security operations. These
                  cookies are operational (load balancing, edge caching, DDoS mitigation) rather
                  than analytical or advertising in nature.
                </p>
                <ul>
                  <li><strong>Set by:</strong> Vercel Inc.</li>
                  <li><strong>When:</strong> Possibly on every request, depending on Vercel infrastructure decisions</li>
                  <li><strong>Purpose:</strong> Operational delivery of the Site</li>
                  <li><strong>Governed by:</strong> <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Privacy Policy</a></li>
                </ul>
              </section>

              <section className="legal-section" id="planned">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Planned cookies for future features</h2>
                <p>
                  Two planned features will introduce additional cookies once they go live. We
                  document them here in advance so the disclosure is accurate when the features
                  ship rather than retrofitted later. None of the cookies in this Section are
                  active today.
                </p>

                <h3 className="legal-h3">6.1 Shopify (planned for August 28, 2026, with the LP launch)</h3>
                <p>
                  When the official merchandise store launches, it will be powered by Shopify
                  via Shopify&apos;s Buy Button SDK or headless Storefront API integration. Shopify
                  will set its standard set of cart-and-checkout cookies, which are necessary for
                  e-commerce to function (cart persistence, checkout state, fraud prevention).
                </p>
                <ul>
                  <li><strong>Status:</strong> Planned. Not active as of the &ldquo;Last updated&rdquo; date above.</li>
                  <li><strong>Will be set by:</strong> Shopify Inc.</li>
                  <li><strong>Will be governed by:</strong> <a href="https://www.shopify.com/legal/privacy" target="_blank" rel="noopener noreferrer">Shopify Privacy Policy</a></li>
                  <li><strong>Will include:</strong> <code>cart</code>, <code>cart_currency</code>, <code>checkout</code>, <code>_secure_session_id</code>, <code>_shopify_y</code>, and others. Strictly necessary for checkout.</li>
                </ul>

                <h3 className="legal-h3">6.2 Privacy-first analytics (under evaluation)</h3>
                <p>
                  We are evaluating cookieless privacy-first analytics solutions (e.g., Plausible
                  Analytics, Fathom Analytics). If we adopt one, the disclosure here will be
                  updated. The solutions under consideration do not use cookies and do not collect
                  personal data — they use anonymous aggregate statistics derived from request
                  metadata that is hashed and discarded after a short retention window.
                </p>
                <ul>
                  <li><strong>Status:</strong> Under evaluation. Not active.</li>
                  <li><strong>Cookies expected:</strong> None.</li>
                </ul>

                <h3 className="legal-h3">6.3 Advertising pixels (not planned)</h3>
                <p>
                  We do not currently plan to run paid advertising for the Site. If that ever
                  changes — e.g., to support a tour or LP campaign — and the advertising platform
                  requires a tracking pixel (Meta Pixel, TikTok Pixel, Google Ads conversion tag),
                  we will: (a) update this Policy in advance; (b) update the cookie banner so
                  consent for advertising cookies is collected separately; (c) not load the pixel
                  unless you affirmatively opt in. We will not retro-fit pixels onto this Site
                  without separate consent.
                </p>
              </section>

              <section className="legal-section" id="do-not-use">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Cookies and trackers we do NOT use</h2>
                <p>
                  Listing what we don&apos;t use is more useful than listing what we do, because
                  the list of things we don&apos;t use is the long one. As of the date of this
                  Policy, the Site does not use any of the following:
                </p>
                <ul>
                  <li><strong>Google Analytics</strong> (universal, GA4, or any variant);</li>
                  <li><strong>Google Tag Manager;</strong></li>
                  <li><strong>Meta Pixel</strong> (Facebook / Instagram conversion tracking);</li>
                  <li><strong>TikTok Pixel;</strong></li>
                  <li><strong>Twitter/X Pixel;</strong></li>
                  <li><strong>LinkedIn Insight Tag;</strong></li>
                  <li><strong>Pinterest Tag;</strong></li>
                  <li><strong>Reddit Pixel;</strong></li>
                  <li><strong>Snap Pixel;</strong></li>
                  <li><strong>Microsoft Clarity, Hotjar, FullStory, or any session-replay tool;</strong></li>
                  <li><strong>Mixpanel, Amplitude, Heap, or other product analytics that profile users individually;</strong></li>
                  <li><strong>Browser fingerprinting libraries</strong> (FingerprintJS, ClientJS, similar);</li>
                  <li><strong>Cross-site advertising networks</strong> (DoubleClick, AppNexus, Criteo, similar);</li>
                  <li><strong>Affiliate-network tracking pixels;</strong></li>
                  <li><strong>Heatmap tools.</strong></li>
                </ul>
                <p>
                  This list is illustrative, not exhaustive. The principle is: we do not employ
                  technologies whose purpose is to identify, profile, or track visitors across
                  sessions or sites for marketing or analytics purposes.
                </p>
                <p>
                  If we ever introduce any of the above, we will update this Policy in advance,
                  update the cookie banner, and require affirmative consent.
                </p>
              </section>

              <section className="legal-section" id="consent">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">How we obtain consent</h2>
                <p>
                  Because we use only one first-party cookie and that cookie qualifies for the
                  ePrivacy Article 5(3) strictly-necessary exemption, prior consent is not legally
                  required for that cookie under EU/UK law. We display a cookie banner anyway, on
                  first visit, so visitors are informed before any technology is set on their
                  device.
                </p>
                <p>
                  The banner offers two clear options:
                </p>
                <ul>
                  <li><strong>Accept</strong> — records consent in the <code>merchant_cookie_consent</code> value as &ldquo;accepted.&rdquo; The banner does not reappear.</li>
                  <li><strong>Decline</strong> — records the choice as &ldquo;declined.&rdquo; The banner does not reappear. Because we do not set any non-strictly-necessary cookies anyway, declining does not change site functionality.</li>
                </ul>
                <p>
                  Where third-party cookies are introduced by an embedded service (YouTube,
                  Spotify, Apple Music, Bandsintown, MailerLite, Shopify when launched), the
                  consent mechanism of that third party governs. For YouTube specifically, we use
                  the <code>youtube-nocookie.com</code> embed domain where supported, which
                  defers Google cookies until interaction.
                </p>
              </section>

              <section className="legal-section" id="controls">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">How to control or remove cookies</h2>

                <h3 className="legal-h3">9.1 Our cookie</h3>
                <p>
                  Use the <strong>&ldquo;Clear cookie consent&rdquo;</strong> button on{' '}
                  <Link href="/your-privacy-choices#controls">Your Privacy Choices, Section 7</Link>.
                  This removes <code>merchant_cookie_consent</code> from the localStorage of the
                  browser you are using. The banner reappears on your next visit so you can make
                  a fresh choice. The control affects only the browser instance you click it from
                  — if you use multiple browsers or devices, each one has its own copy.
                </p>

                <h3 className="legal-h3">9.2 Third-party cookies (specific platforms)</h3>
                <p>
                  Cookies set by YouTube, Spotify, Apple Music, Bandsintown, MailerLite, and
                  Shopify (when launched) are managed in those platforms&apos; own preference
                  centres or via the controls in your browser:
                </p>
                <ul>
                  <li><strong>Google / YouTube:</strong> <a href="https://myaccount.google.com/privacycheckup" target="_blank" rel="noopener noreferrer">Google Privacy Checkup</a></li>
                  <li><strong>Spotify:</strong> <a href="https://www.spotify.com/account/privacy/" target="_blank" rel="noopener noreferrer">Spotify Privacy Settings</a></li>
                  <li><strong>Apple:</strong> <a href="https://privacy.apple.com/" target="_blank" rel="noopener noreferrer">Apple Privacy</a></li>
                  <li><strong>Bandsintown:</strong> Settings within your Bandsintown account, if you have one</li>
                  <li><strong>MailerLite:</strong> Unsubscribe link in any newsletter, or contact us per <Link href="#contact">Section 14</Link></li>
                </ul>
              </section>

              <section className="legal-section" id="browser-controls">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">Browser-level controls</h2>
                <p>
                  Every modern browser provides controls over cookies and similar storage. These
                  are the strongest controls available to you and we respect them — the Site
                  degrades gracefully if storage is unavailable.
                </p>
                <ul>
                  <li>
                    <strong>Block all cookies / storage</strong> — your browser&apos;s privacy
                    settings can refuse cookies entirely. Some embedded media may not function as
                    expected.
                  </li>
                  <li>
                    <strong>Block third-party cookies only</strong> — most modern browsers default
                    to this in private/incognito mode and increasingly in normal mode (Safari ITP,
                    Firefox ETP, Brave Shields). Affects embedded streaming players if you choose
                    to use them.
                  </li>
                  <li>
                    <strong>Use private / incognito mode</strong> — cookies are sandboxed to that
                    window and cleared when it closes.
                  </li>
                  <li>
                    <strong>Use a privacy-first browser</strong> such as Brave, Firefox with
                    strict tracking protection, or DuckDuckGo Browser.
                  </li>
                  <li>
                    <strong>Use a content-blocking extension</strong> such as uBlock Origin or
                    Privacy Badger.
                  </li>
                </ul>
                <p>
                  Browser-specific instructions:
                </p>
                <ul>
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
                  <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
                  <li><a href="https://brave.com/privacy-features/" target="_blank" rel="noopener noreferrer">Brave</a></li>
                </ul>
              </section>

              <section className="legal-section" id="gpc-dnt">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">GPC and Do Not Track</h2>
                <p>
                  We honor the <strong>Global Privacy Control (GPC)</strong> signal where your
                  browser sends one. Because we do not sell or share personal information and do
                  not load advertising trackers, the practical effect of GPC on this Site is
                  preventive: if our practices ever change, the GPC signal you have already sent
                  will be honored.
                </p>
                <p>
                  We detect the older <strong>Do Not Track (DNT)</strong> header where present
                  but do not rely on it as a primary signal — DNT was never adopted as a binding
                  standard and has been removed from many modern browsers.
                </p>
                <p>
                  See <Link href="/your-privacy-choices#gpc">Your Privacy Choices, Section 5</Link> for
                  a real-time check of whether your browser is sending GPC.
                </p>
              </section>

              <section className="legal-section" id="children">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">Children</h2>
                <p>
                  This Site is directed to a general adult audience interested in the artist&apos;s
                  music. We do not knowingly target advertising or analytics to children, and we
                  do not knowingly collect personal information from children under 13 (or, where
                  the local law of a visitor sets a higher age such as 16 in some EU member
                  states, that higher age).
                </p>
                <p>
                  If you are a parent or guardian and you believe your child has interacted with
                  the Site in a way that has created a record we hold, contact us per{' '}
                  <Link href="#contact">Section 14</Link> and we will delete the record.
                </p>
              </section>

              <section className="legal-section" id="changes">
                <span className="legal-section-num">Section 13</span>
                <h2 className="legal-h2">Changes and change log</h2>
                <p>
                  We will update this Policy when our use of cookies and similar technologies
                  changes. The version, effective date, and last-updated date at the top of this
                  page reflect the current iteration. Material changes will be summarized in the
                  change log below.
                </p>

                <h3 className="legal-h3">Change log</h3>
                <table className="legal-table" style={{ marginTop: 16 }}>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Version</th>
                      <th>Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>03 May 2026</td>
                      <td>1.0</td>
                      <td>Initial publication. One first-party storage value documented; YouTube, Spotify, Apple Music, Bandsintown, MailerLite, and Vercel disclosed as conditional third parties.</td>
                    </tr>
                  </tbody>
                </table>

                <p style={{ marginTop: 20 }}>
                  Future entries (Shopify launch, analytics adoption decisions, addition or removal
                  of any embed) will be appended to this table.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 14</span>
                <h2 className="legal-h2">Contact</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">Privacy contact</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music — Privacy</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Email: <a href="mailto:antheramusichq@gmail.com?subject=Cookies%20Policy">antheramusichq@gmail.com</a><br />
                    Subject line: <strong>&ldquo;Cookies Policy&rdquo;</strong> for inquiries specifically about this Policy<br />
                    Web: <Link href="/">musicalymerchant.com</Link><br />
                    Related pages: <Link href="/privacy">Privacy Policy</Link> · <Link href="/your-privacy-choices">Your Privacy Choices</Link> · <Link href="/terms">Terms of Use</Link>
                  </p>
                </div>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. The cookie inventory above is the actual inventory — not a hypothetical disclosure designed to maximise legal cover.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
