import type { Metadata } from 'next'
import { SOCIAL } from '@/data/site'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'Fan Club & Support',
  description: 'Support Merchant directly — free newsletter, Ko-fi membership with exclusive content, Patreon, Discord community, and one-time tipping.',
  openGraph: { url: '/support', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

export default function SupportPage() {
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Fan Club · Support</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Support the music.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-tight)' }}>
            The most direct way to support independent Jamaican music. Free newsletter,
            membership tiers, community, and one-time tipping.
          </p>
        </div>
      </div>

      {/* Free tier */}
      <section className="sec" aria-label="Free newsletter">
        <div className="sec-inner" style={{ maxWidth: 'var(--container-narrow)' }}>
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 16 }}>Free</span>
          <h2 className="h-display-3" style={{ marginBottom: 16 }}>Subscribe. Hear it first.</h2>
          <p style={{ color: 'var(--fg-muted)', fontSize: 15, lineHeight: 1.65, marginBottom: 24 }}>
            First listens, tour announcements, and studio notes. No spam.
          </p>
          <NewsletterForm id="support" />
        </div>
      </section>

      {/* Paid tiers */}
      <section className="sec sec-bg" aria-labelledby="support-tiers-h">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 28 }}>Support directly via Ko-fi</span>
          <h2 id="support-tiers-h" className="sr-only">Support tiers via Ko-fi</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {[
              { tier: 'Coffee', price: '$3 one-time', desc: 'Buy Merchant a coffee. Direct tip, zero platform fees on Ko-fi.', href: SOCIAL.ko_fi },
              { tier: 'Inner Circle', price: '$6/month', desc: 'Exclusive content — behind-the-scenes, studio snippets, first listens.', href: `${SOCIAL.ko_fi}/membership` },
              { tier: 'Founding Member', price: '$50/year', desc: 'Founding member status, signed LP, exclusive updates.', href: `${SOCIAL.ko_fi}/membership` },
            ].map(({ tier, price, desc, href }) => (
              <div key={tier} style={{ padding: 28, border: '1px solid var(--rule-strong)', borderRadius: 12, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <div className="eyebrow eyebrow-gold" style={{ marginBottom: 6 }}>{tier}</div>
                  <div style={{ fontFamily: 'var(--font-fraunces)', fontSize: 'clamp(18px,2vw,24px)', letterSpacing: '-0.01em' }}>{price}</div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.55, flex: 1 }}>{desc}</p>
                <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Join →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="sec" aria-labelledby="community-h">
        <div className="sec-inner">
          <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 28 }}>Community</span>
          <h2 id="community-h" className="sr-only">Community</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            <div style={{ padding: 28, border: '1px solid var(--rule-strong)', borderRadius: 12 }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Discord</div>
              <p style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.6, margin: '0 0 20px' }}>
                Join the community. Direct access to updates, discussions, and the inner circle.
              </p>
              <a href={SOCIAL.discord} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Join Discord →</a>
            </div>
            <div style={{ padding: 28, border: '1px solid var(--rule-strong)', borderRadius: 12 }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Patreon</div>
              <p style={{ fontSize: 14, color: 'var(--fg-muted)', lineHeight: 1.6, margin: '0 0 20px' }}>
                Exclusive content, patron-only updates, and direct support for independent music.
              </p>
              <a href={SOCIAL.patreon} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Join Patreon →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
