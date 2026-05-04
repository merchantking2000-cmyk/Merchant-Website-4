/**
 * Contact form API handler.
 *
 * Receives JSON from the contact form, validates server-side, routes the
 * inquiry to the correct inbox based on intent, and sends through Resend.
 *
 * Routing rules:
 *   - Industry intents (booking, press, sync, A&R, management) → label inbox
 *   - Fan mail → artist inbox direct
 *
 * Required environment variables (set in Vercel):
 *   RESEND_API_KEY      — get from resend.com after sign-up
 *
 * Optional:
 *   RESEND_FROM_ADDRESS — verified sending address. Defaults to
 *                         'Merchant Site <onboarding@resend.dev>' which
 *                         only works for testing — domain verification at
 *                         musicalymerchant.com is required for production.
 *
 * Security:
 *   - Honeypot field ('website') catches naive bots
 *   - In-memory rate limit: 3 requests per minute per IP
 *   - All user input is HTML-escaped before assembly into the email body
 *   - Reply-To header is set to the submitter's email so replies route correctly
 *
 * Without RESEND_API_KEY set, the route returns 503 with a clear error
 * message rather than silently dropping inquiries.
 */
import { NextRequest, NextResponse } from 'next/server'
import { SITE } from '@/data/site'

// Routing table — intent value → recipient role
const INTENT_ROUTING = {
  booking: 'label',
  press: 'label',
  sync: 'label',
  ar: 'label',
  management: 'label',
  fan: 'artist',
} as const

const INTENT_LABELS: Record<keyof typeof INTENT_ROUTING, string> = {
  booking: 'Booking',
  press: 'Press & Editorial',
  sync: 'Sync Licensing',
  ar: 'Label / A&R',
  management: 'Management',
  fan: 'Fan Mail',
}

type Intent = keyof typeof INTENT_ROUTING

