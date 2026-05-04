import type { Metadata } from 'next'
import Image from 'next/image'
import { SITE } from '@/data/site'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Send a message to Merchant and Anthera Music. Industry inquiries — booking, press, sync, A&R, management — route to the label and receive a 48-hour response. Personal correspondence reaches Merchant directly.',
  openGraph: {
    url: '/contact',
    title: 'Contact — Merchant',
    images: [{ url: '/og-default.jpg', width: 1200, height: 630 }],
  },
}

// Direct-email options shown below the form. Industry users with their own
// CRM or workflow often prefer to send from their own mail client; this
// preserves that path without forcing them through a web form.
const DIRECT_OPTIONS = [
  {
    intent: 'Booking',
    desc: 'Festival main stages, Caribbean headline, diaspora touring, brand and corporate events. Technical rider and stage plot on request.',
    email: SITE.email.label,
    subject: 'Booking · Merchant',
    respond: '24–48 hours',
  },
  {
    intent: 'Press & Editorial',
    desc: 'Interview requests, features, reviews, podcast bookings, cover stories.',
    email: SITE.email.label,
    subject: 'Press · Merchant',
    respond: '48 hours',
  },
  {
    intent: 'Sync Licensing',
    desc: 'Film, TV, advertising, documentary, brand. One-stop clearance via Anthera Music. Stems on request. 48-hour brief turnaround.',
    email: SITE.email.label,
    subject: 'Sync · Merchant',
    respond: '48 hours',
  },
  {
    intent: 'Label / A&R',
    desc: 'Distribution upgrade, label partnership, publishing administration, co-release structures.',
    email: SITE.email.label,
    subject: 'A&R · Merchant',
    respond: 'Business days',
  },
  {
    intent: 'Management',
    desc: 'Brand partnerships, touring representation, strategic conversations, co-management.',
    email: SITE.email.label,
    subject: 'Management · Merchant',
    respond: 'Business days',
  },
  {
    intent: 'Fan Mail',
    desc: 'Personal messages. Read by Merchant.',
    email: SITE.email.primary,
    subject: 'Fan Mail · Merchant',
    respond: 'When possible',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <div className="page-header has-photo">
        <div className="page-header-photo" aria-hidden="true">
          <Image
            src="/assets/photos/prayer-beanie.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: 'center 30%' }}
          />
        </div>
        <div className="page-header-overlay" aria-hidden="true" />
        <div className="page-header-inner">
          <span className="eyebrow eyebrow-gold">Contact</span>
          <h1 className="h-display-1" style={{ marginTop: 18 }}>
            Send a message.
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 'var(--prose-default)' }}>
            Industry inquiries route to Anthera Music and receive a 48-hour
            response. Personal messages reach Merchant directly.
          </p>
        </div>
      </div>

      {/* Form section — primary */}
      <section className="sec contact-section" aria-labelledby="contact-form-h">
        <div className="sec-inner sec-tight">
          <div className="contact-form-intro">
            <span className="eyebrow eyebrow-gold">Message</span>
            <h2 id="contact-form-h" className="h-display-3" style={{ marginTop: 12 }}>
              Tell us what you need.
            </h2>
            <p
              style={{
                marginTop: 16,
                fontSize: 15,
                color: 'var(--fg-muted)',
                lineHeight: 1.65,
                maxWidth: 'var(--prose-tight)',
              }}
            >
              Choose the type of inquiry, and your message will be sent to the right
              inbox. Replies come from a real person, not an autoresponder.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Direct email options — secondary */}
      <section className="sec sec-bg" aria-labelledby="direct-h">
        <div className="sec-inner">
          <div style={{ marginBottom: 'clamp(28px, 4vw, 40px)' }}>
            <span className="eyebrow eyebrow-gold">Or email directly</span>
            <h2
              id="direct-h"
              className="h-display-3"
              style={{ marginTop: 12, maxWidth: '24ch' }}
            >
              Prefer your own mail client?
            </h2>
            <p
              style={{
                marginTop: 16,
                fontSize: 15,
                color: 'var(--fg-muted)',
                lineHeight: 1.65,
                maxWidth: 'var(--prose-tight)',
              }}
            >
              Each option opens a pre-addressed email so your message lands in the
              correct inbox.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 16,
            }}
          >
            {DIRECT_OPTIONS.map(({ intent, desc, email, subject, respond }) => (
              <a
                key={intent}
                href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
                className="reveal contact-card-link"
              >
                <div>
                  <span
                    className="eyebrow eyebrow-gold"
                    style={{ display: 'block', marginBottom: 10 }}
                  >
                    {intent}
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13.5,
                      color: 'var(--fg-muted)',
                      lineHeight: 1.6,
                      flex: 1,
                    }}
                  >
                    {desc}
                  </p>
                </div>
                <div
                  style={{
                    paddingTop: 12,
                    borderTop: '1px solid var(--rule)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: 12, color: 'var(--accent)' }}>{email}</span>
                  <span
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--fg-faint)',
                    }}
                  >
                    {respond}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Anthera Music + Merchant direct details — tertiary */}
      <section className="sec" aria-label="Label and artist contact details">
        <div className="sec-inner">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'clamp(24px, 4vw, 40px)',
            }}
          >
            <div>
              <span
                className="eyebrow eyebrow-gold"
                style={{ display: 'block', marginBottom: 20 }}
              >
                Anthera Music
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                  fontSize: 'clamp(20px, 2.4vw, 28px)',
                  letterSpacing: '-0.014em',
                  margin: '0 0 14px',
                  lineHeight: 1.15,
                }}
              >
                Label and management.
              </h2>
              <p
                style={{
                  color: 'var(--fg-muted)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: '0 0 16px',
                }}
              >
                Anthera Music handles label services, distribution coordination, sync
                clearance, brand partnerships, and booking representation. Regional
                touring representation is open for the 2026/2027 cycle.
              </p>
              <p style={{ margin: 0 }}>
                <a
                  href={`mailto:${SITE.email.label}`}
                  style={{ color: 'var(--accent)', fontSize: 14 }}
                >
                  {SITE.email.label}
                </a>
              </p>
            </div>
            <div
              className="contact-second-col"
              style={{ borderLeft: '1px solid var(--rule)', paddingLeft: 40 }}
            >
              <span
                className="eyebrow eyebrow-gold"
                style={{ display: 'block', marginBottom: 20 }}
              >
                Merchant · direct
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontVariationSettings: "'opsz' 36, 'SOFT' 30, 'wght' 500",
                  fontSize: 'clamp(20px, 2.4vw, 28px)',
                  letterSpacing: '-0.014em',
                  margin: '0 0 14px',
                  lineHeight: 1.15,
                }}
              >
                Personal correspondence.
              </h2>
              <p
                style={{
                  color: 'var(--fg-muted)',
                  fontSize: 15,
                  lineHeight: 1.7,
                  margin: '0 0 16px',
                }}
              >
                Fan mail and direct personal correspondence.
              </p>
              <p style={{ margin: 0 }}>
                <a
                  href={`mailto:${SITE.email.primary}`}
                  style={{ color: 'var(--accent)', fontSize: 14 }}
                >
                  {SITE.email.primary}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
