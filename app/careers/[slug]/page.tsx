import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SitePage from '@/components/site-page'
import { roles } from '@/lib/careers'
import '@/components/careers.css'

export function generateStaticParams() { return roles.map(role => ({ slug: role.slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const role = roles.find(item => item.slug === slug)
  return { title: role ? `${role.title} | HYNOX Careers` : 'Role not found | HYNOX' }
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const role = roles.find(item => item.slug === slug)
  if (!role) notFound()
  const applyUrl = `/careers/apply?role=${encodeURIComponent(role.slug)}`
  return <SitePage view="careers"><article className="career-detail">
    <Link className="career-back" href="/careers">Back to all openings</Link>
    <header><span className="career-type">{role.fullTime ? 'Full-time' : 'Internship'}</span><h1>{role.title}</h1><p>{role.focus}</p></header>
    <dl className="career-facts">{[['Location', role.location], ['Duration', role.fullTime ? 'Full-time' : '6 months'], ['Type', role.fullTime ? 'Full-time' : 'Internship'], [role.fullTime ? 'Salary' : 'Stipend', role.compensation]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="career-description"><section><h2>About the position</h2><p>{role.focus} Work with the HYNOX team across client projects and internal initiatives.</p></section><section><h2>Key responsibilities</h2><ul>{role.responsibilities.map(text => <li key={text}>{text}</li>)}</ul></section><section><h2>Requirements</h2><ul>{role.requirements.map(text => <li key={text}>{text}</li>)}</ul></section></div>
    <div className="career-detail-actions"><Link className="career-apply" href={applyUrl}>Apply Now</Link><Link href="/careers">View other openings</Link></div>
  </article></SitePage>
}
