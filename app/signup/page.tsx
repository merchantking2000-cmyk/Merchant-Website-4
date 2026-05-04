import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterForm from '@/components/NewsletterForm'

export const metadata: Metadata = {
  title: 'Sign Up · Hear Merchant first',
  description: 'Subscribe for first listens, tour announcements, signed merchandise priority access, and occasional notes from the studio. One unreleased acoustic on signup. No spam.',
  openGraph: { url: '/signup', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
}

export default function SignupPage() {
  return (
    <>
      {/* Hero — primary signup */}
      <section className="page-header has-photo" style={{ minHeight: 'calc(100vh - 64px)', alignItems: 'center' }}>
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/half-face.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'left center' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Sign up · Free</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>Hear it first.</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-tight)' }}>
            Pre-release listens. Tour announcements before they go public. Studio notes.
            One unreleased acoustic recording the moment you confirm.
          </p>
          <div style={{ marginTop: 36, maxWidth: 'var(--container-narrow)' }}>
            <NewsletterForm id="signup-hero" />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, marginTop: 32 }}>
            {['Pre-release listens', 'Tour first-look', 'Subscriber-only merch', 'No spam — ever'].map((perk) => (
              <span key={perk} style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fg-faint)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} aria-hidden="true" />
                {perk}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="sec sec-bg" aria-label="Subscriber benefits">
        <div className="sec-inner">
          <div className="sec-head">
            <div className="label-stack">
              <span className="eyebrow eyebrow-gold">What it actually is</span>
              <h2 className="h-display-3">An email list run like an album sleeve.</h2>
            </div>
          </div>
          <p style={{ color: 'var(--fg-muted)', fontSize: 15.5, lineHeight: 1.7, maxWidth: 'var(--prose-default)', margin: '0 0 40px' }}>
            Roughly one email a month. More during release weeks. Never automated &ldquo;engagement&rdquo;
            spam. The list is run by the artist and Anthera Music — the same people who put the music out.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { label: 'On signup', desc: 'A previously unreleased acoustic version of a 2026 single — sent the moment you confirm your email.' },
              { label: 'Release weeks', desc: 'A short note from the studio with the new single. Sometimes lyrics commentary. Sometimes a video link first.' },
              { label: 'Tour announcements', desc: 'Subscribers get tour dates 48 hours before they hit Bandsintown or social. First crack at limited venues.' },
              { label: 'Merch priority', desc: 'When the shop opens with the LP on August 28, 2026, signed editions go to subscribers first and are usually capped.' },
            ].map(({ label, desc }) => (
              <div key={label} style={{ padding: 22, border: '1px solid var(--rule)', borderRadius: 10, background: 'var(--bg)' }}>
                <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 10 }}>{label}</span>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--fg-muted)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="sec" aria-label="Privacy and trust">
        <div className="sec-inner">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'clamp(28px,4vw,48px)' }}>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>The deal</span>
              <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'wght' 500", fontSize: 'clamp(20px,2.4vw,28px)', letterSpacing: '-0.014em', margin: '0 0 14px' }}>Email only. Unsubscribe in one click.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>
                Every email has a one-click unsubscribe. We use MailerLite to send. We don&apos;t share your address,
                we don&apos;t sell it, we don&apos;t pass it to brands. Read the
                <Link href="/privacy" style={{ color: 'var(--accent)', marginLeft: 4 }}>privacy policy</Link> for specifics.
              </p>
            </div>
            <div>
              <span className="eyebrow eyebrow-gold" style={{ display: 'block', marginBottom: 14 }}>Where to find us otherwise</span>
              <h3 style={{ fontFamily: 'var(--font-fraunces)', fontVariationSettings: "'opsz' 36,'wght' 500", fontSize: 'clamp(20px,2.4vw,28px)', letterSpacing: '-0.014em', margin: '0 0 14px' }}>Social, streaming, and direct.</h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>
                If email isn&apos;t your thing — every link, every platform, every channel is collected at
                <a href="https://linktr.ee/musicalymerchant" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', marginLeft: 4 }}>linktr.ee/musicalymerchant</a>.
                Direct contact:
                <a href="mailto:merchantking2000@gmail.com" style={{ color: 'var(--accent)', marginLeft: 4 }}>merchantking2000@gmail.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
