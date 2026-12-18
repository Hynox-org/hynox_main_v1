import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'About HYNOX | Software & Branding Company in Coimbatore',
  description: 'Meet HYNOX, a Coimbatore team delivering web and app development, custom software, branding, photography and videography for businesses.',
}

export default function Page() {
  return <SitePage view="about" />
}
