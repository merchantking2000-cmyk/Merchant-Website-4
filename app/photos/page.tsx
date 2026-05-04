import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Photos · EPK Photography',
  description: 'Press-cleared editorial photography from Merchant — chiaroscuro portraiture, documentary stillness, Portmore architecture, Half Way Tree live performance. Nineteen plates organized across five sections. Hi-res 300 DPI bundles available on request via Anthera Music.',
  openGraph: {
    url: '/photos',
    title: 'Photos · EPK — Merchant',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Merchant — EPK Photography',
  description:
    'Press-cleared editorial photography from Merchant. Single-subject portraiture, dramatic natural lighting, Portmore environment, and Half Way Tree live stage. Nineteen plates across five sections, organised for press and editorial use.',
  url: '/photos',
}

// ─────────────────────────────────────────────────────────────────────────────
// PHOTO SECTIONS — five sections, nineteen plates total. All files verified
// to exist on disk. Featured plates carry the larger grid treatment. Sections
// progress from formal portraiture → atmosphere → place → working → stage.
// ─────────────────────────────────────────────────────────────────────────────
type Plate = {
  src: string
  alt: string
  caption: string
  featured?: boolean
}

type Section = {
  num: string
  label: string
  title: string
  desc: string
  plates: Plate[]
}

const SECTIONS: Section[] = [
  {
    num: '01',
    label: 'Editorial · Direct',
    title: 'Direct gaze.',
    desc: 'Single-subject portraiture. Eye contact and framed contemplation. Dramatic natural light. Five plates.',
    plates: [
      { src: '/assets/photos/editorial-wordmark.jpg', alt: 'Merchant — editorial portrait with wordmark backdrop', caption: 'Direct gaze · close', featured: true },
      { src: '/assets/photos/closeup-skin.jpg', alt: 'Merchant — ultra close portrait', caption: 'Stare · ultra-close' },
      { src: '/assets/photos/half-face.jpg', alt: 'Merchant — half-face monochrome portrait', caption: 'Half-face · monochrome' },
      { src: '/assets/photos/editorial-color.jpg', alt: 'Merchant — editorial color portrait', caption: 'Editorial · color' },
      { src: '/assets/photos/editorial-frame.jpg', alt: 'Merchant — composed editorial frame', caption: 'Editorial · composed' },
    ],
  },
  {
    num: '02',
    label: 'Editorial · Atmosphere',
    title: 'Atmosphere & register.',
    desc: 'Contemplative side-profiles, golden-hour, environmental portraiture. Movement and stillness. Five plates.',
    plates: [
      { src: '/assets/photos/chiaroscuro.jpg', alt: 'Merchant — chiaroscuro lighting portrait', caption: 'Chiaroscuro · contemplative', featured: true },
      { src: '/assets/photos/prayer-beanie.jpg', alt: 'Merchant — prayer with beanie', caption: 'Prayer · monochrome' },
      { src: '/assets/photos/golden-hour.jpg', alt: 'Merchant — golden hour portrait', caption: 'Golden hour · color' },
      { src: '/assets/photos/editorial-day.jpg', alt: 'Merchant — outdoor editorial daytime', caption: 'Outdoor editorial · day' },
      { src: '/assets/photos/dance-the-time-away.jpg', alt: 'Merchant — movement and rhythm', caption: 'Movement · rhythm' },
    ],
  },
  {
    num: '03',
    label: 'Place · Environment',
    title: 'Place as portrait.',
    desc: 'Portmore architecture, concrete interiors, lifestyle context. Urban texture framed with reverence — never poverty tourism. Four plates.',
    plates: [
      { src: '/assets/photos/hero-portmore-wall.jpg', alt: 'Merchant — Portmore wall environmental portrait', caption: 'Portmore wall · environment', featured: true },
      { src: '/assets/photos/concrete-walls.jpg', alt: 'Merchant — concrete interior environment', caption: 'Concrete interior' },
      { src: '/assets/photos/brown-jacket.jpg', alt: 'Merchant — lifestyle editorial in brown jacket', caption: 'Lifestyle · editorial' },
      { src: '/assets/photos/studio-seated.jpg', alt: 'Merchant — outdoor lifestyle, sunglasses', caption: 'Outdoor · lifestyle' },
    ],
  },
  {
    num: '04',
    label: 'Working · Studio',
    title: 'Inside the work.',
    desc: 'Behind the records — vocal booth, songwriting, working portrait. The session register. Four plates.',
    plates: [
      { src: '/assets/photos/working-portrait.jpg', alt: 'Merchant — working candid portrait', caption: 'Working · candid', featured: true },
      { src: '/assets/photos/studio-direct.jpg', alt: 'Merchant — studio direct portrait', caption: 'Studio · direct' },
      { src: '/assets/photos/in-studio.jpg', alt: 'Merchant in the vocal booth', caption: 'Vocal booth · working' },
      { src: '/assets/photos/playing-guitar.jpg', alt: 'Merchant playing guitar, songwriting', caption: 'Guitar · songwriting' },
    ],
  },
  {
    num: '05',
    label: 'Live · Stage',
    title: 'Half Way Tree.',
    desc: 'Live stage performance, Kingston. The room where the catalog meets the audience. One plate, treated as a single editorial spread.',
    plates: [
      { src: '/assets/photos/half-way-tree.jpg', alt: 'Merchant performing live at Half Way Tree, Kingston', caption: 'Live · Half Way Tree, Kingston', featured: true },
    ],
  },
]

const TOTAL_PLATES = SECTIONS.reduce((sum, s) => sum + s.plates.length, 0)

