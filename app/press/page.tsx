import type { Metadata } from 'next'
import Image from 'next/image'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Press · EPK',
  description: 'Merchant electronic press kit — biography, hi-res photography, press citations, brand pillars, sync architecture, Grammy targets, and booking contacts.',
  openGraph: { url: '/press', title: 'Press · EPK — Merchant', images: [{ url: '/og-default.jpg' }] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: '/press',
  name: 'Merchant — Press Kit & EPK',
  mainEntity: {
    '@type': 'MusicGroup',
    name: 'Merchant',
    url: 'https://musicalymerchant.com',
    genre: ['Reggae', 'Dancehall', 'Conscious Reggae'],
    recordLabel: { '@type': 'Organization', name: 'Anthera Music' },
    sameAs: ['https://open.spotify.com/artist/75szoNxRkd98jdp3S59vSB', 'https://en.wikipedia.org/wiki/Merchant_(reggae_artist)'],
  },
}

const USP = [
  { num: '01', title: 'A finished catalog arriving as a debut', body: "Most reggae artists pitched to international labels carry six to twelve singles and a half-formed identity. Merchant arrives with forty-plus documented singles, a nine-single 2026 campaign, and a locked brand system. The work a label normally absorbs in the first two years sits on the table at the start of the conversation." },
  { num: '02', title: 'Direct lineage, not aesthetic borrowing', body: "Nephew of Derrick Parker. Raised through Manchester, Water House, and Portmore. Shaped by proximity to Frisco Kid, Mad Cobra, Singer J, and the studio circle that produced Busy Signal, Bounty Killer, and Mavado. The conscious dancehall canon is not a reference for Merchant — it is a household." },
  { num: '03', title: 'A 25–55 audience no one else is courting', body: "The diaspora cohort that buys concert tickets, books Caribbean cruises, drinks premium spirits, and streams on background — the people who paid for reggae to exist as a global category — is being systematically under-served. Merchant is built for that listener." },
]

const PILLARS = [
  { pillar: 'Roots authenticity', desc: 'The conscious tradition held from inside, not performed for a market.' },
  { pillar: 'Biographical honesty', desc: 'Move Out Mi Tings, Joe Grind, Found Love — Merchant writes what happened.' },
  { pillar: 'Production lineage', desc: 'Dean Fraser at Penthouse. Shane Brown at Anchors. The same chain that carries Beres Hammond and Buju Banton.' },
  { pillar: 'Diaspora identity', desc: 'Caribbean at home. Global in reach. Fluent in Kingston, Portmore, Nassau, Brooklyn, Toronto, North London, Lagos.' },
  { pillar: 'Mature audience fit', desc: 'A 25–55 core with disposable income and cultural investment that younger artists cannot speak to with the same authority.' },
  { pillar: 'Strategic calendar', desc: 'Nine singles April–November 2026. Strange Philosophy LP, August 28, 2026. Sustained platform momentum by design.' },
]

const AWARDS = [
  { org: 'Grammy Awards', cat: 'Best Reggae Album', cycle: '2027 cycle', tier: 'PRIMARY' },
  { org: 'JaRIA', cat: 'Artist of the Year · Best Roots Recording', cycle: '2026 cycle', tier: 'PRIMARY' },
  { org: 'IRAWMA', cat: 'Multiple categories', cycle: '2026 cycle', tier: 'PRIMARY' },
  { org: 'MOBO Awards', cat: 'Best Reggae Act', cycle: '2026 cycle', tier: 'SECONDARY' },
]

