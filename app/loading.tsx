export default function Loading() {
  return (
    <div
      aria-label="Loading"
      role="status"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        {/* Animated wordmark */}
        <span
          className="wordmark"
          style={{
            fontSize: 28,
            color: 'var(--paper)',
            letterSpacing: '0.04em',
            opacity: 0.9,
            animation: 'pulse 1.8s ease-in-out infinite',
          }}
        >
          Merchant
        </span>
        {/* Progress bar */}
        <div
          style={{
            width: 120,
            height: 1,
            background: 'var(--rule)',
            borderRadius: 1,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              background: 'var(--accent)',
              animation: 'loading-bar 1.4s ease-in-out infinite',
              transformOrigin: 'left center',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes loading-bar {
          0% { transform: scaleX(0) translateX(0); }
          50% { transform: scaleX(1) translateX(0); }
          100% { transform: scaleX(0) translateX(100%); }
        }
      `}</style>
    </div>
  )
}