export default function PhotosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── HERO ── */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/closeup-skin.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Photography · EPK · {TOTAL_PLATES} plates</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Photos.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Press-cleared editorial photography. Single-subject portraiture, dramatic
            natural light, Portmore environment, and Half Way Tree live stage. Organized
            in five sections — direct, atmosphere, place, working, live. Hi-res 300 DPI
            bundles available on request.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <a href="/press" className="btn btn-primary">Request hi-res bundle →</a>
            <a href="#section-01" className="btn btn-ghost">Browse plates ↓</a>
          </div>
        </div>
      </div>

      {/* ── SECTION JUMP NAV ── */}
      <nav aria-label="Photo section index" className="photos-jumpnav">
        <div className="photos-jumpnav-inner">
          <span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>Sections</span>
          <ol className="photos-jumpnav-list">
            {SECTIONS.map((s) => (
              <li key={s.num}>
                <a href={`#section-${s.num}`} className="photos-jumpnav-link">
                  <span className="photos-jumpnav-num">{s.num}</span>
                  <span className="photos-jumpnav-label">{s.label}</span>
                  <span className="photos-jumpnav-count">{s.plates.length}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* ── PHOTO STANDARDS PANEL ── */}
      <section
        aria-label="Photography standards"
        style={{
          background: 'var(--bg-raised)',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
          padding: 'clamp(36px,5vw,56px) var(--gutter)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--inner)',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 32,
          }}
        >
          {[
            { label: 'Aesthetic', desc: 'Dignity over decoration. Black-and-white portraiture leads. Documentary stillness.' },
            { label: 'Lighting', desc: 'Dramatic natural light. Chiaroscuro or Rembrandt registers. No smoke machines.' },
            { label: 'Environment', desc: 'Portmore architecture and concrete interiors framed with reverence — never poverty tourism.' },
            { label: 'Forbidden', desc: 'No flag treatments, chrome dancehall tropes, smoke effects, or artificial luxury flexing.' },
          ].map(({ label, desc }) => (
            <div key={label}>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 8 }}>
                {label}
              </span>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERIES BY SECTION ── */}
      {SECTIONS.map((section, sectionIndex) => (
        <section
          id={`section-${section.num}`}
          key={section.num}
          className={sectionIndex % 2 === 0 ? 'sec' : 'sec sec-bg'}
          aria-label={`Photography section: ${section.label}`}
          style={{ scrollMarginTop: 80 }}
        >
          <div className="sec-inner">
            {/* Section head */}
            <div
              style={{
                display: 'flex',
                gap: 'clamp(24px, 4vw, 56px)',
                alignItems: 'baseline',
                marginBottom: 'clamp(28px,4vw,48px)',
                flexWrap: 'wrap',
                maxWidth: 'var(--container-medium)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 96",
                  fontSize: 'clamp(48px, 6vw, 84px)',
                  lineHeight: 0.85,
                  letterSpacing: '-0.04em',
                  color: 'var(--accent)',
                  flexShrink: 0,
                }}
              >
                {section.num}
              </span>
              <div style={{ flex: 1, minWidth: 240 }}>
                <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 12 }}>
                  {section.label}
                </span>
                <h2 className="h-display-3" style={{ margin: '0 0 14px' }}>
                  {section.title}
                </h2>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14.5,
                    color: 'var(--fg-muted)',
                    maxWidth: 'var(--prose-default)',
                    lineHeight: 1.65,
                  }}
                >
                  {section.desc}
                </p>
              </div>
            </div>

            {/* Plate grid — Section 5 (single live plate) gets full-width treatment */}
            <div
              className={
                section.plates.length === 1 ? 'photo-grid-single' : 'photo-grid'
              }
            >
              {section.plates.map((p) => (
                <figure
                  key={p.src}
                  className={`photo-card${p.featured ? ' photo-card-featured' : ''}`}
                  style={{ margin: 0 }}
                >
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes={
                      section.plates.length === 1
                        ? '(max-width: 1200px) 100vw, 1200px'
                        : '(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw'
                    }
                  />
                  <figcaption
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '20px 16px 12px',
                      background: 'linear-gradient(to top, rgba(5,4,3,0.85) 0%, rgba(5,4,3,0) 100%)',
                      fontSize: 10,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--paper)',
                      fontWeight: 600,
                      pointerEvents: 'none',
                    }}
                  >
                    {p.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ── CLOSING — USAGE & REQUEST ── */}
      <section className="sec" aria-label="Photo usage and requests">
        <div className="sec-inner sec-tight">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
                Usage cleared
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500",
                  fontSize: 'clamp(18px,2vw,24px)',
                  letterSpacing: '-0.01em',
                  margin: '0 0 14px',
                }}
              >
                For press, editorial, and DSP submission.
              </h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: 0 }}>
                All {TOTAL_PLATES} plates cleared for editorial press use, DSP submission,
                festival programming, and broadcast B-roll. Commercial use, brand campaigns,
                and merchandising require separate licensing.
              </p>
            </div>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>
                Hi-res files
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500",
                  fontSize: 'clamp(18px,2vw,24px)',
                  letterSpacing: '-0.01em',
                  margin: '0 0 14px',
                }}
              >
                RAW, RGB, CMYK · 300 DPI print-ready.
              </h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.65, margin: '0 0 16px' }}>
                Full-resolution bundles available within 24 hours of request. Includes
                alternate crops, print-ready CMYK conversions, and photographer credits.
              </p>
              <a
                href="mailto:antheramusichq@gmail.com?subject=Hi-Res%20Photo%20Bundle%20%C2%B7%20Merchant"
                className="btn btn-primary"
                style={{ fontSize: 11, padding: '10px 18px' }}
              >
                Request bundle →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
