import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Reservation of Rights',
  description: 'Public IP notice for musicalymerchant.com — copyright, master recordings, photography, trademarks, AI/ML training prohibition, and the path to obtain a license.',
  openGraph: { url: '/reservation-of-rights', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const SECTIONS = [
  { id: 'notice',         label: 'This is a public notice' },
  { id: 'works-covered',  label: 'Works covered by this notice' },
  { id: 'copyright',      label: 'Copyright reservation' },
  { id: 'masters',        label: 'Master recordings' },
  { id: 'publishing',     label: 'Compositions and publishing' },
  { id: 'photography',    label: 'Photography and visual works' },
  { id: 'trademarks',     label: 'Trademarks and trade dress' },
  { id: 'publicity',      label: 'Right of publicity' },
  { id: 'ai-ml',          label: 'AI and machine-learning prohibition' },
  { id: 'tdm-optout',     label: 'Text and data mining opt-out' },
  { id: 'permitted',      label: 'What is permitted without separate license' },
  { id: 'requires-license', label: 'What requires a license' },
  { id: 'how-to-license', label: 'How to obtain a license' },
  { id: 'enforcement',    label: 'Enforcement' },
  { id: 'no-waiver',      label: 'Reservation; no waiver' },
  { id: 'contact',        label: 'Contact' },
]

export default function ReservationOfRightsPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/editorial-wordmark.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Legal · Reservation of Rights</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Rights.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            What is protected, what is reserved, and how to obtain a license. Public notice
            governing the use of Merchant&apos;s recordings, compositions, photography, and
            brand identity.
          </p>
          <div className="legal-meta">
            <span><strong>Effective</strong> 02 May 2026</span>
            <span><strong>Last updated</strong> 02 May 2026</span>
            <span><strong>Version</strong> 1.0</span>
          </div>
        </div>
      </div>

      <section className="sec" aria-label="Reservation of Rights">
        <div className="sec-inner">

          <div className="legal-banner">
            <span className="legal-banner-label">Important Notice</span>
            <p>
              This page sets out, in plain language, the intellectual property reservations of Anthera Music in
              respect of the works on musicalymerchant.com. <strong>It is a public notice, not legal advice.</strong> It
              supplements the more formal terms in our <Link href="/terms">Terms of Use</Link> and the privacy
              treatment in our <Link href="/privacy">Privacy Policy</Link>. Where this notice and the Terms of Use
              differ, the Terms of Use control. Material changes will be reflected by updating the version and
              effective date above.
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

              <section className="legal-section" id="notice">
                <span className="legal-section-num">Section 1</span>
                <h2 className="legal-h2">This is a public notice</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">Plain English</span>
                  <p>
                    Merchant&apos;s recordings, songs, photographs, name, and brand are protected. You can listen,
                    watch, share links, and quote briefly for editorial purposes. You cannot reproduce, sell, sample,
                    sync, or train AI on any of it without written permission.
                  </p>
                </div>
                <p>
                  Anthera Music is the operating entity for the recording artist Merchant (legal name Ricardo
                  Renford Nicholson). This page provides public notice of the intellectual property rights in the
                  recordings, compositions, photography, written content, design, trademarks, and indicia of
                  identity made available on musicalymerchant.com (collectively, the &ldquo;Works&rdquo;).
                </p>
                <p>
                  This notice is intended to:
                </p>
                <ul>
                  <li>Make the reservations clear to any person or system encountering the Works;</li>
                  <li>Provide a single, citable reference for licensing and permissions inquiries;</li>
                  <li>Constitute an express, machine-readable opt-out for text and data mining purposes under applicable law;</li>
                  <li>Eliminate any reasonable inference that any use beyond the limited license described in our <Link href="/terms">Terms of Use</Link> is authorised.</li>
                </ul>
              </section>

              <section className="legal-section" id="works-covered">
                <span className="legal-section-num">Section 2</span>
                <h2 className="legal-h2">Works covered by this notice</h2>
                <p>This notice applies to the following Works, without limitation:</p>
                <ul>
                  <li>
                    <strong>Sound recordings</strong> made available on musicalymerchant.com or distributed under the
                    Merchant artist name, including the 2026 release campaign (<em>Found Love</em>, <em>Repatriation</em>,
                    <em> Brighter Days</em>, <em>Vision This Morning</em>, <em>Jah Is King</em>, <em>Through The Ghetto</em>,
                    <em> The Struggle Is Real</em>, <em>Strange Philosophy</em>, <em>Stop The World</em>) and the 32+ historical
                    singles in the catalog spanning 2010 to 2015.
                  </li>
                  <li>
                    <strong>Underlying musical compositions</strong> (melody, lyrics, arrangement) embodied in those
                    sound recordings.
                  </li>
                  <li>
                    <strong>Album, single, and editorial artwork</strong> created for the releases.
                  </li>
                  <li>
                    <strong>Photographs of the Artist</strong>, including editorial portraiture, performance imagery,
                    behind-the-scenes content, and the cleared press kit (EPK) plates.
                  </li>
                  <li>
                    <strong>Music videos, lyric videos, and performance videos.</strong>
                  </li>
                  <li>
                    <strong>Written content</strong> on the Site, including biographical material, editorial copy,
                    press citations, and copy on each release page.
                  </li>
                  <li>
                    <strong>The Site itself</strong> — its design, code, structure, copy, and arrangement.
                  </li>
                  <li>
                    <strong>The &ldquo;Merchant&rdquo; name and wordmark</strong> as used in the music and entertainment
                    field, the &ldquo;Musicaly Merchant&rdquo; and &ldquo;DJ Vybz&rdquo; stage monikers, and the
                    Anthera Music name and logo.
                  </li>
                </ul>
              </section>

              <section className="legal-section" id="copyright">
                <span className="legal-section-num">Section 3</span>
                <h2 className="legal-h2">Copyright reservation</h2>
                <p>
                  All Works are protected by copyright under the laws of The Bahamas (including the Copyright Act,
                  1998 as amended), the United States (Title 17 of the U.S. Code), the United Kingdom (Copyright,
                  Designs and Patents Act 1988), the European Union (notably Directive 2001/29/EC and Directive
                  (EU) 2019/790), and the international copyright treaties to which the foregoing are signatory,
                  including the Berne Convention for the Protection of Literary and Artistic Works, the WIPO
                  Copyright Treaty, and the WIPO Performances and Phonograms Treaty.
                </p>
                <p>
                  All rights in the Works that are not expressly granted in our <Link href="/terms">Terms of Use</Link> or
                  by separate written agreement are reserved by Anthera Music, the Artist, and their licensors.
                </p>
                <p>
                  Reproduction, distribution, public performance, public display, broadcast, transmission,
                  preparation of derivative works, and any other act within the exclusive rights of the copyright
                  owner is prohibited without authorisation.
                </p>
              </section>

              <section className="legal-section" id="masters">
                <span className="legal-section-num">Section 4</span>
                <h2 className="legal-h2">Master recordings</h2>
                <p>
                  <strong>2026 catalog.</strong> The master recordings of all 2026 releases distributed through
                  ONErpm are owned by Anthera Music. Distribution agreements with ONErpm govern delivery of the
                  masters to streaming and download services worldwide; ownership remains with Anthera Music.
                </p>
                <p>
                  <strong>Historical catalog.</strong> Master recordings released through earlier label imprints
                  (NVUS Records, KVL Records, JAFRICA Records) and independent self-released material may be
                  owned by Anthera Music, the Artist, or those prior label partners. Inquiries about specific
                  catalog rights should be directed to Anthera Music using the contact at
                  <Link href="#contact"> Section 16</Link>; we will route the inquiry appropriately or provide the
                  current rights-holder of record.
                </p>
                <p>
                  <strong>Bootlegs and unauthorised recordings.</strong> Recordings made of live performances
                  without written authorisation from Anthera Music (or, where applicable, the venue and the
                  Artist) are unauthorised. The distribution, sale, or commercial exploitation of such
                  recordings — including upload to streaming platforms, monetised social media, or fan-edit
                  channels — is prohibited and will be enforced.
                </p>
              </section>

              <section className="legal-section" id="publishing">
                <span className="legal-section-num">Section 5</span>
                <h2 className="legal-h2">Compositions and publishing</h2>
                <p>
                  The underlying musical compositions and lyrics embodied in the recordings are administered through
                  ASCAP via Anthera Music. Performance royalties, mechanical royalties, and synchronisation
                  royalties are administered through the proper channels.
                </p>
                <p>
                  <strong>Mechanical licenses</strong> for the United States are available through the
                  Mechanical Licensing Collective (MLC) and the statutory rate framework under 17 U.S.C. § 115.
                </p>
                <p>
                  <strong>Synchronisation licenses</strong> (combining a Composition or Recording with visual media)
                  are not statutory and require direct negotiation with Anthera Music. See
                  <Link href="#how-to-license"> Section 13</Link>.
                </p>
                <p>
                  <strong>Sampling and interpolation</strong> require both a master use license (for the Recording)
                  and a sample license (for the Composition). Both must be obtained in writing in advance.
                  Unlicensed sampling, including in non-commercial fan music, is infringement.
                </p>
              </section>

              <section className="legal-section" id="photography">
                <span className="legal-section-num">Section 6</span>
                <h2 className="legal-h2">Photography and visual works</h2>
                <p>
                  Photographs of the Artist on the Site are owned by the photographer of record or assigned to
                  Anthera Music. Where a photographer credit is published, that credit must be honoured in any
                  permitted use.
                </p>
                <p>
                  <strong>Editorial use of cleared press photography</strong> — for the purposes of legitimate
                  journalism, criticism, and review — is permitted on the conditions set out in our
                  <Link href="/terms#press-credentials"> Terms of Use, Section 15</Link> and on the
                  <Link href="/press"> Press page</Link>. Editorial use is not the same as commercial,
                  brand-sponsored, or promotional use, which requires a separate license.
                </p>
                <p>
                  <strong>Album artwork</strong> may be reproduced in editorial coverage of the corresponding
                  release at thumbnail size and with attribution. Other uses, including merchandising,
                  decorative reproduction, and AI training, require advance written authorisation.
                </p>
                <p>
                  <strong>Music video stills</strong> may be reproduced for editorial coverage of the corresponding
                  video at thumbnail size with attribution. Other uses require authorisation.
                </p>
              </section>

              <section className="legal-section" id="trademarks">
                <span className="legal-section-num">Section 7</span>
                <h2 className="legal-h2">Trademarks and trade dress</h2>
                <p>
                  &ldquo;Merchant&rdquo; (in the music and entertainment field) and the Merchant wordmark are
                  trademarks of Anthera Music. The &ldquo;Musicaly Merchant&rdquo; and &ldquo;DJ Vybz&rdquo; stage
                  monikers are likewise marks used in commerce. The Anthera Music name and logo are trademarks of
                  Anthera Music.
                </p>
                <p>
                  Trademark registration is filed, pending, or under review in The Bahamas, the United States, the
                  United Kingdom, the European Union, and other jurisdictions; current registration status will be
                  confirmed in writing on request to <Link href="#contact">the contact in Section 16</Link>.
                </p>
                <p>
                  <strong>Use of the marks</strong> to identify the Artist or Anthera Music in fair editorial,
                  reportage, or critical contexts (nominative fair use) is permitted. Use of the marks to suggest
                  endorsement, sponsorship, affiliation, or association where none exists is prohibited.
                </p>
                <p>
                  <strong>Visual identity of the Site</strong> — the design system, layout, color treatment, and
                  typographic palette — is protected as trade dress. Reproduction of the look and feel of the
                  Site is prohibited.
                </p>
              </section>

              <section className="legal-section" id="publicity">
                <span className="legal-section-num">Section 8</span>
                <h2 className="legal-h2">Right of publicity</h2>
                <p>
                  The Artist&apos;s name, likeness, voice, signature, biographical details, and other indicia of
                  identity are protected by rights of publicity, including without limitation under California Civil
                  Code §§ 3344 and 3344.1 (post-mortem), the Tennessee Personal Rights Protection Act (Tenn. Code
                  Ann. § 47-25-1101 et seq.), New York Civil Rights Law §§ 50, 51, and 50-f, the common-law right
                  of publicity recognised in numerous U.S. states, the Trade Marks Act, 1908 of The Bahamas, and
                  analogous statutes and personality-rights frameworks elsewhere.
                </p>
                <p>
                  Use of any such indicia to imply endorsement, sponsorship, affiliation, or association with any
                  product, service, or commercial activity, or to create a synthesis or imitation of the Artist&apos;s
                  voice, image, or persona, requires advance written authorisation from Anthera Music.
                </p>
                <p>
                  False endorsement claims may also lie under § 43(a) of the U.S. Lanham Act (15 U.S.C. § 1125(a))
                  and analogous unfair-competition law in other jurisdictions.
                </p>
              </section>

              <section className="legal-section" id="ai-ml">
                <span className="legal-section-num">Section 9</span>
                <h2 className="legal-h2">AI and machine-learning prohibition</h2>
                <div className="legal-summary">
                  <span className="legal-summary-label">This is non-negotiable</span>
                  <p>
                    Merchant&apos;s recordings, compositions, voice, photographs, and writing must not be used to train,
                    fine-tune, or otherwise develop AI or machine-learning systems. We treat violations as material
                    breach.
                  </p>
                </div>
                <p>
                  Anthera Music expressly prohibits, and reserves all rights in respect of, the use of any of the
                  Works as input, training data, fine-tuning data, embedding data, retrieval-augmented-generation
                  data, or other input for the development, training, or operation of any artificial intelligence
                  system, machine-learning model, or automated content-generation system. This prohibition applies
                  whether the system is commercial or non-commercial, open-source or proprietary, general-purpose
                  or specialised.
                </p>
                <p>
                  Specifically prohibited uses include, without limitation:
                </p>
                <ul>
                  <li>Using the Recordings to train voice-cloning, voice-synthesis, voice-conversion, or song-generation models;</li>
                  <li>Creating synthetic, generated, or manipulated audio (including &ldquo;AI covers,&rdquo; voice swaps, or deepfake vocals) that purports to be, imitates, or is reasonably likely to be confused with the Artist;</li>
                  <li>Using the Photography to train image-generation, face-recognition, style-transfer, or visual-deepfake models;</li>
                  <li>Using the Compositions, lyrics, biographical material, or editorial text to train large language models or natural-language generation systems;</li>
                  <li>Distributing, licensing, or making available any AI model, dataset, or output that was trained on, fine-tuned with, or materially derived from the Works;</li>
                  <li>Using the Works in retrieval-augmented-generation pipelines that surface or paraphrase them to end users;</li>
                  <li>Mirroring, scraping, or bulk-downloading any portion of the Site for AI-related purposes.</li>
                </ul>
                <p>
                  Violation of this Section is a material breach of our <Link href="/terms">Terms of Use</Link> and
                  may give rise to claims under copyright, contract, trademark, right of publicity, unfair
                  competition, database rights, and applicable AI-specific frameworks. Remedies available include
                  injunctive relief, statutory damages, attorneys&apos; fees, and disgorgement of profits.
                </p>
              </section>

              <section className="legal-section" id="tdm-optout">
                <span className="legal-section-num">Section 10</span>
                <h2 className="legal-h2">Text and data mining opt-out</h2>
                <p>
                  This page constitutes an express, conspicuous, and machine-readable reservation of rights in
                  respect of text and data mining of the Works, intended to be operative under:
                </p>
                <ul>
                  <li><strong>Article 4(3) of EU Directive 2019/790</strong> on Copyright in the Digital Single Market (the right of rightsholders to reserve their works from text-and-data-mining exceptions);</li>
                  <li><strong>UK Copyright, Designs and Patents Act 1988, Section 29A</strong> and any successor provisions;</li>
                  <li><strong>U.S. fair-use doctrine</strong> as relevant to AI training, including the developing case law;</li>
                  <li><strong>EU Regulation 2024/1689 (the EU AI Act)</strong>, including the obligations on general-purpose AI model providers under Article 53 to comply with Union copyright law and to respect rightsholders&apos; opt-outs;</li>
                  <li>Equivalent provisions of the law of The Bahamas and other applicable jurisdictions.</li>
                </ul>
                <p>
                  We additionally publish a machine-readable signal, where technically appropriate, in the
                  metadata of the Site to make this reservation discoverable by automated systems. This includes,
                  without limitation, restrictions in our <Link href="/robots.txt">robots.txt</Link>, structured
                  reservation tags in page metadata, and headers on relevant content where the protocol exists.
                </p>
                <p>
                  Operators of AI training systems and aggregators are on notice that the Works are not available
                  for training purposes. Any contrary inference from the public availability of the Works on the
                  open web is rejected.
                </p>
              </section>

              <section className="legal-section" id="permitted">
                <span className="legal-section-num">Section 11</span>
                <h2 className="legal-h2">What is permitted without separate license</h2>
                <p>The following uses do not require advance written license from Anthera Music:</p>
                <ul>
                  <li><strong>Streaming and listening</strong> via Spotify, Apple Music, YouTube, Tidal, Amazon Music, Audiomack, SoundCloud, Deezer, and other licensed platforms.</li>
                  <li><strong>Sharing of permanent links</strong> to the Site, individual release pages, or news items on social media.</li>
                  <li><strong>Quoting up to one (1) sentence</strong> of editorial copy in commentary, review, or news reporting, with attribution.</li>
                  <li><strong>Editorial reproduction of cleared press photography</strong>, with attribution to the photographer (where named) and to musicalymerchant.com, in legitimate journalistic, critical, or review contexts.</li>
                  <li><strong>Editorial reproduction of album artwork at thumbnail size</strong> in coverage of the corresponding release, with attribution.</li>
                  <li><strong>Embedding of official streaming-platform players</strong> (Spotify, YouTube, Apple Music) using the platforms&apos; own embed codes, where such embedding is authorised by those platforms.</li>
                  <li><strong>Nominative fair use</strong> of the Merchant or Anthera Music name to identify the Artist or label in editorial or critical context.</li>
                  <li><strong>Personal, non-commercial enjoyment</strong> of the Site and its embedded media.</li>
                </ul>
                <p>
                  These permissions are subject to the conditions set out in our <Link href="/terms">Terms of Use</Link> and
                  do not extend to AI training, derivative works, sampling, synchronisation, or commercial use,
                  which require separate license.
                </p>
              </section>

              <section className="legal-section" id="requires-license">
                <span className="legal-section-num">Section 12</span>
                <h2 className="legal-h2">What requires a license</h2>
                <p>The following uses require advance written license from Anthera Music:</p>
                <ul>
                  <li><strong>Synchronisation</strong> with film, television, advertising, video games, online video, podcasts, social-media reels, branded content, or any other visual medium.</li>
                  <li><strong>Sampling, interpolation, or remixing</strong> of any portion of any Recording or Composition.</li>
                  <li><strong>Cover recordings released commercially</strong> beyond the scope of statutory mechanical licenses, including in jurisdictions without statutory cover frameworks.</li>
                  <li><strong>Translation of lyrics</strong> for commercial publication.</li>
                  <li><strong>Merchandise</strong> incorporating the Artist&apos;s name, likeness, image, lyrics, or any portion of the Works.</li>
                  <li><strong>Public performance</strong> of the recordings in commercial settings beyond the standard performing-rights organisation blanket license.</li>
                  <li><strong>Broadcast, simulcast, or webcast</strong> beyond standard PRO/SoundExchange compulsory frameworks.</li>
                  <li><strong>Commercial reproduction of any photograph</strong> beyond editorial fair use.</li>
                  <li><strong>Use of the Merchant or Anthera Music name or marks</strong> in any context implying endorsement, sponsorship, affiliation, or association.</li>
                  <li><strong>Any use of the Works in AI training, fine-tuning, or content generation</strong> (see <Link href="#ai-ml">Section 9</Link>).</li>
                  <li><strong>Bulk reproduction</strong> of any portion of the Site, including via scraping, mirroring, or archiving beyond standard search-engine indexing.</li>
                </ul>
              </section>

              <section className="legal-section" id="how-to-license">
                <span className="legal-section-num">Section 13</span>
                <h2 className="legal-h2">How to obtain a license</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">For licensing inquiries</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    Email <a href="mailto:antheramusichq@gmail.com?subject=Sync%20Licensing">antheramusichq@gmail.com</a> with
                    the subject line that fits your inquiry — <strong>&ldquo;Sync Licensing,&rdquo; &ldquo;Sample
                    Clearance,&rdquo; &ldquo;Master Use,&rdquo; &ldquo;Brand Partnership,&rdquo;</strong> or
                    <strong> &ldquo;Photography License.&rdquo;</strong>
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Standard supervisor turnaround: 48 hours for sync briefs.
                  </p>
                </div>
                <p>For your inquiry to be actioned promptly, please include:</p>
                <ul>
                  <li><strong>The Work or Works</strong> you wish to license (specific recording title, composition, photograph, or other);</li>
                  <li><strong>The use case</strong> (sync, sample, performance, merchandise, editorial-beyond-fair-use, AI/ML — though see <Link href="#ai-ml">Section 9</Link>);</li>
                  <li><strong>The medium</strong> (film, TV, streaming series, advertising spot, video game, podcast, social-media campaign, etc.);</li>
                  <li><strong>The territory</strong> (worldwide, US only, specific markets);</li>
                  <li><strong>The term</strong> (one-time use, fixed period, in-perpetuity);</li>
                  <li><strong>The exclusivity required</strong> (exclusive, non-exclusive);</li>
                  <li><strong>Your budget range</strong> if known;</li>
                  <li><strong>Your timeline</strong> for use;</li>
                  <li><strong>Any creative or contextual material</strong> that helps us evaluate the request (treatment, brand brief, sample of the medium).</li>
                </ul>
                <p>
                  We respond to all bona fide licensing inquiries. Stems and instrumental masters are available
                  on request for sync evaluation purposes under a non-disclosure understanding.
                </p>
              </section>

              <section className="legal-section" id="enforcement">
                <span className="legal-section-num">Section 14</span>
                <h2 className="legal-h2">Enforcement</h2>
                <p>
                  Anthera Music actively monitors for and enforces against unauthorised use of the Works. Our
                  enforcement approach is proportionate but firm:
                </p>
                <ul>
                  <li>
                    <strong>For inadvertent or fan use</strong> — for example, unauthorised cover recordings on
                    streaming platforms or unlicensed lyric posts — we will typically issue a takedown request and
                    a brief explanation, and where appropriate offer a path to legitimate license.
                  </li>
                  <li>
                    <strong>For commercial infringement</strong> — sync use without license, merchandise without
                    license, AI training in violation of <Link href="#ai-ml">Section 9</Link> — we pursue full
                    available remedies including injunctive relief, statutory damages, attorneys&apos; fees, and
                    profit disgorgement.
                  </li>
                  <li>
                    <strong>For deepfake or voice-cloning use of the Artist&apos;s persona</strong> — we treat this
                    as the most serious category of violation and will pursue all available remedies including
                    right-of-publicity claims, false-endorsement claims, and applicable AI-specific frameworks.
                  </li>
                  <li>
                    <strong>For DMCA / takedown matters</strong> — see our <Link href="/terms#dmca">Terms of Use,
                    Section 10</Link>, for the formal procedure.
                  </li>
                </ul>
              </section>

              <section className="legal-section" id="no-waiver">
                <span className="legal-section-num">Section 15</span>
                <h2 className="legal-h2">Reservation; no waiver</h2>
                <p>
                  No statement on this page, on the Site, or in any communication from Anthera Music shall be
                  construed as a waiver, abandonment, or limitation of any right not expressly waived in a signed
                  writing. The publication of the Works on the Site, on streaming platforms, or in any other
                  context is for the limited purposes set out in our <Link href="/terms">Terms of Use</Link> and
                  does not imply consent to any broader use.
                </p>
                <p>
                  Where our enforcement is delayed in any particular instance, that delay shall not be construed
                  as acquiescence, license, or estoppel against later enforcement.
                </p>
                <p>
                  All rights not expressly granted in our Terms of Use, on this page, or in a separate signed
                  writing are reserved.
                </p>
              </section>

              <section className="legal-section" id="contact">
                <span className="legal-section-num">Section 16</span>
                <h2 className="legal-h2">Contact</h2>
                <div className="legal-callout">
                  <span className="legal-callout-label">Rights and licensing contact</span>
                  <p style={{ color: 'var(--fg)', marginBottom: 14 }}>
                    <strong>Anthera Music</strong><br />
                    Nassau, The Commonwealth of The Bahamas
                  </p>
                  <p style={{ color: 'var(--fg-muted)', marginBottom: 0 }}>
                    Licensing email: <a href="mailto:antheramusichq@gmail.com?subject=Licensing%20Inquiry">antheramusichq@gmail.com</a><br />
                    DMCA agent: <a href="mailto:antheramusichq@gmail.com?subject=DMCA%20Notice">antheramusichq@gmail.com</a> (subject line: &ldquo;DMCA Notice&rdquo;)<br />
                    Web: <Link href="/">musicalymerchant.com</Link><br />
                    Related pages: <Link href="/terms">Terms of Use</Link> · <Link href="/privacy">Privacy Policy</Link> · <Link href="/press">Press &amp; EPK</Link>
                  </p>
                </div>
                <hr className="legal-divider" />
                <p style={{ fontSize: 13, color: 'var(--fg-faint)' }}>
                  © 2026 Anthera Music. All rights reserved. The reservations on this page are operative as of the effective date above.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
