import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Bookings · Merchant',
  description: "Book Merchant — Jamaican reggae and dancehall artist. Festival main stages, diaspora headlines, brand activations. LP Strange Philosophy August 28, 2026. Worldwide booking via Anthera Music.",
  openGraph: {
    url: '/bookings',
    title: 'Bookings — Merchant',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
}

// JSON-LD: MusicGroup with bookable performance information.
// Helps Knowledge Graph and booking aggregators index Merchant as available for booking.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  name: 'Merchant',
  alternateName: ['Musicaly Merchant', 'Ricardo Renford Nicholson'],
  url: 'https://musicalymerchant.com/bookings',
  genre: ['Reggae', 'Dancehall', 'Conscious Reggae'],
  description:
    'Jamaican reggae and dancehall artist available for festival main stages, diaspora headline tours, sound-system appearances, brand and corporate activations, and broadcast performances worldwide.',
  recordLabel: { '@type': 'Organization', name: 'Anthera Music' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Booking',
    email: SITE.email.label,
    availableLanguage: ['en'],
    areaServed: 'Worldwide',
  },
}

// ─────────────────────────────────────────────────────────────
// SHOW FORMATS — what is actually deliverable, with the
// programming detail a buyer needs to scope the booking
// ─────────────────────────────────────────────────────────────
const FORMATS = [
  {
    name: 'Festival Main Stage',
    setLength: '45–60 min',
    band: 'Full band',
    fitFor: 'Reggae, world music, and Caribbean-leaning festivals',
    detail:
      'Full band production with the touring rhythm section. Dean Fraser wind section on call for LP-cycle dates. Set lists tuned to slot length and stage curfew. Provides advance and rider on contract.',
  },
  {
    name: 'Festival Support',
    setLength: '25–35 min',
    band: 'Full band or backing track',
    fitFor: 'Mid-bill main-stage slot or second-stage headline',
    detail:
      'Tighter set built around the singles. Adaptable to any PA. Fast load-in/load-out for tight festival run-of-show.',
  },
  {
    name: 'Diaspora Headline',
    setLength: '60–90 min',
    band: 'Full band, occasional guest features',
    fitFor: 'Caribbean diaspora promoter market',
    detail:
      'Brooklyn, Bronx, Toronto, Miami, North London, Birmingham. Headline slot with local opener support. Settled comfort with the diaspora-promoter business model — set length, hospitality, and ticket scaling can be discussed.',
  },
  {
    name: 'Sound System Appearance',
    setLength: '20–40 min',
    band: 'A capella / over-riddim',
    fitFor: 'Authentic sound-system culture engagements',
    detail:
      'Selective. Caribbean and UK sound-system contexts where the artist comes on the system as part of a roots program. Will not perform on systems that do not respect the culture.',
  },
  {
    name: 'Brand & Corporate',
    setLength: '20–60 min',
    band: 'Full band, acoustic, or DJ-set hybrid',
    fitFor: 'Premium hospitality, product launches, brand activations',
    detail:
      'Caribbean and lifestyle verticals preferred — beverages, hospitality, fashion, sport. Tobacco, gambling, and predatory-finance brands declined. Co-creation on creative briefs welcome.',
  },
  {
    name: 'Acoustic & Broadcast',
    setLength: '15–45 min',
    band: 'Solo acoustic with one accompanist',
    fitFor: 'TV, radio, podcast, branded content, intimate listening rooms',
    detail:
      'Stripped acoustic format for in-studio sessions, on-camera performance, and listening-room contexts. Pre-tape and live-broadcast both supported. Exclusive premiere of upcoming material can be arranged.',
  },
]

// ─────────────────────────────────────────────────────────────
// REGIONAL AVAILABILITY — honest assessment of where the
// artist can route in 2026 / early 2027. Set against the
// nine-single campaign and the August LP launch.
// ─────────────────────────────────────────────────────────────
const AVAILABILITY = [
  {
    region: 'Caribbean',
    window: 'Year-round 2026',
    note: 'Home base. Jamaica, Bahamas, Trinidad, and the wider region with shortest advance.',
  },
  {
    region: 'North America',
    window: 'Q2–Q4 2026',
    note: 'US visa cleared. Festival routing and diaspora-headline runs through Brooklyn, Toronto, Miami, the Bay Area, LA.',
  },
  {
    region: 'United Kingdom',
    window: 'Q3 2026 onward',
    note: 'Tier 5 visa pathway available. London, Birmingham, Manchester, Bristol diaspora markets.',
  },
  {
    region: 'Europe',
    window: 'Q3 2026 — Q1 2027',
    note: 'Schengen visa pathway available. Spain, Germany, Netherlands, Belgium, France priority for festival and reggae-cultural circuit.',
  },
  {
    region: 'Africa & Global',
    window: 'Q4 2026 — 2027',
    note: 'Ghana, Nigeria, South Africa, East Africa. Japan also in scope.',
  },
]

