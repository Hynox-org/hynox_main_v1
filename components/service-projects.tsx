'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, X } from 'lucide-react'
import { services, type Service } from '@/lib/services'
import { workItems, type WorkItem } from '@/lib/work-items'
import './work-showcase.css'

export default function ServiceProjects({ service }: { service: Service }) {
  const [selected, setSelected] = useState<WorkItem | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const items = workItems.filter(item => item.categories.some(category => (service.categories as readonly string[]).includes(category)))
  function preview(item: WorkItem) { setSelected(item); dialog.current?.showModal() }
  return <div className="work-portfolio">
    <header className="work-page-heading"><span className="eyebrow">OUR SERVICES</span><h1>{service.title}</h1><p>{service.intro}</p></header>
    <nav className="service-project-nav" aria-label="Explore services">{services.filter(item => ['web-development', 'app-development', 'software-development', 'shopify-development'].includes(item.slug)).map(item => <Link key={item.slug} href={`/services/${item.slug}`} aria-current={service.slug === item.slug ? 'page' : undefined}>{item.title}</Link>)}</nav>
    <section className="service-projects" aria-labelledby="service-projects-heading"><h2 id="service-projects-heading">Our {service.title.toLowerCase()} work.</h2><div className="work-gallery">{items.map(item => <article className={`work-item work-item-${item.kind}`} key={item.id}>
      <button type="button" className="work-item-preview" onClick={() => preview(item)} aria-label={`Preview ${item.title}`}><Image src={item.image} alt={item.title} fill sizes="(max-width:620px) 92vw, (max-width:1024px) 46vw, 31vw" loading="lazy" />{item.kind === 'video' && <span className="work-item-play"><Play size={22} fill="currentColor" aria-hidden="true" /></span>}</button>
      <div className="work-item-info"><h3><button type="button" onClick={() => preview(item)}>{item.title}</button></h3><p>{item.categories.join(' · ')}</p></div>
    </article>)}</div></section>
    <div className="service-project-cta"><p>Have a project in mind?</p><Link className="text-link" href="/contact">Discuss your project</Link></div>
    <dialog className="work-preview-dialog" ref={dialog} aria-label="Project preview" onClose={() => { video.current?.pause(); setSelected(null) }} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <button className="work-preview-close" type="button" aria-label="Close project preview" onClick={() => dialog.current?.close()}><X size={22} /></button>
      {selected && (selected.kind === 'video' ? <video key={selected.id} ref={video} src={selected.src} poster={selected.image} controls autoPlay playsInline aria-label={selected.title} /> : <img className="work-preview-image" src={selected.image} alt={selected.title} />)}
    </dialog>
  </div>
}
