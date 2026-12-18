import SitePage from '@/components/site-page'
import BuildServicesPage from '@/components/build-services-page'
import { buildServices } from '@/lib/build-services'

export const metadata = {
  title: 'Web, App & Software Development in Coimbatore | HYNOX',
  description: 'Explore HYNOX web development, mobile apps, custom software and Shopify services in Coimbatore, with technologies, delivery process and completed projects.',
}

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams
  const initialService = buildServices.some(item => item.slug === service) ? service : 'all'
  return <SitePage view="service-detail"><BuildServicesPage key={initialService} initialService={initialService} /></SitePage>
}
