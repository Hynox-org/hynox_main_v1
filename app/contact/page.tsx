import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Contact HYNOX | Software & Branding Company, Coimbatore',
  description: 'Contact HYNOX in Coimbatore for web and app development, custom software, Shopify, branding, photography and videography. Discuss your project with our team.',
}

export default function Page() {
  return <SitePage view="contact" />
}
