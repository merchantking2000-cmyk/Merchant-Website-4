import { MetadataRoute } from 'next'
import { RELEASE_SLUGS } from '@/data/releases'

const BASE = 'https://musicalymerchant.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const releaseUrls: MetadataRoute.Sitemap = RELEASE_SLUGS.map((slug) => ({
    url: `${BASE}/music/${slug}`,
    lastModified: new Date('2026-05-02'),
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/music`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    ...releaseUrls,
    { url: `${BASE}/videos`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/photos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/tour`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/shop`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/history`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/bio`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/press`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/bookings`, lastModified: new Date('2026-05-03'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/signup`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${BASE}/support`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/terms`, lastModified: new Date('2026-05-02'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/privacy`, lastModified: new Date('2026-05-02'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/cookies`, lastModified: new Date('2026-05-03'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/accessibility`, lastModified: new Date('2026-05-02'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/reservation-of-rights`, lastModified: new Date('2026-05-02'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/your-privacy-choices`, lastModified: new Date('2026-05-02'), changeFrequency: 'yearly', priority: 0.4 },
  ]
}
