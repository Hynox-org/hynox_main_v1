'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X } from 'lucide-react'
import { buildServices } from '@/lib/build-services'
import { workItems, type WorkItem } from '@/lib/work-items'
import './work-showcase.css'
import './build-services-page.css'

export default function BuildServicesPage({ initialService = 'all' }: { initialService?: string }) {
  const [active, setActive] = useState(initialService)
  const [preview, setPreview] = useState<WorkItem | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = buildServices.filter(service => active === 'all' || active === service.slug)
  function select(slug: string) {
    setActive(slug)
    window.history.replaceState(null, '', slug === 'all' ? '/services' : `/services?service=${slug}`)
  }
  function open(item: WorkItem) { setPreview(item); dialog.current?.showModal() }
  return <div className="build-services-page">
    <header className="build-page-heading"><span className="eyebrow">BUILD / OUR SERVICES</span><h1>Technology built<br />around your business.</h1><p>Web, app, custom software and Shopify development from Coimbatore. Explore our technologies, process and completed client projects.</p></header>
    <nav className="build-filters" aria-label="Filter development services">{[{ slug: 'all', title: 'All services' }, ...buildServices].map(service => <button type="button" key={service.slug} aria-pressed={active === service.slug} onClick={() => select(service.slug)}>{service.title}</button>)}</nav>
    <div className="build-service-sections">{visible.map(service => {
      const index = buildServices.findIndex(item => item.slug === service.slug)
      const projects = workItems.filter(item => item.categories.includes(service.category))
      return <section className={`build-service-section ${index % 2 ? 'build-service-reversed' : ''}`} key={service.slug} aria-labelledby={`${service.slug}-title`}>
        <div className="build-service-overview"><div className="build-service-copy"><span className="eyebrow">0{index + 1} / {service.title.toUpperCase()}</span><h2 id={`${service.slug}-title`}>{service.headline}</h2><p>{service.description}</p><h3>What we build</h3><ul>{service.capabilities.map(item => <li key={item}>{item}</li>)}</ul><p>{service.benefits}</p></div>
          <button className="build-featured-project" type="button" onClick={() => open(projects[0])} aria-label={`Preview ${projects[0].title}`}><span className="build-featured-media"><Image src={projects[0].image} alt={projects[0].title} fill sizes="(max-width:620px) 92vw, 45vw" /></span><span className="build-featured-caption">{projects[0].title}<span>View project ↗</span></span></button>
        </div>
        <div className="build-technology"><h3>{service.technologies.length ? 'Technologies & tools' : 'Platform & technology'}</h3>{service.technologies.length ? <ul>{service.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul> : <p>The technology stack is selected to suit your app’s platforms, features and integration needs.</p>}</div>
        <div className="build-process"><h3>How we work</h3><ol>{service.process.map(([title, text], step) => <li key={title}><span>0{step + 1}</span><h4>{title}</h4><p>{text}</p></li>)}</ol></div>
        <div className="build-related"><h3>{service.title} projects</h3><div className="work-gallery">{projects.map(item => <article className="work-item" key={item.id}><button type="button" className="work-item-preview" onClick={() => open(item)} aria-label={`Preview ${item.title}`}><Image src={item.image} alt={item.title} fill sizes="(max-width:620px) 92vw, (max-width:1024px) 46vw, 31vw" loading="lazy" /></button><div className="work-item-info"><h4>{item.title}</h4><p>{service.title}</p></div></article>)}</div></div>
      </section>
    })}</div>
    <div className="build-contact"><h2>Let’s build your next step.</h2><Link className="text-link" href="/contact">Discuss your project ↗</Link><Link href="/branding">Explore branding & creative services ↗</Link></div>
    <dialog className="work-preview-dialog" ref={dialog} aria-label="Project preview" onClose={() => setPreview(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}><button className="work-preview-close" type="button" aria-label="Close project preview" onClick={() => dialog.current?.close()}><X size={22} /></button>{preview && <img className="work-preview-image" src={preview.image} alt={preview.title} decoding="async" />}</dialog>
  </div>
}
