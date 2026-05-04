import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Accessibility',
  description: 'Accessibility statement for musicalymerchant.com — design principles, technical implementation, known limitations, and how to report issues. Anthera Music aims for WCAG 2.2 Level AA conformance.',
  openGraph: { url: '/accessibility', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const SECTIONS = [
  { id: 'commitment',     label: 'Our commitment' },
  { id: 'standard',       label: 'Standard we aim for' },
  { id: 'implementation', label: 'What we have implemented' },
  { id: 'tested',         label: 'How we test' },
  { id: 'limitations',    label: 'Known limitations' },
  { id: 'third-party',    label: 'Third-party content' },
  { id: 'feedback',       label: 'Reporting an accessibility barrier' },
  { id: 'response',       label: 'Our response commitment' },
  { id: 'compatibility',  label: 'Browser and assistive technology' },
  { id: 'standards',      label: 'Legal and regulatory standards' },
  { id: 'review',         label: 'Review and updates' },
  { id: 'contact',        label: 'Contact' },
]

export default function AccessibilityPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/playing-guitar.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Accessibility</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Accessibility.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            How we approach accessibility on musicalymerchant.com — what we&apos;ve built, what
            we&apos;re still working on, and how to tell us when something isn&apos;t working
            for you.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 02 May 2026</span>
            <span><strong>Last updated</strong> 02 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Accessibility statement">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Honest framing</span>
            <p>
              This statement describes our current accessibility practices and ambitions in good faith.
              <strong> We aim for, but do not yet claim full conformance with, WCAG 2.2 Level AA.</strong> No
              comprehensive third-party accessibility audit has been completed. We treat accessibility as
              continuous work, not a one-time certification. If something on this site is not working for you,
              please tell us — see <Link href="#feedback">Section 7</Link>.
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

              <section className="legal-section" id="commitment">
                <span className="legal-section-num">Section 1</span>
                <h2 className="legal-h2">Our commitment</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    Merchant&apos;s music is for everyone. The website should be too. We design and build with
                    accessibility in mind, we test as we go, and we fix what we find — or what you tell us about.
                  </p>
                </div>
                <p>
                  Anthera Music is committed to making musicalymerchant.com usable by the widest possible audience,
                  including people with visual, auditory, motor, cognitive, and other disabilities. We treat
                  accessibility as a foundational design constraint rather than a post-launch checklist.
                </p>
                <p>
                  This commitment extends beyond legal compliance. A reggae and dancehall catalog with
                  international ambition is, by definition, for a global audience — including listeners using screen
                  readers, listeners on slow connections in the Caribbean and Africa, listeners with reduced motion
                  sensitivities, and listeners who navigate the web by keyboard alone.
                </p>
              </section>

              <section className="legal-section" id="standard">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">Standard we aim for</h2>
                <p>
                  We design and develop musicalymerchant.com to align with the{' '}
                  <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">
                    Web Content Accessibility Guidelines (WCAG) 2.2, Level AA
                  </a>, published by the W3C Web Accessibility Initiative. WCAG 2.2 AA is the international
                  consensus standard referenced by accessibility law in most jurisdictions including the United
                  States (ADA, Section 508), the European Union (European Accessibility Act, EN 301 549), the
                  United Kingdom (Equality Act 2010), Canada (Accessible Canada Act), and Australia (DDA).
                </p>
                <p>
                  WCAG 2.2 AA defines four principles for accessible content:
                </p>
                <ul>
                  <li><strong>Perceivable.</strong> Information and interface elements must be presentable to users in ways they can perceive.</li>
                  <li><strong>Operable.</strong> Interface elements and navigation must be operable by all users, including those who cannot use a mouse.</li>
                  <li><strong>Understandable.</strong> Information and interface operation must be understandable.</li>
                  <li><strong>Robust.</strong> Content must be robust enough to be interpreted reliably by a wide variety of user agents, including current and future assistive technologies.</li>
                </ul>
                <p>
                  We aim for Level AA conformance and exceed Level A on most success criteria. We do not claim Level AAA conformance, which W3C itself notes is not recommended as a general policy because it is not possible to satisfy all AAA criteria for all content.
                </p>
              </section>

              <section className="legal-section" id="implementation">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">What we have implemented</h2>
                <p>
                  The following accessibility techniques are currently implemented on musicalymerchant.com:
                </p>

                <h3 className="legal-h3">3.1 Structure and semantics</h3>
                <ul>
                  <li><strong>Single H1 per page</strong> identifying the page topic, with proper H2/H3 heading hierarchy beneath it (verified across all 24 pages).</li>
                  <li><strong>Semantic HTML5 landmarks</strong> — <code>{'<header>'}</code>, <code>{'<nav>'}</code>, <code>{'<main>'}</code>, <code>{'<footer>'}</code>, <code>{'<section>'}</code>, <code>{'<article>'}</code> — used to define page regions for assistive technology.</li>
                  <li><strong>ARIA labels and labelledby</strong> on sections, navigation, and interactive elements.</li>
                  <li><strong>Lists marked up as lists</strong> (<code>{'<ul>'}</code>, <code>{'<ol>'}</code>, <code>{'<dl>'}</code>) rather than styled divs.</li>
                  <li><strong>Skip-to-main-content link</strong> available at the top of every page for keyboard users.</li>
                  <li><strong>Page titles unique per page</strong> in the format <em>Page Name · Merchant</em>.</li>
                </ul>

                <h3 className="legal-h3">3.2 Imagery</h3>
                <ul>
                  <li><strong>Alt text on every image</strong> conveying meaning. Decorative images (background photographs, dividers) are marked <code>alt=&quot;&quot;</code> and <code>aria-hidden=&quot;true&quot;</code> so they are not announced to screen readers.</li>
                  <li><strong>Photographs include subject and context</strong> in their alt text where relevant (for example, &ldquo;Merchant — studio portrait&rdquo;).</li>
                  <li><strong>Album artwork includes the release title</strong> in alt text for every release page and aggregate listing.</li>
                </ul>

                <h3 className="legal-h3">3.3 Color and contrast</h3>
                <ul>
                  <li><strong>Body text and primary headings</strong> meet or exceed WCAG 2.2 AA contrast ratio (4.5:1 normal text, 3:1 large text) against the dark theme background.</li>
                  <li><strong>Interactive elements</strong> (buttons, links) meet 3:1 contrast against adjacent content per WCAG 2.2 success criterion 1.4.11.</li>
                  <li><strong>Color is not the sole means</strong> of conveying information — out-now status, for example, is communicated by both gold accent and a text label (&ldquo;Out now&rdquo;).</li>
                </ul>

                <h3 className="legal-h3">3.4 Keyboard navigation</h3>
                <ul>
                  <li><strong>Every interactive element</strong> on the site is reachable and operable using a keyboard alone.</li>
                  <li><strong>Focus indicators are visible</strong> on all focusable elements; we do not suppress the browser default focus outline without providing a clear replacement.</li>
                  <li><strong>Logical tab order</strong> follows visual order on every page.</li>
                  <li><strong>Mobile menu and overlay dialogs</strong> trap focus appropriately when open and return focus to the trigger element when closed.</li>
                </ul>

                <h3 className="legal-h3">3.5 Forms and inputs</h3>
                <ul>
                  <li><strong>Every form input has a programmatically associated label</strong>, even where the visual design uses a placeholder-only style.</li>
                  <li><strong>The newsletter form</strong> uses <code>autocomplete=&quot;email&quot;</code>, <code>type=&quot;email&quot;</code>, and an explicit <code>required</code> attribute for browser validation.</li>
                  <li><strong>Form errors</strong> are announced and explained in plain language, not communicated by color alone.</li>
                </ul>

                <h3 className="legal-h3">3.6 Motion and animation</h3>
                <ul>
                  <li><strong>Motion is restrained.</strong> We use scroll-triggered fade-ins on certain sections; no parallax, no auto-playing carousels, no continuously animating decorative elements.</li>
                  <li><strong>Auto-playing media is muted</strong> by default, where present at all.</li>
                  <li><strong>Reduced-motion preferences</strong> (<code>prefers-reduced-motion: reduce</code>) are respected — animations are disabled or shortened for users who request reduced motion.</li>
                </ul>

                <h3 className="legal-h3">3.7 Responsive and zoom support</h3>
                <ul>
                  <li><strong>The site is fully responsive</strong> from approximately 320px (small phone) to 1600px (large desktop) with no horizontal scrolling at common breakpoints.</li>
                  <li><strong>Page zoom up to 200%</strong> is supported without loss of content or functionality.</li>
                  <li><strong>Text remains readable</strong> at 200% zoom; interactive targets remain large enough to operate.</li>
                </ul>

                <h3 className="legal-h3">3.8 Performance considerations</h3>
                <ul>
                  <li><strong>Page weight is restrained</strong> with average page sizes under 100 KB of HTML.</li>
                  <li><strong>Images are served in modern formats</strong> (WebP and AVIF where supported) and sized appropriately for the viewport.</li>
                  <li><strong>Slow connections are considered.</strong> The site is designed to remain functional on cellular and lower-bandwidth connections common in Caribbean and African markets where Merchant&apos;s audience lives.</li>
                </ul>
              </section>

              <section className="legal-section" id="tested">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">How we test</h2>
                <p>Our current testing approach combines automated and manual methods:</p>

                <h3 className="legal-h3">4.1 Automated</h3>
                <ul>
                  <li><strong>Build-time automated checks</strong> verify structural elements such as alt-text presence on images, single-H1-per-page, semantic landmark presence, and proper ARIA attribution.</li>
                  <li><strong>Browser-based audits</strong> (Lighthouse, axe-core) are run during development on representative pages.</li>
                </ul>

                <h3 className="legal-h3">4.2 Manual</h3>
                <ul>
                  <li><strong>Keyboard-only navigation</strong> is exercised on each page during development.</li>
                  <li><strong>Screen-reader review</strong> is performed using VoiceOver (macOS / iOS) and NVDA (Windows) on key user journeys.</li>
                  <li><strong>200% zoom testing</strong> verifies text reflow and interactive target preservation.</li>
                  <li><strong>Reduced-motion preference testing</strong> verifies that motion-respecting CSS is honored.</li>
                </ul>

                <h3 className="legal-h3">4.3 What we have not yet completed</h3>
                <p>
                  No comprehensive third-party accessibility audit (such as a VPAT/ACR or formal WCAG 2.2 AA audit
                  by a certified accessibility consultancy) has been performed. We intend to commission one within
                  the first twelve months of operation and will publish the resulting Accessibility Conformance
                  Report when complete.
                </p>
              </section>

              <section className="legal-section" id="limitations">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Known limitations</h2>
                <p>
                  We are honest about gaps. The following limitations are known and are being worked on:
                </p>
                <ul>
                  <li>
                    <strong>Embedded YouTube videos</strong> rely on the YouTube player&apos;s built-in accessibility,
                    which we do not control. Captions and transcripts are provided where available, but not all
                    catalog videos currently have captions. We are working with the artist&apos;s team to caption all
                    music videos prior to the August 28, 2026 LP launch.
                  </li>
                  <li>
                    <strong>Spotify embed</strong> is rendered as an iframe and inherits Spotify&apos;s accessibility
                    behavior. Users requiring full keyboard or screen-reader access can use the linked
                    Spotify artist page directly via the &ldquo;Open in Spotify&rdquo; control.
                  </li>
                  <li>
                    <strong>Image-heavy gallery pages</strong> (Photos page) carry alt text on every image but do
                    not provide extended descriptions. Photographers and editorial captions are credited where
                    available; photographs without verified credits are noted as such.
                  </li>
                  <li>
                    <strong>Documents in PDF format</strong> (press kits, biographical one-sheets) are made available
                    as PDFs for industry distribution. PDF accessibility tagging is in progress; an HTML
                    equivalent of the press kit content is available on the <Link href="/press">Press page</Link>.
                  </li>
                  <li>
                    <strong>Lyrics</strong> are not yet published on individual release pages. We plan to add
                    properly structured lyric content per release before the LP launch.
                  </li>
                  <li>
                    <strong>Captions and transcripts for audio-only material</strong> (interviews, behind-the-scenes
                    audio) are not yet systematic. We will provide transcripts for all audio material going forward.
                  </li>
                </ul>
              </section>

              <section className="legal-section" id="third-party">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Third-party content</h2>
                <p>
                  This Site embeds and links to third-party services including Spotify, Apple Music, YouTube,
                  Tidal, Audiomack, Amazon Music, SoundCloud, Deezer, ONErpm smart links, MailerLite, and
                  Bandsintown. The accessibility of those third-party platforms is governed by the policies and
                  practices of those platforms, not by Anthera Music.
                </p>
                <p>
                  Where a third-party service presents an accessibility barrier that affects the experience of
                  using musicalymerchant.com, we will work with you to provide an alternative path to the same
                  information or functionality where reasonably possible. Please tell us — see
                  <Link href="#feedback"> Section 7</Link>.
                </p>
              </section>

              <section className="legal-section" id="feedback">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Reporting an accessibility barrier</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">If something is not working for you</span>
                  <p>
                    Email us at <a href="mailto:antheramusichq@gmail.com?subject=Accessibility%20Issue">antheramusichq@gmail.com</a> with
                    the subject line <strong>&ldquo;Accessibility Issue&rdquo;</strong> and we will respond within
                    five business days.
                  </p>
                </div>
                <p>If you encounter an accessibility barrier on musicalymerchant.com, please contact us with as much detail as you can share comfortably:</p>
                <ul>
                  <li>The page URL where the issue occurred;</li>
                  <li>A description of the issue (what you tried to do and what happened);</li>
                  <li>The assistive technology, browser, and operating system you were using, if you know;</li>
                  <li>How you would prefer us to follow up — by email reply, alternative format, or other means.</li>
                </ul>
                <p>
                  You do not need to identify yourself, disclose a disability, or use any technical accessibility
                  vocabulary. A short message like &ldquo;The signup form on the homepage isn&apos;t working with my
                  screen reader&rdquo; is sufficient.
                </p>
              </section>

              <section className="legal-section" id="response">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">Our response commitment</h2>
                <p>When you report an accessibility barrier, we commit to:</p>
                <ul>
                  <li><strong>Acknowledge your report within five (5) business days,</strong> confirming we have received it and providing a tracking reference.</li>
                  <li><strong>Investigate and respond substantively within fifteen (15) business days,</strong> with either a fix, a workaround, an alternative path to the information, or a clear statement of when the fix is planned.</li>
                  <li><strong>Provide an alternative format on request</strong> — if a particular page or document is not accessible to you, we will work to provide the same content in a format that is.</li>
                  <li><strong>Treat each report as a learning input,</strong> updating our development practices so the same barrier does not recur.</li>
                </ul>
                <p>
                  We do not currently have a formal escalation procedure beyond this. If a response from the
                  primary accessibility contact is not satisfactory, you may write directly to{' '}
                  <a href="mailto:antheramusichq@gmail.com?subject=Accessibility%20Escalation">antheramusichq@gmail.com</a> with
                  the subject line &ldquo;Accessibility Escalation&rdquo; for review by Anthera Music management.
                </p>
              </section>

              <section className="legal-section" id="compatibility">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">Browser and assistive technology compatibility</h2>
                <p>
                  We aim for the site to function with the most recent two major versions of the following
                  browsers: Google Chrome, Apple Safari, Mozilla Firefox, and Microsoft Edge. Mobile equivalents
                  (Safari on iOS, Chrome on Android) are part of our primary development target.
                </p>
                <p>
                  We aim for compatibility with the following assistive technologies on those browsers:
                </p>
                <ul>
                  <li><strong>VoiceOver</strong> on macOS (Safari) and iOS (Safari);</li>
                  <li><strong>NVDA</strong> on Windows (Chrome, Firefox);</li>
                  <li><strong>TalkBack</strong> on Android (Chrome);</li>
                  <li><strong>JAWS</strong> on Windows (where reasonably testable).</li>
                </ul>
                <p>
                  Older browsers may render the site with reduced visual fidelity but should retain core content
                  and functionality. If you need to access the site on an older browser or specific assistive
                  technology configuration that is not working, please contact us — we will help.
                </p>
              </section>

              <section className="legal-section" id="standards">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">Legal and regulatory standards we consider</h2>
                <p>
                  Anthera Music is established in The Bahamas and operates musicalymerchant.com for an international
                  audience. Our accessibility approach is informed by the following frameworks:
                </p>
                <ul>
                  <li><strong>WCAG 2.2 Level AA</strong> (W3C Web Content Accessibility Guidelines) — our primary technical standard.</li>
                  <li><strong>Americans with Disabilities Act (ADA)</strong> — interpreted to apply to public-facing commercial websites under the federal courts&apos; current readings (<em>Robles v. Domino&apos;s</em>, <em>Gil v. Winn-Dixie</em>, etc.).</li>
                  <li><strong>Section 508 of the U.S. Rehabilitation Act</strong> — applicable to federal procurement; we use Section 508 standards as a reference where they extend WCAG.</li>
                  <li><strong>European Accessibility Act (Directive 2019/882)</strong> — applies progressively to services in the EU; we monitor implementation.</li>
                  <li><strong>EN 301 549</strong> — the European harmonised standard for ICT accessibility.</li>
                  <li><strong>UK Equality Act 2010</strong> — duty to make reasonable adjustments for disabled users.</li>
                  <li><strong>Accessible Canada Act</strong> and provincial accessibility law (AODA).</li>
                  <li><strong>Australian Disability Discrimination Act 1992.</strong></li>
                </ul>
                <p>
                  This list is illustrative, not a claim of full conformance with each. Where any specific
                  jurisdictional standard applies to a user&apos;s situation and we have fallen short, we ask to be
                  told so we can fix it.
                </p>
              </section>

              <section className="legal-section" id="review">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">Review and updates</h2>
                <p>
                  This Accessibility Statement is reviewed at least annually and updated whenever significant
                  changes are made to the site, when our testing procedures change, or when we receive substantive
                  feedback that warrants documentation.
                </p>
                <p>
                  The version number, effective date, and last-updated date at the top of this page reflect the
                  current iteration. Material updates will be summarized at the top of the next published version.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">Contact</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">Accessibility contact</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music — Accessibility</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Email: <a href="mailto:antheramusichq@gmail.com?subject=Accessibility%20Issue">antheramusichq@gmail.com</a><br />
                    Subject line: <strong>&ldquo;Accessibility Issue&rdquo;</strong> (or &ldquo;Accessibility Escalation&rdquo; for unresolved matters)<br />
                    Response time: 5 business days for acknowledgement, 15 business days for substantive response<br />
                    Web: <Link href="/">musicalymerchant.com</Link>
                  </p>
                </div>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. Accessibility is continuous work. Tell us when we miss something.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
