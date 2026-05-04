import type { Metadata } from 'next'
import { SITE } from '@/data/site'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getReleaseBySlug, getAdjacentReleases, RELEASE_SLUGS } from '@/data/releases'
import StreamingLinks from '@/components/StreamingLinks'
import Countdown from '@/components/Countdown'
import NewsletterForm from '@/components/NewsletterForm'

// ── STATIC PATHS ───────────────────────────────────────────────
export function generateStaticParams() {
  return RELEASE_SLUGS.map((slug) => ({ slug }))
}

// ── METADATA ───────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const release = getReleaseBySlug(slug)
  if (!release) return {}

  const title = release.feat
    ? `${release.title} feat. ${release.feat}`
    : release.title

  return {
    title,
    description: release.schemaDesc,
    openGraph: {
      url: `/music/${slug}`,
      title,
      description: release.schemaDesc,
      images: [{ url: release.artwork, width: 1200, height: 1200 }],
    },
  }
}

// ── PAGE ───────────────────────────────────────────────────────
export default async function ReleasePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const release = getReleaseBySlug(slug)
  if (!release) notFound()

  const { prev, next } = getAdjacentReleases(slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    name: release.feat ? `${release.title} feat. ${release.feat}` : release.title,
    byArtist: {
      '@type': 'MusicGroup',
      name: 'Merchant',
      url: 'https://musicalymerchant.com',
    },
    inAlbum: {
      '@type': 'MusicAlbum',
      name: 'Strange Philosophy',
      datePublished: '2026-08-28',
    },
    datePublished: release.dateISO,
    recordLabel: { '@type': 'Organization', name: 'Anthera Music' },
    description: release.schemaDesc,
    url: `https://musicalymerchant.com/music/${release.slug}`,
  }

  const statusBadge =
    release.status === 'out' ? (
      <span className="status-badge status-out">Out Now</span>
    ) : (
      <span className="status-badge status-upcoming">
        Releases {release.date}
      </span>
    )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ────────────────────────────────────────── */}
      <section className="release-hero">
        <div className="release-hero-inner">

          {/* Artwork */}
          <div className="art-wrap">
            <Image
              src={release.artwork}
              alt={`Merchant — ${release.title} cover artwork`}
              width={420}
              height={420}
              priority
              className="art-img"
            />
            <div className="art-glow" aria-hidden="true" />
          </div>

          {/* Info */}
          <div className="release-info">
            <div className="release-meta-row">
              <span className="eyebrow eyebrow-gold">
                Single {release.num} of 09 · 2026
              </span>
              {statusBadge}
            </div>

            {release.status === 'upcoming' && (
              <Countdown targetDate={release.dateISO} label="Releasing in" />
            )}
            <h1 className="h-display-1 release-title">{release.title}</h1>

            {release.feat && (
              <p className="release-feat">feat. {release.feat}</p>
            )}

            <p className="lead release-short">{release.short}</p>

            <div className="release-theme-row">
              <span className="eyebrow">{release.theme}</span>
              <span className="release-label-meta">
                Anthera Music · {release.date} · ONErpm worldwide
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ── STREAMING ───────────────────────────────────── */}
      <section className="sec" aria-label="Listen on streaming platforms">
        <div className="sec-inner sec-tight">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
            {release.status === 'out' ? 'Listen now' : 'Pre-save'}
          </span>
          <StreamingLinks release={release} />
        </div>
      </section>

      {/* ── YOUTUBE EMBED ───────────────────────────────── */}
      {release.youtubeEmbed && (
        <section className="sec sec-bg" aria-label="Music video">
          <div className="sec-inner sec-tight">
            <div className="yt-wrap">
              <iframe
                src={`https://www.youtube.com/embed/${release.youtubeEmbed}`}
                title={`Merchant — ${release.title}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{ border: 'none', position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              />
            </div>
          </div>
        </section>
      )}

      {/* ── TRACK STORY ─────────────────────────────────── */}
      <section className="sec sec-bg" aria-label="About this record">
        <div className="sec-inner">
          <div className="story-block">
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              The record
            </span>
            <p className="story-text">{release.long}</p>
          </div>
        </div>
      </section>

      {/* ── CREDITS ─────────────────────────────────────── */}
      <section className="sec" aria-label="Production credits">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 28 }}>
            Credits
          </span>
          <div className="credits-grid">
            <div className="credit-item">
              <span className="credit-role-sm">Written &amp; Performed</span>
              <span className="credit-nm">
                Merchant<br />
                <span className="credit-sub">Ricardo Renford Nicholson</span>
              </span>
            </div>
            {release.feat && (
              <div className="credit-item">
                <span className="credit-role-sm">Featuring</span>
                <span className="credit-nm">{release.feat}</span>
              </div>
            )}
            <div className="credit-item">
              <span className="credit-role-sm">Composer / Arranger</span>
              <span className="credit-nm">Dean Fraser</span>
            </div>
            <div className="credit-item">
              <span className="credit-role-sm">Recorded</span>
              <span className="credit-nm">
                Penthouse Studio<br />
                <span className="credit-sub">Kingston, Jamaica</span>
              </span>
            </div>
            <div className="credit-item">
              <span className="credit-role-sm">Mix &amp; Master</span>
              <span className="credit-nm">
                Shane Brown<br />
                <span className="credit-sub">Anchors Studio · Kingston</span>
              </span>
            </div>
            <div className="credit-item">
              <span className="credit-role-sm">Label / Distribution</span>
              <span className="credit-nm">
                Anthera Music<br />
                <span className="credit-sub">ONErpm · worldwide</span>
              </span>
            </div>
            <div className="credit-item">
              <span className="credit-role-sm">Publishing</span>
              <span className="credit-nm">
                ASCAP<br />
                <span className="credit-sub">via Anthera Music</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SYNC ────────────────────────────────────────── */}
      <section className="sec sec-bg" aria-label="Sync and licensing">
        <div className="sec-inner">
          <div className="sync-block">
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 12 }}>
              Sync &amp; Licensing
            </span>
            <p className="sync-use">{release.sync}</p>
            <p className="sync-contact">
              One-stop clearance via Anthera Music. Stems on request. 48-hour turnaround on
              supervisor briefs.{' '}
              <a href="mailto:antheramusichq@gmail.com">antheramusichq@gmail.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* ── PREV / NEXT NAVIGATION ─────────────────────── */}
      <nav className="release-nav" aria-label="Navigate between singles">
        <div className="release-nav-inner">
          {prev ? (
            <Link href={`/music/${prev.slug}`} className="release-nav-link release-nav-prev">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width={14} height={14}><path d="M9.5 6h-7M5.5 3L2.5 6l3 3"/></svg>
              <div>
                <div className="nav-single-label">Single {prev.num}</div>
                <div className="nav-single-title">{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link href={`/music/${next.slug}`} className="release-nav-link release-nav-next">
              <div style={{ textAlign: 'right' }}>
                <div className="nav-single-label">Single {next.num}</div>
                <div className="nav-single-title">{next.title}</div>
              </div>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width={14} height={14}><path d="M2.5 6h7M6.5 3l3 3-3 3"/></svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>

      {/* ── NEWSLETTER ──────────────────────────────────── */}
      <section className="sec" aria-label="Newsletter">
        <div className="sec-inner" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 'var(--container-narrow)', margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
              Hear the next one first
            </span>
            <h2 className="h-display-3" style={{ margin: '0 0 10px' }}>Sign up.</h2>
            <p className="lead" style={{ marginBottom: 24, fontSize: 14 }}>
              First listens. Tour announcements. Studio notes. No spam.
            </p>
            <NewsletterForm id={`release-${slug}`} centered />
          </div>
        </div>
      </section>

      
    </>
  )
}
