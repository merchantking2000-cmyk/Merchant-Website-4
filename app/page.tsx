import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SITE, SOCIAL, PRESS_OUTLETS, MARKETS } from '@/data/site'
import { RELEASES } from '@/data/releases'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: SITE.fullName,
  description: SITE.description,
  openGraph: { url: '/', images: [{ url: '/og-home.jpg', width: 1200, height: 630 }] },
}

export default function HomePage() {
  // The hero auto-advances: pick the most recent release with status='out'.
  // RELEASES is in chronological order (earliest first), so we walk it and
  // keep the last 'out' entry. Falls back to RELEASES[0] if nothing is out yet.
  const latestRelease =
    RELEASES.filter((r) => r.status === 'out').slice(-1)[0] ?? RELEASES[0]

  return (
    <>
      {/* ── HERO ────────────────────────────────────────── */}
      <section className="hero" aria-label="Hero — latest release">
        <div className="hero-bg" aria-hidden="true">
          <Image
            src="/assets/photos/hero-portmore-wall.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-inner">
          <div className="hero-content">
            <span className="eyebrow eyebrow-gold">Out now · Single {latestRelease.num} of 09</span>
            <h1 className="h-display-1 hero-title">
              Twenty-two years in.<br />Arriving on time.
            </h1>
            <p className="lead" style={{ maxWidth: 'var(--prose-tight)', marginTop: 20 }}>
              Nine singles and an LP. International release through ONErpm in 2026.
            </p>
            <div className="hero-actions">
              <a
                href={latestRelease.onerpm}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Listen now
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width={11} height={11}><path d="M2.5 6h7M6.5 3l3 3-3 3"/></svg>
              </a>
              {/*
                Secondary action is a quiet text link with arrow — not a
                second pill button. Two equally-weighted buttons compete
                for the same attention; this gives Listen unambiguous
                primacy while keeping discography one click away.
              */}
              <Link href="/music" className="hero-secondary-link">
                Full discography
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" width={11} height={11} aria-hidden="true">
                  <path d="M3 6h6M6.5 3.5L9 6 6.5 8.5"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Artwork */}
          <div className="hero-artwork-wrap">
            <Image
              src={latestRelease.artwork}
              alt={`${latestRelease.title} — Merchant single ${latestRelease.num} of 09 cover artwork`}
              width={420}
              height={420}
              priority
              className="hero-artwork"
            />
          </div>
        </div>
      </section>

      {/* ── PRESS LOGOS ─────────────────────────────────── */}
      <section className="press-strip" aria-label="Press and broadcast coverage">
        <div className="press-strip-inner">
          <span className="eyebrow">Recent coverage</span>
          <div className="press-strip-logos">
            {PRESS_OUTLETS.map((outlet) => (
              <span key={outlet} className="press-outlet">
                {outlet}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELEASE CALENDAR ────────────────────────────── */}
      <section className="sec" aria-labelledby="releases-title">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">The 2026 cycle</span>
              <h2 className="h-display-3" id="releases-title">
                Nine singles. One album. Twelve months.
              </h2>
            </div>
            <Link href="/music" className="btn btn-ghost">
              Full discography
            </Link>
          </div>

          <div className="release-grid">
            {RELEASES.map((r) => (
              <article key={r.slug} className="release-card">
                {/*
                  Primary action: tap the artwork → ONErpm smart link, opens in
                  a new tab routing to the user's preferred streaming service.
                  This is the conversion-priority CTA per brief: "Convert
                  visitors into listeners — every page should make hearing
                  Merchant's music one tap away."
                */}
                <a
                  href={r.onerpm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="release-card-art-link"
                  aria-label={
                    r.status === 'out'
                      ? `Listen to ${r.title} on your preferred streaming service`
                      : `Pre-save ${r.title} on your preferred streaming service`
                  }
                >
                  <div className="release-card-art">
                    <Image
                      src={r.artwork}
                      alt={`${r.title} cover`}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 600px) 50vw, 25vw"
                    />
                    <div className="release-card-overlay" />
                    <span className="release-card-cta" aria-hidden="true">
                      {r.status === 'out' ? 'Listen' : 'Pre-save'}
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" width={10} height={10}>
                        <path d="M2.5 6h7M6.5 3l3 3-3 3" />
                      </svg>
                    </span>
                  </div>
                </a>
                <div className="release-card-info">
                  <span className="eyebrow">{r.theme.split(' · ')[0]}</span>
                  <span className="release-card-title">
                    {r.title}
                    {r.feat && <em className="release-card-feat"> feat. {r.feat}</em>}
                  </span>
                  <div className="release-card-meta">
                    <span className="release-card-date">{r.date}</span>
                    {/* Secondary action: full release page with credits, lyrics, all platform links */}
                    <Link href={`/music/${r.slug}`} className="release-card-details">
                      Details →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUND LOVE VIDEO ─────────────────────────────────
           The 2026 campaign opener gets a deliberate moment on
           the home page. youtube-nocookie embed prevents Google
           tracking cookies on cold page views per /cookies
           Section 5.1. Iframe is wrapped in an aspect-ratio
           container so the video scales cleanly across viewports.
      */}
      <section className="sec" aria-labelledby="watch-h">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(28px, 4vw, 48px)' }}>
            <span className="eyebrow eyebrow-gold">Watch · The first single</span>
            <h2 id="watch-h" className="h-display-3" style={{ maxWidth: '24ch' }}>
              <em>Found Love.</em> First of the 2026 cycle.
            </h2>
            <p style={{ marginTop: 18, fontSize: 15, color: 'var(--fg-muted)', lineHeight: 1.65, maxWidth: 'var(--prose-default)' }}>
              Single one of nine, and the opener for the{' '}
              <Link href="/music/strange-philosophy" style={{ color: 'var(--accent)' }}>
                Strange Philosophy
              </Link>{' '}
              LP, out August 28, 2026. Adult-contemporary reggae about returning to
              trust after a betrayal. Produced by Dean Fraser at Penthouse Recording
              Studio, Kingston.
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              background: 'var(--ink-deep)',
              border: '1px solid var(--rule-strong)',
              overflow: 'hidden',
            }}
          >
            <iframe
              src="https://www.youtube-nocookie.com/embed/24BM4S_-7sk?rel=0&modestbranding=1"
              title="Merchant — Found Love (Official Video)"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 0,
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: 14, marginTop: 28, flexWrap: 'wrap' }}>
            <Link href="/music/found-love" className="btn btn-primary">
              Listen on every platform →
            </Link>
            <Link href="/videos" className="btn btn-ghost">
              All videos
            </Link>
          </div>

          {/* ── VIDEO CREDITS ──
              Industry-standard credit block for the Found Love single.
              Six fields rendered as definition list (semantic for credits)
              with a thin gold rule above to set it apart from the iframe
              without dominating the page.
          */}
          <div
            style={{
              marginTop: 'clamp(40px, 5vw, 56px)',
              paddingTop: 'clamp(24px, 3vw, 32px)',
              borderTop: '1px solid var(--rule)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 16,
                marginBottom: 20,
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  fontWeight: 700,
                }}
              >
                Credits
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: 'var(--fg-faint)',
                  letterSpacing: '0.04em',
                }}
              >
                Found Love · Single
              </span>
            </div>

            <dl
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 'clamp(14px, 2vw, 22px)',
                margin: 0,
              }}
            >
              {[
                ['Artist', 'Merchant (aka Musicaly Merchant)'],
                ['Composer', 'Ricardo Nicholson'],
                ['Arranger', 'Dean Ivanhoe Frazer'],
                ['Riddim', 'Soul Seeker Riddim'],
                ['Recording', 'Penthouse Recording Studio'],
                ['Mix & Master', 'Shane Brown · Anchors Studio'],
              ].map(([role, name]) => (
                <div key={role}>
                  <dt
                    style={{
                      fontSize: 10.5,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--fg-faint)',
                      fontWeight: 700,
                      marginBottom: 6,
                    }}
                  >
                    {role}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-fraunces)',
                      fontVariationSettings: "'opsz' 36, 'wght' 500",
                      fontSize: 14.5,
                      color: 'var(--fg)',
                      letterSpacing: '-0.008em',
                      lineHeight: 1.35,
                    }}
                  >
                    {name}
                  </dd>
                </div>
              ))}
            </dl>

            <p
              style={{
                marginTop: 24,
                fontSize: 12.5,
                color: 'var(--fg-faint)',
                letterSpacing: '0.04em',
              }}
            >
              Produced by Anthera Music · Distributed via ONErpm · ASCAP
            </p>
          </div>
        </div>
      </section>

      {/* ── LIVE PERFORMANCE — HALF WAY TREE, KINGSTON ─────────
           Documentary photograph from a Half Way Tree, Kingston
           performance. The image is portrait-oriented, so the
           section uses a two-column layout on desktop (photo +
           text) and stacks vertically on mobile. This preserves
           the integrity of the photograph rather than crop-cutting
           it as a full-bleed background. The B&W grayscale filter
           is preserved to match the rest of the site's photo
           treatment.
      */}
      <section className="live-split" aria-labelledby="live-h">
        <div className="live-split-inner">
          <figure className="live-split-figure">
            <Image
              src="/assets/photos/half-way-tree.jpg"
              alt="Merchant performing at a community festival in Half Way Tree, Kingston, Jamaica — onstage with the microphone, addressing a crowd of children at the front rail."
              width={896}
              height={1148}
              sizes="(max-width: 880px) 100vw, 50vw"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                /* B&W treatment to match site visual language */
                filter: 'grayscale(100%) contrast(1.05)',
              }}
            />
            <figcaption className="live-split-cap">
              Half Way Tree, Kingston · Live performance
            </figcaption>
          </figure>

          <div className="live-split-text">
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              Live · Half Way Tree, Jamaica
            </span>
            <h2 id="live-h" className="h-display-2" style={{ maxWidth: '20ch', marginBottom: 24 }}>
              On stage where the music was made.
            </h2>
            <p
              style={{
                fontSize: 'clamp(15px, 1.7vw, 17px)',
                lineHeight: 1.7,
                color: 'var(--fg-muted)',
                marginBottom: 32,
              }}
            >
              Half Way Tree is where Kingston tests reggae. Sound systems,
              neighbourhood crowds, no marketing layer between an artist and the
              audience. Songs are written for this stage first.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link href="/tour" className="btn btn-primary">
                Tour &amp; live history →
              </Link>
              <Link href="/bookings" className="btn btn-ghost">
                Booking inquiries
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARTIST STATEMENT ────────────────────────────── */}
      <section className="statement" aria-label="Artist statement">
        <div className="statement-inner">
          <div>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
              Twenty-two years
            </span>
            <p className="statement-text">
              The catalog, the scene relationships, and the live history have been
              in place since 2002. The international audience is the piece still catching up.
            </p>
            <div className="statement-stats">
              {[
                ['22', 'Years on the scene'],
                ['40+', 'Released singles'],
                ['09', 'Singles in 2026'],
                ['01', 'LP — Aug 2026'],
              ].map(([num, label]) => (
                <div key={label} className="statement-stat">
                  <span className="statement-num wordmark">{num}</span>
                  <span className="statement-label">{label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 32 }}>
              <Link href="/bio" className="btn btn-ghost">Read the bio</Link>
              <Link href="/press" className="btn btn-ghost">Press &amp; EPK</Link>
            </div>
          </div>
          <div className="statement-image" aria-hidden="true">
            <Image
              src="/assets/photos/editorial-wordmark.jpg"
              alt=""
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

            {/* ── VERIFIED PRESS QUOTES ─────────────────────────── */}
      <section style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }} aria-label="Press citations and artist statement">

        <div style={{ borderBottom: '1px solid var(--rule)', padding: 'clamp(48px,7vw,88px) var(--gutter)' }}>
          <div style={{ maxWidth: 'var(--container-medium)', margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>Verified · DancehallReggaeWorld · Artist Feature</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 144,'SOFT' 20,'wght' 300", fontSize: 'clamp(26px,4.2vw,58px)', lineHeight: 1.08, letterSpacing: '-0.025em', color: 'var(--paper)', fontStyle: 'normal' }}>
              &ldquo;A dancehall and reggae artist with the lyrical penmanship to turn personal devastation into public testimony.&rdquo;
            </blockquote>
          </div>
        </div>

        <div style={{ borderBottom: '1px solid var(--rule)', padding: 'clamp(48px,7vw,88px) var(--gutter)', background: 'var(--bg-raised)' }}>
          <div style={{ maxWidth: 'var(--container-medium)', margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>Verified · Jamaica Star · January 2013</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(18px,2.6vw,36px)', lineHeight: 1.28, letterSpacing: '-0.018em', color: 'var(--fg)', fontStyle: 'italic' }}>
              &ldquo;Merchant — fast becoming a household name with the popular single Move Out Mi Tings — is in heavy rotation on local stations including CVM HD, TVJ, Hype TV, Links TV and Swag TV.&rdquo;
            </blockquote>
          </div>
        </div>

        <div style={{ padding: 'clamp(48px,7vw,88px) var(--gutter)' }}>
          <div style={{ maxWidth: 'var(--container-medium)', margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>From the artist · 2026</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 50,'wght' 400", fontSize: 'clamp(16px,2.2vw,30px)', lineHeight: 1.45, letterSpacing: '-0.014em', color: 'var(--fg-muted)', fontStyle: 'italic', maxWidth: 'var(--prose-default)' }}>
              &ldquo;I came up in Portmore when every youth on the block thought he was the next big thing. Some made it fast. Some made it slow. Some never made it. Me — I kept writing, kept recording, kept watching. What you hear now is not a new artist. It&apos;s the same youth from Waterford, just older and clearer.&rdquo;
            </blockquote>
            <cite style={{ display: 'block', marginTop: 20, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontStyle: 'normal' }}>
              Merchant · Ricardo Renford Nicholson · Portmore / Nassau · 2026
            </cite>
          </div>
        </div>

      </section>

      {/* ── LABEL STATEMENT ─────────────────────────────── */}
      <section style={{ background: 'var(--crimson)', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: 'clamp(48px,6vw,80px) var(--gutter)' }} aria-label="Label statement">
        <div style={{ maxWidth: 'var(--inner)', margin: '0 auto' }}>
          <span className="eyebrow" style={{ color: 'rgba(242,234,214,0.45)', display: 'block', marginBottom: 24 }}>Anthera Music · Label Statement · 2026</span>
          <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(18px,2.4vw,34px)', lineHeight: 1.38, letterSpacing: '-0.016em', color: 'var(--paper)', fontStyle: 'italic', maxWidth: 'var(--prose-wide)' }}>
            &ldquo;Merchant has a catalog, a scene, and a live history that pre-date our involvement. What we are doing in 2026 is making them visible outside Jamaica. The artist isn&rsquo;t new. The audience he&rsquo;s reaching is.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* ── SPOTIFY EMBED ───────────────────────────────── */}
      <section className="sec sec-bg" aria-label="Listen on Spotify">
        <div className="sec-inner sec-tight">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>
            Listen · Spotify
          </span>
          <div className="spotify-wrap">
            <iframe
              src={`https://open.spotify.com/embed/artist/${SITE.spotifyArtistId}?utm_source=generator&theme=0`}
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Merchant on Spotify"
              style={{ border: 'none', borderRadius: 12 }}
            />
          </div>
          <div className="streaming-all">
            {[
              ['Spotify', SOCIAL.spotify],
              ['Apple Music', SOCIAL.apple],
              ['YouTube Music', SOCIAL.youtube],
              ['Tidal', SOCIAL.tidal],
              ['Audiomack', SOCIAL.audiomack],
              ['Amazon Music', SOCIAL.amazon],
              ['SoundCloud', SOCIAL.soundcloud],
            ].map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="streaming-chip"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKETS STRIP ───────────────────────────────── */}
      <section className="markets-sec" aria-label="Markets">
        <div className="markets-inner">
          <span className="eyebrow" style={{ flexShrink: 0 }}>Active markets</span>
          <div className="markets-list">
            {MARKETS.map((city) => (
              <span key={city} className="market-city">{city}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ──────────────────────────────────── */}
      <section className="signup-sec" aria-label="Newsletter signup">
        <div className="signup-bg" aria-hidden="true">
          <Image
            src="/assets/photos/hero-portmore-wall.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 30%', filter: 'brightness(0.4)' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,4,3,0.6) 0%, rgba(5,4,3,0.9) 100%)' }} />
        </div>
        <div className="signup-content">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
            Newsletter
          </span>
          <h2 className="h-display-2" style={{ margin: '0 0 14px', color: 'var(--paper)' }}>
            Hear it first.
          </h2>
          <p className="lead" style={{ marginBottom: 28, maxWidth: 'var(--prose-tight)' }}>
            An email when there is a release, a show, or something genuinely worth saying.
            Nothing else.
          </p>
          <NewsletterForm id="home" />
        </div>
      </section>

      
    </>
  )
}
