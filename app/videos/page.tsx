import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SOCIAL, VIDEOS } from '@/data/site'
import { RELEASES } from '@/data/releases'

export const metadata: Metadata = {
  title: 'Videos',
  description:
    'Official music videos, lyric videos, performance footage, and catalog from Merchant. Includes Found Love (2026), Move Out Mi Tings (2012 breakthrough), and Shots Offa Shots. Anthera Music.',
  openGraph: {
    url: '/videos',
    title: 'Videos — Merchant',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Merchant — Official Videos',
  url: '/videos',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'VideoObject',
        name: 'Merchant — Found Love (Official Audio)',
        description: "Lead single from Merchant's 2026 campaign on Anthera Music / ONErpm. Produced by Dean Fraser at Penthouse Studio, Kingston.",
        thumbnailUrl: `https://img.youtube.com/vi/${VIDEOS.found_love}/maxresdefault.jpg`,
        uploadDate: '2026-04-17',
        embedUrl: `https://www.youtube.com/embed/${VIDEOS.found_love}`,
        url: `https://www.youtube.com/watch?v=${VIDEOS.found_love}`,
        author: { '@type': 'MusicGroup', name: 'Merchant' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'VideoObject',
        name: 'Merchant — Move Out Mi Tings (Official Music Video)',
        description: "The 2012 Caribbean breakthrough. Sustained rotation on CVM HD, TVJ, Hype TV, Swag TV, and Links TV. Jamaica Star feature, January 2013.",
        thumbnailUrl: `https://img.youtube.com/vi/${VIDEOS.move_out}/maxresdefault.jpg`,
        uploadDate: '2012-12-01',
        embedUrl: `https://www.youtube.com/embed/${VIDEOS.move_out}`,
        url: `https://www.youtube.com/watch?v=${VIDEOS.move_out}`,
        author: { '@type': 'MusicGroup', name: 'Merchant' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'VideoObject',
        name: 'Merchant — Shots Offa Shots (Official Performance Video)',
        description: "Official performance video from Merchant's catalog.",
        thumbnailUrl: `https://img.youtube.com/vi/${VIDEOS.shots_offa_shots}/maxresdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${VIDEOS.shots_offa_shots}`,
        url: `https://www.youtube.com/watch?v=${VIDEOS.shots_offa_shots}`,
        author: { '@type': 'MusicGroup', name: 'Merchant' },
      },
    },
  ],
}

// Helper: YouTube embed wrapper
function YTEmbed({
  id,
  title,
  priority = false,
}: {
  id: string
  title: string
  priority?: boolean
}) {
  return (
    <div
      style={{
        position: 'relative',
        paddingBottom: '56.25%',
        height: 0,
        overflow: 'hidden',
        borderRadius: 14,
        border: '1px solid var(--rule)',
        background: 'var(--bg-raised)',
      }}
    >
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title={title}
        loading={priority ? 'eager' : 'lazy'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          border: 'none',
        }}
      />
    </div>
  )
}

