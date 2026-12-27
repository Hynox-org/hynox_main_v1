'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, X } from 'lucide-react'
import { workItems, technologyCategories, creativeCategories, type WorkItem } from '@/lib/work-items'
import './work-showcase.css'

export default function WorkShowcase() {
  const [group, setGroup] = useState('All Work')
  const [technologyFilter, setTechnologyFilter] = useState('All')
  const [creativeFilter, setCreativeFilter] = useState('All')
  const [selected, setSelected] = useState<WorkItem | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const playerRef = useRef<HTMLVideoElement>(null)
  function openPreview(item: WorkItem) { setSelected(item); dialogRef.current?.showModal() }
  function changeGroup(next: string) { setGroup(next); setTechnologyFilter('All'); setCreativeFilter('All') }

  function gallery(title: string, intro: string, categories: string[], active: string, setActive: (value: string) => void) {
    const items = workItems.filter(item => item.group === title && (active === 'All' || item.categories.includes(active)))
    const id = title === 'Technology' ? 'technology' : 'creative'
    return <section className="work-category-section" aria-labelledby={`${id}-heading`}>
      <div className="work-section-heading"><div><span className="eyebrow">{title === 'Technology' ? 'BUILD / DEVELOPMENT' : 'GROW / CREATIVE'}</span><h2 id={`${id}-heading`}>{title}</h2></div><p>{intro}</p></div>
      <div className="work-category-filters" aria-label={`${title} categories`}>{['All', ...categories].map(category => <button type="button" key={category} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}</div>
      <p className="work-results" role="status">{items.length} {items.length === 1 ? 'project' : 'projects'}{active !== 'All' ? ` · ${active}` : ''}</p>
      <div className="work-gallery">{items.map(item => <article className={`work-item work-item-${item.kind}`} key={item.id}>
        <button type="button" className="work-item-preview" onClick={() => openPreview(item)} aria-label={`Preview ${item.title}`}><Image src={item.image} alt={item.title} fill sizes="(max-width:620px) 92vw, (max-width:1024px) 46vw, 31vw" loading="lazy" />{item.kind === 'video' && <span className="work-item-play"><Play size={22} fill="currentColor" aria-hidden="true" /></span>}</button>
        {active !== 'Videography' && <div className="work-item-info"><h3><button type="button" onClick={() => openPreview(item)}>{item.title}</button></h3><p>{item.categories.join(' · ')}</p>{item.caseSlug && <Link href={`/case-studies/${item.caseSlug}`}>Read case study</Link>}</div>}
      </article>)}</div>
      {items.length === 0 && <div className="work-empty"><h3>{active}</h3><p>Work samples will be added here soon.</p><Link href="/contact">Discuss a photography project</Link></div>}
    </section>
  }

  return <div className="work-portfolio">
    <header className="work-page-heading"><span className="eyebrow">OUR WORK</span><h1>Technology built.<br /><em>Brands brought to life.</em></h1><p>Explore HYNOX website, app, Shopify and software projects alongside branding, architectural photography, videography and social media work.</p></header>
    <div className="work-group-filters" aria-label="Work disciplines">{['All Work', 'Technology', 'Branding & Creative'].map(item => <button type="button" key={item} onClick={() => changeGroup(item)} aria-pressed={group === item}>{item}</button>)}</div>
    {(group === 'All Work' || group === 'Technology') && gallery('Technology', 'Websites, stores, apps and the software behind businesses.', technologyCategories, technologyFilter, setTechnologyFilter)}
    {(group === 'All Work' || group === 'Branding & Creative') && gallery('Branding & Creative', 'Identity, photography, films and campaigns that bring brands into focus.', creativeCategories, creativeFilter, setCreativeFilter)}
    <dialog className="work-preview-dialog" ref={dialogRef} aria-label="Work preview" onClose={() => { playerRef.current?.pause(); setSelected(null) }} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close() }}>
      <button className="work-preview-close" type="button" aria-label="Close work preview" onClick={() => dialogRef.current?.close()}><X size={22} /></button>
      {selected && <>{selected.kind === 'video' ? <video key={selected.id} ref={playerRef} src={selected.src} poster={selected.image} controls autoPlay playsInline preload="metadata" aria-label={selected.title} /> : <img className="work-preview-image" src={selected.image} alt={selected.title} />}</>}
    </dialog>
  </div>
}
