'use client'

import { Release } from '@/data/releases'

interface StreamingLinksProps {
  release: Release
}

const ARROW = (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    style={{ width: 11, height: 11 }}
    aria-hidden="true"
  >
    <path d="M2.5 6h7M6.5 3l3 3-3 3" />
  </svg>
)

export default function StreamingLinks({ release }: StreamingLinksProps) {
  const isOut = release.status === 'out'
  const primaryLabel = isOut ? 'All streaming platforms' : 'Pre-save everywhere'

  const platforms = [
    { key: 'onerpm', url: release.onerpm, label: primaryLabel, primary: true },
    { key: 'spotify', url: release.spotify, label: 'Spotify', primary: false },
    { key: 'apple', url: release.apple, label: 'Apple Music', primary: false },
    { key: 'youtube', url: release.youtube, label: 'YouTube', primary: false },
    { key: 'tidal', url: release.tidal, label: 'Tidal', primary: false },
    { key: 'audiomack', url: release.audiomack, label: 'Audiomack', primary: false },
    { key: 'amazon', url: release.amazon, label: 'Amazon Music', primary: false },
    { key: 'deezer', url: release.deezer, label: 'Deezer', primary: false },
    { key: 'soundcloud', url: release.soundcloud, label: 'SoundCloud', primary: false },
  ]

  return (
    <div className="streaming-links">
      {platforms.map(({ key, url, label, primary }) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={primary ? 'streaming-btn streaming-btn-primary' : 'streaming-btn'}
        >
          {label}
          {ARROW}
        </a>
      ))}

      <style jsx>{`
        .streaming-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .streaming-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.2s var(--ease-out);
          background: transparent;
          color: var(--fg);
          border: 1px solid var(--rule-strong);
        }
        .streaming-btn:hover {
          border-color: var(--fg);
        }
        .streaming-btn-primary {
          background: var(--accent);
          color: var(--ink);
          border-color: var(--accent);
        }
        .streaming-btn-primary:hover {
          background: var(--honey);
          border-color: var(--honey);
        }
      `}</style>
    </div>
  )
}
