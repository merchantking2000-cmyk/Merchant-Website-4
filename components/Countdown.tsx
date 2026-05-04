'use client'

import { useState, useEffect } from 'react'

interface CountdownProps {
  targetDate: string // ISO date string e.g. '2026-07-17'
  label?: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculate(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function Countdown({ targetDate, label }: CountdownProps) {
  const target = new Date(targetDate)
  const [time, setTime] = useState<TimeLeft>(calculate(target))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setTime(calculate(target))
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate]) // eslint-disable-line react-hooks/exhaustive-deps

  // Don't render on server to avoid hydration mismatch
  if (!mounted) return null

  const isReleased = time.days === 0 && time.hours === 0 && time.minutes === 0 && time.seconds === 0

  if (isReleased) return null

  const units = [
    { value: time.days, label: time.days === 1 ? 'Day' : 'Days' },
    { value: time.hours, label: time.hours === 1 ? 'Hour' : 'Hours' },
    { value: time.minutes, label: 'Min' },
    { value: time.seconds, label: 'Sec' },
  ]

  return (
    <div>
      {label && (
        <span
          className="eyebrow eyebrow-gold"
          style={{ display: 'block', marginBottom: 16 }}
        >
          {label}
        </span>
      )}
      <div className="countdown" role="timer" aria-live="off">
        {units.map(({ value, label: unitLabel }) => (
          <div key={unitLabel} className="countdown-unit">
            <span className="countdown-number wordmark">
              {String(value).padStart(2, '0')}
            </span>
            <span className="countdown-label">{unitLabel}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
