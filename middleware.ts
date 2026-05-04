import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const response = NextResponse.next()

  // ── SECURITY HEADERS ────────────────────────────────────────
  // These supplement the vercel.json headers and apply at the edge
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  )
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload'
  )

  // Content Security Policy
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://assets.mailerlite.com https://groot.mailerlite.com https://storage.ko-fi.com https://www.youtube.com https://widgetv3.bandsintown.com https://widget.bandsintown.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://widgetv3.bandsintown.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "frame-src https://www.youtube.com https://open.spotify.com https://embed.music.apple.com https://ko-fi.com https://www.youtube-nocookie.com https://www.bandsintown.com https://widget.bandsintown.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://assets.mailerlite.com https://groot.mailerlite.com https://api.mailerlite.com https://rest.bandsintown.com https://widget.bandsintown.com",
    "media-src 'self' https:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://assets.mailerlite.com",
    "upgrade-insecure-requests",
  ].join('; ')

  response.headers.set('Content-Security-Policy', csp)

  // ── PATH REDIRECTS ───────────────────────────────────────────
  // Shortcuts — handled here rather than vercel.json for easier maintenance
  const shortcuts: Record<string, string> = {
    '/epk': '/press',
    '/booking': '/bookings',
    '/sync': '/press',
    '/fanclub': '/support',
    '/subscribe': '/signup',
    '/listen': '/music',
    '/watch': '/videos',
    '/album': '/music',
    '/strangephilosophy': '/music',
    '/strange-philosophy-lp': '/music',
  }

  if (shortcuts[pathname]) {
    return NextResponse.redirect(new URL(shortcuts[pathname], request.url), 302)
  }

  return response
}

export const config = {
  // Run middleware on all routes except static assets and Next.js internals
  matcher: [
    '/((?!_next/static|_next/image|favicon|og-|apple-touch|assets).*)',
  ],
}
