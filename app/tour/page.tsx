import type { Metadata } from 'next'
import Image from 'next/image'
import Script from 'next/script'
import NewsletterForm from '@/components/NewsletterForm'
import { SITE, BANDSINTOWN } from '@/data/site'

export const metadata: Metadata = {
  title: 'Tour',
  description: 'Merchant live dates and 2026 festival routing. Caribbean diaspora circuit, Rebel Salute, A Beenie Man Christmas Nassau, California Roots, Rototom Sunsplash targets.',
  openGraph: { url: '/tour', title: 'Tour — Merchant', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  name: 'Merchant',
  url: 'https://musicalymerchant.com',
  performInEvent: [
    {
      '@type': 'MusicEvent',
      name: 'A Beenie Man Christmas',
      startDate: '2025-12',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: 'Nassau',
        address: { '@type': 'PostalAddress', addressLocality: 'Nassau', addressCountry: 'BS' },
      },
      performer: { '@type': 'MusicGroup', name: 'Merchant' },
    },
    {
      '@type': 'MusicEvent',
      name: 'Rebel Salute',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: 'Priory, St. Ann',
        address: { '@type': 'PostalAddress', addressLocality: 'St. Ann', addressCountry: 'JM' },
      },
      performer: { '@type': 'MusicGroup', name: 'Merchant' },
    },
    {
      '@type': 'MusicEvent',
      name: 'West Kingston Jamboree',
      startDate: '2004',
      location: {
        '@type': 'Place',
        name: 'Kingston',
        address: { '@type': 'PostalAddress', addressLocality: 'Kingston', addressCountry: 'JM' },
      },
      performer: { '@type': 'MusicGroup', name: 'Merchant' },
    },
  ],
}

const STAGE_HISTORY = [
  { date: 'DEC 2025', event: 'A Beenie Man Christmas', venue: 'Nassau, Bahamas', note: 'Caribbean headline · premium diaspora engagement', tier: 'MAJOR' },
  { date: '2010s – present', event: 'Rebel Salute', venue: 'Priory, St. Ann · Jamaica', note: 'Conscious roots festival · main stage', tier: 'FESTIVAL' },
  { date: '2010s – present', event: 'Caribbean diaspora circuit', venue: 'Brooklyn · Bronx · Toronto · Miami · North London', note: 'Headline rotation across diaspora markets', tier: 'TOUR' },
  { date: '2004', event: 'West Kingston Jamboree', venue: 'Kingston, Jamaica', note: 'Major-stage debut on bill with Beenie Man · Vybz Kartel · Mavado', tier: 'MAJOR' },
  { date: '2004', event: 'B-mobile Star Search', venue: "Ken's Wildflower Lounge · Portmore", note: '1st Runner-up to Gyptian · first recording contract signed', tier: 'CAREER' },
]

const FESTIVAL_TARGETS = [
  { region: 'Caribbean', priority: 'Q2 2026', festivals: ['Reggae Sumfest · Jamaica (main stage)', 'Rebel Salute · St. Ann', 'St. Mary Mi Come From', 'Bahamas Junkanoo Carnival'] },
  { region: 'North America', priority: 'Q2–Q3 2026', festivals: ['California Roots · San Diego (main stage)', 'Reggae Rise Up · Florida', 'Cali Vibes · Long Beach', 'Reggae on the River · California'] },
  { region: 'Europe', priority: 'Q3 2026', festivals: ['Rototom Sunsplash · Spain (main stage)', 'SummerJam · Germany', 'Reggae Geel · Belgium', 'Reggae Sundance · Netherlands'] },
  { region: 'Africa & Global', priority: 'Q4 2026 – Q1 2027', festivals: ['Afro Nation · Ghana / Portugal', 'Cape Town International Reggae', 'Notting Hill Carnival · London', 'Tokyo Reggae Festival'] },
]

const SHOW_FORMATS = [
  { format: 'Festival Main Stage', desc: 'Full band production. 45–60 minute headline set. Dean Fraser wind section on call for LP campaign shows.' },
  { format: 'Festival Support', desc: '30-minute set. Touring band or backing track. Adaptable to any PA.' },
  { format: 'Diaspora Headline', desc: 'Caribbean, UK, North American promoter market. 60–75 minute headliner with support acts.' },
  { format: 'Sound System Appearance', desc: 'Selective. For authentic sound-system culture engagements in Caribbean and UK markets.' },
  { format: 'Brand & Corporate', desc: 'Premium hospitality, product launch, brand activation. Caribbean lifestyle verticals preferred.' },
  { format: 'Acoustic & Broadcast', desc: 'Stripped acoustic set for TV, radio, podcast, and branded content. 15–45 minutes.' },
]

