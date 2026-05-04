import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Let Vercel handle the Next.js build natively
  // This gives us ISR, server components, and image optimisation for free
  
  // Images from external domains used in embeds
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'assets.mlcdn.com' },
      { protocol: 'https', hostname: 'storage.ko-fi.com' },
    ],
  },

  // Trailing slash false — /music not /music/
  trailingSlash: false,
}

export default nextConfig
