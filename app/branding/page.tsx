import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Branding, Photography & Videography in Coimbatore | HYNOX',
  description: 'Brand strategy, logo design, social media content, architectural photography and videography in Coimbatore. Explore HYNOX creative services and work.',
}

export default function Page() {
  return <SitePage view="branding" />
}