export default function TourPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/working-portrait.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Live</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Tour.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-tight)' }}>
            On the road across the campaign. Festival main stages, diaspora headlines,
            sound-system culture. 2026 routing confirms as the single campaign builds.
          </p>
        </div>
      </div>

      {/* Upcoming — subscribe CTA */}
      <section className="sec" aria-label="Upcoming dates">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40 }}>
            <div>
              <div className="label-stack" style={{ marginBottom: 24 }}>
                <span className="eyebrow eyebrow-gold">2026 routing</span>
                <h2 className="h-display-3">Dates confirming across the campaign.</h2>
              </div>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, maxWidth: 'var(--prose-default)', marginBottom: 24 }}>
                Live dates confirm as each single drops and the festival cycle activates.
                Subscribe for tour announcements before they go public — pre-sale access where available.
              </p>
              <NewsletterForm id="tour" placeholder="your@email.com" buttonLabel="Get notified" />
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                <a href={BANDSINTOWN.followUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Follow on Bandsintown →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandsintown live event widget */}
      <section className="sec sec-bg" aria-labelledby="bit-section-title">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 28 }}>
            <span className="eyebrow eyebrow-gold">Live · Bandsintown</span>
            <h2 id="bit-section-title" className="h-display-3">Confirmed dates.</h2>
          </div>
          <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, maxWidth: 'var(--prose-default)', marginBottom: 32 }}>
            Tickets, venue details, and RSVP through Bandsintown. Tracking the artist on
            Bandsintown sends a notification any time a date is added in your city —
            tap <strong>Track</strong> below or on any individual show.
          </p>

          {/*
            Bandsintown Public Widget — official embed.
            Renders confirmed events from the Bandsintown for Artists profile.
            No API key required. Updates automatically when events are added in
            the Bandsintown for Artists dashboard at artists.bandsintown.com.

            artist URL slug must match the claimed Bandsintown artist page exactly.
            Currently set to "Merchant"; update if the claimed slug differs.
          */}
          <a
            className="bit-widget-initializer"
            data-artist-name={BANDSINTOWN.artistName}
            data-display-local-dates="true"
            data-display-past-dates="false"
            data-auto-style="false"
            data-text-color="#F2EAD6"
            data-link-color="#D4A24C"
            data-popup-background-color="#0A0908"
            data-display-limit="15"
            data-display-lineup="true"
            data-display-play-my-city="true"
            data-display-track-button="true"
            data-display-rsvp-button="true"
            data-display-share-button="true"
            data-display-details="event_details_first"
            data-language="en"
            data-separator-color="rgba(242, 234, 214, 0.12)"
          />

          <noscript>
            <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.6, marginTop: 24 }}>
              JavaScript is required to load tour dates inline. View confirmed dates
              directly at{' '}
              <a href={BANDSINTOWN.artistUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                bandsintown.com/a/{BANDSINTOWN.artistName}
              </a>.
            </p>
          </noscript>

          <p style={{ fontSize: 12, color: 'var(--fg-faint)', marginTop: 24, letterSpacing: '0.04em' }}>
            If no upcoming dates appear above, none have been announced yet — subscribe
            via the form above and you&apos;ll know first when routing confirms.
          </p>
        </div>

        {/*
          Bandsintown widget loader.
          Strategy="lazyOnload" defers loading until the browser is idle so the widget
          script does not block initial paint. The script scans the DOM for elements
          with class "bit-widget-initializer" on load and replaces them with the live
          widget UI.
        */}
        <Script
          src="https://widgetv3.bandsintown.com/main.min.js"
          strategy="lazyOnload"
        />
      </section>

      {/* Festival targets */}
      <section className="sec" aria-label="2026 festival targets">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">2026 – 2027 · Target festivals</span>
              <h2 className="h-display-3">The stages the campaign is built for.</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {FESTIVAL_TARGETS.map(({ region, priority, festivals }) => (
              <div key={region} style={{ padding: 28, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg-raised)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
                  <span className="eyebrow eyebrow-gold">{region}</span>
                  <span style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--fg-faint)', textTransform: 'uppercase' }}>{priority}</span>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {festivals.map((f) => (
                    <li key={f} style={{ fontSize: 13.5, color: 'var(--fg-muted)', paddingLeft: 14, position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, top: '0.5em', width: 4, height: 4, borderRadius: '50%', background: 'var(--rule-strong)', display: 'block' }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage history */}
      <section className="sec sec-bg" aria-label="Stage history">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Stage history · 2004 – present</span>
              <h2 className="h-display-3">A working stage across two decades.</h2>
            </div>
          </div>
          <div>
            {STAGE_HISTORY.map((s, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 1fr auto', gap: 24, padding: '22px 0', borderBottom: '1px solid var(--rule)', alignItems: 'start' }}>
                <span className="wordmark" style={{ fontSize: 12, color: 'var(--accent)', letterSpacing: '0.04em' }}>{s.date}</span>
                <div>
                  <div style={{ fontSize: 16, marginBottom: 4 }}>{s.event}</div>
                  <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 4 }}>{s.venue}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-faint)', letterSpacing: '0.06em' }}>{s.note}</div>
                </div>
                <span style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)', paddingTop: 4, flexShrink: 0 }}>{s.tier}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Show formats */}
      <section className="sec" aria-label="Show formats">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Show formats</span>
              <h2 className="h-display-3">What the booking can look like.</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {SHOW_FORMATS.map(({ format, desc }) => (
              <div key={format} className="reveal" style={{ padding: 24, border: '1px solid var(--rule)', borderRadius: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{format}</div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="sec sec-bg" aria-label="Booking">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(24px, 4vw, 40px)' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>For bookers</span>
              <h2 className="h-display-3" style={{ margin: '0 0 16px' }}>Book Merchant.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, maxWidth: 'var(--prose-tight)', marginBottom: 24, lineHeight: 1.65 }}>
                Festival main stages, Caribbean headline, diaspora touring, brand and corporate.
                Technical rider and stage plot available on request. All-in rates by territory.
              </p>
              <a href={`mailto:${SITE.email.primary}?subject=Booking%20%C2%B7%20Merchant`} className="btn btn-primary">Booking inquiry →</a>
            </div>
            <div style={{ borderLeft: '1px solid var(--rule)', paddingLeft: 40 }}>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Stay notified</span>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, marginBottom: 20 }}>First word on tour announcements.</p>
              <NewsletterForm id="tour-footer" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