// ─────────────────────────────────────────────────────────────
// VERIFIED TRACK RECORD — facts only. No padded credits.
// Drawn from press kit and tour history.
// ─────────────────────────────────────────────────────────────
const TRACK_RECORD = [
  {
    year: 'Dec 2025',
    title: 'A Beenie Man Christmas',
    venue: 'Nassau · Bahamas',
    role: 'Caribbean headline engagement',
  },
  {
    year: '2010s — present',
    title: 'Rebel Salute',
    venue: 'Priory · St. Ann · Jamaica',
    role: 'Conscious roots reggae festival',
  },
  {
    year: '2010s — present',
    title: 'Caribbean diaspora circuit',
    venue: 'Brooklyn · Bronx · Toronto · Miami · North London',
    role: 'Headline rotation across diaspora promoter market',
  },
  {
    year: '2004',
    title: 'West Kingston Jamboree',
    venue: 'Kingston · Jamaica',
    role: 'Bill with Beenie Man, Vybz Kartel, Mavado',
  },
]

// ─────────────────────────────────────────────────────────────
// FEE TIERS — bands rather than rates, because real fees
// depend on territory, slot, market scaling, exclusivity,
// and supply chain. This page sets expectations honestly.
// ─────────────────────────────────────────────────────────────
const FEE_BANDS = [
  {
    tier: 'Festival support',
    band: 'Mid four figures USD',
    note: 'Tight 25–35 min set, supplied production',
  },
  {
    tier: 'Festival main stage / Diaspora headline',
    band: 'Five figures USD',
    note: 'Full band, 45–90 min, hospitality required',
  },
  {
    tier: 'Brand & corporate',
    band: 'Premium five figures USD',
    note: 'Brand-fit basis, exclusivity considerations apply',
  },
  {
    tier: 'Acoustic / broadcast',
    band: 'On request',
    note: 'Format and reach scale the fee',
  },
]

