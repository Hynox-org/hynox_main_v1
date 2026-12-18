import { notFound, redirect } from 'next/navigation'
import { services } from '@/lib/services'

export function generateStaticParams() {
  return services.filter(item => ['web-development', 'app-development', 'software-development', 'shopify-development'].includes(item.slug)).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find(item => item.slug === slug)
  return { title: service ? `${service.title} | HYNOX` : 'Service not found | HYNOX', description: service?.intro }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  if (['branding', 'social-media-marketing', 'photography-videography'].includes(slug)) redirect('/branding')
  redirect(`/services?service=${slug}`)
}
