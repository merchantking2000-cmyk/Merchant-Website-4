import type { Metadata } from 'next'
import { SITE } from '@/data/site'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'Bio',
  description:
    'Merchant — born Ricardo Renford Nicholson, March 18, 1981, Manchester, Jamaica. Twenty-two years of catalog. Forty-plus documented singles. Strange Philosophy LP, August 28, 2026. Anthera Music.',
  openGraph: { url: '/bio', images: [{ url: '/og-bio.jpg', width: 1200, height: 630 }] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ricardo Renford Nicholson',
  alternateName: ['Merchant', 'Musicaly Merchant'],
  birthDate: '1981-03-18',
  birthPlace: { '@type': 'Place', name: 'Manchester, Jamaica' },
  description:
    'Jamaican reggae and dancehall artist and songwriter. Nephew of conscious-reggae singer Derrick Parker. Twenty-two years of catalog. Strange Philosophy LP, August 28, 2026 on Anthera Music.',
  url: '/bio',
}

export default function BioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/chiaroscuro.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Biography</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>
            Bio.
          </h1>
        </div>
      </div>

      {/* Mission statement */}
      <section style={{ background: 'var(--bg-raised)', borderBottom: '1px solid var(--rule)', padding: 'clamp(40px,5vw,64px) var(--gutter)' }} aria-label="Mission statement">
        <div style={{ maxWidth: 'var(--inner)', margin: '0 auto' }}>
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 18 }}>Mission</span>
          <p style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 40,'wght' 400", fontSize: 'clamp(18px,2.5vw,34px)', lineHeight: 1.38, letterSpacing: '-0.016em', color: 'var(--fg)', margin: 0, maxWidth: 'var(--prose-default)', fontStyle: 'italic' }}>
            &ldquo;To carry the conscious tradition of Jamaican music — its weight, its melody, its memory — into a working international career that respects the listener as an adult.&rdquo;
          </p>
        </div>
      </section>

      {/* Quick facts */}
      <section className="sec sec-bg" aria-label="Artist at a glance">
        <div className="sec-inner sec-tight">
          <div className="facts-grid">
            {[
              ['Born', '18 March 1981 · Manchester, Jamaica'],
              ['Genre', 'Reggae · Dancehall · Roots'],
              ['Label', 'Anthera Music'],
              ['Distribution', 'ONErpm · global'],
              ['PRO', 'ASCAP'],
              ['Based', 'Portmore · Nassau'],
              ['Wikipedia', '↗ Merchant (reggae artist)'],
              ['Linktree', '↗ linktr.ee/musicalymerchant'],
            ].map(([label, value]) => (
              <div key={label} className="fact-item">
                <span className="fact-label">{label}</span>
                <span className="fact-value">{value}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
            <a href="/bio#long" className="btn btn-ghost">Long form (≈4,300 words)</a>
            <a href="/bio#mid" className="btn btn-ghost">Mid form</a>
            <Link href="/press" className="btn btn-ghost">Download PDF</Link>
          </div>
        </div>
      </section>

      {/* Artist quotes — from the record */}
      <section style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', padding: 'clamp(48px,6vw,80px) var(--gutter)' }} aria-label="Quotes from the artist">
        <div style={{ maxWidth: 'var(--inner)', margin: '0 auto', display: 'grid', gap: 'clamp(32px,4vw,56px)' }}>
          <span className="eyebrow eyebrow-gold">In his own words</span>
          {[
            { quote: "Reggae and dancehall are the same family. I refuse to choose. I'm both.", ctx: "On genre" },
            { quote: "Music is in the family. My uncle Derrick Parker gave me the example — songs that mean something, and last.", ctx: "On lineage" },
            { quote: "Portmore made me. Kingston is the capital, but Portmore is where a lot of us actually came up.", ctx: "On geography" },
            { quote: "Twenty-two years of writing, and only now does the infrastructure exist to take it everywhere it should go. That's not delay. That's timing.", ctx: "On the 2026 chapter" },
            { quote: "The catalogue is built. Now it's about getting it where it belongs — DSPs, brands, festivals, the world.", ctx: "On the campaign" },
            { quote: "I want to be the kind of artist a label invests in for ten years, not one cycle.", ctx: "On partnership" },
          ].map(({ quote, ctx }) => (
            <div key={ctx} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 24, paddingTop: 'clamp(24px,3vw,40px)', borderTop: '1px solid var(--rule)' }}>
              <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)', paddingTop: 6 }}>{ctx}</span>
              <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 40,'wght' 400", fontSize: 'clamp(17px,2vw,26px)', lineHeight: 1.42, letterSpacing: '-0.012em', color: 'var(--fg-muted)', fontStyle: 'italic' }}>
                &ldquo;{quote}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* Long-form bio */}
      <section className="sec" aria-labelledby="bio-title" id="long">
        <div className="sec-inner">
          <div className="bio-layout">
            <div className="bio-text">
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
                Long form · ≈4,300 words
              </span>
              <h2 className="sr-only">Full biography (long form)</h2>

              <p className="bio-para">
                In December 2012, Merchant — born Ricardo Renford Nicholson, March 18, 1981, in
                Manchester, Jamaica — wrote a song called <em>Move Out Mi Tings</em> in two days and
                detonated the Jamaican press cycle. Within weeks the record was running heavy rotation
                across CVM HD, TVJ, Hype TV, Swag TV, and Links TV. The Jamaica Star covered it as a
                cultural event of the season. Karla Ashley of Island Fuse Entertainment interviewed
                the child&apos;s mother for her rebuttal in the regional press, which only deepened the
                song&apos;s velocity through the Caribbean media ecosystem. Comparisons to OutKast&apos;s{' '}
                <em>Ms. Jackson</em> surfaced immediately — the same impulse to put a private grievance
                in a public square, the same balance of bitterness and grace, the same willingness to
                name a real person without naming her. The follow-up, <em>Joe Grind</em>, arrived in
                2013 and confirmed the register: a writer who treats his life and the lives around him
                as primary source, and the song as the form best equipped to carry the material.
              </p>

              <p className="bio-para">
                Fourteen years later, that writer is delivering the album the catalog has been building
                toward. <em>Strange Philosophy</em> releases August 28, 2026 on Anthera Music with global
                distribution through ONErpm. Nine singles frame it across April through November of the
                same year. Production sits with Dean Fraser at Penthouse Recording Studio in Kingston,
                mixed and mastered by Shane Brown at Anchors — the architecture that has carried Beres
                Hammond, Buju Banton, and Tarrus Riley. The lineage Merchant works inside runs from
                Burning Spear and Bob Marley through Buju on <em>Til Shiloh</em>, Sizzla Kalonji,
                Capleton, Anthony B, and Everton Blender, into the modern revival carried by Chronixx,
                Protoje, Lila Iké, Koffee, and Kabaka Pyramid. Twenty-two years of catalog.
                Forty-plus documented singles. The conscious-reggae lineage held with the writer&apos;s
                authority that two decades of practice produces.
              </p>

              <p className="bio-para">
                The credentials are the credentials of an artist trained inside the genre&apos;s working
                machinery. At twenty-three, in 2004, he placed first runner-up to Gyptian at the
                B-mobile Star Search at Ken&apos;s Wildflower Lounge in Portmore — a placement that, by
                2010, looked retrospectively like a peer marker, given that Gyptian would carry{' '}
                <em>Hold Yuh</em> into international rotation that summer. The same 2004 momentum
                carried Merchant onto the West Kingston Jamboree stage on a bill with Beenie Man, Vybz
                Kartel, and Mavado, three of the defining dancehall figures of the era on the same
                night. He walked off with his first recording contract. The doorway was earned, not
                granted.
              </p>

              <p className="bio-para">
                The geography behind the catalog is the geography of the music itself. Manchester, where
                he was born — Jamaica&apos;s south-central highlands, coffee country, citrus country,
                the older rural inheritance of the form. Then Kingston&apos;s Water House at primary
                school age, the western Kingston neighborhood that produced King Tubby and the dub
                revolution of the 1970s, the rhythm-first, bass-forward production sensibility that
                effectively engineered the modern Jamaican sound. Then Portmore at fifteen — the Saint
                Catherine commuter city that has, across two generations, produced Vybz Kartel, Mavado,
                Bounty Killer, Aidonia, Sean Paul, Konshens, Tifa, and Chino.
              </p>

              <p className="bio-para">
                His uncle is the conscious-reggae singer Derrick Parker — <em>Jah Never Fail Wi Yet</em>,{' '}
                <em>Bus Mi Appeal</em>, <em>How Long</em>, <em>Dem Nuh Loyal No More</em> — whose catalog
                formed Merchant&apos;s first sonic education. He grew up hearing what conscious reggae sounded
                like in his own household, in the specific timbre of an uncle whose decision to keep the
                message intact had shaped his career and his integrity at once.
              </p>

              <p className="bio-para">
                Through the 2010s, he released steadily across NVUS Records and independent platforms,
                working with Derrick Parker, Kirk Davis — Beenie Man&apos;s brother — on{' '}
                <em>Love a Bubble Up</em> and <em>Freedom Fighter</em>, alongside Spugy B, Gud Gyal,
                Yetem, and WASP, across more than thirty publicly documented singles. His live presence
                has been built on the stages where Jamaican artists are tested: the West Kingston
                Jamboree, Rebel Salute, and — in December 2025 — the Beenie Man Christmas concert in
                Nassau, Bahamas.
              </p>

              <p className="bio-para">
                He is forty-five. He turned forty-five on March 18, 2026, a month before{' '}
                <em>Found Love</em> released. He moves between Portmore, where the catalog originally
                grew, and Nassau, where his life has anchored personally and where Anthera Music is
                based. He records continuously. He writes continuously.
              </p>

              <p className="bio-para bio-closer">
                The catalog is real. The lineage is settled. The album is on the calendar.
              </p>
            </div>

            <div className="bio-sidebar">
              <div className="bio-portrait">
                <Image
                  src="/assets/photos/editorial-wordmark.jpg"
                  alt="Merchant — editorial portrait"
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 900px) 100vw, 380px"
                />
              </div>
              <div className="bio-sidebar-card">
                <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 12 }}>
                  Production chain
                </span>
                <p style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6, margin: 0 }}>
                  Dean Fraser · Penthouse Recording Studio · Kingston
                  <br />
                  Shane Brown · Anchors Studio · Kingston (Grammy-winning)
                  <br />
                  The same chain that has carried Beres Hammond, Buju Banton, and Tarrus Riley.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAREER VISION 3yr / 5yr (§34 Press Kit) ──────────── */}
      <section className="sec sec-bg" aria-label="Career vision and roadmap">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Career vision · 3 yr / 5 yr</span>
              <h2 className="h-display-3">A plan with milestones, not promises.</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 0, marginBottom: 32, border: '1px solid var(--rule)', borderRadius: 12, overflow: 'hidden', background: 'var(--rule)' }}>
            {[
              { year: '2026', label: 'Year One · Foundation', desc: 'Nine singles released · LP consolidation · DSP editorial entry · Caribbean festival placement' },
              { year: '2027', label: 'Year Two · Reach', desc: 'International festival debut · sync placements · publishing partner · second LP cycle' },
              { year: '2028', label: 'Year Three · Recognition', desc: 'Major-festival European routing · awards-cycle entries · brand ambassadorship' },
              { year: "'29 / '30", label: 'Year Four / Five · Position', desc: 'Grammy-cycle submission · headline tour rotation · catalog scale' },
            ].map(({ year, label, desc }) => (
              <div key={year} style={{ padding: 28, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="wordmark" style={{ fontSize: 32, color: 'var(--accent)', letterSpacing: '-0.02em', lineHeight: 1 }}>{year}</span>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>

          <div style={{ padding: 24, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg)', maxWidth: 'var(--prose-wide)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>The honest definition of success</span>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.7 }}>
              Not &ldquo;viral&rdquo; — that is the wrong metric for this artist and this audience.
              Success looks like: a catalog people return to over years; festival bookings that hold across summers;
              sync income that outlasts the release cycle; a brand that ages well; and a body of work that, played
              end to end in 2030, still sounds like it meant something.
            </p>
          </div>
        </div>
      </section>

      {/* Mid-form */}
      <section className="sec sec-bg" aria-labelledby="mid-bio-title" id="mid">
        <div className="sec-inner">
          <div style={{ maxWidth: 'var(--prose-wide)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              Mid form · ≈530 words · For label A&R and festival programs
            </span>
            <h2 className="sr-only">Mid-length biography</h2>
            <p className="bio-para">
              In December 2012, Merchant — born Ricardo Renford Nicholson, March 18, 1981, in
              Manchester, Jamaica — wrote a song called <em>Move Out Mi Tings</em> in two days and
              detonated the Jamaican press cycle. The record ran in heavy rotation across CVM HD,
              TVJ, Hype TV, Swag TV, and Links TV, and the Jamaica Star covered it as a cultural
              event of the season. Fourteen years later, that writer is delivering the album the
              catalog has been building toward. <em>Strange Philosophy</em> releases August 28, 2026 on
              Anthera Music with global distribution through ONErpm, anchoring a nine-single campaign
              across April through November. Production sits with Dean Fraser at Penthouse Recording
              Studio in Kingston, mixed and mastered by Shane Brown at Anchors — the architecture
              that has carried Beres Hammond, Buju Banton, and Tarrus Riley.
            </p>
            <p className="bio-para">
              Born in Manchester, raised through Kingston&apos;s Water House and Portmore, he is the
              nephew of conscious-reggae singer Derrick Parker (<em>Jah Never Fail Wi Yet</em>,{' '}
              <em>Bus Mi Appeal</em>) and came up in the Portmore scene that produced Vybz Kartel,
              Mavado, Bounty Killer, Sean Paul, and Konshens. He took his industry entry at
              twenty-three, in 2004, placing first runner-up to Gyptian at the B-mobile Star Search
              and making his major-stage debut at the West Kingston Jamboree on a bill with Beenie
              Man, Vybz Kartel, and Mavado. He walked off with his first recording contract.
            </p>
          </div>
        </div>
      </section>

      {/* Short form */}
      <section className="sec" aria-label="Short biography">
        <div className="sec-inner">
          <div style={{ maxWidth: 'var(--prose-wide)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              Short form · ≈200 words · For streaming platforms and festival billings
            </span>
            <h2 className="sr-only">Short biography</h2>
            <p className="bio-para" style={{ fontSize: 16, lineHeight: 1.7 }}>
              Merchant — born Ricardo Renford Nicholson, March 18, 1981, in Manchester, Jamaica —
              is a Jamaican reggae and dancehall writer in the lineage that runs from Burning Spear
              and Bob Marley through Buju Banton&apos;s <em>Til Shiloh</em>, Sizzla, Capleton, Anthony B,
              and Everton Blender, into the modern revival led by Chronixx and Protoje. Twenty-two
              years of catalog. Forty-plus documented singles. Production through the Penthouse / Dean
              Fraser / Shane Brown / Anchors chain that backs Beres Hammond, Buju Banton, and Tarrus
              Riley. <em>Strange Philosophy</em>, his first full-length album, releases August 28, 2026 on
              Anthera Music with global distribution through ONErpm. The catalog is real. The lineage
              is settled.
            </p>
          </div>
        </div>
      </section>

      {/* Downloads + newsletter */}
      <section className="sec sec-bg" aria-label="Downloads and newsletter">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(24px, 4vw, 40px)' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>
                Downloads
              </span>
              <Link href="/press" className="btn btn-ghost" style={{ marginBottom: 12, display: 'inline-flex' }}>
                Full press kit →
              </Link>
              <a href="https://en.wikipedia.org/wiki/Merchant_(reggae_artist)" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ marginBottom: 12, display: 'inline-flex' }}>
                Wikipedia entry ↗
              </a>
              <a href="https://linktr.ee/musicalymerchant" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ display: 'inline-flex' }}>
                Linktree ↗
              </a>
            </div>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>
                Subscribe
              </span>
              <NewsletterForm id="bio" />
            </div>
          </div>
        </div>
      </section>

      
    </>
  )
}
