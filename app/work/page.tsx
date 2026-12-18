import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Web Development, Branding & Photography Portfolio | HYNOX',
  description: 'View HYNOX website, app, Shopify and software projects alongside brand identity, architectural photography, videography and social media work.',
}

export default function Page() {
  return <SitePage view="work" />
}
