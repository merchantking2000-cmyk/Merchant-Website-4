import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'News',
  description: 'Latest news, press releases, and announcements from Merchant and Anthera Music.',
  openGraph: { url: '/news', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

const NEWS_ITEMS = [
  { date: '17 April 2026', category: 'Release', title: 'Found Love — Single 01 of 09. The chapter opens.', body: "Merchant launches the 2026 campaign with Found Love — a record about returning to love after catastrophic failure, built from memory rather than melody. Out now worldwide via Anthera Music / ONErpm. Production: Dean Fraser at Penthouse Recording Studio, Kingston. Mix & master: Shane Brown at Anchors.", href: '/music/found-love' },
  { date: '01 May 2026', category: 'Release', title: 'Repatriation — Single 02. Roots forward. No metaphor.', body: "The second 2026 single arrives with a direct indictment — demanding compensation for a generational wound. Garvey, Mandela, Martin Luther King, Malcolm X, Steve Biko, Rosa Parks, and Marley, invoked as a single covenantal lineage. Out now worldwide.", href: '/music/repatriation' },
  { date: '19 May 2026', category: 'Release', title: 'Brighter Days — Single 03. The hustle record.', body: "Brighter Days occupies the unglamorous middle ground of any artist's journey. No luxury branding. Just the diagnosis: without confidence you're twice defeated. A sync-ready resilience anthem. Releases 19 May 2026.", href: '/music/brighter-days' },
  { date: 'April–November 2026', category: 'Campaign', title: 'Nine singles. One album. The Strange Philosophy campaign.', body: "Anthera Music has architected a year-long drip-release campaign for Merchant's 2026 chapter. Nine singles from April through November, each four to six weeks apart, culminating in the Strange Philosophy LP in August.", href: '/music' },
  { date: 'December 2025', category: 'Performance', title: 'A Beenie Man Christmas — Nassau, Bahamas.', body: "December 2025. Merchant performs at A Beenie Man Christmas in Nassau, Bahamas — a premium diaspora regional engagement ahead of the 2026 campaign launch.", href: '/tour' },
]

export default function NewsPage() {
  return (
    <>
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/dance-the-time-away.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Latest</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>News.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-tight)' }}>
            Announcements, press releases, and updates from Merchant and Anthera Music.
          </p>
        </div>
      </div>

      <section className="sec" aria-label="News feed">
        <div className="sec-inner">
          {NEWS_ITEMS.map((item, i) => (
            <article key={i} style={{ borderBottom: '1px solid var(--rule)', paddingBottom: 'clamp(32px,5vw,56px)', marginBottom: 'clamp(32px,5vw,56px)' }}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14, alignItems: 'center' }}>
                <span className="eyebrow eyebrow-gold">{item.category}</span>
                <span className="eyebrow">{item.date}</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500", fontSize: 'clamp(20px,2.4vw,30px)', letterSpacing: '-0.014em', margin: '0 0 16px', lineHeight: 1.2 }}>
                <Link href={item.href} className="news-title-link">{item.title}</Link>
              </h2>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, maxWidth: 'var(--prose-wide)', margin: '0 0 20px' }}>{item.body}</p>
              <Link href={item.href} className="btn btn-ghost" style={{ padding: '10px 20px', fontSize: 11 }}>
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sec sec-bg" aria-label="Subscribe">
        <div className="sec-inner" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 'var(--container-narrow)', margin: '0 auto' }}>
            <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Stay current</span>
            <h2 className="h-display-3" style={{ margin: '0 0 10px' }}>Subscribe for first word.</h2>
            <p style={{ color: 'var(--fg-muted)', fontSize: 14, margin: '0 0 24px' }}>
              New single drops, tour dates, and studio notes — before they&apos;re public.
            </p>
            <NewsletterForm id="news" centered />
          </div>
        </div>
      </section>
    </>
  )
}
