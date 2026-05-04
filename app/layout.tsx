import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'
import CookieBanner from '@/components/CookieBanner'
import { SITE } from '@/data/site'
import './globals.css'

// Two-face system. Brief: "One display face with personality, one workhorse
// sans for body. No more." Previous build violated this with three faces
// (Bodoni Moda + Fraunces + Geist Sans). Bodoni read as Italian luxury fashion
// — wrong cultural register for a 22-year reggae catalog. Geist marked the
// site as Vercel-default, working against brandability. Both removed.
//
// Display: Fraunces. Variable across optical-size, SOFT (warmth), and WONK
// (stylistic alternates) axes. Carries from gigantic hero headlines down to
// release-card titles via opsz scaling. Editorial without the luxury-
// fashion connotation Bodoni introduces.
//
// Body: Inter. Workhorse sans, well-proven at small UI sizes since 2017.
// "Common" the way Helvetica is common — a font, not a brand marker.
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  weight: 'variable',
  variable: '--font-fraunces',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.fullName, template: '%s — Merchant' },
  description: SITE.description,
  keywords: ['Merchant', 'reggae', 'dancehall', 'Jamaica', 'Anthera Music', 'Strange Philosophy', 'Ricardo Renford Nicholson', 'ONErpm', 'conscious reggae', 'Dean Fraser', 'Penthouse Studio'],
  authors: [{ name: 'Merchant', url: SITE.url }],
  creator: 'Anthera Music',
  publisher: 'Anthera Music',
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.url,
    siteName: 'Merchant',
    title: SITE.fullName,
    description: SITE.description,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: 'Merchant — Reggae & Dancehall Artist · Anthera Music', type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@musicalymerchant',
    creator: '@musicalymerchant',
    title: SITE.fullName,
    description: SITE.description,
    images: [{ url: '/og-default.jpg', alt: 'Merchant — Anthera Music' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon.ico' }],
  },
  other: { 'theme-color': '#050403', 'color-scheme': 'dark' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#050403' },
    { media: '(prefers-color-scheme: dark)', color: '#050403' },
  ],
}


const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MusicGroup',
      '@id': SITE.url + '/#artist',
      name: 'Merchant',
      alternateName: ['Musicaly Merchant', 'Ricardo Renford Nicholson'],
      url: SITE.url,
      genre: ['Reggae', 'Dancehall', 'Conscious Reggae', 'Roots Reggae'],
      foundingDate: '2004',
      foundingLocation: { '@type': 'Place', name: 'Jamaica' },
      member: { '@type': 'Person', name: 'Ricardo Renford Nicholson', birthDate: '1981-03-18', birthPlace: { '@type': 'Place', name: 'Manchester, Jamaica' } },
      recordLabel: { '@type': 'Organization', '@id': SITE.url + '/#label', name: 'Anthera Music', email: SITE.email.label },
      sameAs: ['https://open.spotify.com/artist/75szoNxRkd98jdp3S59vSB', 'https://www.youtube.com/@MusicalyMerchant', 'https://www.instagram.com/musicalymerchant/', 'https://en.wikipedia.org/wiki/Merchant_(reggae_artist)'],
    },
    {
      '@type': 'WebSite',
      '@id': SITE.url + '/#website',
      url: SITE.url,
      name: 'Merchant',
      description: SITE.description,
      inLanguage: 'en',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://assets.mailerlite.com" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveal />
        <CookieBanner />
      </body>
    </html>
  )
}
