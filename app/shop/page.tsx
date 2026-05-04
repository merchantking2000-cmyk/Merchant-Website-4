import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import NewsletterForm from '@/components/NewsletterForm'
import { RELEASES } from '@/data/releases'
import { SOCIAL } from '@/data/site'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Merchant official shop — vinyl, merchandise, and digital launch with the Strange Philosophy LP on August 28, 2026. Stream the 2026 singles on every platform via ONErpm.',
  openGraph: { url: '/shop', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

// The most recent OUT release — featured at the top of the streaming section.
// Auto-advances as new singles drop instead of hardcoding a slug.
const featured =
  RELEASES.filter((r) => r.status === 'out').slice(-1)[0] ?? RELEASES[0]

// Counts for the "X out, Y coming" copy below
const outCount = RELEASES.filter((r) => r.status === 'out').length
const upcomingCount = RELEASES.length - outCount

// All 9 singles in 2026 release order
const singles = RELEASES

export default function ShopPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/brown-jacket.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Shop · Opens August 28, 2026</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Shop.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            The official Merchant shop launches alongside the Strange Philosophy LP on August 28, 2026.
            Vinyl pressings, signed editions, and a small considered range of merch. No fast-fashion. No filler.
          </p>
        </div>
      </div>

      {/* ── MERCHANDISE LINEUP ──────────────────────────── */}
      <section className="sec sec-bg" aria-labelledby="merch-h">
        <div className="sec-inner">
          <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">August 28, 2026 · LP launch</span>
              <h2 id="merch-h" className="h-display-3">What&apos;s in the first drop.</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { tier: 'Tier 01 · Anchor', name: 'Strange Philosophy LP — vinyl', desc: 'Limited gatefold pressing on heavyweight vinyl. Numbered. Includes printed lyric insert.' },
              { tier: 'Tier 01 · Anchor', name: 'Strange Philosophy LP — signed', desc: 'Hand-signed by Merchant. Quantity capped. First-come from the subscriber list.' },
              { tier: 'Tier 02 · Apparel', name: 'Tour tee — Strange Philosophy', desc: 'Heavy cotton, screen-printed, made in collaboration with a Caribbean garment workshop.' },
              { tier: 'Tier 02 · Apparel', name: 'Cap — wordmark', desc: 'Low-profile cap. Embroidered Merchant wordmark. Single colourway for the LP cycle.' },
              { tier: 'Tier 03 · Print', name: 'Lyric poster — Repatriation', desc: 'Letterpress poster on heavyweight stock. Lyrics from the second 2026 single. Numbered edition.' },
              { tier: 'Tier 03 · Digital', name: 'Hi-fi LP download — FLAC + WAV', desc: 'Lossless studio masters. Two formats. Direct from Anthera Music.' },
            ].map(({ tier, name, desc }) => (
              <div key={name} style={{ padding: 22, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="eyebrow eyebrow-gold">{tier}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 18, letterSpacing: '-0.01em' }}>{name}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBSCRIBER EARLY ACCESS ────────────────────────── */}
      <section className="sec" aria-labelledby="early-h">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(32px,5vw,56px)', alignItems: 'start' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Be first in</span>
              <h2 id="early-h" className="h-display-3" style={{ margin: '0 0 16px' }}>Subscriber early access.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, marginBottom: 28, maxWidth: 'var(--prose-tight)' }}>
                Subscribers get pre-order links 48 hours before public launch and first access to the
                signed and numbered editions, which will be capped. Add your email and you&apos;re on the list.
              </p>
              <NewsletterForm id="shop" buttonLabel="Notify me" />
            </div>

            <div style={{ padding: 28, background: 'var(--bg-raised)', border: '1px solid var(--rule)', borderRadius: 12 }}>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>While you wait</span>
              <h3 style={{ margin: '0 0 20px', fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'wght' 500", fontSize: 22, letterSpacing: '-0.012em' }}>The 2026 catalog is open.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, marginBottom: 20 }}>
                {outCount === 1 ? 'One single' : `${outCount} singles`} streaming worldwide.{' '}
                {upcomingCount === 1 ? 'One more' : `${upcomingCount} more`} coming through November.
                The full nine-single sequence anchors the August LP.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/music" className="btn btn-primary">View releases →</Link>
                <Link href="/news" className="btn btn-ghost">Read latest</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CURRENT SINGLE — Featured ─────────────────────── */}
      <section className="sec sec-bg" aria-labelledby="current-h">
        <div className="sec-inner">
          <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Now streaming · Latest single</span>
              <h2 id="current-h" className="h-display-3">Hear what&apos;s out right now.</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 320px) 1fr', gap: 'clamp(28px, 4vw, 56px)', alignItems: 'center', maxWidth: 'var(--container-medium)' }}>
            <Link href={`/music/${featured.slug}`} style={{ display: 'block', position: 'relative', aspectRatio: '1 / 1', borderRadius: 12, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)' }}>
              <Image
                src={featured.artwork}
                alt={`${featured.title} — official artwork`}
                fill
                sizes="(max-width: 700px) 100vw, 320px"
                style={{ objectFit: 'cover' }}
              />
            </Link>

            <div>
              <span className="eyebrow" style={{ color: 'var(--fg-faint)', display: 'block', marginBottom: 12 }}>
                Single {featured.num} · {featured.date}
                {featured.feat && ` · feat. ${featured.feat}`}
              </span>
              <h3 style={{ margin: '0 0 14px', fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 500", fontSize: 'clamp(28px, 3.6vw, 44px)', letterSpacing: '-0.018em', lineHeight: 1.05 }}>
                {featured.title}
              </h3>
              <p style={{ margin: '0 0 20px', color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 'var(--prose-tight)' }}>
                {featured.short}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={featured.onerpm} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Stream all platforms →
                </a>
                <Link href={`/music/${featured.slug}`} className="btn btn-ghost">
                  Release page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ALL 9 SINGLES — ONERPM SMART LINKS ─────────── */}
      <section className="sec" aria-labelledby="singles-h">
        <div className="sec-inner">
          <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">2026 catalog · 9 singles</span>
              <h2 id="singles-h" className="h-display-3">Every release. One tap to listen.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14.5, lineHeight: 1.65, maxWidth: 'var(--prose-default)', margin: 0 }}>
                Each ONErpm smart link routes you to your preferred streaming service —
                Spotify, Apple Music, Tidal, Deezer, Amazon Music, YouTube Music, Audiomack, SoundCloud — automatically.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
            {singles.map((release) => {
              const isOut = release.status === 'out'
              return (
                <a
                  key={release.slug}
                  href={release.onerpm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="release-card-link"
                  style={{ display: 'flex', flexDirection: 'column', gap: 10, textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{ position: 'relative', aspectRatio: '1 / 1', borderRadius: 8, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
                    <Image
                      src={release.artwork}
                      alt={`${release.title} — cover art`}
                      fill
                      sizes="(max-width: 700px) 50vw, 200px"
                      style={{ objectFit: 'cover', filter: isOut ? 'none' : 'brightness(0.7)' }}
                    />
                    {!isOut && (
                      <div style={{ position: 'absolute', top: 8, right: 8, padding: '3px 8px', background: 'rgba(5,4,3,0.85)', borderRadius: 4, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 700 }}>
                        Pre-save
                      </div>
                    )}
                  </div>
                  <div>
                    <span style={{ fontSize: 9.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--fg-faint)', display: 'block', marginBottom: 4 }}>
                      Single {release.num} · {release.date.replace(/\s\d{4}/, '')}
                    </span>
                    <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.25, color: 'var(--fg)' }}>
                      {release.title}
                      {release.feat && (
                        <span style={{ color: 'var(--fg-faint)', fontWeight: 400 }}> · feat. {release.feat}</span>
                      )}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>

          <p style={{ marginTop: 24, fontSize: 12, color: 'var(--fg-faint)', lineHeight: 1.5, maxWidth: 'var(--prose-default)' }}>
            Tap any cover to open the ONErpm smart link in a new tab. For platform-specific pages,
            track listings, and credits, visit each <Link href="/music" style={{ color: 'var(--accent)' }}>release page</Link>.
          </p>
        </div>
      </section>

      {/* ── PLATFORM PROFILES ────────────────────────────── */}
      <section className="sec sec-bg" aria-labelledby="platforms-h">
        <div className="sec-inner">
          <div className="sec-head" style={{ marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Follow on streaming</span>
              <h2 id="platforms-h" className="h-display-3">Direct profile links.</h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14.5, lineHeight: 1.65, maxWidth: 'var(--prose-default)', margin: 0 }}>
                Save the catalog to your library. Following on Spotify and Apple Music helps Merchant
                more than you might think — it&apos;s the signal those platforms use to surface new releases.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { name: 'Spotify',      url: SOCIAL.spotify,    handle: 'Merchant',                action: 'Follow artist →' },
              { name: 'Apple Music',  url: SOCIAL.apple,      handle: 'Merchant',                action: 'Add to Library →' },
              { name: 'Tidal',        url: SOCIAL.tidal,      handle: '@musicalymerchant',       action: 'Follow →' },
              { name: 'Amazon Music', url: SOCIAL.amazon,     handle: 'Merchant',                action: 'Follow →' },
              { name: 'Deezer',       url: SOCIAL.deezer,     handle: 'Search · Merchant',       action: 'Open Deezer →' },
              { name: 'YouTube Music',url: SOCIAL.youtube,    handle: '@MusicalyMerchant',       action: 'Subscribe →' },
              { name: 'Audiomack',    url: SOCIAL.audiomack,  handle: 'musicalymerchant',        action: 'Follow →' },
              { name: 'SoundCloud',   url: 'https://soundcloud.com/musicalymerchant', handle: 'musicalymerchant', action: 'Follow →' },
            ].map(({ name, url, handle, action }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  padding: '16px 18px',
                  border: '1px solid var(--rule)',
                  borderRadius: 10,
                  background: 'var(--bg)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'border-color 0.15s, background 0.15s',
                }}
                className="platform-card"
              >
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)' }}>{name}</span>
                <span style={{ fontSize: 11.5, color: 'var(--fg-faint)' }}>{handle}</span>
                <span style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', marginTop: 6 }}>{action}</span>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 24, padding: 18, border: '1px dashed var(--rule-strong)', borderRadius: 10, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--fg)' }}>One link to remember.</strong> Every Merchant profile,
            social channel, and streaming page is collected at{' '}
            <a href={SOCIAL.linktree} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
              linktr.ee/musicalymerchant
            </a>.
          </div>
        </div>
      </section>

      {/* ── SOURCING & ETHICS ────────────────────────────── */}
      <section className="sec" aria-labelledby="sourcing-h">
        <div className="sec-inner">
          <div style={{ maxWidth: 'var(--container-narrow)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Sourcing</span>
            <h2 id="sourcing-h" className="h-display-3" style={{ margin: '0 0 20px' }}>How the merchandise gets made.</h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: '0 0 14px' }}>
              The shop is run lean and on principle. Apparel comes through Caribbean garment partners
              where possible. Vinyl is pressed in small runs to limit waste. Print work is letterpress on heavyweight stock.
            </p>
            <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              No drop-shipped tat. No oversized SKU lists. A short, considered range built to age well.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
