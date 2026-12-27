'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import './blog-page.css'

import { posts, topics, dateLabel, readingMinutes } from '@/lib/blog-posts'
const articleUrl = (slug: string) => `/blog/${slug}`

export default function BlogPage() {
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const filtered = posts.filter(post => (topic === 'All' || post.category === topic) && `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query.trim().toLowerCase()))
  const pages = Math.ceil(filtered.length / 6)
  function chooseTopic(next: string) { setTopic(next); setPage(1) }

  return <section className="blog-page" aria-label="HYNOX articles">
    <div className="blog-topics"><h2>Browse by topic</h2><div aria-label="Filter articles by topic">{['All', ...topics].map(item => <button type="button" key={item} aria-pressed={topic === item} onClick={() => chooseTopic(item)}>{item}</button>)}</div></div>
    <div className="blog-layout">
      <div>
        <p className="blog-results" role="status">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}{topic !== 'All' ? ` in ${topic}` : ''}</p>
        <div className="blog-grid">{filtered.slice((page - 1) * 6, page * 6).map(post => <article className="blog-card" key={post.slug}>
          <Link className="blog-card-image" href={articleUrl(post.slug)} aria-label={`Read ${post.title}`}><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></Link>
          <Link className="blog-card-topic" href={articleUrl(post.slug)}>{post.category}</Link>
          <div className="blog-meta"><time dateTime={post.date}>{dateLabel(post.date)}</time><span>{readingMinutes(post.slug)} min read</span></div>
          <h3><Link href={articleUrl(post.slug)}>{post.title}</Link></h3>
          <p>{post.excerpt}</p>
          <Link className="blog-read" href={articleUrl(post.slug)} aria-label={`Read ${post.title}`}>Read article</Link>
        </article>)}</div>
        {filtered.length === 0 && <div className="blog-empty"><h3>No articles found.</h3><p>Try a different search or topic.</p><button type="button" onClick={() => { setQuery(''); chooseTopic('All') }}>Clear filters</button></div>}
        {pages > 1 && <nav className="blog-pagination" aria-label="Article pages">{Array.from({ length: pages }, (_, index) => <button type="button" key={index} aria-current={page === index + 1 ? 'page' : undefined} aria-label={`Page ${index + 1}`} onClick={() => setPage(index + 1)}>{index + 1}</button>)}</nav>}
      </div>
      <aside className="blog-sidebar">
        <label className="blog-search"><span className="sr-only">Search articles</span><Search size={18} aria-hidden="true" /><input type="search" placeholder="Search articles…" value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} /></label>
        <section><h2>Categories</h2><div className="blog-categories">{topics.map(item => <button type="button" key={item} aria-pressed={topic === item} onClick={() => chooseTopic(item)}><span>{item}</span><span>{posts.filter(post => post.category === item).length}</span></button>)}</div></section>
        <section><h2>Popular reads</h2><div className="blog-popular">{[posts[0], posts[3], posts[4], posts[7]].map(post => <Link key={post.slug} href={articleUrl(post.slug)}><h3>{post.title}</h3><time dateTime={post.date}>{dateLabel(post.date)}</time></Link>)}</div></section>
        <section className="blog-project"><span className="eyebrow">HAVE A PROJECT?</span><h2>Put your next<br />idea in motion.</h2><p>Talk to our team about technology, branding or digital growth.</p><Link href="/contact">Let&apos;s talk</Link></section>
      </aside>
    </div>
  </section>
}
