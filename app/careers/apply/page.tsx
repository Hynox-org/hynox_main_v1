import type { Metadata } from 'next'
import SitePage from '@/components/site-page'
import CareerApplication from '@/components/career-application'
import { roles } from '@/lib/careers'

export const metadata: Metadata = { title: 'Apply to HYNOX | Careers' }
export default async function Page({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role } = await searchParams
  const selected = roles.find(item => item.slug === role || item.title === role)
  return <SitePage view="careers"><CareerApplication initialRole={selected?.slug || ''} /></SitePage>
}
