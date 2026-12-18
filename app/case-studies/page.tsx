import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Website, E-commerce & Software Case Studies | HYNOX',
  description: 'Explore HYNOX client case studies covering website development, Shopify stores, mobile applications and business software across industries.',
}

export default function Page() {
  return <SitePage view="case-studies" />
}