// Rate limit map. Lives in module scope, so it persists across requests
// served by the same warm Lambda instance but resets on cold start. Catches
// naive flooding; for sustained abuse, configure Vercel firewall rules.
const RATE_LIMIT = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 3

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function POST(req: NextRequest) {
  // ── Rate limit ───────────────────────────────────────────
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
            ?? req.headers.get('x-real-ip')
            ?? 'unknown'
  const now = Date.now()
  const record = RATE_LIMIT.get(ip)
  if (record && record.resetAt > now) {
    if (record.count >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      )
    }
    record.count += 1
  } else {
    RATE_LIMIT.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
  }

  // ── Parse + validate body ────────────────────────────────
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const {
    name,
    email,
    intent,
    subject,
    message,
    website, // honeypot — real users don't fill this; bots do
  } = body as Record<string, unknown>

  // Honeypot: if the hidden field has any content, treat as bot.
  // Return 200 so the bot doesn't learn it was caught and adapt.
  if (typeof website === 'string' && website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (typeof name !== 'string' || !name.trim() || name.length > 200) {
    return NextResponse.json({ error: 'Name is required (max 200 characters).' }, { status: 400 })
  }
  if (typeof email !== 'string' || !email.trim() || email.length > 200) {
    return NextResponse.json({ error: 'Email is required.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (typeof intent !== 'string' || !(intent in INTENT_ROUTING)) {
    return NextResponse.json({ error: 'Please choose what your message is about.' }, { status: 400 })
  }
  if (typeof message !== 'string' || message.trim().length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: 'Message must be between 10 and 5000 characters.' },
      { status: 400 }
    )
  }

  const intentKey = intent as Intent
  const intentLabel = INTENT_LABELS[intentKey]
  const safeSubject =
    typeof subject === 'string' && subject.trim()
      ? subject.trim().slice(0, 200)
      : `${intentLabel} · ${name.trim().slice(0, 80)}`

  // ── Compose email ────────────────────────────────────────
  const recipient =
    INTENT_ROUTING[intentKey] === 'artist' ? SITE.email.primary : SITE.email.label

  const cleanName = name.trim()
  const cleanEmail = email.trim()
  const cleanMessage = message.trim()

  const textBody = [
    `New ${intentLabel} inquiry from musicalymerchant.com`,
    ``,
    `Name:    ${cleanName}`,
    `Email:   ${cleanEmail}`,
    `Intent:  ${intentLabel}`,
    `Subject: ${safeSubject}`,
    ``,
    `Message:`,
    `--------`,
    cleanMessage,
    ``,
    `--`,
    `Reply directly to this email to respond to the sender.`,
  ].join('\n')

  const htmlBody = `<!DOCTYPE html>
<html><body style="margin:0;background:#F2EAD6;font-family:Arial,sans-serif;color:#11100E;">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px;background:#fff;">
    <p style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#A8803A;font-weight:700;margin:0 0 8px;">Merchant · Contact form</p>
    <h2 style="font-family:Georgia,serif;font-size:22px;color:#050403;margin:0 0 24px;font-weight:600;">New ${escapeHtml(intentLabel)} inquiry</h2>
    <table style="font-size:14px;border-collapse:collapse;width:100%;margin-bottom:24px;">
      <tr>
        <td style="padding:8px 16px 8px 0;color:#666;font-weight:600;width:90px;vertical-align:top;">Name</td>
        <td style="padding:8px 0;">${escapeHtml(cleanName)}</td>
      </tr>
      <tr>
        <td style="padding:8px 16px 8px 0;color:#666;font-weight:600;vertical-align:top;">Email</td>
        <td style="padding:8px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color:#A8803A;">${escapeHtml(cleanEmail)}</a></td>
      </tr>
      <tr>
        <td style="padding:8px 16px 8px 0;color:#666;font-weight:600;vertical-align:top;">Intent</td>
        <td style="padding:8px 0;">${escapeHtml(intentLabel)}</td>
      </tr>
      <tr>
        <td style="padding:8px 16px 8px 0;color:#666;font-weight:600;vertical-align:top;">Subject</td>
        <td style="padding:8px 0;">${escapeHtml(safeSubject)}</td>
      </tr>
    </table>
    <hr style="border:none;border-top:1px solid #ddd;margin:24px 0;">
    <div style="font-size:14px;line-height:1.6;white-space:pre-wrap;color:#11100E;">${escapeHtml(cleanMessage)}</div>
    <hr style="border:none;border-top:1px solid #ddd;margin:24px 0;">
    <p style="font-size:11px;color:#999;margin:0;">Reply directly to this email to respond to the sender. Routed via musicalymerchant.com contact form.</p>
  </div>
</body></html>`

  // ── Send via Resend ──────────────────────────────────────
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY missing — form submission cannot be delivered')
    return NextResponse.json(
      {
        error:
          'The contact form is being configured. Please email us directly using the addresses below.',
      },
      { status: 503 }
    )
  }

  // Default 'from' uses Resend's onboarding address, which works without
  // domain verification but flags the email as not from the production
  // domain. Set RESEND_FROM_ADDRESS in Vercel after verifying
  // musicalymerchant.com in Resend dashboard.
  const fromAddress =
    process.env.RESEND_FROM_ADDRESS ?? 'Merchant Site <onboarding@resend.dev>'

  try {
    // Build a simple idempotency key from email + timestamp rounded to 5s.
    // Catches accidental double-submits (double-click, slow network retry)
    // without preventing legitimate follow-up messages from the same person.
    const idempotencyKey = `merchant-contact-${cleanEmail}-${Math.floor(Date.now() / 5000)}`

    const resendResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        // Set reply_to in two places for redundancy: as the top-level field
        // (per Resend's REST API spec) and as a header (in case the top-level
        // field handling ever changes). Either path produces the same outcome
        // in the recipient's mail client.
        reply_to: cleanEmail,
        headers: {
          'Reply-To': cleanEmail,
        },
        subject: safeSubject,
        text: textBody,
        html: htmlBody,
      }),
    })

    if (!resendResp.ok) {
      const errBody = await resendResp.text().catch(() => '')
      console.error('[contact] Resend error:', resendResp.status, errBody.slice(0, 500))
      return NextResponse.json(
        {
          error:
            'We could not deliver your message right now. Please try again, or email us directly.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] fetch failed:', err)
    return NextResponse.json(
      {
        error:
          'We could not deliver your message right now. Please try again, or email us directly.',
      },
      { status: 502 }
    )
  }
}

/**
 * GET /api/contact — health check.
 *
 * Returns the configuration status of the contact form pipeline so the team
 * can verify the deployment without sending a real test email. Designed to
 * be safe to expose publicly: leaks no secrets, only configuration booleans.
 *
 * Visit https://musicalymerchant.com/api/contact in a browser after deploy
 * to confirm the form is wired up correctly.
 */
export async function GET() {
  const apiKeyConfigured = !!process.env.RESEND_API_KEY
  const fromAddressConfigured = !!process.env.RESEND_FROM_ADDRESS

  return NextResponse.json({
    status: apiKeyConfigured ? 'ready' : 'not_configured',
    checks: {
      api_key_set: apiKeyConfigured,
      from_address_set: fromAddressConfigured,
      from_address_using_default: !fromAddressConfigured,
    },
    routing: {
      booking: SITE.email.label,
      press: SITE.email.label,
      sync: SITE.email.label,
      ar: SITE.email.label,
      management: SITE.email.label,
      fan: SITE.email.primary,
    },
    note: apiKeyConfigured
      ? fromAddressConfigured
        ? 'Form is fully configured.'
        : 'Form is functional but sends from onboarding@resend.dev. Verify musicalymerchant.com in Resend and set RESEND_FROM_ADDRESS for production sender address.'
      : 'RESEND_API_KEY is not set. The form will return 503 to visitors and route them to direct email. See CONTACT_FORM_SETUP.md.',
  })
}
