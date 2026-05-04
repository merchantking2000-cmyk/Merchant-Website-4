import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { RELEASES } from '@/data/releases'

export const metadata: Metadata = {
  title: 'History · Merchant',
  description: 'The history of Merchant — twenty-two years of Jamaican reggae and dancehall. Manchester to Water House to Portmore. From the 2004 B-mobile Star Search and West Kingston Jamboree debut, through the Move Out Mi Tings breakthrough, to the 2026 Conscious Chapter on Anthera Music.',
  openGraph: { url: '/history', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

// ─────────────────────────────────────────────────────────────────────────────
// HISTORY — five-chapter timeline strengthened with source content from
// Premium Press Kit 2026 v75, Major Label Biography, Wikipedia entry, and
// supporting press archives. Each entry is verifiable against a documented
// source. No fabricated metrics, no aspirational claims framed as history.
// ─────────────────────────────────────────────────────────────────────────────

// THE THREE CITIES — geographic thesis. Manchester, Water House, Portmore
// each contributed a different layer to the catalog. Set up before the
// chapters so the timeline reads against this geography.
const CITIES = [
  {
    name: 'Manchester',
    role: 'The country inheritance.',
    body: 'Jamaica\u2019s south-central highlands. Coffee country, citrus country, the older rural register of the form. Born here on 18 March 1981 to Charmaine Bowen and Renford Nicholson. Kayda Primary School. The first sonic education was the household \u2014 his uncle, Derrick Parker, the conscious-reggae singer behind Dem Nuh Loyal No More, Bus Mi Appeal, How Long, and Jah Never Fail Wi Yet. Music was not an aspiration in the Nicholson household. It was the architecture.',
  },
  {
    name: 'Water House',
    role: 'Dub\u2019s grammar.',
    body: 'The Kingston neighborhood that produced King Tubby and the dub revolution of the 1970s \u2014 the rhythm-first, bass-forward production sensibility that effectively engineered the modern Jamaican sound. A Rastafari stronghold with deep musical memory. The family relocated here when he was a child. Drew\u2019s Avenue All Age School. First public performances at school concerts. The garrison community\u2019s instruction in seriousness; the dub tradition\u2019s instruction in space and weight.',
  },
  {
    name: 'Portmore',
    role: 'The dancehall density.',
    body: 'The Saint Catherine commuter city that, across two generations, has produced Vybz Kartel, Mavado, Bounty Killer, Aidonia, Sean Paul, Konshens, Tifa, and Chino. Moved here at age fifteen. Waterford Comprehensive High School. Lunchtime deejay battles on classroom desks \u2014 not nostalgia, the early version of the pen. The mentorship circle was proximity, not internet: Busy Signal, Bounty Killer, Konshens, Mad Cobra, Mavado, Frisco Kid, Singer J, and Indica all on the same blocks.',
  },
]

// CHAPTERS — five-act structure. Each entry is a documented event, dated where
// possible. The "feature" flag visually emphasizes the load-bearing moments
// (2004 stage debut, 2012 breakthrough, 2025 Anthera/Penthouse architecture, etc).
const CHAPTERS = [
  {
    num: '01',
    era: '1981 \u2014 2009',
    title: 'Origin & Apprenticeship.',
    subtitle: 'Three cities. One household. The 2004 stage debut that opened the room.',
    intro:
      'The first chapter is geographic and familial before it is musical \u2014 and that is the point. By the time Ricardo Renford Nicholson stepped on a national stage in 2004, the apprenticeship had already taken place inside the household, the schoolyard, and the Portmore studio circle. The 2004 events are not an arrival. They are documentation of an arrival that had already happened in private.',
    entries: [
      {
        date: '18 March 1981',
        event: 'Born Ricardo Renford Nicholson',
        detail: 'Manchester, Jamaica. Parents Charmaine Bowen and Renford Nicholson. Music as the foundation of the household, not an external aspiration.',
      },
      {
        date: 'Family lineage',
        event: 'Nephew of Derrick Parker',
        detail: 'The conscious-reggae singer behind Dem Nuh Loyal No More, Bus Mi Appeal, How Long, and Jah Never Fail Wi Yet \u2014 already inside the older Jamaican canon by the time Merchant first held a microphone. The integrity register was set in family before it was set in writing.',
        feature: true,
      },
      {
        date: 'Primary years',
        event: 'Kayda Primary School \u00B7 Manchester',
        detail: 'The country phase. Older rural inheritance. Pre-Kingston ear.',
      },
      {
        date: 'Childhood',
        event: 'Family relocates to Water House, Kingston',
        detail: 'Drew\u2019s Avenue All Age School. The first public performances came at school concerts here. Water House is the neighborhood that produced King Tubby and the dub tradition \u2014 a Rastafari stronghold whose musical memory ran deep through the household and the streets.',
      },
      {
        date: 'Age 15',
        event: 'Moves to Portmore',
        detail: 'Enrolls at Waterford Comprehensive High School. Lunchtime deejay battles on classroom desks. The first iteration of the working pen \u2014 no engineer, no microphone, no audience that paid. Discipline was set before there was anything ornamental to refuse.',
      },
      {
        date: 'Late 1990s \u2014 early 2000s',
        event: 'The Portmore mentorship circle',
        detail: 'Direct mentorship and proximity during the formative Portmore years \u2014 Busy Signal, Bounty Killer, Konshens, Mad Cobra, Mavado, Frisco Kid, Singer J, Indica. Not aesthetic reference. The room.',
      },
      {
        date: '2004',
        event: 'B-mobile Star Search \u00B7 1st Runner-Up to Gyptian',
        detail: 'Encouraged by Indica into the talent competition at Ken\u2019s Wild Flower Lounge, Portmore. Loses the final to roots-reggae phenom Gyptian \u2014 the same Gyptian who would carry Hold Yuh, Nah Let Go, Serious Times, and Mama into international rotation. By 2010 the placement looked, retrospectively, like a peer marker.',
        feature: true,
      },
      {
        date: '2004',
        event: 'West Kingston Jamboree \u00B7 major-stage debut',
        detail: 'First marquee Jamaican stage appearance. The bill: Beenie Man, Vybz Kartel, Mavado \u2014 three of the defining dancehall figures of the era on the same night. Walked off with his first formalized recording contract. The doorway was earned, not granted.',
        feature: true,
      },
      {
        date: '2004 \u2014 2009',
        event: 'The undocumented years',
        detail: 'Between the 2004 contract and the 2010 first commercial release, the public record thins. This is where the writer became the writer the catalog would require \u2014 sound-system work, studio apprenticeship, and the slow accumulation of material that would surface from 2010 onward.',
      },
    ],
  },
  {
    num: '02',
    era: '2010 \u2014 2013',
    title: 'The Independent Run.',
    subtitle: 'Self-released. The pen sharpens in public. Then, December 2012, a song written in two days breaks the press cycle.',
    intro:
      'No label apparatus. No publicist. Records released into the Jamaican market on their own merit, in the same era Gyptian was carrying Hold Yuh worldwide. The catalog accumulates. The voice finds its register \u2014 relationship records, street records, conscious records, spiritual records \u2014 already running in parallel by 2012. Then comes the song that converted a working catalog into a Caribbean-wide name.',
    entries: [
      {
        date: '2010',
        event: 'Rock Wid A Lady',
        detail: 'The catalog opens. A dancehall record sitting in the love-and-courtship lane without dropping into the hyper-sexual register the genre had largely defaulted to by that point.',
      },
      {
        date: '2011',
        event: 'Dance the Time Away \u00B7 Badness Nuh Pay \u00B7 Rise Up Mi People \u00B7 Broke Out',
        detail: 'Four releases. The working range maps itself in real time \u2014 dancehall directness alongside conscious frame.',
      },
      {
        date: '2012',
        event: 'Wicked So \u00B7 Nah Trust Friends \u00B7 Jah Is by My Side \u00B7 Hard Way \u00B7 I Don\u2019t Want To Live This Way',
        detail: 'Five singles. The pen finds its grain. Note Jah Is by My Side \u2014 the spiritual register was already in the catalog fourteen years before the 2026 single Jah Is King would deepen it.',
      },
      {
        date: 'December 2012',
        event: 'Move Out Mi Tings',
        detail: 'Returned home from business in the Bahamas to find the house empty \u2014 his partner had taken the furniture, the relationship, the weather of his life, and left for Barbados. He wrote the song in two days. It cleared retaliation by going through the page instead. Within weeks: heavy rotation across CVM HD, TVJ, Hype TV, Swag TV, Links TV, ReTV. The Caribbean-wide breakthrough record.',
        feature: true,
      },
      {
        date: 'On the writing',
        event: '\u201CInstead of we having a physical war, mi just write di song.\u201D',
        detail: 'Documented quote from the artist himself, given in 2013. The brand\u2019s discipline is not a design philosophy retrofitted to the catalog \u2014 it is the operational reflex on record. A real domestic crisis, a choice made under duress, the choice that did not require a designer.',
        feature: true,
      },
      {
        date: 'January 2013',
        event: 'Jamaica Star feature \u00B7 Outkast comparisons surface',
        detail: 'The newspaper of record covers the song as a cultural event. Karla Ashley of Island Fuse Entertainment runs the rebuttal interview with the partner referenced in the lyric, deepening the song\u2019s velocity through the Caribbean media ecosystem. Critics draw the obvious parallel \u2014 Outkast\u2019s Ms. Jackson \u2014 for the same impulse: putting a private grievance in a public square, balancing bitterness with grace.',
        feature: true,
      },
      {
        date: '2013',
        event: 'Joe Grind',
        detail: 'The follow-up. A real-life recount of a friend\u2019s woman\u2019s infidelity, delivered with humorous undertone. Cements the reputation as a fearless documentarian of street and domestic truth \u2014 a writer who treats his life and the lives around him as primary source.',
      },
      {
        date: '2013',
        event: 'Summer Time (feat. Spugy B) \u00B7 Bubble Up (feat. Kirk Davis)',
        detail: 'Collaborations begin. Bubble Up pairs Merchant with Kirk Davis \u2014 the brother of Beenie Man \u2014 opening the doorway into the dancehall family lineage that would later carry Freedom Fighter and Love a Bubble Up.',
      },
    ],
  },
  {
    num: '03',
    era: '2013 \u2014 2015',
    title: 'The Imprint Years.',
    subtitle: 'NVUS Records. KVL Records. JAFRICA Records. The conscious turn surfaces.',
    intro:
      'The catalog moves through three label imprints in parallel. The collaborations widen \u2014 Spugy B, Gud Gyal, Kirk Davis, and the most consequential pairing of all: a duet with the uncle, Derrick Parker. The conscious turn that would define the 2026 chapter begins to surface in the writing \u2014 Bun A Fire, Freedom Fighter, I Wish.',
    entries: [
      {
        date: '2013',
        event: 'Why Did You Have to Go Away (feat. Derrick Parker)',
        detail: 'The duet with the uncle. A record that sits in the family lineage and the genre lineage simultaneously \u2014 Merchant publicly placing himself inside the conscious-reggae line his uncle had already been carrying for decades.',
        feature: true,
      },
      {
        date: '2013',
        event: 'Dem Nuh Wah Wi Rise (feat. Spugy B) \u00B7 Better Must Come One Day \u00B7 Never Walk Away \u00B7 When Jah Rain \u00B7 Mr. Bad Mine',
        detail: 'Eight singles released across the imprints in 2013. The conscious pivot surfaces (When Jah Rain, Better Must Come One Day) alongside the documentary register (Mr. Bad Mine, Never Walk Away).',
      },
      {
        date: '2015',
        event: 'Everything \u00B7 Everything Yuh Get (feat. Gud Gyal) \u00B7 Property Fi Lock \u00B7 Woman A Mi Life',
        detail: 'The relationship and dancehall records that close out the imprint period. The writing stretches further \u2014 duet structures, dancehall bounce, lovers-rock cadence.',
      },
      {
        date: 'May 2015 \u00B7 NVUS Records',
        event: 'Bun A Fire \u00B7 Freedom Fighter (feat. Kirk Davis) \u00B7 I Wish',
        detail: 'The final NVUS releases close out the imprint era and lay the philosophical groundwork for the conscious chapter still eleven years away. Freedom Fighter \u2014 the second Kirk Davis collaboration \u2014 remains one of the catalog\u2019s strongest expressions of the conscious-dancehall braid. I Wish, recorded again in 2026, becomes part of the Penthouse production sequence.',
        feature: true,
      },
    ],
  },
  {
    num: '04',
    era: '2015 \u2014 2025',
    title: 'The Catalog Years.',
    subtitle: 'Real life, not pause. Streaming arrives. The writer becomes the writer the 2026 records require.',
    intro:
      'Most veteran-artist biographies omit this part of the story, and most major-label A&Rs read past the silence on a release-date timeline. The decade between 2016 and 2025 was not a marketing pause. It was real life. Movement between Jamaica and the Bahamas. Watching the industry shift from video channels and mixtape economies to streaming and social-first distribution \u2014 observing which artists got swallowed by the new economics and which adapted. What looks like absence on a release-date timeline is the period in which the writer became the writer the 2026 records require. The patience the conscious chapter is built on was earned in those years, not after them.',
    entries: [
      {
        date: '2015 \u2014 2025',
        event: 'The catalog quietly compounds',
        detail: 'Recordings continue across regional studios in Jamaica and the Bahamas. Material is stockpiled. The writing matures into the form that will surface in the 2026 chapter. The catalog passes thirty documented singles in public press archives \u2014 over forty per Anthera Music\u2019s own records.',
      },
      {
        date: 'Throughout',
        event: 'Industry transformation observed, not chased',
        detail: 'Video channels and mixtape economies give way to streaming and social-first distribution. The catalogue work didn\u2019t stop \u2014 it simply stopped pretending to chase a rotation cycle that no longer existed in the form he\u2019d entered.',
      },
      {
        date: 'Throughout',
        event: 'Live work continues across Caribbean and diaspora circuits',
        detail: 'Sound system, club, festival, and theatre dates across Jamaica, Bahamas, and the Caribbean diaspora corridor. Stage-tested across two decades \u2014 sound clash, dance, showcase, and stage formats. Rebel Salute stage history on file at Priory, St. Ann.',
      },
      {
        date: 'December 2025',
        event: 'A Beenie Man Christmas \u00B7 Nassau, Bahamas',
        detail: 'Premium diaspora regional engagement. On a bill with Beenie Man and the broader Jamaican touring system \u2014 the regional venue that doubles as a soft launch for international rotation. The first signal that the next chapter was being assembled in public.',
        feature: true,
      },
      {
        date: '2025',
        event: 'Anthera Music established \u00B7 Nassau',
        detail: 'The label entity that will carry the 2026 chapter. Master rights for the new catalog held independently. ASCAP publishing administration. ONErpm global distribution agreement signed. The infrastructure assembles around a body of work that has been waiting for it.',
        feature: true,
      },
    ],
  },
  {
    num: '05',
    era: '2026',
    title: 'The Conscious Chapter.',
    subtitle: 'Anthera Music \u00B7 ONErpm distribution \u00B7 Dean Fraser arrangement \u00B7 Penthouse Recording \u00B7 Shane Brown / Anchors mix & master.',
    intro:
      'Twenty-two years of catalog reaches the international market for the first time. Not a debut \u2014 a reckoning. The dancehall instinct is still present in the cadence and the wit, but the gravity has moved toward roots \u2014 onto the international stage that Chronixx, Protoje, Koffee, Lila Ik\u00E9, and Kabaka Pyramid rebuilt over the past decade. The production architecture is the credential. Dean Ivanhoe Fraser arranges. Penthouse Recording Studio in Kingston records. Shane Brown \u2014 the Grammy-winning mix engineer \u2014 mixes and masters at Anchors. A Jamaican production team handling a Jamaican catalog. No outsourced authenticity. The campaign rolls month by month: nine singles culminating in the title-track Strange Philosophy single on 16 October 2026, with the LP dropping ahead of it on 28 August 2026.',
    entries: [
      {
        date: '18 March 2026',
        event: 'Forty-five years old',
        detail: 'A month before the campaign opener. The age the records are written from, and the age the audience is written for. Maturity as an asset \u2014 a counterweight to a market chasing nineteen-year-olds with algorithms.',
      },
      {
        date: '2026',
        event: 'Production architecture confirmed',
        detail: 'Composer and arranger: Dean Ivanhoe Fraser, the senior Jamaican saxophonist and arranger whose work has carried two generations of major Jamaican voices \u2014 Beres Hammond, Tarrus Riley, the Penthouse / VP Records lineage. Recording: Penthouse Recording Studio, Kingston \u2014 one of the foundational rooms in modern reggae. Mix and master: Shane Brown at Anchors Studio, Kingston \u2014 the Grammy-winning engineer. The chain itself is a credential.',
        feature: true,
      },
      ...RELEASES.map((r) => ({
        date: r.date,
        event: `Single ${r.num} of 09 \u2014 ${r.title}${r.feat ? ` (feat. ${r.feat})` : ''}`,
        detail: r.short,
        feature: r.title === 'Strange Philosophy',
        slug: r.slug,
        onerpm: r.onerpm,
      })),
    ],
  },
]

// THE LINEAGE — explicit framing of where the catalog sits inside the
// Jamaican music tradition. Drawn directly from the Major Label Biography
// (V4) and Premium Press Kit v75. Three corridors.
const LINEAGE = [
  {
    title: 'The older inheritance',
    body: 'Bob Marley gave reggae the world. Burning Spear gave it its conscience. Garnett Silk gave it its spirit. Beres Hammond \u2014 on his own corridor of the same building \u2014 has held the lovers-rock cathedral for four decades.',
  },
  {
    title: 'The conscious-dancehall braid',
    body: 'Buju Banton on Til Shiloh changed what dancehall could become. Sizzla refused to soften for export. Capleton carried the preacher\u2019s conviction. Luciano carried the prayer. Anthony B and Everton Blender carried the braid through the late 1990s and into the 2000s \u2014 conscious dancehall that was rhythmically dancehall but philosophically rooted.',
  },
  {
    title: 'The modern revival',
    body: 'Chronixx reopened the international lane in this generation. Protoje brought the architectural intelligence. Koffee carried the youthful clarity. Lila Ik\u00E9 and Jah9 expanded the female register. Kabaka Pyramid carried the lyric weight. They cut the path Merchant now arrives in \u2014 same lane, different on-ramp, twenty-two years of catalog as the receipt.',
  },
]

const STATS = [
  ['22', 'Years on the scene'],
  ['40+', 'Documented singles'],
  ['09', 'Singles in 2026'],
  ['01', 'LP \u2014 28 Aug 2026'],
]

export default function HistoryPage() {
  return (
    <>
      {/* ── HERO — full B&W photographic page header ── */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/editorial-day.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 25%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">The record · 1981 — present</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>History.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            From Manchester to Water House to Portmore — and a 2004 stage debut alongside
            Beenie Man, Vybz Kartel, and Mavado. Twenty-two years of catalog. Forty-plus
            documented singles. The chronology of a Jamaican voice that does not need to be
            invented — only amplified.
          </p>
        </div>
      </div>

      {/* ── OVERTURE / STATS ── */}
      <section className="sec sec-bg" aria-labelledby="overture-h">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(40px, 6vw, 88px)', alignItems: 'start' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Overture</span>
              <h2 id="overture-h" className="h-display-3" style={{ margin: '0 0 24px', maxWidth: '20ch' }}>
                Five chapters.<br />One arc.
              </h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 16, lineHeight: 1.7, margin: 0, maxWidth: 'var(--prose-tight)' }}>
                Origin & Apprenticeship. Independent Run. Imprint Years. Catalog Years.
                The Conscious Chapter. Each chapter is the compound interest of the one before it
                — and the trajectory only makes sense when read in sequence.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'clamp(20px, 3vw, 32px)', borderLeft: '1px solid var(--rule-strong)', paddingLeft: 'clamp(24px, 3vw, 40px)' }}>
              {STATS.map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96", fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.9, color: 'var(--fg)', letterSpacing: '-0.03em', marginBottom: 8 }}>
                    {num}
                  </div>
                  <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontWeight: 600 }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── THREE CITIES — geographic thesis ── */}
      <section className="sec" aria-labelledby="cities-h">
        <div className="sec-inner">
          <div style={{ marginBottom: 'clamp(40px, 5vw, 64px)', maxWidth: 'var(--container-medium)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>The geography</span>
            <h2 id="cities-h" className="h-display-2" style={{ margin: '0 0 20px', maxWidth: '22ch' }}>
              Three cities. One catalog.
            </h2>
            <p style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 400", fontStyle: 'italic', fontSize: 'clamp(17px, 1.8vw, 22px)', lineHeight: 1.45, color: 'var(--fg-muted)', margin: 0, maxWidth: 'var(--prose-default)' }}>
              The biography is geographic before it is musical. Manchester gave him the older country vocabulary. Water House gave him dub&rsquo;s foundational grammar. Portmore gave him the dancehall density. The catalog is what each city left in the writing.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(24px, 3vw, 40px)' }}>
            {CITIES.map((city, i) => (
              <article
                key={city.name}
                style={{
                  borderTop: '2px solid var(--accent)',
                  paddingTop: 'clamp(20px, 2.5vw, 28px)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96", fontSize: 'clamp(28px, 3vw, 40px)', letterSpacing: '-0.02em', lineHeight: 1, color: 'var(--accent)', marginBottom: 4 }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96", fontSize: 'clamp(28px, 3.4vw, 38px)', letterSpacing: '-0.02em', lineHeight: 1.05, color: 'var(--fg)', margin: '0 0 6px' }}>
                  {city.name}
                </h3>
                <p style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'wght' 500", fontStyle: 'italic', fontSize: 16, color: 'var(--fg-muted)', margin: '0 0 18px', letterSpacing: '-0.008em' }}>
                  {city.role}
                </p>
                <p style={{ fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.7, margin: 0 }}>
                  {city.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAPTER NAVIGATION ── */}
      <section className="sec sec-bg" aria-labelledby="chapter-nav-h">
        <div className="sec-inner sec-anchor">
          <span className="eyebrow" style={{ color: 'var(--accent)', display: 'block', marginBottom: 14 }}>Chapter index</span>
          <h2 id="chapter-nav-h" className="sr-only">Chapter index</h2>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {CHAPTERS.map((ch) => (
              <li key={ch.num}>
                <a
                  href={`#chapter-${ch.num}`}
                  style={{
                    display: 'block',
                    padding: '14px 16px',
                    border: '1px solid var(--rule)',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                  className="chapter-nav-link"
                >
                  <span style={{ fontFamily: 'var(--font-fraunces)', fontSize: 22, letterSpacing: '-0.02em', color: 'var(--accent)', display: 'block', lineHeight: 1, marginBottom: 8 }}>
                    {ch.num}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg)', display: 'block', lineHeight: 1.3, marginBottom: 4 }}>
                    {ch.title.replace('.', '')}
                  </span>
                  <span style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-faint)' }}>
                    {ch.era}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── THE TIMELINE — chapter by chapter ── */}
      {CHAPTERS.map((chapter, idx) => (
        <section
          key={chapter.num}
          id={`chapter-${chapter.num}`}
          className={idx % 2 === 0 ? 'sec' : 'sec sec-bg'}
          aria-labelledby={`ch-h-${chapter.num}`}
          style={{ scrollMarginTop: 80 }}
        >
          <div className="sec-inner">
            {/* Chapter head */}
            <div style={{ marginBottom: 'clamp(40px, 5vw, 64px)', maxWidth: 'var(--container-medium)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 28, flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96", fontSize: 'clamp(64px, 9vw, 128px)', letterSpacing: '-0.04em', lineHeight: 0.85, color: 'var(--accent)' }}>
                  {chapter.num}
                </span>
                <span style={{ fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase', color: 'var(--fg-faint)', fontWeight: 700 }}>
                  Chapter · {chapter.era}
                </span>
              </div>
              <h2 id={`ch-h-${chapter.num}`} className="h-display-2" style={{ margin: '0 0 16px' }}>
                {chapter.title}
              </h2>
              <p style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 400", fontStyle: 'italic', fontSize: 'clamp(17px, 1.8vw, 22px)', lineHeight: 1.45, color: 'var(--fg-muted)', margin: '0 0 24px', maxWidth: 'var(--prose-tight)' }}>
                {chapter.subtitle}
              </p>
              <p style={{ fontSize: 15.5, color: 'var(--fg-muted)', lineHeight: 1.72, margin: 0, maxWidth: 'var(--prose-default)' }}>
                {chapter.intro}
              </p>
            </div>

            {/* Timeline entries */}
            <ol className="timeline" style={{ listStyle: 'none', padding: 0, margin: 0, position: 'relative' }}>
              {chapter.entries.map((entry, i) => {
                const e = entry as typeof entry & { slug?: string; onerpm?: string }
                const isLinked = !!e.slug
                const titleEl = (
                  <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500", fontSize: e.feature ? 'clamp(20px, 2.4vw, 28px)' : 'clamp(16px, 1.7vw, 20px)', letterSpacing: '-0.012em', lineHeight: 1.2, margin: '0 0 8px', color: 'var(--fg)' }}>
                    {e.event}
                  </h3>
                )
                return (
                  <li
                    key={i}
                    className={e.feature ? 'timeline-entry timeline-entry-feature' : 'timeline-entry'}
                  >
                    <div className="timeline-date">
                      {e.date}
                    </div>
                    <div className="timeline-marker" aria-hidden="true" />
                    <div className="timeline-content">
                      {isLinked ? (
                        <Link href={`/music/${e.slug}`} className="timeline-entry-link">
                          {titleEl}
                        </Link>
                      ) : titleEl}
                      <p style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.65, margin: 0, maxWidth: 'var(--prose-default)' }}>
                        {e.detail}
                      </p>
                      {isLinked && e.onerpm && (
                        <div style={{ display: 'flex', gap: 14, marginTop: 12, flexWrap: 'wrap', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600 }}>
                          <Link href={`/music/${e.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                            Release page →
                          </Link>
                          <a href={e.onerpm} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--fg-muted)', textDecoration: 'none' }}>
                            Stream on ONErpm ↗
                          </a>
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      ))}

      {/* ── THE LINEAGE — where the catalog sits in the canon ── */}
      <section className="sec" aria-labelledby="lineage-h" style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--rule)' }}>
        <div className="sec-inner">
          <div style={{ marginBottom: 'clamp(40px, 5vw, 64px)', maxWidth: 'var(--container-medium)' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>The lineage</span>
            <h2 id="lineage-h" className="h-display-2" style={{ margin: '0 0 20px', maxWidth: '22ch' }}>
              Where the writing sits.
            </h2>
            <p style={{ fontSize: 15.5, color: 'var(--fg-muted)', lineHeight: 1.72, margin: 0, maxWidth: 'var(--prose-default)' }}>
              Reggae has a long memory. The catalog is in conversation with three corridors of
              the Jamaican tradition simultaneously — not by claim of equivalence, but by
              continuation. Same register. Same patience. Same refusal to make decorative
              reggae for a world that no longer asks the genre to mean anything.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(24px, 3vw, 40px)' }}>
            {LINEAGE.map((row) => (
              <article
                key={row.title}
                style={{
                  borderLeft: '2px solid var(--accent)',
                  paddingLeft: 'clamp(20px, 2.5vw, 28px)',
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 96, 'wght' 500", fontSize: 'clamp(20px, 2vw, 24px)', letterSpacing: '-0.012em', lineHeight: 1.2, color: 'var(--fg)', margin: '0 0 14px' }}>
                  {row.title}
                </h3>
                <p style={{ fontSize: 14.5, color: 'var(--fg-muted)', lineHeight: 1.7, margin: 0 }}>
                  {row.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── COLOPHON / WHAT'S NEXT ── */}
      <section className="statement" aria-labelledby="next-h">
        <div className="statement-inner" style={{ textAlign: 'left' }}>
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 24 }}>The next chapter</span>
          <h2 id="next-h" className="statement-text" style={{ marginBottom: 36 }}>
            The history above is the work that earned this moment. Strange Philosophy
            releases 28 August 2026 on Anthera Music, with the title-track single
            anchoring the campaign on 16 October. Dean Fraser arranges. Penthouse records.
            Shane Brown mixes and masters at Anchors. The audience the writing was always
            for is now within reach.
          </h2>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/music" className="btn btn-primary">View the 2026 catalog →</Link>
            <Link href="/bio" className="btn btn-ghost">Read the full bio</Link>
            <Link href="/press" className="btn btn-ghost">Press &amp; EPK</Link>
          </div>
        </div>
      </section>
    </>
  )
}
