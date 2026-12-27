import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SitePage from '@/components/site-page'
import { caseStudies } from '@/lib/case-studies'
import '@/components/case-studies.css'

export function generateStaticParams() {
  return caseStudies.map(item => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const item = caseStudies.find(study => study.slug === slug)
  return item ? { title: `${item.name} Case Study | HYNOX`, description: item.summary } : { title: 'Case study not found | HYNOX' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = caseStudies.find(study => study.slug === slug)
  if (!item) notFound()
  return <SitePage view="case-studies"><article className="case-detail">
    <nav className="case-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/case-studies">Case Studies</Link><span>/</span><span>{item.name}</span></nav>
    <header className="case-detail-heading"><span className="case-category">{item.category} / {item.name}</span><h1>{item.title}</h1><p>{item.summary}</p><Link href="/contact">Discuss a similar project</Link></header>
    <div className="case-metrics">{item.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <div className="case-detail-layout"><div className="case-narrative"><div className="case-detail-cover"><Image src={item.image} alt={`${item.name} project`} fill sizes="(max-width:620px) 92vw, 62vw" priority /></div><section><h2>The challenge</h2><p>{item.challenge}</p></section><section><h2>Our solution</h2><ul>{item.solution.map(text => <li key={text}>{text}</li>)}</ul></section><section><h2>The results</h2><ul>{item.results.map(text => <li key={text}>{text}</li>)}</ul></section></div>
      <aside className="case-client"><h2>{item.name}</h2><dl>{[['Client', item.name], ['Industry', item.industry], ['Services', item.services], ['Location', item.location]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div><h3>What could we build for you?</h3><p>Tell us about your business and your next challenge.</p><Link href="/contact">Start a conversation</Link></div></aside>
    </div>
    <section className="case-more"><div className="case-more-heading"><h2>More case studies</h2><Link href="/case-studies">View all</Link></div><div>{caseStudies.filter(study => study.slug !== slug).slice(0, 3).map(study => <Link href={`/case-studies/${study.slug}`} key={study.slug}><div className="case-more-media"><Image src={study.image} alt={`${study.name} project`} fill sizes="(max-width:620px) 92vw, 30vw" loading="lazy" /></div><span>{study.category}</span><h3>{study.name}</h3><p>{study.title}</p></Link>)}</div></section>
    <section className="case-cta"><div><h2>Ready for your next chapter?</h2><p>Discuss website, Shopify or custom software development with our Coimbatore team.</p></div><Link href="/contact">Talk to our team</Link></section>
  </article></SitePage>
}
