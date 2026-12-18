import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Website, Software & Digital Marketing Guides | HYNOX Blog',
  description: 'Read practical HYNOX guides on website development, Shopify, mobile apps, software and digital marketing for Coimbatore businesses and beyond.',
}

export default function Page() {
  return <SitePage view="blog" />
}