export default function VideosPage() {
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
            src="/assets/photos/editorial-color.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Watch</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>
            Videos.
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Official music videos, lyric videos, and performance footage. Three live embeds now —
            nine more releasing alongside each single across the 2026 campaign.
          </p>
          <a
            href={SOCIAL.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            style={{ marginTop: 24, display: 'inline-flex' }}
          >
            Subscribe on YouTube →
          </a>
        </div>
      </div>

      {/* ── FEATURED: FOUND LOVE (2026 lead single) ── */}
      <section className="sec" aria-labelledby="found-love-title">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
            Featured · Single 01 of 09 · 2026
          </span>
          <YTEmbed
            id={VIDEOS.found_love}
            title="Merchant — Found Love (Official Audio)"
            priority
          />
          <div style={{ marginTop: 24 }}>
            <h2 className="h-display-3" id="found-love-title" style={{ margin: '0 0 10px' }}>
              Found Love
            </h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: '0 0 16px', maxWidth: 'var(--prose-default)' }}>
              Released 17 April 2026 · Anthera Music / ONErpm · Produced by Dean Fraser at
              Penthouse Recording Studio, Kingston · Mixed and mastered by Shane Brown at Anchors.
              A record about returning to love after catastrophic failure — built from memory, not melody.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href={RELEASES.find(r => r.slug === 'found-love')?.onerpm ?? RELEASES[0].onerpm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ fontSize: 11, padding: '10px 20px' }}
              >
                Listen on all platforms →
              </a>
              <Link href="/music/found-love" className="btn btn-ghost" style={{ fontSize: 11, padding: '10px 20px' }}>
                Release page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOVE OUT MI TINGS (2012 breakthrough) ── */}
      <section className="sec sec-bg" aria-labelledby="move-out-title">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
            Breakthrough · December 2012
          </span>
          <YTEmbed
            id={VIDEOS.move_out}
            title="Merchant — Move Out Mi Tings (Official Music Video)"
          />
          <div style={{ marginTop: 24 }}>
            <h2 className="h-display-3" id="move-out-title" style={{ margin: '0 0 10px' }}>
              Move Out Mi Tings
            </h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: '0 0 8px', maxWidth: 'var(--prose-default)' }}>
              Written in two days. The Caribbean-wide breakthrough — sustained rotation on CVM HD,
              TVJ, Hype TV, Swag TV, and Links TV. Jamaica Star feature, January 2013. Comparisons
              to OutKast&apos;s <em>Ms. Jackson</em> drawn by critics. The record that converted a working
              catalog into a Caribbean-wide name, and the record the 2026 chapter is a deliberate
              answer to.
            </p>
            <p style={{ color: 'var(--fg-faint)', fontSize: 12, fontStyle: 'italic', margin: '0 0 16px' }}>
              &ldquo;Instead of we having a physical war, mi just write di song.&rdquo; — Merchant, 2013
            </p>
          </div>
        </div>
      </section>

      {/* ── SHOTS OFFA SHOTS (catalog performance) ── */}
      <section className="sec" aria-labelledby="shots-title">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
            Catalog · Official Performance Video
          </span>
          <YTEmbed
            id={VIDEOS.shots_offa_shots}
            title="Merchant — Shots Offa Shots (Official Performance Video)"
          />
          <div style={{ marginTop: 24 }}>
            <h2 className="h-display-3" id="shots-title" style={{ margin: '0 0 10px' }}>
              Shots Offa Shots
            </h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: 0, maxWidth: 'var(--prose-default)' }}>
              Official performance video from Merchant&apos;s catalog. Live delivery, full track,
              uncut stage presence.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2026 CAMPAIGN: FORTHCOMING ── */}
      <section className="sec sec-bg" aria-labelledby="forthcoming-title">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">2026 campaign · forthcoming</span>
              <h2 className="h-display-3" id="forthcoming-title">
                Six more dropping across the year.
              </h2>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {RELEASES.filter((r) => r.slug !== 'found-love').map((r) => (
              <Link key={r.slug} href={`/music/${r.slug}`} className="reveal video-forthcoming-card">
                <div className="video-forthcoming-thumb">
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--rule-strong)" strokeWidth="1.2" width={40} height={40}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M10 8l6 4-6 4V8z" fill="var(--rule-strong)" stroke="none" />
                  </svg>
                  <span className="video-forthcoming-label">forthcoming</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                    Single {r.num}
                  </span>
                  <span style={{ fontSize: 15, color: 'var(--fg)' }}>
                    {r.title}
                    {r.feat && <em style={{ color: 'var(--fg-muted)', fontStyle: 'italic' }}> feat. {r.feat}</em>}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--fg-faint)' }}>{r.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Channel subscribe CTA */}
      <section className="sec" aria-label="YouTube channel">
        <div className="sec-inner sec-tight">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 10 }}>
                YouTube channel
              </span>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, margin: 0, maxWidth: 'var(--prose-tight)', lineHeight: 1.6 }}>
                Subscribe for video drops alongside each single — lyric videos, visualisers,
                official clips, and behind-the-scenes from Penthouse and Anchors.
              </p>
            </div>
            <a
              href={SOCIAL.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ flexShrink: 0 }}
            >
              @MusicalyMerchant →
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .video-forthcoming-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          text-decoration: none;
          color: var(--fg);
        }
        .video-forthcoming-thumb {
          position: relative;
          aspect-ratio: 16/9;
          background: linear-gradient(135deg, var(--ink-raised) 0%, var(--bg-deep) 100%);
          border-radius: 10px;
          border: 1px solid var(--rule);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: border-color 0.2s;
        }
        .video-forthcoming-card:hover .video-forthcoming-thumb {
          border-color: var(--accent);
        }
        .video-forthcoming-label {
          position: absolute;
          bottom: 10px;
          left: 10px;
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--fg-faint);
          font-weight: 700;
        }
      `}</style>
    </>
  )
}
