'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { caseStudies, caseCategories } from '@/lib/case-studies'
import './blog-page.css'
import './case-studies.css'

export default function CaseStudiesPage() {
  const [category, setCategory] = useState('All')
  const visible = caseStudies.filter(item => category === 'All' || item.category === category)
  return <section className="case-studies-page" aria-label="Client case studies">
    <div className="case-filters" aria-label="Filter case studies">{['All', ...caseCategories].map(item => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <p className="case-count" role="status">{visible.length} {visible.length === 1 ? 'case study' : 'case studies'}</p>
    <div className="case-grid">{visible.map(item => <article className="case-card" key={item.slug}>
      <Link className="case-image" href={`/case-studies/${item.slug}`} aria-label={`Read ${item.name} case study`}><Image src={item.image} alt={`${item.name} project`} fill sizes="(max-width:620px) 92vw, 46vw" loading="lazy" /></Link>
      <div className="case-card-body"><span className="case-category">{item.category}</span><h2><Link href={`/case-studies/${item.slug}`}>{item.name}</Link></h2><h3>{item.title}</h3><p>{item.summary}</p><div className="case-highlight">{item.metrics[0][0]} · {item.metrics[0][1]}</div><Link className="case-read" href={`/case-studies/${item.slug}`}>Know more</Link></div>
    </article>)}</div>
    <section className="case-impact"><div><span className="eyebrow">WORK WITH PURPOSE</span><h2>Projects across businesses<br />and borders.</h2></div><p>From retail and manufacturing to interiors and travel, explore how our team connects technology with everyday business needs.</p></section>
    <section className="case-cta"><div><h2>Have a project in mind?</h2><p>Let&apos;s explore what your business needs next.</p></div><Link href="/contact">Talk to our team</Link></section>
  </section>
}
