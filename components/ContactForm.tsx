'use client'

/**
 * ContactForm
 * -----------
 * Client component for /contact. POSTs JSON to /api/contact, which validates
 * server-side and routes via Resend to either the label inbox (industry
 * intents) or the artist inbox (fan mail).
 *
 * Behavior:
 *   - All inputs controlled
 *   - Required fields validated client-side before submission
 *   - Server-side validation always runs again
 *   - Inline error messages tied to fields via aria-describedby
 *   - Loading state disables submit; success state replaces form with confirmation
 *   - Honeypot field (.contact-form-honeypot) is visually hidden but in DOM
 *
 * The form requires JavaScript. There's no progressive enhancement fallback —
 * a music artist site in 2026 expects JS, and degrading to a mailto link
 * would defeat the purpose of having a form.
 */

import { useState, FormEvent } from 'react'

const INTENTS = [
  { value: 'booking', label: 'Booking' },
  { value: 'press', label: 'Press & Editorial' },
  { value: 'sync', label: 'Sync Licensing' },
  { value: 'ar', label: 'Label / A&R' },
  { value: 'management', label: 'Management' },
  { value: 'fan', label: 'Fan Mail' },
] as const

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'
type FieldErrors = Partial<Record<'name' | 'email' | 'intent' | 'message', string>>

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [intent, setIntent] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot

  const [status, setStatus] = useState<FormStatus>('idle')
  const [serverError, setServerError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {}
    if (!name.trim()) errors.name = 'Required.'
    else if (name.length > 200) errors.name = 'Too long (max 200 characters).'

    if (!email.trim()) errors.email = 'Required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = 'Enter a valid email.'

    if (!intent) errors.intent = 'Choose what your message is about.'

    const trimmedMsg = message.trim()
    if (!trimmedMsg) errors.message = 'Required.'
    else if (trimmedMsg.length < 10) errors.message = 'Tell us a bit more (at least 10 characters).'
    else if (message.length > 5000) errors.message = 'Too long (max 5000 characters).'

    return errors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'submitting') return

    const errors = validate()
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      // Focus first invalid field
      const firstError = Object.keys(errors)[0]
      const el = document.getElementById(`contact-${firstError}`)
      el?.focus()
      return
    }

    setStatus('submitting')
    setServerError('')

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, intent, subject, message, website }),
      })

      if (!resp.ok) {
        const data = (await resp.json().catch(() => ({}))) as { error?: string }
        setServerError(
          data.error
            ?? 'Something went wrong sending your message. Please try again or email directly.'
        )
        setStatus('error')
        return
      }

      setStatus('success')
      // Clear sensitive fields on success
      setName('')
      setEmail('')
      setIntent('')
      setSubject('')
      setMessage('')
      setWebsite('')
      setFieldErrors({})
    } catch {
      setServerError(
        'Could not reach the server. Please check your connection or email directly.'
      )
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="contact-form-success" role="status" aria-live="polite">
        <p className="contact-form-success-eyebrow">Message sent</p>
        <h3 className="contact-form-success-title">Thank you. We received it.</h3>
        <p className="contact-form-success-body">
          Industry inquiries get a 48-hour response from Anthera Music. Personal
          messages reach Merchant directly. Either way, you will hear back at
          the email address you provided.
        </p>
        <button
          type="button"
          className="contact-form-reset"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      {/* Honeypot — visually hidden but in DOM. Real users skip it; bots fill it. */}
      <div className="contact-form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website (leave blank)</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="contact-form-row contact-form-row-double">
        <div className="contact-form-field">
          <label htmlFor="contact-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            aria-required="true"
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            autoComplete="name"
            disabled={status === 'submitting'}
            maxLength={200}
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="contact-form-error" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-required="true"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            autoComplete="email"
            disabled={status === 'submitting'}
            maxLength={200}
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="contact-form-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-intent">
          What is this about? <span aria-hidden="true">*</span>
        </label>
        <select
          id="contact-intent"
          name="intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
          required
          aria-required="true"
          aria-invalid={!!fieldErrors.intent}
          aria-describedby={fieldErrors.intent ? 'contact-intent-error' : 'contact-intent-help'}
          disabled={status === 'submitting'}
        >
          <option value="">Choose one…</option>
          {INTENTS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {!fieldErrors.intent && (
          <p id="contact-intent-help" className="contact-form-help">
            Industry inquiries route to Anthera Music. Fan mail reaches Merchant directly.
          </p>
        )}
        {fieldErrors.intent && (
          <p id="contact-intent-error" className="contact-form-error" role="alert">
            {fieldErrors.intent}
          </p>
        )}
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-subject">
          Subject <span className="contact-form-optional">(optional)</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-describedby="contact-subject-help"
          disabled={status === 'submitting'}
          maxLength={200}
          placeholder="Leave blank and we will fill one in"
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          aria-required="true"
          aria-invalid={!!fieldErrors.message}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : 'contact-message-help'}
          disabled={status === 'submitting'}
          rows={8}
          maxLength={5000}
        />
        {!fieldErrors.message && (
          <p id="contact-message-help" className="contact-form-help">
            {message.length > 0 && `${message.length} / 5000 characters`}
          </p>
        )}
        {fieldErrors.message && (
          <p id="contact-message-error" className="contact-form-error" role="alert">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {serverError && status === 'error' && (
        <div className="contact-form-server-error" role="alert">
          <strong>Something went wrong.</strong> {serverError}
        </div>
      )}

      <div className="contact-form-actions">
        <button
          type="submit"
          className="contact-form-submit"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Sending…' : 'Send message'}
          {status !== 'submitting' && (
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              width={11}
              height={11}
              aria-hidden="true"
            >
              <path d="M2.5 6h7M6.5 3l3 3-3 3" />
            </svg>
          )}
        </button>
      </div>
    </form>
  )
}
