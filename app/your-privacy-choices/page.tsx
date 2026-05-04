import type { Metadata } from 'next'
import PrivacyChoicesClient from './PrivacyChoicesClient'

export const metadata: Metadata = {
  title: 'Your Privacy Choices',
  description: 'Anthera Music does not sell or share your personal information. Documents the no-sell posture, our controls, and the California CCPA / CPRA rights you can exercise.',
  openGraph: { url: '/your-privacy-choices', images: [{ url: '/og-default.jpg', width: 1200, height: 630 }] },
  alternates: { canonical: '/your-privacy-choices' },
}

export default function PrivacyChoicesPage() {
  return <PrivacyChoicesClient />
}
