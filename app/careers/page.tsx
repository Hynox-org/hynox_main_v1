import type { Metadata } from 'next'
import SitePage from '@/components/site-page'

export const metadata: Metadata = {
  title: 'Design, Marketing & Tech Careers in Coimbatore | HYNOX',
  description: 'Find internships and full-time opportunities at HYNOX in Coimbatore, across graphic design, video editing, sales, content and digital marketing.',
}

export default function Page() {
  return <SitePage view="careers" />
}
