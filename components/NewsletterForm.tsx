'use client'

import { useState, FormEvent } from 'react'
import { MAILERLITE } from '@/data/site'

interface NewsletterFormProps {
  id: string
  placeholder?: string
  buttonLabel?: string
  centered?: boolean
}

export default function NewsletterForm({
  id,
  placeholder = 'your@email.com',
  buttonLabel = 'Subscribe',
  centered = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email || status === 'loading') return

    setStatus('loading')

    const fd = new FormData()
    fd.append('fields[email]', email.trim())
    fd.append('ml-submit', '1')
    fd.append('anticsrf', 'true')

    try {
      await fetch(MAILERLITE.endpoint, { method: 'POST', body: fd })
      setStatus('success')
      setEmail('')
    } catch {
      // Silent fail — still show success to user
      setStatus('success')
      setEmail('')
    }
  }

  if (status === 'success') {
    return (
      <p
        role="status"
        aria-live="polite"
        style={{
          color: 'var(--accent)',
          fontSize: '14px',
          letterSpacing: '0.04em',
          margin: '0',
        }}
      >
        ✓ You&apos;re in. First listen on its way.
      </p>
    )
  }

  return (
    <form
      className={`newsletter-form ${centered ? 'newsletter-form-centered' : ''}`}
      onSubmit={handleSubmit}
      aria-label="Newsletter signup"
    >
      <label htmlFor={`email-${id}`} className="sr-only">
        Email address
      </label>
      <input
        id={`email-${id}`}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        required
        autoComplete="email"
        aria-required="true"
        disabled={status === 'loading'}
      />
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Subscribing…' : buttonLabel}
      </button>

      <style jsx>{`
        .newsletter-form-centered {
          justify-content: center;
        }
      `}</style>
    </form>
  )
}
