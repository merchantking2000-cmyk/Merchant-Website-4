import Link from 'next/link'
import { NAV_LINKS } from '@/data/site'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found-inner">
        <span className="wordmark not-found-wordmark">Merchant</span>
        <h1 className="h-display-1 not-found-title">404</h1>
        <p className="lead">That page doesn&apos;t exist. Try one of these.</p>
        <nav className="not-found-nav">
          <Link href="/" className="btn btn-primary">Home</Link>
          {NAV_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className="btn btn-ghost">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      
    </div>
  )
}