export default function BookingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO — full-bleed B&W stage photograph ── */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/half-way-tree.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 35%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Industry · Bookings</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Bookings.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Festival main stages. Diaspora headlines. Sound-system culture. Brand
            activations. Twenty-two years of catalog and a nine-single 2026 campaign
            anchored by the <em>Strange Philosophy</em> LP, August 28, 2026.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
            <a href="#inquire" className="btn btn-primary">Send a booking inquiry →</a>
            <Link href="/press" className="btn btn-ghost">Download press kit</Link>
          </div>
        </div>
      </div>

      {/* ── QUICK FACTS / OVERTURE ── */}
      <section className="sec sec-bg" aria-labelledby="overture-h">
        <div className="sec-inner">
          <h2 id="overture-h" className="sr-only">Booking overview</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'clamp(28px, 4vw, 56px)',
              alignItems: 'start',
            }}
          >
            {[
              ['Genre', 'Reggae · Dancehall · Conscious'],
              ['Origin', 'Manchester, Jamaica · Anthera Music'],
              ['Catalog', '40+ singles · 22 yrs'],
              ['LP cycle', 'Strange Philosophy · 28 Aug 2026'],
              ['Availability', 'Worldwide · routing 2026 / 2027'],
              ['Booking lead time', '8–16 weeks ideal'],
            ].map(([label, value]) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--fg-faint)',
                    fontWeight: 700,
                    marginBottom: 12,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-fraunces)',
                    fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                    fontSize: 'clamp(17px, 2vw, 22px)',
                    lineHeight: 1.3,
                    color: 'var(--fg)',
                    letterSpacing: '-0.012em',
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU'RE BOOKING ── */}
      <section className="sec" aria-labelledby="formats-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(40px, 5vw, 64px)' }}>
            <span className="eyebrow eyebrow-gold">What you&apos;re booking</span>
            <h2 id="formats-h" className="h-display-3">Six show formats. Each scoped honestly.</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(20px, 3vw, 32px)',
            }}
          >
            {FORMATS.map((f) => (
              <article
                key={f.name}
                style={{
                  border: '1px solid var(--rule-strong)',
                  padding: 'clamp(24px, 3vw, 32px)',
                  background: 'var(--bg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-fraunces)',
                    fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                    fontSize: 'clamp(20px, 2.4vw, 26px)',
                    letterSpacing: '-0.014em',
                    margin: 0,
                    color: 'var(--fg)',
                  }}
                >
                  {f.name}
                </h3>
                <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>
                  <span>{f.setLength}</span>
                  <span style={{ color: 'var(--fg-faint)' }}>{f.band}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                  Best for: {f.fitFor}
                </p>
                <p style={{ fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.65, margin: 0 }}>
                  {f.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGIONAL AVAILABILITY ── */}
      <section className="sec sec-bg" aria-labelledby="availability-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(40px, 5vw, 64px)' }}>
            <span className="eyebrow eyebrow-gold">Where & when</span>
            <h2 id="availability-h" className="h-display-3">Worldwide availability. Honest windows.</h2>
          </div>

          <div style={{ display: 'grid', gap: 0, borderTop: '1px solid var(--rule-strong)' }}>
            {AVAILABILITY.map((a) => (
              <div
                key={a.region}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(160px, 1fr) minmax(160px, 1fr) 2fr',
                  gap: 'clamp(16px, 3vw, 32px)',
                  padding: '24px 0',
                  borderBottom: '1px solid var(--rule)',
                  alignItems: 'start',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-fraunces)',
                    fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                    fontSize: 'clamp(17px, 1.9vw, 21px)',
                    color: 'var(--fg)',
                    letterSpacing: '-0.012em',
                  }}
                >
                  {a.region}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    fontWeight: 700,
                    paddingTop: 4,
                  }}
                >
                  {a.window}
                </div>
                <div style={{ fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.65 }}>
                  {a.note}
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: 28,
              fontSize: 13,
              color: 'var(--fg-faint)',
              lineHeight: 1.65,
              maxWidth: 'var(--prose-default)',
            }}
          >
            Visa pathways and travel-document arrangements are coordinated by Anthera Music
            on confirmation. The single &ldquo;Strange Philosophy&rdquo; releases October 16,
            2026 — bookings for the four weeks following are eligible for premiere-tied
            programming. The LP <em>Strange Philosophy</em> drops August 28, 2026; album-cycle
            festival routing is the priority window for major bookings.
          </p>
        </div>
      </section>

      {/* ── FEE TIERS — honest bands ── */}
      <section className="sec" aria-labelledby="fees-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(36px, 5vw, 56px)' }}>
            <span className="eyebrow eyebrow-gold">Fee bands</span>
            <h2 id="fees-h" className="h-display-3">Bands, not rates.</h2>
            <p style={{ marginTop: 14, fontSize: 15, color: 'var(--fg-muted)', lineHeight: 1.65, maxWidth: 'var(--prose-default)' }}>
              Real fees scale with territory, slot length, exclusivity, market sensitivity,
              and date pressure. The bands below set the right expectation; the actual quote
              comes after the inquiry.
            </p>
          </div>

          <div className="legal-table-wrap" style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 14.5,
              }}
            >
              <thead>
                <tr style={{ borderBottom: '1px solid var(--rule-strong)' }}>
                  <th style={{ textAlign: 'left', padding: '14px 16px 14px 0', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontWeight: 700 }}>Format tier</th>
                  <th style={{ textAlign: 'left', padding: '14px 16px', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontWeight: 700 }}>Indicative band</th>
                  <th style={{ textAlign: 'left', padding: '14px 0 14px 16px', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontWeight: 700 }}>Note</th>
                </tr>
              </thead>
              <tbody>
                {FEE_BANDS.map((f) => (
                  <tr key={f.tier} style={{ borderBottom: '1px solid var(--rule)' }}>
                    <td
                      style={{
                        padding: '18px 16px 18px 0',
                        verticalAlign: 'top',
                        fontFamily: 'var(--font-fraunces)',
                        fontVariationSettings: "'opsz' 36, 'wght' 500",
                        fontSize: 'clamp(15px, 1.7vw, 18px)',
                        color: 'var(--fg)',
                      }}
                    >
                      {f.tier}
                    </td>
                    <td style={{ padding: '18px 16px', verticalAlign: 'top', color: 'var(--accent)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {f.band}
                    </td>
                    <td style={{ padding: '18px 0 18px 16px', verticalAlign: 'top', color: 'var(--fg-muted)', lineHeight: 1.6 }}>
                      {f.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: 24, fontSize: 12.5, color: 'var(--fg-faint)', lineHeight: 1.65, maxWidth: 'var(--prose-default)' }}>
            All fees are in addition to standard production, hospitality, ground transport,
            and freight per the technical and hospitality riders shared on contract.
          </p>
        </div>
      </section>

      {/* ── TRACK RECORD ── */}
      <section className="sec sec-bg" aria-labelledby="track-record-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(36px, 5vw, 56px)' }}>
            <span className="eyebrow eyebrow-gold">Verified track record</span>
            <h2 id="track-record-h" className="h-display-3">Stages worked. Bills shared.</h2>
          </div>

          <div style={{ display: 'grid', gap: 0, borderTop: '1px solid var(--rule-strong)' }}>
            {TRACK_RECORD.map((t, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(140px, 1fr) 2fr 2fr',
                  gap: 'clamp(16px, 3vw, 32px)',
                  padding: '22px 0',
                  borderBottom: '1px solid var(--rule)',
                  alignItems: 'start',
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    fontWeight: 700,
                    paddingTop: 4,
                  }}
                >
                  {t.year}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-fraunces)',
                      fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                      fontSize: 'clamp(16px, 1.8vw, 20px)',
                      letterSpacing: '-0.012em',
                      lineHeight: 1.25,
                      color: 'var(--fg)',
                      marginBottom: 6,
                    }}
                  >
                    {t.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--fg-faint)' }}>{t.venue}</div>
                </div>
                <div style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.6 }}>
                  {t.role}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/tour" className="btn btn-ghost">Full live history →</Link>
            <Link href="/press" className="btn btn-ghost">Press &amp; EPK</Link>
          </div>
        </div>
      </section>

      {/* ── BUYER FAQ — practical questions a programmer asks ── */}
      <section className="sec" aria-labelledby="faq-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(36px, 5vw, 56px)' }}>
            <span className="eyebrow eyebrow-gold">For programmers, agents, brand leads</span>
            <h2 id="faq-h" className="h-display-3">Questions buyers ask.</h2>
          </div>

          <dl style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', maxWidth: 'var(--container-medium)' }}>
            {[
              {
                q: 'Is there a non-exclusive booking agency?',
                a: "No. Booking is handled directly through Anthera Music until a non-exclusive agency relationship is announced. Direct booking means faster decisions, no agency layer on top of fees, and a clear point of contact for every territory.",
              },
              {
                q: 'What advance notice is needed?',
                a: 'Eight to sixteen weeks is the working window. Shorter advances are workable for diaspora headlines and Caribbean dates; festival main stages and brand activations need the longer window for production and travel.',
              },
              {
                q: 'Are stems, instrumentals, or sync masters available for premiere bookings?',
                a: "Yes — for confirmed bookings. For Caribbean and diaspora headline shows tied to the Strange Philosophy LP cycle, exclusive premiere of unreleased material can be discussed.",
              },
              {
                q: 'Are there exclusivity windows around festival markets?',
                a: 'Standard radius and time-window clauses are accepted within reason. Hard-exclusivity asks for a market are negotiated case-by-case and reflected in the fee.',
              },
              {
                q: 'What do you not book?',
                a: "Tobacco, gambling, and predatory-finance brand activations. Events that conflict with sound-system culture or do not respect the music. Otherwise: open to the conversation.",
              },
              {
                q: 'Hospitality and rider?',
                a: 'Standard reggae touring rider — supplied on contract. Hospitality is reasonable and respectful of the music; nothing extravagant.',
              },
              {
                q: 'Can the artist record an exclusive intro / drop / vocal asset for a festival or brand?',
                a: "Yes, by separate scope. Drops, festival intros, and brand-specific vocals are routine and can be turned around in 5–10 working days from creative-brief approval.",
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <dt
                  style={{
                    fontFamily: 'var(--font-fraunces)',
                    fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                    fontSize: 'clamp(17px, 2vw, 22px)',
                    color: 'var(--fg)',
                    letterSpacing: '-0.014em',
                    lineHeight: 1.3,
                    marginBottom: 12,
                  }}
                >
                  {q}
                </dt>
                <dd
                  style={{
                    fontSize: 15,
                    color: 'var(--fg-muted)',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── INQUIRY FORM — mailto with structured subject and body  ── */}
      <section className="sec sec-bg" aria-labelledby="inquire-h" id="inquire">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(32px, 4vw, 48px)' }}>
            <span className="eyebrow eyebrow-gold">Send a booking inquiry</span>
            <h2 id="inquire-h" className="h-display-3">Tell us the show.</h2>
            <p style={{ marginTop: 16, fontSize: 15, color: 'var(--fg-muted)', lineHeight: 1.65, maxWidth: 'var(--prose-default)' }}>
              Email <a href={`mailto:${SITE.email.label}`} style={{ color: 'var(--accent)' }}>{SITE.email.label}</a> with subject line <strong>&ldquo;Booking · Merchant&rdquo;</strong>. Include the items below — every one of them shortens the back-and-forth.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'clamp(28px, 4vw, 56px)',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  marginBottom: 18,
                }}
              >
                What we need
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {[
                  'Event name, venue, city, country',
                  'Date — single, range, or festival window',
                  'Format requested (festival, headline, brand, broadcast)',
                  'Set length and slot position on bill',
                  'Production: full PA / supplied band / festival backline',
                  'Capacity / expected attendance',
                  'Budget range (top-line for triage)',
                  'Decision timeline',
                  'Any exclusivity, embargo, or premiere considerations',
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      paddingLeft: 22,
                      position: 'relative',
                      fontSize: 14.5,
                      color: 'var(--fg-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }} aria-hidden="true">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                style={{
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  marginBottom: 18,
                }}
              >
                What we&apos;ll send back
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                {[
                  'Hold confirmation within 48 hours',
                  'Quote with structure (fee, hospitality, production)',
                  'Technical and hospitality rider',
                  'Cleared press kit (one-sheet, hi-res photos, logos)',
                  'Travel and visa documentation timeline',
                  'Contract draft on quote acceptance',
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      paddingLeft: 22,
                      position: 'relative',
                      fontSize: 14.5,
                      color: 'var(--fg-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }} aria-hidden="true">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Email CTA — opens mail client with prefilled subject and structured body */}
          <div
            style={{
              marginTop: 'clamp(40px, 5vw, 64px)',
              padding: 'clamp(28px, 4vw, 44px)',
              background: 'var(--bg)',
              border: '1px solid var(--rule-strong)',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--fg-faint)',
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                Direct booking contact
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 96",
                  fontSize: 'clamp(28px, 4vw, 48px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: 'var(--fg)',
                }}
              >
                Anthera Music
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 14,
                  color: 'var(--fg-muted)',
                }}
              >
                Nassau, The Bahamas · Worldwide booking
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a
                href={`mailto:${SITE.email.label}?subject=Booking%20%C2%B7%20Merchant&body=Event%3A%20%0ADate%3A%20%0AVenue%20%2F%20City%20%2F%20Country%3A%20%0AFormat%20%28festival%20%2F%20headline%20%2F%20brand%20%2F%20broadcast%29%3A%20%0ASet%20length%20%26%20slot%3A%20%0AProduction%3A%20%0ACapacity%3A%20%0ABudget%20range%3A%20%0ADecision%20timeline%3A%20%0ANotes%3A%20%0A`}
                className="btn btn-primary"
              >
                Open booking inquiry email →
              </a>
              <a
                href={`mailto:${SITE.email.label}?subject=Booking%20%C2%B7%20Merchant`}
                className="btn btn-ghost"
              >
                Email directly
              </a>
            </div>

            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--fg-faint)', lineHeight: 1.6 }}>
              Direct booking is handled by Anthera Music. Most inquiries receive a hold
              confirmation within 48 hours, with a structured quote following within 5
              business days. For sync, press, or fan correspondence, see{' '}
              <Link href="/contact" style={{ color: 'var(--accent)' }}>
                Contact
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ── COLOPHON ── */}
      <section className="statement" aria-labelledby="close-h">
        <div className="statement-inner" style={{ textAlign: 'left' }}>
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>The bottom line</span>
          <h2 id="close-h" className="statement-text" style={{ marginBottom: 36 }}>
            A bookable artist with a serious catalog, a campaign that earns the press,
            and the discipline to deliver on a programmer&apos;s schedule. The work is
            credible. The audience is built. The dates are open.
          </h2>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="#inquire" className="btn btn-primary">Send a booking inquiry →</a>
            <Link href="/press" className="btn btn-ghost">Press &amp; EPK</Link>
            <Link href="/tour" className="btn btn-ghost">Tour history</Link>
          </div>
        </div>
      </section>
    </>
  )
}