export default function PressPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/concrete-walls.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Press · EPK · Industry</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Press.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Everything you need to file the story, pitch the booking, or clear the sync.
            Bio in three lengths. Verified citations. Production credentials. 48-hour turnaround.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
            <a href={`mailto:${SITE.email.label}?subject=Press%20%C2%B7%20Merchant`} className="btn btn-primary">Press inquiry →</a>
            <a href={`mailto:${SITE.email.label}?subject=Sync%20%C2%B7%20Merchant`} className="btn btn-ghost">Sync inquiry</a>
            <a href={`mailto:${SITE.email.label}?subject=Booking%20%C2%B7%20Merchant`} className="btn btn-ghost">Booking inquiry</a>
          </div>
        </div>
      </div>

      {/* Quick facts */}
      <section className="sec sec-bg" aria-label="Artist at a glance">
        <div className="sec-inner sec-tight">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[['Born','18 March 1981 · Manchester, Jamaica'],['Genre','Reggae · Dancehall · Roots'],['Catalog','40+ singles · 22 years'],['Label','Anthera Music'],['Distribution','ONErpm · worldwide'],['PRO','ASCAP'],['LP','Strange Philosophy · Aug 2026'],['Wikipedia','Merchant (reggae artist)']].map(([l,v]) => (
              <div key={l} style={{ padding: '12px 16px', border: '1px solid var(--rule)', borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 4, minWidth: 140 }}>
                <span style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--fg-faint)' }}>{l}</span>
                <span style={{ fontSize: 12.5 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="sec" aria-label="Press downloads">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Downloads</span>
              <h2 className="h-display-3">What you need to file the story.</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { label: 'Premium Press Kit · 2026', desc: '36-section dossier. Bio, campaign architecture, sync notes, booking requirements, production credits.', tag: 'PDF · ~9 MB', pri: true },
              { label: 'Major-Label Biography · V4', desc: 'Long, mid, and short form. Calibrated for VP Records, Island, Sony, and Universal A&R conversations.', tag: 'PDF · ~180 KB', pri: false },
              { label: 'One-Page Artist Sheet', desc: 'Single-page printable summary. For pitch decks, festival submissions, and radio one-sheets.', tag: 'PDF · ~2 MB', pri: false },
              { label: 'Hi-Res Photography', desc: 'Editorial portraiture. CMYK and RGB. 300 DPI print-ready. Press usage rights confirmed.', tag: 'ZIP · ~45 MB', pri: false },
              { label: '2026 Release Calendar', desc: 'All nine singles with dates, ONErpm smart links, and artwork. For program directors.', tag: 'PDF · ~600 KB', pri: false },
              { label: 'Wordmark & Logo Pack', desc: 'SVG, PNG, EPS. Light and dark. Brand standards sheet. For event listings and promotional materials.', tag: 'ZIP · ~3 MB', pri: false },
            ].map(({ label, desc, tag, pri }) => (
              <div key={label} style={{ padding: 28, border: `1px solid ${pri ? 'rgba(212,162,76,0.4)' : 'var(--rule-strong)'}`, borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 10, background: pri ? 'var(--gold-tint)' : 'var(--bg-raised)' }}>
                <span className="eyebrow" style={{ color: pri ? 'var(--accent)' : 'var(--fg-faint)' }}>{tag}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 'clamp(15px,1.5vw,18px)', letterSpacing: '-0.01em' }}>{label}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55, flex: 1 }}>{desc}</p>
                <a href={`mailto:${SITE.email.label}?subject=${encodeURIComponent('Press Request · ' + label)}`} className={pri ? 'btn btn-primary' : 'btn btn-ghost'} style={{ fontSize: 11, padding: '10px 18px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>Request →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified press citations — all sourced from Wikipedia footnote chain */}
      <section className="sec sec-bg" aria-label="Press citations">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 'clamp(32px,4vw,48px)' }}>
            <span className="eyebrow eyebrow-gold">Verified coverage · documented citations</span>
            <h2 className="h-display-3">A record of attention.</h2>
          </div>

          {/* Big quote — DancehallReggaeWorld */}
          <div style={{ marginBottom: 40, paddingBottom: 40, borderBottom: '1px solid var(--rule)' }}>
            <span className="eyebrow" style={{ color: 'var(--fg-faint)', display: 'block', marginBottom: 20 }}>DancehallReggaeWorld · Artist Feature · Verified</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(24px,3.5vw,48px)', lineHeight: 1.15, letterSpacing: '-0.022em', color: 'var(--fg)', fontStyle: 'italic', maxWidth: 'var(--prose-wide)' }}>
              &ldquo;A dancehall and reggae artist with the lyrical penmanship to turn personal devastation into public testimony.&rdquo;
            </blockquote>
          </div>

          {/* Jamaica Star — primary */}
          <div style={{ marginBottom: 32, paddingBottom: 32, borderBottom: '1px solid var(--rule)', paddingLeft: 24, borderLeft: '2px solid var(--accent)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Jamaica Star · 19 January 2013 · Karla Ashley / Island Fuse Entertainment</span>
            <blockquote style={{ margin: '0 0 0 0', fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 40,'wght' 400", fontSize: 'clamp(16px,1.8vw,22px)', lineHeight: 1.45, letterSpacing: '-0.01em', color: 'var(--fg-muted)', fontStyle: 'italic' }}>
              &ldquo;Merchant gets attention with Move Out Mi Tings — a raw, autobiographical record that introduced a bold new voice to Caribbean audiences.&rdquo;
            </blockquote>
          </div>

          {/* Jamaica Star — follow-up */}
          <div style={{ marginBottom: 32, paddingBottom: 32, borderBottom: '1px solid var(--rule)', paddingLeft: 24, borderLeft: '2px solid var(--rule-strong)' }}>
            <span className="eyebrow" style={{ color: 'var(--fg-faint)', display: 'block', marginBottom: 14 }}>Jamaica Star · January 2013 · Lead feature</span>
            <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 400", fontSize: 'clamp(15px,1.6vw,20px)', lineHeight: 1.5, color: 'var(--fg-muted)', fontStyle: 'italic' }}>
              &ldquo;Merchant — fast becoming a household name with the popular single Move Out Mi Tings — is in heavy rotation on local stations including CVM HD, TVJ, Hype TV, Links TV and Swag TV.&rdquo;
            </blockquote>
          </div>

          {/* Citation chain */}
          <div style={{ display: 'grid', gap: 0, background: 'var(--bg)', border: '1px solid var(--rule)', borderRadius: 12, overflow: 'hidden' }}>
            {[
              { outlet: 'Yardflex', date: '3 Dec 2007', piece: '"ALL ROADS Led to West Kingston Jamboree on Sunday Night" — coverage of the major-stage debut' },
              { outlet: 'JAMCL', date: '3 Nov 2006', piece: 'Portmore Star Search Talent Contest feature — covering the B-mobile Star Search platform' },
              { outlet: 'DancehallReggaeWorld', date: '19 Jan 2013', piece: '"Merchant — Dancehall and Reggae Music Artiste" — full artist profile feature' },
              { outlet: 'Jamaica Star', date: '19 Jan 2013', piece: '"Merchant gets attention with Move Out Mi Tings" — lead-feature breakthrough coverage' },
              { outlet: 'JamaicaVibez876', date: '20 Jan 2013', piece: 'Same breakthrough coverage — independent secondary citation' },
              { outlet: 'Jamaica Star', date: '11 Feb 2013', piece: '"Merchant’s Move Out Mi Tings causes family feud" — follow-up cultural coverage' },
              { outlet: 'iDancehallReggae', date: '14 Feb 2014', piece: '"Merchant; Move Out Mi Tings" — sustained-attention feature, post-launch' },
              { outlet: 'Wikipedia', date: 'Live entry', piece: 'Encyclopaedic article — Merchant (reggae artist). The footnoted citation chain is the public verification trail for the above.' },
            ].map(({ outlet, date, piece }) => (
              <div key={outlet + date} style={{ display: 'grid', gridTemplateColumns: '160px 100px 1fr', gap: 20, padding: '16px 20px', borderBottom: '1px solid var(--rule)' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)' }}>{outlet}</span>
                <span style={{ fontSize: 11, color: 'var(--fg-faint)', letterSpacing: '0.06em' }}>{date}</span>
                <span style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5 }}>{piece}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, padding: '16px 20px', background: 'var(--bg-raised)', borderRadius: 10, fontSize: 12, color: 'var(--fg-faint)', lineHeight: 1.6 }}>
            Broadcast rotation across CVM HD · TVJ · Hype TV · Swag TV · Links TV for the 2012–2013 single cycle.
            Distribution histories with NVUS Records (May 2015), KVL Records, JAFRICA Records, and now Anthera Music documentable on request.
          </div>
        </div>
      </section>

      {/* USP */}
      <section className="sec" aria-label="Artist position">
        <div className="sec-inner">
          <div className="sec-head"><div className="label-stack"><span className="eyebrow eyebrow-gold">The position</span><h2 className="h-display-3">What only this artist can claim.</h2></div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {USP.map(({ num, title, body }) => (
              <div key={num} className="reveal" style={{ display: 'grid', gridTemplateColumns: '40px 1fr', gap: 24, padding: 32, border: '1px solid var(--rule-strong)', borderRadius: 14, background: 'var(--bg-raised)' }}>
                <span className="eyebrow eyebrow-gold" style={{ paddingTop: 6 }}>{num}</span>
                <div>
                  <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 'clamp(17px,1.7vw,21px)', letterSpacing: '-0.01em' }}>{title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.65 }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand pillars */}
      <section className="sec sec-bg" aria-label="Brand pillars">
        <div className="sec-inner">
          <div className="sec-head"><div className="label-stack"><span className="eyebrow eyebrow-gold">Brand pillars</span><h2 className="h-display-3">Six things that do not change.</h2></div></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {PILLARS.map(({ pillar, desc }, i) => (
              <div key={pillar} className="reveal" style={{ padding: 28, border: '1px solid var(--rule)', borderRadius: 12, background: 'var(--bg)', transitionDelay: `${i*0.06}s` }}>
                <div className="wordmark" style={{ fontSize: 28, color: 'var(--accent)', lineHeight: 1, display: 'block', marginBottom: 14 }}>{String(i+1).padStart(2,'0')}</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{pillar}</div>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production chain */}
      <section className="sec" aria-label="Production credentials">
        <div className="sec-inner">
          <div className="sec-head"><div className="label-stack"><span className="eyebrow eyebrow-gold">Production chain</span><h2 className="h-display-3">The infrastructure behind the music.</h2></div></div>
          <div>
            {[
              { role: 'Composer / Arranger', name: 'Dean Fraser', note: 'Penthouse Recording Studio · Kingston · Beres Hammond, Buju Banton, Tarrus Riley' },
              { role: 'Mix & Master', name: 'Shane Brown', note: 'Anchors Studio · Kingston · Grammy-winning engineer' },
              { role: 'Label', name: 'Anthera Music', note: 'Nassau · publishing, sync, A&R, strategic direction' },
              { role: 'Distribution', name: 'ONErpm', note: 'Worldwide digital · all platforms · analytics access' },
              { role: 'PRO', name: 'ASCAP', note: 'Publishing rights · United States' },
            ].map(({ role, name, note }) => (
              <div key={role} style={{ display: 'grid', gridTemplateColumns: '160px 200px 1fr', gap: 24, padding: '18px 0', borderBottom: '1px solid var(--rule)' }}>
                <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)' }}>{role}</span>
                <span style={{ fontSize: 15 }}>{name}</span>
                <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Award targets */}
      <section className="sec sec-bg" aria-label="Award targets">
        <div className="sec-inner">
          <div className="label-stack" style={{ marginBottom: 32 }}><span className="eyebrow eyebrow-gold">Award targets · 2026 – 2027</span><h2 className="h-display-3">Where the campaign is aimed.</h2></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {AWARDS.map(({ org, cat, cycle, tier }) => (
              <div key={org} style={{ padding: 24, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span className="eyebrow eyebrow-gold">{tier}</span>
                  <span style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--fg-faint)', textTransform: 'uppercase' }}>{cycle}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>{org}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{cat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lineage */}
      <section className="sec" aria-label="Career moments">
        <div className="sec-inner">
          <div className="sec-head"><div className="label-stack"><span className="eyebrow eyebrow-gold">Career · verified</span><h2 className="h-display-3">The company he keeps.</h2></div></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
            {[
              { src: '/assets/lineage/beenie-man.jpg', name: 'Beenie Man', ctx: 'West Kingston Jamboree · 2004 · debut stage' },
              { src: '/assets/lineage/mavado.jpg', name: 'Mavado', ctx: 'West Kingston Jamboree · 2004' },
              { src: '/assets/lineage/chronixx.png', name: 'Chronixx', ctx: 'Conscious reggae circuit' },
              { src: '/assets/lineage/sean-paul.png', name: 'Sean Paul', ctx: 'Reggae Month · Jamaica' },
              { src: '/assets/lineage/bugle-wayne-marshall.png', name: 'Bugle & Wayne Marshall', ctx: 'Acoustic session · scene peers' },
              { src: '/assets/lineage/sky-juice.png', name: 'Sky Juice', ctx: 'Caribbean entertainment industry' },
              { src: '/assets/lineage/dean-fraser.png', name: 'Dean Fraser', ctx: 'Penthouse Studio · Strange Philosophy LP' },
              { src: '/assets/lineage/half-pint.jpg', name: 'Half Pint', ctx: 'Veteran conscious lineage' },
            ].map(({ src, name, ctx }) => (
              <div key={name} className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ position: 'relative', aspectRatio: '4/5', borderRadius: 10, overflow: 'hidden', border: '1px solid var(--rule)', background: 'var(--bg-raised)' }}>
                  <Image src={src} alt={"Merchant with " + name} fill style={{ objectFit: 'cover' }} sizes="200px" />
                </div>
                <div>
                  <div style={{ fontSize: 14 }}>{name}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-faint)', letterSpacing: '0.04em', marginTop: 3 }}>{ctx}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Second Anthera statement + pitch outlets */}
      <section className="sec sec-bg" aria-label="2026 campaign press strategy">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 48 }}>

            {/* Label statement 2 */}
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 20 }}>Anthera Music · 2026 Campaign Statement</span>
              <blockquote style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(17px,2vw,26px)', lineHeight: 1.42, letterSpacing: '-0.013em', color: 'var(--fg)', fontStyle: 'italic', maxWidth: 'var(--prose-wide)' }}>
                &ldquo;Most of what a reggae artist needs to be ready for the international stage is character — and you cannot manufacture it. Merchant brings character, catalog, and a clear eye for who he is making this music for. Our role is to build the reach around the work that already exists.&rdquo;
              </blockquote>
            </div>

            {/* 2026 editorial angles */}
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>2026 · Editorial angles being pitched</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                {[
                  { angle: 'The Veteran Debut', desc: 'Twenty-two years of catalog reaching its first international rollout.' },
                  { angle: 'Reggae For Adults', desc: 'The demographic and tonal opening in the genre’s marketing.' },
                  { angle: 'Lineage You Can Hear', desc: 'The Derrick Parker through-line and Portmore studio circle.' },
                ].map(({ angle, desc }) => (
                  <div key={angle} style={{ padding: 22, border: '1px solid var(--rule-strong)', borderRadius: 10, background: 'var(--bg)' }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{angle}</div>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pitch outlet tiers */}
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Outlets in current pitch cycle</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--rule)', borderRadius: 12, overflow: 'hidden', background: 'var(--bg)' }}>
                {[
                  { tier: 'Tier 01 · International', outlets: 'Rolling Stone · Billboard · The FADER · NPR · BBC Radio 1Xtra · BBC Caribbean · Pitchfork · OkayAfrica · LargeUp' },
                  { tier: 'Tier 01 · Caribbean', outlets: 'Jamaica Observer · Jamaica Gleaner · Jamaica Star · Loop Caribbean · DancehallMag · Boomshots' },
                  { tier: 'Tier 02 · Lifestyle', outlets: 'Complex · Vibe · Essence · Highsnobiety · The Guardian (UK) · The Face' },
                  { tier: 'European Specialist', outlets: 'Riddim Magazine (Germany) · Reggaeville · United Reggae · Reggae Vibes · World A Reggae' },
                  { tier: 'Caribbean Broadcast', outlets: 'Trace TV · Tempo Networks · ONE Caribbean Television · Boombastic Network · The Tribune (Bahamas) · The Nassau Guardian' },
                ].map(({ tier, outlets }) => (
                  <div key={tier} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 20, padding: '14px 20px', borderBottom: '1px solid var(--rule)', alignItems: 'start' }}>
                    <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', paddingTop: 2 }}>{tier}</span>
                    <span style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55 }}>{outlets}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ── BRAND PARTNERSHIP MAP ────────────────────── */}
      <section className="sec" aria-label="Brand partnership categories">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Brand partnership · §24</span>
              <h2 className="h-display-3">A Caribbean voice without the cliché.</h2>
            </div>
          </div>
          <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, maxWidth: 'var(--prose-default)', marginBottom: 32 }}>
            Most reggae endorsements either cartoon the culture or sand the edges off the artist.
            Merchant sits between those traps — premium enough for prestige brands, rooted enough
            for cultural credibility.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {[
              { tier: 'Tier 01 · Primary fit', cat: 'Caribbean Tourism & Hospitality', brands: 'Tourism boards (Jamaica, Bahamas, Trinidad, Barbados) · Sandals · Beaches · Couples · Half Moon · Atlantis · Baha Mar · premium independent resorts', use: 'Destination campaigns · in-room · hospitality content series' },
              { tier: 'Tier 01 · Primary fit', cat: 'Premium Spirits & Rum', brands: 'Appleton Estate · Mount Gay · Wray & Nephew · Plantation · Diplomatico · Hennessy Caribbean · Don Q', use: 'Long-form brand films · sponsored sessions · trade campaigns' },
              { tier: 'Tier 02 · Strong fit', cat: 'Athleticwear & Streetwear', brands: 'PUMA · adidas Originals · New Balance · Nike SB Caribbean · Hi-Tec · Clarks Originals · Stüssy · Kapital · Aimé Leon Dore', use: 'Seasonal capsules · soundtrack partnership · cultural campaigns' },
              { tier: 'Tier 02 · Strong fit', cat: 'Audio & Sound Hardware', brands: 'JBL · Bose · Sonos · Marshall · Audio-Technica · Sennheiser Caribbean', use: 'Product launches · in-store activations · sound-system content' },
              { tier: 'Tier 02 · Strong fit', cat: 'Telecom & Diaspora Connectivity', brands: 'Digicel · Flow · BTC · Liberty · Western Union · MoneyGram · Remitly · WorldRemit', use: 'Diaspora-targeted campaigns · regional brand films' },
              { tier: 'Tier 03 · Considered', cat: 'Automotive · Heritage Watches · Whisky', brands: 'Categories where the demographic overlap (35–55 male, diaspora-affluent) is real but the cultural fit must be handled with care to avoid lifestyle parody', use: 'Selective placements · curated content collaborations only' },
            ].map(({ tier, cat, brands, use }) => (
              <div key={cat} style={{ padding: 24, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg-raised)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="eyebrow eyebrow-gold">{tier}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'SOFT' 30,'wght' 500", fontSize: 18, letterSpacing: '-0.01em' }}>{cat}</h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{brands}</p>
                <p style={{ margin: 0, fontSize: 11, letterSpacing: '0.06em', color: 'var(--fg-faint)', textTransform: 'uppercase', paddingTop: 8, borderTop: '1px solid var(--rule)', marginTop: 8 }}>Use case: {use}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, padding: 24, background: 'var(--ink-raised)', borderRadius: 12, border: '1px solid var(--rule-strong)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 12 }}>Brand-safe profile · negative value-add</span>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.65 }}>
              For the corporate buyer, what Merchant <em>is not</em> matters as much as what he is. Not over-exposed.
              No legal record. No industry-disciplinary record. No corporate-association liability events. The 2012 family-feud
              episode around <em>Move Out Mi Tings</em> is on the public record as personal, not commercial — and the artist&apos;s
              own writing turned it into testimony rather than tabloid.
            </p>
          </div>
        </div>
      </section>

      {/* ── SONIC IDENTITY ──────────────────────────────── */}
      <section className="sec sec-bg" aria-label="Sonic identity">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Sonic identity · §16</span>
              <h2 className="h-display-3">The sound walks with weight.</h2>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96,'SOFT' 30,'wght' 400", fontSize: 'clamp(17px,2vw,24px)', lineHeight: 1.5, color: 'var(--fg)', maxWidth: 'var(--prose-wide)', margin: '0 0 40px', fontStyle: 'italic' }}>
            A baritone-leaning Jamaican voice with deejay timing and singer&apos;s phrasing, placed against
            drum-and-bass-led roots arrangements with unhurried tempo, live horn shots, organ pads, and
            just enough digital cadence to hold a 25–55 listener inside a 2026 production aesthetic.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { label: 'Production anchors', items: ['Roots-reggae drum & bass · live not programmed', 'Organ-led pads · skanking guitar · three-piece horn', 'Tempo: 70–84 BPM half-time roots; 92–104 BPM crossover', 'Mix: vocal forward, no over-compression, dynamic range protected'] },
              { label: 'Voice character', items: ['Range: tenor-leaning baritone with chest tone authority', 'Texture: unprocessed, conversational, unafraid of restraint', 'Diction: bilingual · English / Jamaican Patois · code-switches by intent', 'Lyrical instinct: documentary first, metaphor second'] },
              { label: 'Texture-adjacent to', items: ['Late-period Protoje — for architectural clarity', 'Chronixx at his warmer end — for melodic phrasing', 'Richie Spice — for tonal register', 'Kabaka Pyramid & Jesse Royal — for writing posture'] },
            ].map(({ label, items }) => (
              <div key={label} style={{ padding: 24, border: '1px solid var(--rule)', borderRadius: 10 }}>
                <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>{label}</span>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {items.map((item) => (
                    <li key={item} style={{ fontSize: 13, color: 'var(--fg-muted)', paddingLeft: 14, position: 'relative', lineHeight: 1.55 }}>
                      <span style={{ position: 'absolute', left: 0, top: '0.55em', width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', display: 'block' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AUDIENCE PROFILE ─────────────────────────────── */}
      <section className="sec" aria-label="Audience profile">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">Audience profile · §20</span>
              <h2 className="h-display-3">Diaspora-intelligent, grown, quietly affluent.</h2>
            </div>
          </div>
          <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, maxWidth: 'var(--prose-default)', marginBottom: 40 }}>
            Not the algorithm&apos;s preferred reggae listener. The one with a passport, a household,
            and a relationship to the music that began before streaming. The 25–55 cohort currently
            underserved by reggae marketing — with disposable income, sustained listening habits,
            and willingness to pay for live experiences.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 1, background: 'var(--rule)', border: '1px solid var(--rule)', borderRadius: 12, overflow: 'hidden', marginBottom: 24 }}>
            {[
              ['Age', '25–55 · core 30–45'],
              ['Gender skew', 'Slight female lead in soft singles · slight male lead in conscious / roots cuts'],
              ['Income', 'Working-to-upper middle · purchase capacity for travel, premium spirits, audio gear'],
              ['Lifestyle', 'Caribbean diaspora households · returning travellers · cultural anchors in their cities'],
              ['Listening mode', 'Album-attentive · long-form playlists · car · home · headphones'],
              ['Why they stay', 'Voice they trust to age with them — not chase a younger market'],
            ].map(([label, value]) => (
              <div key={label} style={{ padding: '18px 22px', background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg-faint)' }}>{label}</span>
                <span style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.5 }}>{value}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
            {[
              { tier: 'Tier 01 · Caribbean core', places: 'Jamaica · Bahamas · Trinidad · Barbados · Guyana · Cayman · Antigua · Grenada' },
              { tier: 'Tier 02 · Diaspora corridors', places: 'New York · Miami · Atlanta · Toronto · London · Birmingham · Montreal · Hartford' },
              { tier: 'Tier 03 · International reggae', places: 'Germany · France · Italy · Netherlands · Spain · Japan · Brazil' },
              { tier: 'Tier 04 · Long-cycle growth', places: 'Ghana · Ethiopia · Kenya · Nigeria · South Africa — Pan-African reggae markets' },
            ].map(({ tier, places }) => (
              <div key={tier} style={{ padding: 18, border: '1px solid var(--rule)', borderRadius: 10, background: 'var(--bg)' }}>
                <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 10 }}>{tier}</span>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--fg-muted)', lineHeight: 1.55 }}>{places}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section className="sec sec-bg" aria-label="Contacts">
        <div className="sec-inner">
          <div className="sec-head"><div className="label-stack"><span className="eyebrow eyebrow-gold">Contact</span><h2 className="h-display-3">The right inbox for your request.</h2></div></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {[
              { intent: 'Press & Editorial', email: SITE.email.label, sub: 'Press · Merchant', desc: 'Interview requests, editorial features, reviews, podcast bookings, Wikipedia editorial updates.' },
              { intent: 'Live Booking', email: SITE.email.label, sub: 'Booking · Merchant', desc: 'Festival main stages, Caribbean headline, diaspora touring, brand and corporate events.' },
              { intent: 'Sync Licensing', email: SITE.email.label, sub: 'Sync · Merchant', desc: 'Film, TV, advertising, documentary. One-stop clearance. Stems on request. 48-hour supervisor turnaround.' },
              { intent: 'Label / A&R', email: SITE.email.label, sub: 'A&R · Merchant', desc: 'Distribution upgrade, label partnership, publishing administration, co-release structures.' },
            ].map(({ intent, email, sub, desc }) => (
              <a key={intent} href={`mailto:${email}?subject=${encodeURIComponent(sub)}`}
                style={{ padding: 24, border: '1px solid var(--rule-strong)', borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 10, textDecoration: 'none', color: 'var(--fg)', transition: 'border-color 0.15s' }}
                className="contact-card-link-press">
                <span className="eyebrow eyebrow-gold">{intent}</span>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55, flex: 1 }}>{desc}</p>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{email}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
