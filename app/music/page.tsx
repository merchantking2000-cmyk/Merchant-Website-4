import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RELEASES, CATALOG_ERAS } from '@/data/releases'
import { SOCIAL, SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Music',
  description:
    "Merchant full discography — nine 2026 singles from April through November, the Strange Philosophy LP in August, and 30+ catalog singles from 2010–2015. Produced by Dean Fraser at Penthouse, Kingston.",
  openGraph: {
    url: '/music',
    title: 'Music — Merchant',
    images: [{ url: '/og-music.jpg', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['WebPage', 'CollectionPage'],
  name: 'Music — Merchant',
  url: '/music',
  mainEntity: {
    '@type': 'MusicAlbum',
    name: 'Strange Philosophy',
    byArtist: {
      '@type': 'MusicGroup',
      name: 'Merchant',
      url: 'https://musicalymerchant.com',
      genre: ['Reggae', 'Dancehall'],
    },
    datePublished: '2026-08-28',
    recordLabel: { '@type': 'Organization', name: 'Anthera Music' },
    description:
      "Strange Philosophy is Merchant's debut LP — released August 28, 2026 on Anthera Music, produced by Dean Fraser at Penthouse Recording Studio Kingston, mixed and mastered by Shane Brown at Anchors.",
    numTracks: 9,
    track: RELEASES.map((r) => ({
      '@type': 'MusicRecording',
      name: r.title,
      url: `https://musicalymerchant.com/music/${r.slug}`,
    })),
  },
}

export default function MusicPage() {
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
            src="/assets/photos/studio-direct.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Discography</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>
            Music.
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Forty-plus singles across two decades. Nine new singles between April and November 2026.
            The album <em>Strange Philosophy</em> in August. Recorded at Penthouse, Kingston.
            Mixed and mastered by Grammy-winning engineer Shane Brown at Anchors. Distributed
            worldwide by ONErpm.
          </p>
        </div>
      </div>

      {/* ── LP FEATURE ── */}
      <section className="sec" aria-labelledby="album-title">
        <div className="sec-inner">
          <div className="album-feature">
            <div className="album-art">
              <Image
                src="/assets/artwork/strange-philosophy.png"
                alt="Strange Philosophy — Merchant debut album cover"
                fill
                style={{ objectFit: 'cover', borderRadius: 16 }}
                sizes="(max-width: 600px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="album-info">
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>
                August 28, 2026 · Debut LP · Anthera Music
              </span>
              <h2 className="h-display-2" id="album-title" style={{ margin: 0 }}>
                Strange Philosophy.
              </h2>
              <p className="lead" style={{ marginTop: 20, maxWidth: 'var(--prose-default)' }}>
                The album the catalog has been building toward. Fourteen years after{' '}
                <em>Move Out Mi Tings</em> ran every major Caribbean television channel,{' '}
                <em>Strange Philosophy</em> consolidates a twenty-two-year arc into a single
                artistic statement.
              </p>
              <div className="album-credits">
                {[
                  ['Composer / Arranger', 'Dean Ivanhoe Fraser'],
                  ['Recording Studio', 'Penthouse Recording Studio · Kingston, Jamaica'],
                  ['Mix & Master', 'Shane Brown · Anchors Studio · Kingston'],
                  ['Label', 'Anthera Music'],
                  ['Distribution', 'ONErpm · worldwide'],
                  ['Publishing', 'ASCAP via Anthera Music'],
                ].map(([role, name]) => (
                  <div key={role} className="album-credit-row">
                    <span className="credit-role">{role}</span>
                    <span className="credit-name">{name}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a
                  href={SOCIAL.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Follow on Spotify →
                </a>
                <Link href="/press" className="btn btn-ghost">
                  Full press dossier
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2026 SINGLE CALENDAR ── */}
      <section className="sec sec-bg" aria-labelledby="calendar-title">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">2026 Release Calendar</span>
              <h2 className="h-display-3" id="calendar-title">
                Nine singles, dated and in motion.
              </h2>
            </div>
            <a
              href={SOCIAL.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Follow on Spotify
            </a>
          </div>

          <div className="releases-list">
            {RELEASES.map((r) => (
              /*
                Dual-action row, mirroring the homepage release grid:
                  • Artwork tap → ONErpm smart link (streaming, opens in new tab)
                  • Title text tap → /music/[slug] (detail page with credits + lyrics)
                  • Listen / Pre-save pill at row end → ONErpm
                Status-aware: "Listen" for out releases, "Pre-save" for upcoming.
              */
              <article key={r.slug} className="release-row">
                <div className="release-row-num wordmark">{r.num}</div>
                <a
                  href={r.onerpm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="release-row-art-link"
                  aria-label={
                    r.status === 'out'
                      ? `Listen to ${r.title} on your preferred streaming service`
                      : `Pre-save ${r.title} on your preferred streaming service`
                  }
                >
                  <div className="release-row-art">
                    <Image
                      src={r.artwork}
                      alt={`${r.title} cover`}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="64px"
                    />
                  </div>
                </a>
                <Link
                  href={`/music/${r.slug}`}
                  className="release-row-info-link"
                  aria-label={`${r.title} — credits, lyrics, and full streaming list`}
                >
                  <div className="release-row-info">
                    <div className="release-row-title">
                      {r.title}
                      {r.feat && (
                        <em className="release-row-feat"> feat. {r.feat}</em>
                      )}
                    </div>
                    <div className="release-row-theme">{r.theme}</div>
                  </div>
                </Link>
                <div className="release-row-date">
                  <span className="release-row-date-text">{r.date}</span>
                  {r.status === 'out' && (
                    <span className="out-badge">Out now</span>
                  )}
                </div>
                <a
                  href={r.onerpm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="release-row-listen"
                  aria-label={
                    r.status === 'out'
                      ? `Listen to ${r.title}`
                      : `Pre-save ${r.title}`
                  }
                >
                  <span>{r.status === 'out' ? 'Listen' : 'Pre-save'}</span>
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    width={11}
                    height={11}
                    aria-hidden="true"
                  >
                    <path d="M2.5 6h7M6.5 3l3 3-3 3" />
                  </svg>
                </a>
              </article>
            ))}
          </div>

          <p
            style={{
              marginTop: 24,
              fontSize: 12,
              color: 'var(--fg-faint)',
              letterSpacing: '0.06em',
            }}
          >
            All releases: Anthera Music · published by Anthera · distributed worldwide by ONErpm ·
            ASCAP. One-stop sync clearance: antheramusichq@gmail.com
          </p>
        </div>
      </section>

      {/* ── STREAMING ── */}
      <section className="sec" aria-label="Listen on streaming platforms">
        <div className="sec-inner sec-tight">
          <span
            className="eyebrow eyebrow-gold"
            style={{ display: 'block', marginBottom: 20 }}
          >
            Listen everywhere
          </span>
          <iframe
            src={`https://open.spotify.com/embed/artist/${SITE.spotifyArtistId}?utm_source=generator&theme=0`}
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Merchant on Spotify"
            style={{
              border: 'none',
              borderRadius: 12,
              maxWidth: 'var(--container-medium)',
              display: 'block',
            }}
          />
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              marginTop: 20,
            }}
          >
            {[
              ['Spotify',       SOCIAL.spotify],
              ['Apple Music',   SOCIAL.apple],
              ['YouTube',       SOCIAL.youtube],
              ['Tidal',         SOCIAL.tidal],
              ['Audiomack',     SOCIAL.audiomack],
              ['Amazon Music',  SOCIAL.amazon],
              ['SoundCloud',    SOCIAL.soundcloud],
            ].map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ padding: '8px 16px', fontSize: '11px' }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL CATALOG 2010–2015 ── */}
      <section className="sec sec-bg" aria-labelledby="catalog-title">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Catalog · 2010 – 2015</span>
              <h2 className="h-display-3" id="catalog-title">
                Thirty-plus singles before the chapter.
              </h2>
            </div>
          </div>
          <p
            style={{
              color: 'var(--fg-muted)',
              fontSize: 15,
              lineHeight: 1.65,
              maxWidth: 'var(--prose-default)',
              marginBottom: 40,
            }}
          >
            The 2026 campaign is not a debut. The work has been running since 2010 — across NVUS
            Records, KVL Records, JAFRICA Records, and independent platforms. Thirty-plus singles
            in public press archives, forty-plus per Anthera Music records.
          </p>

          {CATALOG_ERAS.map((era) => (
            <div key={era.era} style={{ marginBottom: 56 }}>
              <div
                style={{
                  display: 'flex',
                  gap: 24,
                  alignItems: 'flex-start',
                  marginBottom: 24,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div
                    className="eyebrow eyebrow-gold"
                    style={{ marginBottom: 6 }}
                  >
                    {era.era}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-fraunces)',
                      fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                      fontSize: 'clamp(18px,1.8vw,22px)',
                      letterSpacing: '-0.01em',
                      marginBottom: 8,
                    }}
                  >
                    {era.subtitle}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: 'var(--fg-muted)',
                      lineHeight: 1.6,
                      maxWidth: 'var(--prose-default)',
                    }}
                  >
                    {era.desc}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 1,
                  background: 'var(--rule)',
                  border: '1px solid var(--rule)',
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                {era.tracks.map((t) => (
                  <div
                    key={t.title}
                    style={{
                      background: 'var(--bg)',
                      padding: '14px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                      <span
                        className="wordmark"
                        style={{
                          fontSize: 11,
                          color: 'var(--accent)',
                          letterSpacing: '0.06em',
                          flexShrink: 0,
                        }}
                      >
                        {t.year}
                      </span>
                      <span style={{ fontSize: 14.5, color: 'var(--fg)' }}>
                        {t.title}
                        {'feat' in t && t.feat && (
                          <span
                            style={{
                              color: 'var(--fg-muted)',
                              fontStyle: 'italic',
                            }}
                          >
                            {' '}feat. {t.feat}
                          </span>
                        )}
                      </span>
                    </div>
                    {'note' in t && t.note && (
                      <span
                        style={{
                          fontSize: 11,
                          color: 'var(--fg-faint)',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {t.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div
            style={{
              padding: '24px 28px',
              border: '1px solid rgba(212,162,76,0.35)',
              borderRadius: 12,
              background: 'var(--gold-tint)',
              marginTop: 8,
            }}
          >
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 10 }}>
              The breakthrough · December 2012
            </span>
            <p
              style={{
                fontFamily: 'var(--font-fraunces)',
                fontVariationSettings: "'opsz' 36, 'SOFT' 40, 'wght' 500",
                fontSize: 'clamp(17px,1.9vw,22px)',
                letterSpacing: '-0.01em',
                lineHeight: 1.45,
                margin: '0 0 14px',
                color: 'var(--fg)',
              }}
            >
              Move Out Mi Tings
            </p>
            <p
              style={{
                fontSize: 14,
                color: 'var(--fg-muted)',
                lineHeight: 1.65,
                margin: '0 0 16px',
                maxWidth: 'var(--prose-default)',
              }}
            >
              Written in two days. Sustained television rotation across CVM HD · TVJ · Hype TV ·
              Swag TV · Links TV · ReTV. Jamaica Star feature, January 2013. OutKast{' '}
              <em>Ms. Jackson</em> comparisons drawn by critics. The single that converted a
              working catalog into a Caribbean-wide name — and the record the 2026 chapter is a
              deliberate answer to.
            </p>
            <p
              style={{
                fontSize: 13,
                color: 'var(--fg-faint)',
                fontStyle: 'italic',
                margin: 0,
              }}
            >
              &ldquo;Instead of we having a physical war, mi just write di song.&rdquo; — Merchant, 2013
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
