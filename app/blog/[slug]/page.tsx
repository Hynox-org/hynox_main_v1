import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import SitePage from '@/components/site-page'
import ArticleShare from '@/components/article-share'
import { posts, dateLabel, readingMinutes } from '@/lib/blog-posts'
import { articleSections } from '@/lib/blog-content'
import '@/components/blog-page.css'

export function generateStaticParams() {
  return posts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find(item => item.slug === slug)
  return post ? { title: `${post.title} | HYNOX Blog`, description: post.excerpt } : { title: 'Article not found | HYNOX' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts.find(item => item.slug === slug)
  if (!post) notFound()
  const sections = articleSections[post.slug]
  const related = posts.filter(item => item.slug !== slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3)

  return <SitePage view="blog"><article className="blog-article article-reference-layout">
    <nav className="article-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{post.title}</span></nav>
    <header className="article-heading"><span className="eyebrow">{post.category}</span><h1>{post.title}</h1><div className="blog-meta"><time dateTime={post.date}>{dateLabel(post.date)}</time><span>{readingMinutes(post.slug)} min read</span><span>By HYNOX</span></div></header>
    <div className="article-reading-layout">
      <div className="article-main">
        <figure className="article-feature-image"><img src={post.image} alt={post.title} fetchPriority="high" decoding="async" /><figcaption>{post.title}</figcaption></figure>
        <aside className="article-quick-answer"><h2>Quick answer</h2><p>{sections[0].text}</p></aside>
        <p className="article-lead">{post.excerpt} This guide breaks the subject into practical decisions your team can use to plan its next step.</p>
        <section className="article-challenge"><h2>The challenge</h2><p>Choosing an approach to {post.category.toLowerCase()} can be difficult when requirements, costs and responsibilities are unclear. Start with the business task you need to improve, then evaluate the options against that task.</p></section>
        <div className="article-content">{sections.map((section, index) => <section id={`section-${index + 1}`} key={section.heading}><h2>{index + 1}. {section.heading}</h2><p>{section.text}</p></section>)}
          <section id="benefits"><h2>Our approach &amp; benefits</h2><p>We start by understanding your goals, then define a focused scope and review the result with your team.</p><ul><li>A clear brief built around your business needs.</li><li>A considered experience across mobile and desktop.</li><li>Practical milestones and a plan for ongoing improvements.</li></ul></section>
          <section id="mistakes"><h2>Common mistakes to avoid</h2><ul><li>Choosing a platform before defining the requirements.</li><li>Leaving content, testing and maintenance until the end.</li><li>Adding features without a clear task or owner.</li></ul></section>
          <aside className="article-contact"><h2>Need a plan for your project?</h2><p>Talk to HYNOX in Coimbatore about web development, Shopify or custom software, with a project scope shaped around your business.</p><Link href="/contact">Get in touch</Link></aside>
          <section className="article-faqs" id="faqs"><h2>Frequently asked questions</h2>
            <details><summary>Where should we begin?</summary><p>Start with the decisions in “{sections[0].heading}”. Record your current process, audience and intended outcome before defining features.</p></details>
            <details><summary>How do we decide what to include first?</summary><p>Prioritise the tasks your customers or team need most. Agree on a focused first release, then use feedback to plan later improvements.</p></details>
            <details><summary>Can HYNOX help with planning and implementation?</summary><p>Yes. Contact our team with your requirements, existing systems and any examples. We can discuss the scope, responsibilities and next steps.</p></details>
          </section>
        </div>
      </div>
      <aside className="article-sidebar" aria-label="Article resources">
        <nav className="article-toc" aria-label="Table of contents"><h2>Table of contents</h2><ol>{sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading}</a></li>)}<li><a href="#benefits">Our approach &amp; benefits</a></li><li><a href="#mistakes">Common mistakes</a></li><li><a href="#faqs">FAQs</a></li></ol></nav>
        <section className="article-side-project"><h2>Let&apos;s build your next idea.</h2><p>Technology and creative thinking, shaped around your business.</p><Link href="/contact">Start a project</Link><img src={post.image} alt={post.title} loading="lazy" decoding="async" /></section>
        <ArticleShare />
        <section className="article-side-related"><h2>Related articles</h2>{related.map(item => <Link href={`/blog/${item.slug}`} key={item.slug}><img src={item.image} alt="" loading="lazy" decoding="async" /><div><h3>{item.title}</h3><time dateTime={item.date}>{dateLabel(item.date)}</time></div></Link>)}</section>
      </aside>
    </div>
    <section className="article-bottom-cta"><div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>Ready to move your business forward?</h2><p>Let&apos;s talk about your project and the right next step.</p></div><Link href="/contact">Talk to our team</Link></section>
  </article></SitePage>
}
