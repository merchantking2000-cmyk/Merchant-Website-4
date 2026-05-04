import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use for musicalymerchant.com — intellectual property, acceptable use, AI-training prohibition, copyright procedures, e-commerce terms, governing law. Operated by Anthera Music.',
  openGraph: { url: '/terms', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const SECTIONS = [
  { id: 'acceptance', label: 'Acceptance of Terms' },
  { id: 'definitions', label: 'Definitions' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'modifications', label: 'Modifications' },
  { id: 'intellectual-property', label: 'Intellectual Property' },
  { id: 'limited-license', label: 'Your Limited License' },
  { id: 'restrictions', label: 'Restrictions on Use' },
  { id: 'ai-prohibition', label: 'AI / Machine Learning Prohibition' },
  { id: 'user-content', label: 'User-Submitted Content' },
  { id: 'dmca', label: 'Copyright Infringement (DMCA)' },
  { id: 'streaming-embeds', label: 'Streaming and Embedded Services' },
  { id: 'third-party-links', label: 'Third-Party Links' },
  { id: 'newsletter', label: 'Newsletter and Email Communications' },
  { id: 'commerce', label: 'Future Commerce Terms' },
  { id: 'press-credentials', label: 'Press and Media Credentials' },
  { id: 'disclaimers', label: 'Disclaimers' },
  { id: 'liability', label: 'Limitation of Liability' },
  { id: 'indemnification', label: 'Indemnification' },
  { id: 'termination', label: 'Termination and Suspension' },
  { id: 'governing-law', label: 'Governing Law and Jurisdiction' },
  { id: 'disputes', label: 'Dispute Resolution' },
  { id: 'misc', label: 'Miscellaneous Provisions' },
  { id: 'contact', label: 'Contact and Notices' },
]

export default function TermsPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/studio-seated.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Terms of Use</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Terms.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            The legal terms governing your use of musicalymerchant.com — what you can do, what you can&apos;t,
            who owns what, and how disputes are resolved. Read once. We&apos;ll tell you when anything changes.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 02 May 2026</span>
            <span><strong>Last updated</strong> 02 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Terms of Use">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Important Notice</span>
            <p>
              This document was drafted by the operator of musicalymerchant.com to describe current site practices and
              the rights of Merchant, Anthera Music, and visitors in plain language. <strong>It is not legal advice
              and is not a substitute for review by qualified counsel.</strong> Anthera Music recommends that any party
              relying on this document for commercial transactions, dispute resolution, or as a substitute for
              jurisdiction-specific legal counsel obtain independent legal review. Material changes will be announced
              by email to active subscribers and through an updated effective date at the top of this page.
            </p>
          </div>

          <div className="legal-layout">
            <aside className="legal-toc" aria-label="Table of contents">
              <div className="legal-toc-title">Contents</div>
              <ol>
                {SECTIONS.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="legal-content">

              <section className="legal-section" id="acceptance">
                <span className="legal-section-num">Section 1</span>
                <h2 className="legal-h2">Acceptance of Terms</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>By using this site, you agree to these Terms. If you don&apos;t agree, please don&apos;t use the site.</p>
                </div>
                <p>
                  These Terms of Use (the &ldquo;Terms&rdquo;) constitute a binding legal agreement between you (&ldquo;you,&rdquo;
                  &ldquo;your,&rdquo; or &ldquo;User&rdquo;) and Anthera Music, the operator of musicalymerchant.com
                  (collectively with its affiliates, &ldquo;Anthera Music,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                  &ldquo;our&rdquo;), governing your access to and use of musicalymerchant.com, any subdomains, the
                  Merchant artist brand, and any related services we provide (collectively, the &ldquo;Site&rdquo;).
                </p>
                <p>
                  By accessing, browsing, or otherwise using the Site, you represent that you have read, understood,
                  and agreed to be bound by these Terms and by our <Link href="/privacy">Privacy Policy</Link>, which
                  is incorporated by reference. If you do not agree, you must not access or use the Site.
                </p>
                <p>
                  If you are entering into these Terms on behalf of a company, organization, or other legal entity,
                  you represent that you have the authority to bind that entity to these Terms, in which case the
                  terms &ldquo;you&rdquo; and &ldquo;your&rdquo; refer to that entity.
                </p>
                <p>
                  <strong>Electronic Acceptance.</strong> You acknowledge and agree that your access to or use of
                  the Site, or your submission of any form, constitutes electronic agreement to these Terms with
                  the same legal effect as a handwritten signature, in accordance with the U.S. Electronic Signatures
                  in Global and National Commerce Act (15 U.S.C. § 7001 et seq.), the Uniform Electronic Transactions
                  Act as enacted in your U.S. state, the EU eIDAS Regulation (910/2014), and the Bahamas Electronic
                  Communications and Transactions Act, 2003. You consent to receive any required notices, disclosures,
                  and agreements by electronic means.
                </p>
              </section>

              <section className="legal-section" id="definitions">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">Definitions</h2>
                <p>For the purposes of these Terms, the following definitions apply:</p>
                <dl style={{ margin: 0 }}>
                  <div className="legal-definition">
                    <dt>&ldquo;Artist&rdquo;</dt>
                    <dd>Means Ricardo Renford Nicholson, professionally known as Merchant, including all stage monikers (Merchant, Musicaly Merchant, DJ Vybz).</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Anthera Music&rdquo;</dt>
                    <dd>Means Anthera Music, the recording, publishing, and management entity that operates the Site, with principal place of business in Nassau, The Bahamas. The specific corporate form, registered name, and registration number of the operating entity will be inserted in this clause prior to commercial transactions launching on the Site, and may be confirmed in writing on request to the contact in <a href="#contact">Section 23</a>.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Site Content&rdquo;</dt>
                    <dd>Means all material made available on the Site, including without limitation: sound recordings, musical compositions, lyrics, photographs, video content, artwork, designs, wordmarks, trademarks, logos, written copy, biographical content, press materials, and the visual and editorial design of the Site itself.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;User Content&rdquo;</dt>
                    <dd>Means any text, comments, photographs, audio, video, or other material submitted, posted, transmitted, or otherwise made available by you on or through the Site, including but not limited to fan-club submissions, comments, social media tags or mentions referencing the Site, and email correspondence.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Recordings&rdquo;</dt>
                    <dd>Means all sound recordings featuring the Artist&apos;s performance, including but not limited to all releases distributed by Anthera Music through ONErpm, all earlier releases through NVUS Records, KVL Records, JAFRICA Records, and any independent or unreleased recordings made available on the Site.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Compositions&rdquo;</dt>
                    <dd>Means the underlying musical compositions and lyrics embodied in the Recordings, the publishing rights to which are administered through ASCAP via Anthera Music.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Photography&rdquo;</dt>
                    <dd>Means all editorial portraiture, performance imagery, behind-the-scenes content, and other photographic material featuring the Artist made available on the Site, including the cleared editorial press kit (EPK) plates referenced on the <Link href="/photos">Photos page</Link>.</dd>
                  </div>
                  <div className="legal-definition">
                    <dt>&ldquo;Sync License&rdquo;</dt>
                    <dd>Means a synchronization license granting limited rights to combine a Recording or Composition with visual media (film, television, advertising, video games, online video, etc.). Sync Licenses must be obtained in writing from Anthera Music prior to any synchronization use.</dd>
                  </div>
                </dl>
              </section>

              <section className="legal-section" id="eligibility">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">Eligibility</h2>
                <p>
                  The Site is intended for users who are at least thirteen (13) years of age. By using the Site,
                  you represent and warrant that you meet this age requirement. If you are between the ages of 13 and 18
                  (or the age of majority in your jurisdiction, whichever is greater), you may use the Site only with the
                  involvement and consent of a parent or legal guardian who agrees to be bound by these Terms on your behalf.
                </p>
                <p>
                  Certain features of the Site — including but not limited to newsletter subscription, future merchandise
                  purchases, and direct email correspondence — may have additional age or jurisdictional requirements
                  noted at the point of use.
                </p>
                <p>
                  Anthera Music reserves the right to refuse, terminate, or restrict access to any User who we have
                  reasonable basis to believe does not meet these eligibility requirements.
                </p>
              </section>

              <section className="legal-section" id="modifications">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">Modifications to the Terms</h2>
                <p>
                  We may modify these Terms at any time, in our sole discretion. When we do, we will:
                </p>
                <ul>
                  <li>Update the &ldquo;Last updated&rdquo; and &ldquo;Effective&rdquo; dates at the top of this page;</li>
                  <li>Increment the version number for material changes;</li>
                  <li>Notify active newsletter subscribers by email at least seven (7) days before material changes take effect, where reasonably practicable; and</li>
                  <li>Make the prior version available on request for a period of twelve (12) months after replacement.</li>
                </ul>
                <p>
                  Your continued use of the Site after changes take effect constitutes your acceptance of the modified
                  Terms. If you do not agree to the modified Terms, you must stop using the Site.
                </p>
              </section>

              <section className="legal-section" id="intellectual-property">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Intellectual Property Rights</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    Merchant&apos;s music, photos, lyrics, videos, and the design of this site are protected by copyright
                    and trademark law. You can listen, watch, share links, and read — but you can&apos;t take ownership
                    of the work, redistribute it, or use it commercially without written permission.
                  </p>
                </div>

                <h3 className="legal-h3">5.1 Ownership of Site Content</h3>
                <p>
                  All Site Content is owned by Anthera Music, the Artist, or its licensors and is protected by
                  copyright, trademark, trade dress, publicity rights, moral rights, and other intellectual property
                  laws of The Bahamas, the United States, the United Kingdom, the European Union, and applicable
                  international treaties including the Berne Convention and the WIPO Copyright Treaty.
                </p>
                <p>
                  Specifically, and without limitation:
                </p>
                <ul>
                  <li>
                    <strong>Master Recordings.</strong> The master recordings of all 2026 Recordings are owned by
                    Anthera Music. Earlier-era masters may be owned by Anthera Music, the Artist, or prior label
                    partners (NVUS Records, KVL Records, JAFRICA Records); inquiries about specific catalog rights
                    should be directed to Anthera Music.
                  </li>
                  <li>
                    <strong>Compositions and Publishing.</strong> Underlying Compositions are administered through ASCAP
                    via Anthera Music. Mechanical and synchronization licenses must be obtained through proper channels.
                  </li>
                  <li>
                    <strong>Photography.</strong> All Photography is owned by the photographer of record or assigned to
                    Anthera Music. Editorial use is cleared subject to <Link href="#limited-license">Section 6</Link>;
                    commercial use requires separate written license.
                  </li>
                  <li>
                    <strong>Wordmark, Logos, and Trade Dress.</strong> The Merchant wordmark, the Anthera Music name and
                    logo, and the visual identity of the Site are protected as trademarks and trade dress. Use without
                    written permission constitutes trademark infringement and unfair competition.
                  </li>
                  <li>
                    <strong>Site Design and Code.</strong> The visual design, copy, code, and arrangement of the Site
                    are protected by copyright. Reproduction of the Site&apos;s look, structure, or copy constitutes
                    copyright infringement.
                  </li>
                </ul>

                <h3 className="legal-h3">5.2 Reservation of Rights</h3>
                <p>
                  All rights not expressly granted to you in these Terms are reserved by Anthera Music, the Artist,
                  and its licensors. Nothing in these Terms shall be construed as transferring ownership of any
                  intellectual property to you.
                </p>

                <h3 className="legal-h3">5.3 Right of Publicity</h3>
                <p>
                  The Artist&apos;s name, likeness, voice, signature, biographical details, and other indicia of identity
                  are protected by rights of publicity, including without limitation under California Civil Code
                  §§ 3344 and 3344.1 (post-mortem); Tennessee Personal Rights Protection Act, Tenn. Code Ann.
                  § 47-25-1101 et seq. (the &ldquo;Elvis Presley Act&rdquo;); New York Civil Rights Law §§ 50, 51,
                  and 50-f; the common-law right of publicity recognized in numerous U.S. states; the Trade Marks
                  Act, 1908 of The Bahamas as it pertains to personal-name protection; and analogous statutes,
                  common-law doctrines, and personality-rights frameworks in other jurisdictions.
                </p>
                <p>
                  Use of any such material to imply endorsement, sponsorship, affiliation, or association with any
                  product, service, or commercial activity without written authorization from Anthera Music is
                  prohibited and may result in legal action, including for false endorsement under § 43(a) of the
                  U.S. Lanham Act (15 U.S.C. § 1125(a)) and analogous unfair-competition law.
                </p>
              </section>

              <section className="legal-section" id="limited-license">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Your Limited License</h2>
                <p>
                  Subject to your continued compliance with these Terms, Anthera Music grants you a limited,
                  revocable, non-exclusive, non-transferable, non-sublicensable license to access the Site and view,
                  stream, and listen to Site Content for your personal, non-commercial enjoyment.
                </p>
                <p>
                  This license expressly permits you to:
                </p>
                <ul>
                  <li>Stream and listen to embedded audio and video on the Site for personal use;</li>
                  <li>Read biographical, editorial, and press material for informational purposes;</li>
                  <li>Share permanent links (URLs) to the Site, individual release pages, or news items on social media;</li>
                  <li>Quote up to one (1) sentence of editorial copy in commentary, review, or reporting, with attribution to musicalymerchant.com or the original source;</li>
                  <li>Embed official press-cleared photographs, with attribution, in editorial reporting and reviews;</li>
                  <li>Submit the contact form or email Anthera Music for legitimate business inquiries.</li>
                </ul>
                <p>
                  This license does not include any right to sell, sublicense, modify, distribute, perform publicly,
                  display publicly, or prepare derivative works of any Site Content. Any use beyond the scope of this
                  license requires advance written permission from Anthera Music.
                </p>
              </section>

              <section className="legal-section" id="restrictions">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Restrictions on Use</h2>
                <p>You agree not to, and not to permit any third party to:</p>

                <h3 className="legal-h3">7.1 Reproduction and Distribution</h3>
                <ul>
                  <li>Copy, reproduce, download, capture, record, or rip any Recording, Photography, or video content available on the Site, except for temporary caching by your browser as part of normal Site use;</li>
                  <li>Distribute, sell, license, sublicense, lease, rent, transmit, broadcast, or otherwise make available any Site Content to any third party;</li>
                  <li>Upload Site Content to any other website, server, file-sharing service, or media platform;</li>
                  <li>Use any robot, spider, scraper, crawler, or other automated means to access, index, or extract Site Content, except by recognized search engines indexing per <Link href="/robots.txt">our robots.txt</Link>;</li>
                  <li>Bulk-download, mirror, or archive the Site or substantial portions of it.</li>
                </ul>

                <h3 className="legal-h3">7.2 Modification and Derivative Works</h3>
                <ul>
                  <li>Modify, adapt, translate, remix, or create derivative works of any Site Content;</li>
                  <li>Create unauthorized remixes, mashups, edits, or instrumental/karaoke versions of any Recording or Composition;</li>
                  <li>Use any Recording or Composition in any synchronization context (film, television, advertising, video, podcast, video game, social media reel) without a valid Sync License;</li>
                  <li>Sample, interpolate, or incorporate any portion of any Recording or Composition into a new work without a sample license obtained through the proper channels.</li>
                </ul>

                <h3 className="legal-h3">7.3 Misrepresentation</h3>
                <ul>
                  <li>Impersonate the Artist, Anthera Music, any of our employees or contractors, or any other person or entity;</li>
                  <li>Use the Merchant wordmark, Anthera Music name or logo, or any Site Content in a manner that suggests endorsement, sponsorship, or official affiliation where none exists;</li>
                  <li>Create fake artist profiles on streaming services, social platforms, or merchandise platforms claiming to represent the Artist or Anthera Music;</li>
                  <li>Apply for trademark, copyright, or other intellectual property protection over any Site Content or Artist indicia.</li>
                </ul>

                <h3 className="legal-h3">7.4 Technical Misuse</h3>
                <ul>
                  <li>Interfere with, disrupt, or attempt to gain unauthorized access to the Site, its servers, or any connected networks;</li>
                  <li>Reverse-engineer, decompile, disassemble, or otherwise attempt to derive the source code of any portion of the Site;</li>
                  <li>Introduce any virus, malware, trojan, worm, or other malicious code;</li>
                  <li>Bypass, disable, or otherwise circumvent any security or technical protection measures;</li>
                  <li>Conduct denial-of-service attacks or otherwise impair the Site&apos;s performance.</li>
                </ul>

                <h3 className="legal-h3">7.5 Unlawful and Harmful Use</h3>
                <ul>
                  <li>Use the Site to violate any applicable law, regulation, or third-party right;</li>
                  <li>Use the Site for fraud, money laundering, terrorism financing, or any other criminal purpose;</li>
                  <li>Submit material that is defamatory, harassing, hateful, obscene, sexually explicit, or otherwise objectionable;</li>
                  <li>Bootleg or unlawfully record live performances and distribute them through the Site or in association with the Artist or Anthera Music.</li>
                </ul>
              </section>

              <section className="legal-section" id="ai-prohibition">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">Artificial Intelligence and Machine Learning Prohibition</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    Merchant&apos;s music, voice, photographs, and writing must not be used to train AI models,
                    voice-cloning systems, image generators, or any other automated content-generation system without
                    written permission. This is a serious restriction and we treat violations as material breach.
                  </p>
                </div>

                <p>
                  In addition to the restrictions in <Link href="#restrictions">Section 7</Link>, you specifically
                  agree that you will not, and you will not authorize, enable, or assist any third party to:
                </p>
                <ul>
                  <li>
                    <strong>Use Recordings to train, fine-tune, or develop any artificial intelligence, machine learning,
                    or automated audio-generation system,</strong> including without limitation voice cloning, voice
                    synthesis, voice conversion, song generation, or stem-separation models;
                  </li>
                  <li>
                    <strong>Use the Artist&apos;s voice to create any synthetic, generated, or manipulated audio</strong>
                    (including so-called &ldquo;AI covers,&rdquo; &ldquo;voice swaps,&rdquo; or &ldquo;deepfake&rdquo;
                    vocals) that purports to be, imitates, or is reasonably likely to be confused with the Artist;
                  </li>
                  <li>
                    <strong>Use Photography to train, fine-tune, or develop any image-generation, face-recognition,
                    style-transfer, or visual deepfake system;</strong>
                  </li>
                  <li>
                    <strong>Use Compositions, lyrics, biographical copy, or editorial text to train any large language
                    model, lyric-generation system, or natural-language generation system;</strong>
                  </li>
                  <li>
                    <strong>Use Site Content as input, training data, fine-tuning data, embedding data, or
                    retrieval-augmented-generation data</strong> for any AI system, whether commercial or
                    non-commercial, open-source or proprietary;
                  </li>
                  <li>
                    Distribute, license, or otherwise make available any AI model, dataset, or output that was trained
                    on, fine-tuned with, or otherwise materially derived from Site Content.
                  </li>
                </ul>

                <h3 className="legal-h3">8.1 Reservation of Rights Under Copyright and Database Law</h3>
                <p>
                  Anthera Music expressly reserves all rights to authorize or prohibit the use of Site Content for
                  text and data mining, machine learning, and AI training, including under Article 4(3) of EU
                  Directive 2019/790 on Copyright in the Digital Single Market and equivalent provisions in the United
                  Kingdom, United States (including under emerging frameworks), Bahamas, and other jurisdictions.
                  This reservation is made expressly and in machine-readable form on the Site.
                </p>

                <h3 className="legal-h3">8.2 Material Breach</h3>
                <p>
                  Violation of this Section 8 constitutes a material breach of these Terms. In addition to any other
                  remedies available at law or in equity, Anthera Music shall be entitled to seek injunctive relief,
                  statutory damages, attorneys&apos; fees, and profit disgorgement.
                </p>
              </section>

              <section className="legal-section" id="user-content">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">User-Submitted Content</h2>

                <h3 className="legal-h3">9.1 Limited Submission Channels</h3>
                <p>
                  The Site does not currently host comment threads, message boards, or open user-submission interfaces.
                  User Content is limited to:
                </p>
                <ul>
                  <li>Email address submitted to the newsletter form;</li>
                  <li>Direct email correspondence sent to published Anthera Music email addresses;</li>
                  <li>Form submissions through the contact and press request forms.</li>
                </ul>

                <h3 className="legal-h3">9.2 License to User Content</h3>
                <p>
                  By submitting any User Content, you grant Anthera Music a non-exclusive, royalty-free, perpetual,
                  irrevocable, worldwide, fully transferable, sublicensable license to use, reproduce, modify, adapt,
                  publish, translate, distribute, display, and perform the User Content in any media now known or
                  hereafter developed, for purposes including but not limited to:
                </p>
                <ul>
                  <li>Responding to your inquiry;</li>
                  <li>Sending you the requested newsletter and related communications;</li>
                  <li>Editorial use, with attribution where appropriate, in marketing material, social media, and press releases — provided that any use of identifiable personal content beyond your name and city will be coordinated with you in advance where reasonably practicable.</li>
                </ul>

                <h3 className="legal-h3">9.3 User Content Representations</h3>
                <p>By submitting User Content, you represent and warrant that:</p>
                <ul>
                  <li>You own or have the necessary rights to submit the User Content and to grant the license described above;</li>
                  <li>The User Content does not infringe the intellectual property rights, privacy rights, publicity rights, or other rights of any third party;</li>
                  <li>The User Content is accurate, not misleading, and not unlawful;</li>
                  <li>The User Content does not contain malware or any other harmful code.</li>
                </ul>

                <h3 className="legal-h3">9.4 No Obligation to Monitor; Right to Remove</h3>
                <p>
                  Anthera Music has no obligation to monitor, store, retain, or respond to any User Content. We reserve
                  the right, but assume no obligation, to remove, block, or refuse to act on any User Content at any
                  time, with or without notice, in our sole discretion.
                </p>
              </section>

              <section className="legal-section" id="dmca">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">Copyright Infringement (DMCA Procedures)</h2>
                <p>
                  Anthera Music respects the intellectual property rights of others and expects Users to do the same.
                  We comply with the United States Digital Millennium Copyright Act (&ldquo;DMCA&rdquo;) and analogous
                  legal frameworks in other jurisdictions.
                </p>

                <h3 className="legal-h3">10.1 Notice of Claimed Infringement</h3>
                <p>
                  If you believe that material on the Site infringes your copyright, please submit a written notice to
                  our designated agent containing:
                </p>
                <ul>
                  <li>An electronic or physical signature of the copyright owner or authorized representative;</li>
                  <li>Identification of the copyrighted work claimed to be infringed;</li>
                  <li>Identification of the material claimed to be infringing, with sufficient detail to enable us to locate it (URL or file path);</li>
                  <li>Your contact information (address, telephone number, email);</li>
                  <li>A statement that you have a good-faith belief that the use is not authorized by the copyright owner, its agent, or the law;</li>
                  <li>A statement, made under penalty of perjury, that the information in the notice is accurate and that you are the copyright owner or authorized to act on the owner&apos;s behalf.</li>
                </ul>

                <h3 className="legal-h3">10.2 Designated Agent</h3>
                <p>
                  Notices should be directed to: <strong>Anthera Music — DMCA Agent</strong>,{' '}
                  <a href="mailto:antheramusichq@gmail.com?subject=DMCA%20Notice">antheramusichq@gmail.com</a>,
                  with the subject line &ldquo;DMCA Notice.&rdquo;
                </p>
                <p>
                  <strong>U.S. Copyright Office Registration.</strong> To the extent the Site qualifies as an online
                  service provider under 17 U.S.C. § 512, Anthera Music will register, or has registered, a
                  designated agent with the United States Copyright Office through the official directory at
                  <a href="https://dmca.copyright.gov" target="_blank" rel="noopener noreferrer"> dmca.copyright.gov</a>,
                  in accordance with § 512(c)(2). The current registration status is available through the public
                  directory under the name &ldquo;Anthera Music.&rdquo; Where registration has not yet been completed,
                  this Policy and the email address above serve as the operational contact and good-faith effort to
                  satisfy the notice-and-takedown obligations of the Act, and registration will be completed before
                  the Site materially expands its hosting of user-generated content.
                </p>

                <h3 className="legal-h3">10.3 Counter-Notification</h3>
                <p>
                  If material you posted has been removed pursuant to a DMCA notice and you believe in good faith
                  that the removal was the result of mistake or misidentification, you may submit a written
                  counter-notification to the designated agent containing all of the elements required by
                  17 U.S.C. § 512(g)(3):
                </p>
                <ul>
                  <li>Your physical or electronic signature;</li>
                  <li>Identification of the material that was removed and the location at which it appeared before removal;</li>
                  <li>A statement, under penalty of perjury, that you have a good-faith belief the material was removed as a result of mistake or misidentification;</li>
                  <li>Your name, address, and telephone number, and a statement that you consent to the jurisdiction of the Federal District Court for the judicial district in which your address is located (or, if your address is outside the United States, for any judicial district in which the service provider may be found), and that you will accept service of process from the person who submitted the original notice or that person&apos;s agent.</li>
                </ul>
                <p>
                  Upon receipt of a compliant counter-notification, we will follow the procedures set forth in
                  17 U.S.C. § 512(g)(2), including forwarding the counter-notification to the original complainant
                  and restoring the material in not less than ten (10) and not more than fourteen (14) business days
                  unless we receive notice that the original complainant has filed a court action.
                </p>

                <h3 className="legal-h3">10.4 Repeat Infringer Policy</h3>
                <p>
                  Pursuant to 17 U.S.C. § 512(i), Anthera Music has adopted and reasonably implements a policy
                  providing for the termination, in appropriate circumstances, of the accounts and access privileges
                  of Users who are repeat infringers of copyright. Where the Site permits Users to maintain accounts
                  or post content (currently limited as described in <a href="#user-content">Section 9</a> of these
                  Terms), accumulated valid DMCA notices against the same User will be treated as evidence of repeat
                  infringement and will result in account termination after reasonable opportunity to respond.
                </p>

                <h3 className="legal-h3">10.5 International Equivalents</h3>
                <p>
                  For copyright complaints by rights-holders in jurisdictions outside the United States, Anthera
                  Music will accept and act on notices that meet the substantive requirements of the Information
                  Society Directive 2001/29/EC and Article 17 of Directive (EU) 2019/790, the UK Copyright, Designs
                  and Patents Act 1988, the Bahamas Copyright Act, 1998, and analogous frameworks. Such notices may
                  be sent to the same email address with the subject line &ldquo;Copyright Notice — [Jurisdiction].&rdquo;
                </p>
              </section>

              <section className="legal-section" id="streaming-embeds">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">Streaming Platforms and Embedded Services</h2>
                <p>
                  The Site embeds and links to third-party streaming and media services including Spotify, Apple Music,
                  YouTube, Tidal, Audiomack, Amazon Music, SoundCloud, ONErpm smart links, and Bandsintown
                  (collectively, &ldquo;Third-Party Services&rdquo;).
                </p>
                <p>
                  Use of Third-Party Services is governed by the respective terms and privacy policies of those
                  services. Anthera Music is not responsible for the operation, content, accuracy, availability, or
                  practices of Third-Party Services. Embedded media may set cookies or collect usage data per the
                  policies of the providing service; we describe this in our <Link href="/privacy">Privacy Policy</Link>.
                </p>
                <p>
                  Streaming royalties for Recordings on Third-Party Services are administered by ONErpm and Anthera
                  Music in accordance with applicable distribution agreements. Inquiries about royalty accounting
                  should be directed to Anthera Music.
                </p>
              </section>

              <section className="legal-section" id="third-party-links">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">Third-Party Links</h2>
                <p>
                  The Site may contain links to third-party websites, services, or resources that are not owned or
                  controlled by Anthera Music. We provide such links for convenience and reference only. We do not
                  endorse, sponsor, or assume responsibility for any third-party site or service. Your use of
                  third-party sites is at your own risk and subject to those sites&apos; terms.
                </p>
              </section>

              <section className="legal-section" id="newsletter">
                <span className="legal-section-num">Section 13</span>
                <h2 className="legal-h2">Newsletter and Email Communications</h2>

                <h3 className="legal-h3">13.1 Subscription</h3>
                <p>
                  By submitting your email address to our newsletter form, you consent to receive periodic email
                  communications from Anthera Music regarding Merchant releases, tour announcements, merchandise
                  launches, and related editorial content. You confirm that you are the owner of the email address
                  submitted or have authorization from the owner to subscribe.
                </p>

                <h3 className="legal-h3">13.2 Frequency</h3>
                <p>
                  We aim to send no more than four to six emails per month, with frequency increasing during release
                  cycles. We do not engage in automated &ldquo;engagement&rdquo; campaigns or behavioral retargeting.
                </p>

                <h3 className="legal-h3">13.3 Unsubscribe</h3>
                <p>
                  Every email contains a one-click unsubscribe link, which removes you from our mailing list immediately.
                  Subscription data is processed through MailerLite, our email service provider; their handling is
                  described in our <Link href="/privacy">Privacy Policy</Link>.
                </p>

                <h3 className="legal-h3">13.4 No Sale or Sharing of Email Lists</h3>
                <p>
                  Anthera Music does not sell, rent, or share newsletter subscriber lists with third parties for
                  marketing purposes. Email addresses are used solely for the communications described in this Section.
                </p>
              </section>

              <section className="legal-section" id="commerce">
                <span className="legal-section-num">Section 14</span>
                <h2 className="legal-h2">Future Commerce Terms</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">Forward-looking</span>
                  <p style={{ color: 'var(--fg-muted)' }}>
                    The Site is not currently transacting commercial sales. The shop is scheduled to open in
                    August 28, 2026 alongside the <em>Strange Philosophy</em> LP launch. Additional commerce terms will be
                    appended to or incorporated into these Terms before the shop opens, and active subscribers will
                    receive notice.
                  </p>
                </div>
                <p>
                  When commerce launches, the following minimum terms will apply, and may be expanded:
                </p>
                <ul>
                  <li><strong>Pricing.</strong> Prices will be in U.S. dollars unless otherwise stated. Prices may change without notice prior to your placing an order.</li>
                  <li><strong>Order Acceptance.</strong> Orders are not confirmed until we send a confirmation email. We reserve the right to refuse any order.</li>
                  <li><strong>Payment.</strong> Payment will be processed through a third-party processor (currently Shopify); we do not store full payment card details.</li>
                  <li><strong>Shipping.</strong> Shipping availability, timing, and cost will be displayed at checkout. Risk of loss passes to you upon our delivery to the carrier.</li>
                  <li><strong>Returns and Refunds.</strong> Specific return and refund policies will be published at the point of sale and may vary by product type (vinyl, signed editions, apparel, digital).</li>
                  <li><strong>Cancellations.</strong> Pre-orders may be cancelled before shipment subject to terms published at the time of pre-order.</li>
                  <li><strong>Taxes and Duties.</strong> You are responsible for any applicable taxes, duties, or import fees in your jurisdiction.</li>
                </ul>
              </section>

              <section className="legal-section" id="press-credentials">
                <span className="legal-section-num">Section 15</span>
                <h2 className="legal-h2">Press and Media Credentials</h2>
                <p>
                  Editorial use of cleared press materials — including the photography listed on the
                  <Link href="/photos"> Photos page</Link>, biographical copy, and verified press citations — is permitted
                  for legitimate journalistic, editorial, and review purposes, with the following conditions:
                </p>
                <ul>
                  <li>The work in which the material is used must be primarily editorial or critical, not promotional or commercial in nature;</li>
                  <li>Attribution must be given to the photographer (where named) and to musicalymerchant.com as the source;</li>
                  <li>Photography may not be cropped, recolored, distorted, or otherwise modified in a manner that misrepresents the Artist;</li>
                  <li>Use must comply with the publisher&apos;s editorial integrity standards and applicable journalism ethics;</li>
                  <li>Commercial use, brand-sponsored content, advertising adjacency, and merchandising require separate written license.</li>
                </ul>
                <p>
                  Hi-resolution press files are available on request through the <Link href="/press">press page</Link> or
                  by emailing <a href="mailto:antheramusichq@gmail.com?subject=Press%20Request">antheramusichq@gmail.com</a>.
                </p>
              </section>

              <section className="legal-section" id="disclaimers">
                <span className="legal-section-num">Section 16</span>
                <h2 className="legal-h2">Disclaimers</h2>
                <p style={{ textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.04em', color: 'var(--fg)', fontWeight: 600 }}>
                  THE SITE AND ALL SITE CONTENT ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;
                  BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                </p>
                <p>
                  To the fullest extent permitted by applicable law, Anthera Music, the Artist, and our affiliates,
                  licensors, contractors, and service providers expressly disclaim all warranties, including but not
                  limited to: implied warranties of merchantability, fitness for a particular purpose, title, and
                  non-infringement; warranties arising from course of dealing or usage of trade; and warranties as to
                  the accuracy, reliability, completeness, currency, or timeliness of the Site Content.
                </p>
                <p>
                  Anthera Music does not warrant that the Site will be uninterrupted, error-free, secure, or free of
                  viruses or other harmful components. You are solely responsible for any precautions necessary to
                  protect your equipment and data.
                </p>
                <p>
                  No advice or information, whether oral or written, obtained from Anthera Music or through the Site,
                  shall create any warranty not expressly stated in these Terms.
                </p>
                <p>
                  Some jurisdictions do not allow the exclusion of certain warranties; in such jurisdictions, the
                  foregoing exclusions may not apply to you, and our liability is limited to the minimum extent
                  permitted by law.
                </p>
              </section>

              <section className="legal-section" id="liability">
                <span className="legal-section-num">Section 17</span>
                <h2 className="legal-h2">Limitation of Liability</h2>
                <p style={{ textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.04em', color: 'var(--fg)', fontWeight: 600 }}>
                  TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL ANTHERA MUSIC, THE ARTIST, OR
                  ANY OF OUR AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, LICENSORS, OR SERVICE PROVIDERS BE
                  LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES.
                </p>
                <p>
                  This includes, without limitation, damages for: lost profits; lost revenue; lost data; loss of use;
                  loss of goodwill; business interruption; cost of substitute goods or services; damages arising from
                  your use of or inability to use the Site; or damages arising from any unauthorized access to or
                  alteration of your transmissions or data.
                </p>
                <p>
                  This limitation applies regardless of the legal theory on which the claim is based — whether contract,
                  tort, strict liability, statute, or otherwise — and even if Anthera Music has been advised of the
                  possibility of such damages.
                </p>
                <p>
                  In jurisdictions that do not allow the limitation of incidental or consequential damages, the
                  liability of Anthera Music shall be limited to the maximum extent permitted by law.
                </p>
                <p>
                  In no event shall the total aggregate liability of Anthera Music to you for all claims arising out
                  of or relating to these Terms or the Site exceed the greater of: (a) one hundred U.S. dollars
                  (USD 100.00); or (b) the amount you have paid to Anthera Music in the twelve (12) months preceding
                  the event giving rise to the claim.
                </p>
              </section>

              <section className="legal-section" id="indemnification">
                <span className="legal-section-num">Section 18</span>
                <h2 className="legal-h2">Indemnification</h2>
                <p>
                  You agree to indemnify, defend, and hold harmless Anthera Music, the Artist, and our affiliates,
                  officers, directors, employees, agents, licensors, contractors, and service providers from and against
                  all claims, demands, suits, actions, liabilities, damages, losses, costs, and expenses (including
                  reasonable attorneys&apos; fees) arising out of or related to:
                </p>
                <ul>
                  <li>Your access to or use of the Site;</li>
                  <li>Your User Content;</li>
                  <li>Your breach of these Terms or any representation or warranty made in these Terms;</li>
                  <li>Your violation of any law or third-party right, including intellectual property and privacy rights;</li>
                  <li>Your violation of <Link href="#ai-prohibition">Section 8</Link> (AI / ML Prohibition).</li>
                </ul>
                <p>
                  Anthera Music reserves the right, at our own expense, to assume the exclusive defense and control
                  of any matter otherwise subject to indemnification by you, in which event you agree to cooperate
                  with our defense.
                </p>
              </section>

              <section className="legal-section" id="termination">
                <span className="legal-section-num">Section 19</span>
                <h2 className="legal-h2">Termination and Suspension</h2>
                <p>
                  We may suspend or terminate your access to the Site at any time, with or without notice, for any
                  reason, including but not limited to:
                </p>
                <ul>
                  <li>Breach or suspected breach of these Terms;</li>
                  <li>Conduct that we believe is harmful to other Users, the Artist, Anthera Music, or third parties;</li>
                  <li>Conduct that we believe creates legal or financial liability;</li>
                  <li>Discontinuation or material modification of the Site.</li>
                </ul>
                <p>
                  All provisions of these Terms which by their nature should survive termination — including without
                  limitation <Link href="#intellectual-property">Section 5</Link>,
                  <Link href="#ai-prohibition"> Section 8</Link>,
                  <Link href="#liability"> Section 17</Link>,
                  <Link href="#indemnification"> Section 18</Link>,
                  <Link href="#governing-law"> Section 20</Link>, and
                  <Link href="#disputes"> Section 21</Link> — shall survive termination.
                </p>
              </section>

              <section className="legal-section" id="governing-law">
                <span className="legal-section-num">Section 20</span>
                <h2 className="legal-h2">Governing Law and Jurisdiction</h2>
                <p>
                  These Terms and any dispute arising from or related to them or the Site shall be governed by and
                  construed in accordance with the laws of <strong>The Commonwealth of The Bahamas</strong>, without
                  regard to its conflict-of-law principles.
                </p>
                <p>
                  Subject to <Link href="#disputes">Section 21</Link>, you and Anthera Music agree that any judicial
                  proceeding to resolve claims arising out of or related to these Terms or the Site shall be brought
                  in the courts of competent jurisdiction located in <strong>New Providence, The Bahamas</strong>,
                  and you consent to personal jurisdiction and venue in those courts.
                </p>
                <p>
                  <strong>Limits on forum-selection clause.</strong> We acknowledge that some jurisdictions —
                  including certain U.S. states, EU member states, the United Kingdom, and Canada — restrict the
                  enforceability of forum-selection clauses against consumers, particularly where the chosen forum
                  is significantly inconvenient for the consumer or where mandatory consumer-protection law of the
                  consumer&apos;s residence applies. Nothing in this Section is intended to deprive any consumer of
                  the protections of mandatory consumer-protection law of their place of residence, and these Terms
                  shall be construed to give effect to such mandatory protections to the extent required by applicable
                  law.
                </p>
                <p>
                  The United Nations Convention on Contracts for the International Sale of Goods does not apply to
                  these Terms.
                </p>
              </section>

              <section className="legal-section" id="disputes">
                <span className="legal-section-num">Section 21</span>
                <h2 className="legal-h2">Dispute Resolution</h2>

                <h3 className="legal-h3">21.1 Informal Resolution</h3>
                <p>
                  Before filing any formal claim against Anthera Music, you agree to first contact us at{' '}
                  <a href="mailto:antheramusichq@gmail.com?subject=Dispute%20Resolution">antheramusichq@gmail.com</a> with
                  the subject line &ldquo;Dispute Resolution&rdquo; and a clear description of the dispute. We will
                  attempt in good faith to resolve the dispute informally within thirty (30) days.
                </p>

                <h3 className="legal-h3">21.2 Class Action Waiver</h3>
                <p>
                  To the fullest extent permitted by applicable law, you and Anthera Music agree that any claim shall
                  be brought in your or our individual capacity, and not as a plaintiff or class member in any purported
                  class, collective, or representative action.
                </p>

                <h3 className="legal-h3">21.3 Statute of Limitations</h3>
                <p>
                  You agree that any cause of action arising out of or related to these Terms or the Site must be
                  filed within one (1) year after the cause of action arose; otherwise, such cause of action is
                  permanently barred.
                </p>
              </section>

              <section className="legal-section" id="misc">
                <span className="legal-section-num">Section 22</span>
                <h2 className="legal-h2">Miscellaneous Provisions</h2>

                <h3 className="legal-h3">22.1 Entire Agreement</h3>
                <p>
                  These Terms, together with our <Link href="/privacy">Privacy Policy</Link>, constitute the entire
                  agreement between you and Anthera Music with respect to the Site and supersede all prior or
                  contemporaneous communications, whether oral or written.
                </p>

                <h3 className="legal-h3">22.2 Severability</h3>
                <p>
                  If any provision of these Terms is found to be unlawful, void, or unenforceable, that provision
                  shall be enforceable to the maximum extent permissible, and the remaining provisions shall remain
                  in full force and effect.
                </p>

                <h3 className="legal-h3">22.3 No Waiver</h3>
                <p>
                  Anthera Music&apos;s failure to enforce any right or provision of these Terms shall not constitute
                  a waiver of that right or provision.
                </p>

                <h3 className="legal-h3">22.4 Assignment</h3>
                <p>
                  You may not assign or transfer these Terms or any rights or obligations under them, by operation of
                  law or otherwise, without Anthera Music&apos;s prior written consent. Anthera Music may freely assign
                  these Terms in connection with a merger, acquisition, sale of assets, or by operation of law.
                </p>

                <h3 className="legal-h3">22.5 Force Majeure</h3>
                <p>
                  Anthera Music shall not be liable for any failure or delay in performance arising from causes beyond
                  our reasonable control, including but not limited to acts of God, natural disasters, hurricanes,
                  pandemics, war, terrorism, riots, strikes, governmental actions, internet or telecommunications
                  outages, or third-party service-provider failures.
                </p>

                <h3 className="legal-h3">22.6 Headings</h3>
                <p>
                  Section headings are for convenience only and have no legal or contractual effect.
                </p>

                <h3 className="legal-h3">22.7 Language</h3>
                <p>
                  These Terms are written in English. Any translation is for convenience only; the English version
                  controls in case of inconsistency.
                </p>

                <h3 className="legal-h3">22.8 Independent Contractors</h3>
                <p>
                  Nothing in these Terms creates a partnership, joint venture, agency, or employment relationship
                  between you and Anthera Music.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 23</span>
                <h2 className="legal-h2">Contact and Notices</h2>
                <p>For questions about these Terms, copyright matters, or to send legal notices:</p>
                <div className="legal-callout">
                  <span className="legal-callout-label">Operator</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)' }}>
                    Email: <a href="mailto:antheramusichq@gmail.com">antheramusichq@gmail.com</a><br />
                    Artist (general): <a href="mailto:merchantking2000@gmail.com">merchantking2000@gmail.com</a><br />
                    Web: <Link href="/">musicalymerchant.com</Link>
                  </p>
                </div>
                <p>
                  Notices to you may be provided by posting on the Site, by email to the address you have most recently
                  provided to us, or by any other reasonable means. Notices to us must be sent to the email above and
                  are deemed received upon our acknowledgement.
                </p>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. All rights reserved. &ldquo;Merchant&rdquo; (in the music and entertainment field)
                  and the Merchant wordmark are trademarks of Anthera Music; trademark registration in The Bahamas,
                  the United States, the United Kingdom, the European Union, and other jurisdictions is filed,
                  pending, or under review and will be confirmed in writing on request.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
