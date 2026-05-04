import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for musicalymerchant.com — what we collect, legal bases, GDPR/CCPA/PIPEDA rights, retention, AI/ML training reservation. Operated by Anthera Music.',
  openGraph: { url: '/privacy', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const SECTIONS = [
  { id: 'summary', label: 'At-a-Glance Summary' },
  { id: 'who-we-are', label: 'Who We Are (Controller Identity)' },
  { id: 'scope', label: 'Scope and Application' },
  { id: 'definitions', label: 'Definitions' },
  { id: 'what-we-collect', label: 'Personal Data We Collect' },
  { id: 'sources', label: 'Sources of Personal Data' },
  { id: 'purposes', label: 'Purposes of Processing' },
  { id: 'legal-bases', label: 'Legal Bases for Processing' },
  { id: 'sensitive', label: 'Sensitive and Special-Category Data' },
  { id: 'cookies', label: 'Cookies and Similar Technologies' },
  { id: 'sharing', label: 'How We Share Personal Data' },
  { id: 'processors', label: 'Service Providers and Sub-Processors' },
  { id: 'international', label: 'International Data Transfers' },
  { id: 'retention', label: 'Data Retention' },
  { id: 'security', label: 'Security Measures' },
  { id: 'your-rights', label: 'Your Rights and Choices' },
  { id: 'gdpr', label: 'EU/UK GDPR Disclosures' },
  { id: 'ccpa', label: 'California Privacy Rights (CCPA/CPRA)' },
  { id: 'other-states', label: 'Other U.S. State Rights' },
  { id: 'canada', label: 'Canada (PIPEDA / Quebec Law 25)' },
  { id: 'bahamas', label: 'Bahamas Data Protection Act' },
  { id: 'children', label: 'Children\'s Privacy' },
  { id: 'ai-reservation', label: 'AI / Machine Learning Reservation' },
  { id: 'do-not-track', label: 'Do Not Track and GPC Signals' },
  { id: 'changes', label: 'Changes to This Policy' },
  { id: 'contact', label: 'Contact and Complaints' },
]

export default function PrivacyPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/golden-hour.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Privacy Policy</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Privacy.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            What personal data we collect, why we collect it, how we use it, who we share it with,
            how long we keep it, and the rights you have to control any of the above. Plain language
            up top, full legal text below.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 02 May 2026</span>
            <span><strong>Last updated</strong> 02 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Privacy Policy">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Important Notice</span>
            <p>
              This Privacy Policy was prepared by the operator of musicalymerchant.com to describe current data
              practices, applicable legal bases, and the rights of visitors under multiple privacy frameworks.
              <strong> It is not legal advice and is not a substitute for review by qualified privacy counsel
              admitted in your jurisdiction.</strong> Anthera Music recommends that any party relying on this
              document — particularly for compliance, regulatory, or dispute-resolution purposes — obtain
              independent legal review. Material changes will be announced by email to active newsletter
              subscribers and reflected in the version and effective date above.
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
                <h2 className="legal-h2">At-a-Glance Summary</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">The short version</span>
                  <p>
                    We collect minimal information — essentially your email if you subscribe, and anonymous
                    usage analytics. We use it to send the newsletter and improve the site. We don&apos;t sell it,
                    we don&apos;t share it with brands, and we don&apos;t allow it to be used to train AI. You can
                    access it, correct it, or delete it by emailing us. The detailed text below explains every
                    line of that.
                  </p>
                </div>

                <h3 className="legal-h3">What we collect</h3>
                <ul>
                  <li>Email addresses you submit to our newsletter form (via MailerLite);</li>
                  <li>Anonymous usage analytics — pages visited, country (city-level only), referring source, browser type;</li>
                  <li>Anything you voluntarily send us by email or through the contact form;</li>
                  <li>Standard server logs (IP address, request timestamp, user-agent) for security and rate-limiting purposes.</li>
                </ul>

                <h3 className="legal-h3">What we don&apos;t collect</h3>
                <ul>
                  <li>Names, addresses, telephone numbers — unless you choose to email them to us;</li>
                  <li>Payment card data — we don&apos;t process payments on this site (when commerce launches, payment will run through Shopify/Stripe);</li>
                  <li>Health data, biometric data, precise location, religious/political/sexual-orientation data, or any other sensitive special-category data under GDPR Art. 9;</li>
                  <li>Information about children under 13.</li>
                </ul>

                <h3 className="legal-h3">What we never do</h3>
                <ul>
                  <li>Sell your personal data to anyone, ever;</li>
                  <li>Share newsletter subscriber lists with brands, sponsors, or third-party marketers;</li>
                  <li>Allow our content or your data to be used as training data for AI/ML systems;</li>
                  <li>Use behavioural retargeting, pixel-based ad tracking, or fingerprinting analytics.</li>
                </ul>
              </section>

              <section className="legal-section" id="who-we-are">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">Who We Are (Controller Identity)</h2>
                <p>
                  The data controller responsible for the personal data described in this Privacy Policy is:
                </p>
                <div className="legal-callout">
                  <span className="legal-callout-label">Data Controller</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 12 }}>
                    <strong>Anthera Music</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Privacy contact: <a href="mailto:antheramusichq@gmail.com?subject=Privacy%20Inquiry">antheramusichq@gmail.com</a><br />
                    Subject line for privacy matters: <strong>&ldquo;Privacy Request&rdquo;</strong>
                  </p>
                </div>
                <p>
                  Anthera Music operates musicalymerchant.com (the &ldquo;Site&rdquo;) on behalf of the recording artist
                  Merchant (Ricardo Renford Nicholson) and determines the purposes and means of processing
                  personal data described herein.
                </p>
                <p>
                  <strong>GDPR Art. 37 — Data Protection Officer.</strong> Under GDPR Art. 37, designation of a formal
                  Data Protection Officer is mandatory only where processing involves regular and systematic monitoring
                  of data subjects on a large scale, or large-scale processing of special-category data. Our processing
                  activities do not meet either threshold, and no DPO is designated under GDPR.
                </p>
                <p>
                  <strong>Bahamas Data Protection Act — Designated Data Controller Representative.</strong> Anthera
                  Music designates the Privacy Contact at the email address above as the responsible representative
                  for purposes of the Bahamas Data Protection (Privacy of Personal Information) Act, 2003 (the
                  &ldquo;Bahamas DPA&rdquo;), including Section 8 (registration and notification obligations) and
                  Section 9 (data-subject rights handling). Inquiries from the Office of the Data Protection
                  Commissioner of The Bahamas should be addressed to that contact.
                </p>
                <p>
                  <strong>EU and UK Representative — GDPR Art. 27.</strong> Anthera Music is established in The
                  Bahamas. GDPR Art. 27 requires non-EU controllers offering goods or services to data subjects in
                  the European Union, or monitoring their behaviour, to designate a representative in the Union, with
                  a narrow exception for processing that is occasional, does not involve large-scale special-category
                  data, and is unlikely to result in a risk to data subjects.
                </p>
                <p>
                  Anthera Music takes the position that its current processing — limited to a newsletter list and
                  occasional editorial correspondence with a non-targeted, non-tracked audience — falls within the
                  Art. 27(2) exception for processing that is &ldquo;occasional&rdquo; and low-risk. We acknowledge
                  this analysis is fact-specific and may change as our subscriber base, marketing reach, or processing
                  activities expand. We will appoint and publicly disclose an EU representative (and a UK
                  representative under the UK GDPR) before crossing into regular, large-scale, or higher-risk
                  processing of EU/UK data subjects, and in any event before launching commerce that ships to the EU
                  or UK. The Privacy Contact above remains the operational point of contact in the interim.
                </p>
              </section>

              <section className="legal-section" id="scope">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">Scope and Application</h2>
                <p>This Privacy Policy applies to:</p>
                <ul>
                  <li>The musicalymerchant.com website and any subdomains operated by Anthera Music;</li>
                  <li>Email correspondence with Anthera Music addresses listed on the Site;</li>
                  <li>The Merchant newsletter operated through MailerLite;</li>
                  <li>Future commerce operations launched on or through the Site (with additional terms appended at launch).</li>
                </ul>
                <p>This Privacy Policy <strong>does not</strong> apply to:</p>
                <ul>
                  <li>
                    Third-party platforms where Merchant content is distributed or embedded — including Spotify,
                    Apple Music, YouTube, Tidal, Audiomack, Amazon Music, SoundCloud, ONErpm, Bandsintown,
                    Instagram, TikTok, Facebook, X, Linktree, Wikipedia, MailerLite, and any other platform with
                    its own privacy policy. Your use of those platforms is governed by their respective policies;
                  </li>
                  <li>
                    Live performance venues, festivals, or merchandise vendors operating their own data collection
                    in connection with Merchant performances or releases.
                  </li>
                </ul>
                <p>
                  When you click an outbound link or interact with embedded content on the Site, you may leave the
                  control of Anthera Music and enter the privacy environment of the receiving service. We have no
                  control over the data practices of those services.
                </p>
                <p>
                  <strong>Notice format.</strong> This Policy is intended to satisfy the information-disclosure
                  requirements of GDPR Articles 13 (data collected from the data subject) and 14 (data collected
                  from third parties), the &ldquo;notice at collection&rdquo; requirements of CCPA/CPRA Cal. Civ.
                  Code § 1798.100(b), and analogous transparency requirements of other applicable frameworks.
                </p>
              </section>

              <section className="legal-section" id="definitions">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">Definitions</h2>
                <dl style={{ margin: 0 }}>
                  <div className="legal-definition">
                    <dt>&ldquo;Personal Data&rdquo; or &ldquo;Personal Information&rdquo;</dt>
                    <dd>Any information relating to an identified or identifiable natural person, as defined under GDPR Art. 4(1), CCPA Cal. Civ. Code § 1798.140(v), and equivalent definitions in other applicable laws.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Processing&rdquo;</dt>
                    <dd>Any operation performed on Personal Data, whether automated or not, including collection, recording, storage, retrieval, use, disclosure, transmission, and erasure (GDPR Art. 4(2)).</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Controller&rdquo; / &ldquo;Business&rdquo;</dt>
                    <dd>The party that determines the purposes and means of processing Personal Data. For the Site, the Controller and Business is Anthera Music.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Processor&rdquo; / &ldquo;Service Provider&rdquo;</dt>
                    <dd>A party that processes Personal Data on behalf of and under the instructions of the Controller (e.g., MailerLite, Vercel).</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Data Subject&rdquo; / &ldquo;Consumer&rdquo;</dt>
                    <dd>The natural person to whom Personal Data relates — i.e., you.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Sale&rdquo; (of Personal Data)</dt>
                    <dd>The exchange of Personal Data for monetary or other valuable consideration (CCPA/CPRA). <strong>Anthera Music does not sell Personal Data under any definition.</strong></dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Share&rdquo; (CCPA/CPRA)</dt>
                    <dd>Disclosure of Personal Data to a third party for cross-context behavioural advertising. <strong>Anthera Music does not share Personal Data for behavioural advertising.</strong></dd>
                  </div>
                </dl>
              </section>

              <section className="legal-section" id="what-we-collect">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Personal Data We Collect</h2>

                <h3 className="legal-h3">5.1 Data You Provide Directly</h3>
                <ul>
                  <li>
                    <strong>Email Address.</strong> When you subscribe to the newsletter on the
                    <Link href="/signup"> signup page</Link>, in the homepage hero, or via the inline forms on
                    music, photos, or shop pages, you submit your email address. The form does not require
                    name, location, or any other field.
                  </li>
                  <li>
                    <strong>Email Correspondence.</strong> When you email any address listed on the Site
                    (antheramusichq@gmail.com, merchantking2000@gmail.com, or category-specific addresses on the
                    contact page), the contents of your email — including any name, signature, or attachments
                    you include — are received and stored in our email systems.
                  </li>
                  <li>
                    <strong>Press Kit Requests.</strong> When you request hi-resolution photography or press
                    materials, you may voluntarily provide your name, publication, role, and a description of
                    intended use.
                  </li>
                </ul>

                <h3 className="legal-h3">5.2 Data Collected Automatically</h3>
                <ul>
                  <li>
                    <strong>Server Access Logs.</strong> Our hosting provider (Vercel) records standard
                    server access logs including IP address, timestamp, requested URL, user-agent string, and
                    referring URL. These logs are retained for security, abuse prevention, and rate-limiting
                    purposes. IP addresses are not linked to other identifiers and are deleted in accordance with
                    Vercel&apos;s standard retention practices (typically 30 days).
                  </li>
                  <li>
                    <strong>Aggregated Analytics.</strong> As of the effective date of this Policy, no analytics
                    provider has been activated on the Site. Anthera Music intends to deploy a privacy-preserving
                    analytics solution (such as Plausible Analytics or Fathom) that does not use cookies, does not
                    fingerprint visitors, and does not collect individually identifying data. If activated, the data
                    captured will be limited to aggregated page-view counts, country derived from IP at collection
                    time but not stored, referring source, browser family, and screen-size category. We will update
                    this Policy and increment the version number prior to activating any analytics provider.
                  </li>
                  <li>
                    <strong>Local Storage Cookie Equivalent.</strong> One key —
                    <code style={{ background: 'var(--bg-raised)', padding: '2px 8px', borderRadius: 4, fontSize: 13, marginLeft: 4, marginRight: 4 }}>merchant_cookie_consent</code> —
                    stored in your browser&apos;s localStorage records whether you have dismissed or interacted with
                    our cookie banner. This is a browser-side technical mechanism and is not transmitted to our
                    servers.
                  </li>
                </ul>

                <h3 className="legal-h3">5.3 Data Collected by Embedded Third-Party Content</h3>
                <p>
                  Embedded media — including the Spotify player, embedded YouTube videos, and any future
                  Bandsintown, Instagram, or TikTok embeds — set their own cookies and may collect data when their
                  iframes load on the Site. This data is collected by those third parties under their own privacy
                  policies, not by Anthera Music. We list these in <Link href="#processors">Section 12</Link>.
                </p>

                <h3 className="legal-h3">5.4 Data We Do Not Collect</h3>
                <p>
                  We do not collect: full name (unless you provide it); postal address; telephone number; payment
                  card information; government-issued identification; precise geolocation (GPS-level); biometric
                  data; health data; data revealing racial or ethnic origin, political opinions, religious or
                  philosophical beliefs, trade-union membership, sex life, or sexual orientation; criminal
                  conviction data; or any other special-category data under GDPR Art. 9.
                </p>
              </section>

              <section className="legal-section" id="sources">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Sources of Personal Data</h2>
                <p>The Personal Data we hold comes from one of three sources:</p>
                <ol style={{ paddingLeft: 22, color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.72, marginBottom: 16 }}>
                  <li style={{ marginBottom: 10 }}>
                    <strong>Directly from you</strong> — newsletter signups, contact-form submissions, email
                    correspondence, and press requests.
                  </li>
                  <li style={{ marginBottom: 10 }}>
                    <strong>Automatically from your device or browser</strong> — IP address, user-agent, referring
                    URL, and equivalent technical data captured by our hosting infrastructure.
                  </li>
                  <li style={{ marginBottom: 10 }}>
                    <strong>From third-party platforms only when you initiate the connection</strong> — for
                    example, if you reach the Site by clicking a campaign link from MailerLite, the link may carry
                    a campaign identifier; if you embed a Bandsintown RSVP, that interaction is handled by
                    Bandsintown.
                  </li>
                </ol>
                <p>
                  We do not purchase, license, or otherwise acquire Personal Data from data brokers, list vendors,
                  or third-party aggregators.
                </p>
              </section>

              <section className="legal-section" id="purposes">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Purposes of Processing</h2>
                <p>We process Personal Data for the following limited purposes:</p>
                <ul>
                  <li>
                    <strong>To deliver the newsletter.</strong> Sending you release announcements, tour news,
                    studio notes, and merchandise launch information you have subscribed to receive.
                  </li>
                  <li>
                    <strong>To respond to your inquiries.</strong> Replying to email correspondence and
                    contact-form submissions for booking, press, sync licensing, fan mail, or other matters.
                  </li>
                  <li>
                    <strong>To fulfil press and media requests.</strong> Sending hi-resolution photography,
                    press kits, or other editorial materials at your request.
                  </li>
                  <li>
                    <strong>To operate, secure, and improve the Site.</strong> Keeping the Site running,
                    detecting abuse, preventing denial-of-service attacks, debugging errors, and improving
                    performance through aggregated, non-identifying analytics.
                  </li>
                  <li>
                    <strong>To comply with legal obligations.</strong> Responding to lawful subpoenas, court
                    orders, regulatory inquiries, and other legal process.
                  </li>
                  <li>
                    <strong>To enforce our rights and protect against fraud.</strong> Investigating and
                    addressing actual or suspected breaches of our <Link href="/terms">Terms of Use</Link>,
                    intellectual property infringement, or unlawful activity.
                  </li>
                  <li>
                    <strong>For commerce (when launched).</strong> Processing future merchandise orders,
                    fulfilment, customer service, and returns through our commerce platform partner. Specific
                    commerce-related processing will be detailed at launch.
                  </li>
                </ul>
                <p>
                  We do not use Personal Data for: behavioural advertising; profiling that produces legal effects;
                  automated decision-making; psychometric assessment; or training of AI/ML models.
                </p>
              </section>

              <section className="legal-section" id="legal-bases">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">Legal Bases for Processing (GDPR / UK GDPR)</h2>
                <p>
                  For visitors in the European Economic Area, the United Kingdom, or jurisdictions applying
                  equivalent frameworks, we rely on the following legal bases under GDPR Art. 6(1):
                </p>

                <table style={{ width: '100%', borderCollapse: 'collapse', margin: '20px 0', fontSize: 13.5, color: 'var(--fg-muted)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--rule-strong)' }}>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Activity</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Legal Basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Newsletter subscription and delivery</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Consent — Art. 6(1)(a)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Responding to inquiries you initiate</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Pre-contractual / legitimate interests — Art. 6(1)(b) or 6(1)(f)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Fulfilling press requests</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Legitimate interests — Art. 6(1)(f) (promotion of editorial coverage)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Server logs and Site security</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Legitimate interests — Art. 6(1)(f) (network and information security)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Aggregated analytics (when activated)</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Legitimate interests — Art. 6(1)(f) (Site improvement)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Compliance with legal obligations</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Legal obligation — Art. 6(1)(c)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Future commerce orders</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Performance of contract — Art. 6(1)(b)</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Defence of legal claims, fraud prevention</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Legitimate interests — Art. 6(1)(f)</td>
                    </tr>
                  </tbody>
                </table>

                <p>
                  Where we rely on legitimate interests, we have conducted (or will conduct upon implementation) a
                  Legitimate Interests Assessment balancing our interests against your rights and freedoms. You may
                  request a summary of our balancing test by emailing the privacy contact above.
                </p>
                <p>
                  Where we rely on consent (newsletter), you have the right to withdraw consent at any time without
                  affecting the lawfulness of processing prior to withdrawal. Withdrawal is effected by clicking the
                  one-click unsubscribe link in any newsletter email or by emailing us.
                </p>
              </section>

              <section className="legal-section" id="sensitive">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">Sensitive and Special-Category Data</h2>
                <p>
                  Anthera Music does not knowingly collect, request, or process special-category personal data
                  under GDPR Art. 9, sensitive personal information under CCPA/CPRA Cal. Civ. Code § 1798.140(ae),
                  or equivalent classifications under other applicable laws. This includes: data revealing racial
                  or ethnic origin; political opinions; religious or philosophical beliefs; trade-union membership;
                  genetic data; biometric data for unique identification; health data; data concerning sex life or
                  sexual orientation; precise geolocation; criminal conviction or offence data; or government-issued
                  identifiers.
                </p>
                <p>
                  If you voluntarily disclose such information in email correspondence with us, we will handle it
                  with care, limit access to those who need it to respond to your inquiry, and delete it as soon as
                  the inquiry is closed unless retention is required by law.
                </p>
              </section>

              <section className="legal-section" id="cookies">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">Cookies and Similar Technologies</h2>
                <p>
                  In addition to the GDPR/UK GDPR framework governing personal data within cookies, the use of
                  cookies and similar tracking technologies on the Site is governed by the EU ePrivacy Directive
                  (2002/58/EC, as amended) and its national implementations, the UK Privacy and Electronic
                  Communications Regulations 2003 (PECR), and analogous frameworks in other jurisdictions. These
                  laws generally require prior informed consent before storing or accessing non-essential information
                  on a user&apos;s device. Our cookie banner and the practices described in this Section are designed
                  to comply with those requirements.
                </p>

                <h3 className="legal-h3">10.1 Our Use of Cookies</h3>
                <p>
                  Anthera Music takes a minimal-cookie approach. The Site sets only one persistent client-side
                  storage value, which is strictly necessary to remember your interaction with the cookie banner.
                </p>

                <table style={{ width: '100%', borderCollapse: 'collapse', margin: '20px 0', fontSize: 13, color: 'var(--fg-muted)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--rule-strong)' }}>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Name</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Type</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Purpose</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Duration</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}><code style={{ fontSize: 11.5 }}>merchant_cookie_consent</code></td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>localStorage</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Records cookie banner dismissal</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Persistent until cleared</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Strictly necessary</td>
                    </tr>
                  </tbody>
                </table>

                <h3 className="legal-h3">10.2 Third-Party Cookies (via Embedded Content)</h3>
                <p>
                  Embedded third-party content sets its own cookies under the providing platform&apos;s domain.
                  These typically activate only when the embed is rendered:
                </p>
                <ul>
                  <li>
                    <strong>Spotify embed</strong> — sets Spotify cookies for player functionality (governed by
                    <a href="https://www.spotify.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer"> Spotify&apos;s Privacy Policy</a>);
                  </li>
                  <li>
                    <strong>YouTube embeds</strong> — Google sets YouTube cookies for video playback (governed by
                    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"> Google&apos;s Privacy Policy</a>).
                    We use the youtube-nocookie.com privacy-enhanced variant where available;
                  </li>
                  <li>
                    <strong>Bandsintown</strong> (when active on tour page) — sets Bandsintown cookies (governed by
                    <a href="https://www.bandsintown.com/privacy" target="_blank" rel="noopener noreferrer"> Bandsintown&apos;s Privacy Policy</a>);
                  </li>
                  <li>
                    <strong>MailerLite</strong> — when you submit the newsletter form, MailerLite may set
                    submission-related cookies (governed by
                    <a href="https://www.mailerlite.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer"> MailerLite&apos;s Privacy Policy</a>).
                  </li>
                </ul>

                <h3 className="legal-h3">10.3 Your Choices</h3>
                <p>
                  Most browsers allow you to refuse cookies, delete cookies, or be alerted when a cookie is set.
                  Disabling cookies on the Site will not impair core functionality. Disabling cookies for embedded
                  third-party services may impair the functionality of those services (e.g., the Spotify player may
                  not load).
                </p>
                <p>
                  We do not use marketing pixels (Meta Pixel, TikTok Pixel, LinkedIn Insight, etc.) on the Site as
                  of the effective date. If we deploy any in the future, we will update this Policy and present a
                  consent prompt prior to activation in jurisdictions requiring consent.
                </p>
              </section>

              <section className="legal-section" id="sharing">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">How We Share Personal Data</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    We share data only with the small number of service providers needed to run the site, with legal
                    authorities when required by law, and with potential successors if Anthera Music is ever sold or
                    restructured. We never share for marketing.
                  </p>
                </div>

                <h3 className="legal-h3">11.1 With Service Providers (Processors)</h3>
                <p>
                  We share Personal Data with carefully selected service providers who perform functions on our
                  behalf under contractual obligations to use the data only for the specified purposes and to
                  maintain appropriate security. These are listed in <Link href="#processors">Section 12</Link>.
                </p>

                <h3 className="legal-h3">11.2 With Legal Authorities</h3>
                <p>
                  We may disclose Personal Data to law enforcement, courts, regulators, or government authorities
                  when we believe in good faith that disclosure is required to:
                </p>
                <ul>
                  <li>Comply with a lawful subpoena, court order, or other legal process;</li>
                  <li>Protect the rights, property, or safety of Anthera Music, the Artist, our personnel, our Users, or the public;</li>
                  <li>Investigate fraud, security incidents, or violations of our Terms of Use;</li>
                  <li>Defend against legal claims.</li>
                </ul>
                <p>
                  We will resist requests we believe are overbroad or improper and, where legally permitted, will
                  notify the data subject in advance of disclosure.
                </p>

                <h3 className="legal-h3">11.3 In Connection with Business Transactions</h3>
                <p>
                  If Anthera Music is involved in a merger, acquisition, sale of assets, financing, restructuring,
                  bankruptcy, or other similar transaction, Personal Data may be transferred to the successor entity
                  or acquirer as part of the transaction. We will require any such successor to honour the
                  commitments in this Privacy Policy or notify affected data subjects with the option to delete
                  their data prior to transfer.
                </p>

                <h3 className="legal-h3">11.4 With Your Consent</h3>
                <p>
                  We may share Personal Data for purposes other than those described above only with your prior,
                  specific, informed consent.
                </p>

                <h3 className="legal-h3">11.5 No Sale of Personal Data</h3>
                <p>
                  Anthera Music has not sold Personal Data in the preceding twelve (12) months and does not sell
                  Personal Data within the meaning of the CCPA/CPRA, GDPR, or any other applicable framework.
                </p>
              </section>

              <section className="legal-section" id="processors">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">Service Providers and Sub-Processors</h2>
                <p>
                  As of the effective date of this Policy, Anthera Music engages the following service providers to
                  process Personal Data on our behalf:
                </p>

                <table style={{ width: '100%', borderCollapse: 'collapse', margin: '20px 0', fontSize: 13, color: 'var(--fg-muted)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--rule-strong)' }}>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Provider</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Function</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Data Processed</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}><strong style={{ color: 'var(--fg)' }}>Vercel Inc.</strong></td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Site hosting, edge delivery</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Server logs, IP addresses, request data</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>USA / global edge</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}><strong style={{ color: 'var(--fg)' }}>MailerLite (UAB MailerLite)</strong></td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Newsletter delivery</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Email addresses, subscription metadata, open/click events</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Lithuania (EU)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}><strong style={{ color: 'var(--fg)' }}>Email providers (Google Workspace)</strong></td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Email correspondence handling</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Email contents, sender addresses</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>USA / global</td>
                    </tr>
                  </tbody>
                </table>

                <p>
                  Future service providers — including a privacy-preserving analytics provider, Shopify (for
                  commerce), and any payment processor — will be added to this Policy upon engagement. We require
                  all processors to:
                </p>
                <ul>
                  <li>Process Personal Data only on documented instructions from Anthera Music;</li>
                  <li>Maintain appropriate technical and organisational security measures;</li>
                  <li>Bind their personnel to confidentiality;</li>
                  <li>Assist with data-subject rights requests and breach notifications;</li>
                  <li>Delete or return Personal Data at the end of the service relationship;</li>
                  <li>Submit to audit and provide compliance evidence;</li>
                  <li>Not engage sub-processors without prior authorisation.</li>
                </ul>
                <p>
                  Where required, we have entered into Data Processing Agreements (DPAs) with these providers
                  including the European Commission&apos;s Standard Contractual Clauses (SCCs) for international
                  transfers.
                </p>
              </section>

              <section className="legal-section" id="international">
                <span className="legal-section-num">Section 13</span>
                <h2 className="legal-h2">International Data Transfers</h2>
                <p>
                  Anthera Music is established in The Bahamas. Our service providers are established in the
                  United States, the European Union, and may operate global infrastructure. As a result, your
                  Personal Data may be transferred to, stored in, and processed in countries other than your country
                  of residence, which may have data-protection laws differing from those of your home jurisdiction.
                </p>

                <h3 className="legal-h3">13.1 Transfers from the EEA / UK / Switzerland</h3>
                <p>
                  Where Personal Data of EEA, UK, or Swiss data subjects is transferred to a country that has not
                  received an adequacy decision from the European Commission (or, for UK transfers, the UK ICO), we
                  rely on appropriate safeguards under GDPR Chapter V, including:
                </p>
                <ul>
                  <li>The European Commission&apos;s 2021 Standard Contractual Clauses (Module 2 Controller-to-Processor) with our processors;</li>
                  <li>The UK International Data Transfer Addendum, where applicable;</li>
                  <li>Supplementary measures including encryption in transit (TLS), encryption at rest, access controls, and contractual restrictions on government access;</li>
                  <li>Where applicable, certification under the EU-U.S. Data Privacy Framework (DPF) for processors that have self-certified.</li>
                </ul>

                <h3 className="legal-h3">13.2 Transfer Impact Assessment</h3>
                <p>
                  We have considered the legal landscape of receiving jurisdictions, including the U.S. surveillance
                  framework relevant under <em>Schrems II</em>, and have determined that the safeguards in place
                  provide adequate protection. You may request a copy of the relevant transfer-mechanism documentation
                  by emailing the privacy contact above.
                </p>

                <h3 className="legal-h3">13.3 Bahamas as a Receiving Country</h3>
                <p>
                  As Anthera Music operates from The Bahamas, some Personal Data may be processed in The Bahamas.
                  The Bahamas has not received an adequacy decision from the European Commission. Transfers to The
                  Bahamas are protected by SCCs and equivalent contractual safeguards.
                </p>
              </section>

              <section className="legal-section" id="retention">
                <span className="legal-section-num">Section 14</span>
                <h2 className="legal-h2">Data Retention</h2>
                <p>
                  We retain Personal Data only for as long as necessary for the purposes for which it was collected
                  or as required by law:
                </p>

                <table style={{ width: '100%', borderCollapse: 'collapse', margin: '20px 0', fontSize: 13.5, color: 'var(--fg-muted)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--rule-strong)' }}>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Data Category</th>
                      <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--fg)', fontWeight: 600, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Retention Period</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Newsletter subscriber email</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Until you unsubscribe, plus 30 days suppression list to honour the unsubscribe</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Email correspondence</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>For the duration of the inquiry and up to 24 months thereafter for record-keeping; longer if required by law</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Press request records</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Up to 36 months for press-relations history</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Server access logs</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Up to 30 days (per Vercel default), then automatically purged</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--rule)' }}>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Aggregated analytics</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Indefinitely in non-identifying aggregated form</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Future commerce records</td>
                      <td style={{ padding: '12px 14px', verticalAlign: 'top' }}>Up to seven (7) years after transaction, or longer where required by tax or commercial law</td>
                    </tr>
                  </tbody>
                </table>

                <p>
                  Where retention is no longer necessary, Personal Data is securely deleted or anonymised. Backups
                  may persist for up to 90 days after deletion before being overwritten in normal backup-rotation
                  cycles.
                </p>
              </section>

              <section className="legal-section" id="security">
                <span className="legal-section-num">Section 15</span>
                <h2 className="legal-h2">Security Measures</h2>
                <p>
                  We implement appropriate technical and organisational measures to protect Personal Data, including:
                </p>
                <ul>
                  <li><strong>Encryption in transit</strong> via HTTPS/TLS for all Site connections;</li>
                  <li><strong>HTTP Strict Transport Security (HSTS)</strong> enforced via response headers;</li>
                  <li><strong>Content Security Policy</strong> headers to mitigate cross-site scripting and content-injection;</li>
                  <li><strong>Encryption at rest</strong> at the infrastructure level via our hosting and email providers;</li>
                  <li><strong>Principle of least privilege</strong> for access to Personal Data;</li>
                  <li><strong>Access logging and audit trails</strong> for administrative actions;</li>
                  <li><strong>Vendor due diligence</strong> on all service providers prior to engagement;</li>
                  <li><strong>Regular review</strong> of access permissions and Active processors.</li>
                </ul>
                <p>
                  No system can be guaranteed completely secure. If you believe your interaction with the Site is
                  no longer secure, or if you become aware of a security incident affecting your Personal Data,
                  please notify us immediately at the privacy contact above.
                </p>

                <h3 className="legal-h3">15.1 Breach Notification</h3>
                <p>
                  In the event of a personal-data breach likely to result in risk to your rights and freedoms, we
                  will notify the relevant supervisory authority within 72 hours of becoming aware of the breach
                  (where required by GDPR Art. 33) and notify affected data subjects without undue delay where the
                  breach is likely to result in high risk (GDPR Art. 34). For California residents, we comply with
                  Cal. Civ. Code § 1798.82 breach notification requirements.
                </p>
              </section>

              <section className="legal-section" id="your-rights">
                <span className="legal-section-num">Section 16</span>
                <h2 className="legal-h2">Your Rights and Choices</h2>
                <p>
                  Depending on your jurisdiction, you may have some or all of the following rights with respect to
                  your Personal Data:
                </p>
                <ul>
                  <li><strong>Right of access</strong> — to confirm whether we process your Personal Data and to obtain a copy;</li>
                  <li><strong>Right to rectification</strong> — to correct inaccurate or incomplete Personal Data;</li>
                  <li><strong>Right to erasure</strong> (&ldquo;right to be forgotten&rdquo;) — to request deletion under certain circumstances;</li>
                  <li><strong>Right to restrict processing</strong> — to limit how we use your data in certain circumstances;</li>
                  <li><strong>Right to data portability</strong> — to receive your data in a structured, commonly used, machine-readable format;</li>
                  <li><strong>Right to object</strong> — to processing based on legitimate interests, including for direct marketing;</li>
                  <li><strong>Right to withdraw consent</strong> — at any time, without affecting prior lawful processing;</li>
                  <li><strong>Right not to be subject to automated decision-making</strong> — though we do not engage in such activity;</li>
                  <li><strong>Right to lodge a complaint</strong> with a supervisory authority.</li>
                </ul>

                <h3 className="legal-h3">16.1 How to Exercise Your Rights</h3>
                <p>
                  Send an email to <a href="mailto:antheramusichq@gmail.com?subject=Privacy%20Request%3A%20Data%20Subject%20Access%20Request">antheramusichq@gmail.com</a> with
                  the subject line <strong>&ldquo;Privacy Request&rdquo;</strong> and include:
                </p>
                <ul>
                  <li>The right(s) you wish to exercise;</li>
                  <li>The email address(es) used to interact with the Site;</li>
                  <li>Sufficient information to verify your identity (we will not request more than necessary);</li>
                  <li>If you are submitting on behalf of another individual, evidence of authority.</li>
                </ul>

                <h3 className="legal-h3">16.2 Response Timeline</h3>
                <p>
                  We will respond within thirty (30) days for GDPR/UK GDPR requests (extendable by two further
                  months for complex requests, with notification to you), forty-five (45) days for CCPA/CPRA
                  requests (extendable by another 45 days with notification), and within statutory periods for
                  other applicable jurisdictions. Where a request is manifestly unfounded or excessive, we may
                  charge a reasonable fee or refuse the request, with explanation.
                </p>

                <h3 className="legal-h3">16.3 Identity Verification</h3>
                <p>
                  To protect your data, we will verify your identity before fulfilling rights requests. For
                  email-based interactions, this typically means confirming the request from the email address on
                  record. For more sensitive requests (e.g., deletion of all data), we may request additional
                  verification.
                </p>

                <h3 className="legal-h3">16.4 No Discrimination</h3>
                <p>
                  We will not discriminate against you for exercising any privacy right. We will not deny goods or
                  services, charge different prices, or provide a different level or quality of service because of
                  your exercise of rights.
                </p>
              </section>

              <section className="legal-section" id="gdpr">
                <span className="legal-section-num">Section 17</span>
                <h2 className="legal-h2">EU/UK GDPR Disclosures</h2>
                <p>
                  This section provides supplemental disclosures for individuals located in the European Economic
                  Area (EEA), the United Kingdom (UK), or Switzerland.
                </p>

                <h3 className="legal-h3">17.1 Controller</h3>
                <p>Anthera Music, contact details in <Link href="#who-we-are">Section 2</Link>.</p>

                <h3 className="legal-h3">17.2 Legal Bases</h3>
                <p>See <Link href="#legal-bases">Section 8</Link>.</p>

                <h3 className="legal-h3">17.3 Right to Lodge a Complaint</h3>
                <p>
                  You have the right to lodge a complaint with the supervisory authority in your member state of
                  residence, place of work, or place of the alleged infringement. A list of EU supervisory
                  authorities is available at the European Data Protection Board:
                  <a href="https://edpb.europa.eu/about-edpb/about-edpb/members_en" target="_blank" rel="noopener noreferrer"> edpb.europa.eu/about-edpb/about-edpb/members_en</a>.
                </p>
                <p>
                  In the United Kingdom, complaints may be lodged with the Information Commissioner&apos;s Office:
                  <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer"> ico.org.uk</a>.
                </p>

                <h3 className="legal-h3">17.4 Automated Decision-Making</h3>
                <p>
                  We do not engage in automated decision-making, including profiling, that produces legal effects
                  concerning you or similarly significantly affects you within the meaning of GDPR Art. 22.
                </p>

                <h3 className="legal-h3">17.5 Necessity of Provision</h3>
                <p>
                  Provision of an email address is required only if you wish to subscribe to the newsletter. There
                  is no statutory or contractual requirement to provide it; if you do not, we simply cannot send you
                  the newsletter.
                </p>
              </section>

              <section className="legal-section" id="ccpa">
                <span className="legal-section-num">Section 18</span>
                <h2 className="legal-h2">California Privacy Rights (CCPA / CPRA)</h2>
                <p>
                  This section provides supplemental disclosures for California residents under the California
                  Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA).
                </p>

                <h3 className="legal-h3">18.1 Categories of Personal Information Collected</h3>
                <p>
                  In the preceding twelve (12) months, we have collected the following categories of personal
                  information as defined in Cal. Civ. Code § 1798.140(v):
                </p>
                <ul>
                  <li><strong>Identifiers</strong> — email address, IP address;</li>
                  <li><strong>Internet/electronic activity</strong> — Site interaction, referring URLs, server logs;</li>
                  <li><strong>Professional information</strong> — limited to what you voluntarily provide in press requests.</li>
                </ul>

                <h3 className="legal-h3">18.2 Purposes</h3>
                <p>See <Link href="#purposes">Section 7</Link> of this Policy.</p>

                <h3 className="legal-h3">18.3 Sources</h3>
                <p>See <Link href="#sources">Section 6</Link> of this Policy.</p>

                <h3 className="legal-h3">18.4 Sale or Sharing</h3>
                <p>
                  <strong>We have not sold or shared (within the meaning of CCPA/CPRA) any personal information
                  in the preceding twelve months.</strong> We do not knowingly sell or share personal information of
                  consumers under 16 years of age.
                </p>

                <h3 className="legal-h3">18.5 Sensitive Personal Information</h3>
                <p>
                  We do not collect sensitive personal information as defined in Cal. Civ. Code § 1798.140(ae).
                  Accordingly, we do not use or disclose sensitive personal information for any purpose other than
                  permitted under § 1798.121, and the right to limit use of sensitive personal information does not
                  apply (because we do not collect it).
                </p>

                <h3 className="legal-h3">18.6 Your California Rights</h3>
                <ul>
                  <li><strong>Right to know</strong> what personal information we collect, use, disclose, and (if applicable) sell or share;</li>
                  <li><strong>Right to delete</strong> personal information collected from you;</li>
                  <li><strong>Right to correct</strong> inaccurate personal information;</li>
                  <li><strong>Right to opt-out of sale or sharing</strong> — not applicable here as we do neither;</li>
                  <li><strong>Right to limit use of sensitive personal information</strong> — not applicable here as we do not collect SPI;</li>
                  <li><strong>Right to non-discrimination</strong> for exercising your rights.</li>
                </ul>

                <h3 className="legal-h3">18.7 How to Exercise California Rights</h3>
                <p>
                  Email <a href="mailto:antheramusichq@gmail.com?subject=California%20Privacy%20Request">antheramusichq@gmail.com</a> with
                  the subject line <strong>&ldquo;California Privacy Request.&rdquo;</strong> Authorised agents may submit
                  requests on your behalf with written authorisation; we will verify both the agent&apos;s authority
                  and your identity.
                </p>

                <h3 className="legal-h3">18.8 &ldquo;Shine the Light&rdquo;</h3>
                <p>
                  California Civil Code § 1798.83 permits California residents to request a notice describing what
                  categories of personal information we share with third parties for those parties&apos; direct-marketing
                  purposes. As we do not share personal information for third-party direct marketing, no such notice
                  is required, but you may request confirmation by emailing the privacy contact.
                </p>

                <h3 className="legal-h3">18.9 Notice at Collection</h3>
                <p>
                  This Privacy Policy serves as our Notice at Collection at or before the point of collection. We
                  will not collect additional categories of personal information or use personal information for
                  additional purposes without providing you with a new Notice at Collection.
                </p>
              </section>

              <section className="legal-section" id="other-states">
                <span className="legal-section-num">Section 19</span>
                <h2 className="legal-h2">Other U.S. State Privacy Rights</h2>
                <p>
                  Residents of states with comprehensive privacy laws — including but not limited to Virginia
                  (VCDPA), Colorado (CPA), Connecticut (CTDPA), Utah (UCPA), Texas (TDPSA), Oregon (OCPA),
                  Montana (MCDPA), Iowa (ICDPA), Tennessee (TIPA), Indiana (ICDPA), Delaware (DPDPA), New Hampshire,
                  New Jersey, Maryland, Minnesota, and others — may have rights similar to the California rights
                  described above, including rights to access, correct, delete, port, opt-out of sale/sharing/
                  targeted advertising, and appeal.
                </p>
                <p>
                  We honour these rights in the manner described in <Link href="#your-rights">Section 16</Link>.
                  To exercise your rights, contact us at the privacy email above. If we deny your request, you have
                  the right to appeal that decision; appeals should be sent to the same email with the subject line
                  <strong> &ldquo;Privacy Appeal.&rdquo;</strong>
                </p>
              </section>

              <section className="legal-section" id="canada">
                <span className="legal-section-num">Section 20</span>
                <h2 className="legal-h2">Canada (PIPEDA / Quebec Law 25)</h2>
                <p>
                  Canadian residents have rights under the Personal Information Protection and Electronic Documents
                  Act (PIPEDA) and, for Quebec residents, Quebec&apos;s Act respecting the protection of personal
                  information in the private sector (as amended by Law 25). These include rights to access,
                  correction, withdrawal of consent, and to file complaints with the Office of the Privacy
                  Commissioner of Canada (<a href="https://priv.gc.ca" target="_blank" rel="noopener noreferrer">priv.gc.ca</a>) or
                  the Commission d&apos;accès à l&apos;information du Québec
                  (<a href="https://cai.gouv.qc.ca" target="_blank" rel="noopener noreferrer">cai.gouv.qc.ca</a>).
                </p>
                <p>
                  Under Quebec Law 25, certain transfers of personal information outside Quebec require a privacy
                  impact assessment. We have considered the relevant safeguards in our processor relationships and
                  apply contractual protections consistent with Law 25 expectations.
                </p>
              </section>

              <section className="legal-section" id="bahamas">
                <span className="legal-section-num">Section 21</span>
                <h2 className="legal-h2">Bahamas Data Protection Act, 2003</h2>
                <p>
                  As Anthera Music is established in The Bahamas, our processing is subject to the Data Protection
                  (Privacy of Personal Information) Act, 2003 (the &ldquo;Bahamas DPA&rdquo;), as amended, and the
                  Electronic Communications and Transactions Act, 2003, which together govern the lawful collection,
                  use, and disclosure of personal data and the formation of electronic agreements with Bahamian and
                  international counterparties.
                </p>

                <h3 className="legal-h3">21.1 Data Controller Status</h3>
                <p>
                  Anthera Music is a data controller under Section 2 of the Bahamas DPA and has designated the
                  Privacy Contact above as its responsible representative under Section 8 of the Act. We collect,
                  process, and retain personal data only in accordance with the data-protection principles in
                  Section 6, including the principles of fair and lawful obtaining, specified and lawful purposes,
                  proportionality, accuracy, retention only for so long as necessary, and the security obligations
                  of Section 6(g).
                </p>

                <h3 className="legal-h3">21.2 Rights of Bahamian Data Subjects</h3>
                <p>Bahamian residents have the following rights under the Bahamas DPA:</p>
                <ul>
                  <li><strong>Right of access</strong> (Section 9) — to be informed whether we hold personal data about you and to receive a description of that data;</li>
                  <li><strong>Right of rectification</strong> (Section 10) — to require correction or erasure of inaccurate data;</li>
                  <li><strong>Right of deletion or destruction</strong> (Section 10) — where data is being kept beyond what is necessary;</li>
                  <li><strong>Right to object to direct marketing</strong> (Section 13) — at any time, without justification.</li>
                </ul>

                <h3 className="legal-h3">21.3 Complaints to the Data Protection Commissioner</h3>
                <p>
                  Complaints may be filed with the Data Protection Commissioner of The Bahamas, whose office is the
                  designated supervisory authority under the Bahamas DPA. Current contact information for the
                  Commissioner is available through the official portal at
                  <a href="https://bahamas.gov.bs" target="_blank" rel="noopener noreferrer"> bahamas.gov.bs</a>. We
                  cooperate fully with reasonable requests from the Commissioner and will respond to investigations
                  within the periods specified by the Act.
                </p>
              </section>

              <section className="legal-section" id="children">
                <span className="legal-section-num">Section 22</span>
                <h2 className="legal-h2">Children&apos;s Privacy</h2>
                <p>
                  The Site is not directed to children under the age of thirteen (13), and we do not knowingly
                  collect personal information from children under 13. If we become aware that we have collected
                  personal information from a child under 13 without verifiable parental consent, we will delete
                  it promptly.
                </p>
                <p>
                  In the United States, we comply with the Children&apos;s Online Privacy Protection Act (COPPA).
                  In the EU/UK, we apply the higher of 16 (default GDPR Art. 8) or the age of digital consent in
                  the relevant member state. In jurisdictions with differing thresholds, we apply the higher
                  protection.
                </p>
                <p>
                  If you are a parent or legal guardian and believe your child has provided personal information to
                  us, please contact us at the privacy email above and we will take prompt action to delete it.
                </p>
              </section>

              <section className="legal-section" id="ai-reservation">
                <span className="legal-section-num">Section 23</span>
                <h2 className="legal-h2">Artificial Intelligence and Machine Learning Reservation</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    Your data and our content cannot be used to train AI systems, voice clones, or image generators.
                    We expressly reserve all rights and prohibit such use.
                  </p>
                </div>
                <p>
                  Anthera Music expressly reserves all rights to authorise or prohibit the use of Site Content (as
                  defined in our <Link href="/terms">Terms of Use</Link>) and any Personal Data processed through
                  the Site for purposes of text and data mining, machine learning training, fine-tuning, embedding,
                  retrieval-augmented generation, or any analogous automated content-generation activity.
                </p>
                <p>
                  This reservation is made in machine-readable form and is intended to constitute an express
                  reservation under Article 4(3) of EU Directive 2019/790 on Copyright in the Digital Single Market,
                  Section 29A of the UK Copyright, Designs and Patents Act 1988 (as may be amended), the doctrine of
                  fair use as relevant under U.S. copyright law, and equivalent provisions of other applicable
                  jurisdictions.
                </p>
                <p>
                  We do not use Personal Data collected through the Site to train, fine-tune, or develop any AI/ML
                  system. We do not authorise our processors to do so. We require contractual prohibitions on such
                  use in our processor agreements where reasonably possible.
                </p>
                <p>
                  Violation of this reservation may give rise to claims under copyright, database rights, contract,
                  trademark, right of publicity, and unfair-competition laws.
                </p>
                <p>
                  <strong>EU AI Act.</strong> Where Site Content is used in the development, training, or operation
                  of any general-purpose AI model placed on the EU market, we expect compliance with Regulation (EU)
                  2024/1689 (the EU AI Act), including the copyright and TDM-opt-out compliance obligations on
                  general-purpose AI model providers under Article 53 and the transparency obligations on developers.
                  This reservation is intended to be operative for purposes of those provisions.
                </p>
              </section>

              <section className="legal-section" id="do-not-track">
                <span className="legal-section-num">Section 24</span>
                <h2 className="legal-h2">Do Not Track and Global Privacy Control</h2>
                <p>
                  Some browsers transmit &ldquo;Do Not Track&rdquo; (DNT) signals. There is no industry consensus
                  on how DNT signals should be interpreted. Because we do not engage in cross-context behavioural
                  advertising or profile-based tracking, DNT signals do not affect our processing.
                </p>
                <p>
                  Where browsers transmit a Global Privacy Control (GPC) signal, we treat it as an opt-out preference
                  signal under applicable U.S. state laws (CCPA/CPRA and equivalents). As we do not sell or share
                  Personal Information for behavioural advertising, the GPC signal does not change our processing,
                  but we honour it as an expression of consumer choice.
                </p>
              </section>

              <section className="legal-section" id="changes">
                <span className="legal-section-num">Section 25</span>
                <h2 className="legal-h2">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. When we do:
                </p>
                <ul>
                  <li>The &ldquo;Last updated&rdquo; and &ldquo;Effective&rdquo; dates at the top of this page will be revised;</li>
                  <li>Material changes will be communicated by email to active newsletter subscribers at least seven (7) days before they take effect, where reasonably practicable;</li>
                  <li>The version number will be incremented for material changes;</li>
                  <li>Prior versions will be made available on request for twelve (12) months after replacement.</li>
                </ul>
                <p>
                  &ldquo;Material changes&rdquo; include changes that expand the categories of Personal Data we
                  collect, the purposes for which we use it, the categories of third parties with whom we share it,
                  or that diminish your rights.
                </p>
                <p>
                  Your continued use of the Site after changes take effect signifies your acceptance of the updated
                  Policy. If you do not agree, you should stop using the Site and unsubscribe from any active
                  communications.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 26</span>
                <h2 className="legal-h2">Contact and Complaints</h2>
                <p>For privacy questions, rights requests, or complaints:</p>
                <div className="legal-callout">
                  <span className="legal-callout-label">Privacy Contact</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music — Privacy</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Email: <a href="mailto:antheramusichq@gmail.com?subject=Privacy%20Request">antheramusichq@gmail.com</a><br />
                    Subject line: <strong>&ldquo;Privacy Request&rdquo;</strong> (or, for California: &ldquo;California Privacy Request&rdquo;)<br />
                    Web: <Link href="/">musicalymerchant.com</Link>
                  </p>
                </div>
                <p>
                  We aim to respond to all privacy inquiries within thirty (30) days. If you are dissatisfied with
                  our response, you may lodge a complaint with the appropriate supervisory authority in your
                  jurisdiction (see <Link href="#gdpr">Section 17</Link> for EU/UK,
                  <Link href="#canada"> Section 20</Link> for Canada, and
                  <Link href="#bahamas"> Section 21</Link> for The Bahamas).
                </p>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. All rights reserved.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
