'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Plus, Minus, X, Play, Pause } from 'lucide-react'
import { mediaUrl } from '@/lib/media'
import './about-showcase.css'

const services = [
  { title: <>Brand identity<br />&amp; strategy</>, description: 'Brand strategy, logo design and visual identity for businesses ready to build recognition.', items: ['Brand Strategy & Positioning', 'Brand Naming', 'Logo Design', 'Visual Identity Systems', 'Typography & Color Systems', 'Brand Guidelines', 'Rebranding'] },
  { title: <>Graphic &amp;<br />packaging design</>, description: 'Transform products and ideas into memorable visual experiences.', items: ['Packaging Design', 'Print Design', 'Brochures & Catalogues', 'Editorial Design', 'Business Stationery', 'Marketing Collateral', 'Presentation Design'] },
  { title: <>Photography &amp;<br />videography</>, description: 'Architectural photography, promotional videography and brand films by our Coimbatore creative team.', items: ['Brand Photography', 'Architectural Photography', 'Commercial Films', 'Brand Films', 'Promotional Videos', 'Reels & Short-form Content'] },
  { title: <>Content &amp; creative<br />production</>, description: 'Social media content, campaign visuals and short-form videos shaped around your audience.', items: ['Creative Direction', 'Campaign Concepts', 'Content Strategy', 'Scriptwriting', 'Art Direction', 'Social Media Content'] },
  { title: <>Digital<br />branding</>, description: 'Shape a consistent brand presence across every digital touchpoint.', items: ['Website Design', 'Digital Brand Guidelines', 'Social Media Identity', 'UI & UX Design', 'E-commerce Creative', 'Digital Campaign Assets'] },
]

function Topline({ left, right }: { left: string; right: string }) {
  return <div className="about-topline"><span>{left}</span><span>{right}</span></div>
}

function Heading({ children, note }: { children: React.ReactNode; note?: React.ReactNode }) {
  return <div className="about-heading"><h2>{children}</h2>{note && <p>{note}</p>}</div>
}

function SamplePhoto({ image, alt, className = '', onClick }: { image: string; alt: string; className?: string; onClick?: () => void }) {
  const src = mediaUrl(image.startsWith('/') ? image : `/about-reference/${image}.jpg`)
  const picture = <Image src={src} alt={alt} fill sizes="(max-width:620px) 88vw, 48vw" />
  return onClick ? <button type="button" className={`about-sample ${className}`} onClick={onClick} aria-label={`Preview ${alt.toLowerCase()}`}>{picture}</button> : <div className={`about-sample ${className}`}>{picture}</div>
}

function ShowcaseVideo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const cleanPath = src.replace(/^\/+/, '')
  const poster = mediaUrl(`/media-previews/${cleanPath.replace(/\.mp4$/i, '.jpg')}`)
  const videoSrc = mediaUrl(src)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const thumbnailRef = useRef<HTMLVideoElement>(null)
  const filmRef = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ratio, setRatio] = useState(16 / 9)

  useEffect(() => {
    const el = triggerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      setLoaded(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setLoaded(true)
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const thumb = thumbnailRef.current
    if (!thumb || !loaded) return
    if (inView && !dialogOpen) {
      thumb.muted = true
      thumb.volume = 0
      void thumb.play().catch(() => {})
    } else {
      thumb.pause()
    }
  }, [inView, loaded, dialogOpen])

  function keepSilent(event: React.SyntheticEvent<HTMLVideoElement>) {
    event.currentTarget.muted = true
    event.currentTarget.volume = 0
  }

  function openFilm() {
    thumbnailRef.current?.pause()
    setDialogOpen(true)
    dialogRef.current?.showModal()
  }

  function closeFilm() { dialogRef.current?.close() }
  function toggleFilm() {
    const film = filmRef.current
    if (!film) return
    if (film.paused) void film.play().catch(() => setPlaying(false))
    else film.pause()
  }

  return <>
    <button ref={triggerRef} type="button" className={`about-sample about-video ${className}`} onClick={openFilm} aria-label={`Open ${label} in a larger player`}>
      <video ref={thumbnailRef} src={loaded ? videoSrc : undefined} poster={poster} muted loop playsInline preload={loaded ? 'metadata' : 'none'} onVolumeChange={keepSilent} onLoadedMetadata={event => { keepSilent(event); if (event.currentTarget.videoWidth && event.currentTarget.videoHeight) setRatio(event.currentTarget.videoWidth / event.currentTarget.videoHeight) }} aria-hidden="true" />
      <span className="about-video-control"><Play size={25} fill="currentColor" /></span>
    </button>
    <dialog ref={dialogRef} className="about-film-dialog" aria-label={label} onClick={event => { if (event.target === event.currentTarget) closeFilm() }} onClose={() => { filmRef.current?.pause(); setPlaying(false); setDialogOpen(false) }}>
      {dialogOpen && <>
        <button type="button" className="about-film-close" aria-label="Close video" onClick={closeFilm}><X size={24} /></button>
        <div className="about-film-frame" style={{ aspectRatio: ratio, width: `min(90vw, ${82 * ratio}dvh, 1200px)` }}>
          <video ref={filmRef} src={videoSrc} poster={poster} muted autoPlay playsInline preload="metadata" onVolumeChange={keepSilent} onLoadedMetadata={event => { keepSilent(event); if (event.currentTarget.videoWidth && event.currentTarget.videoHeight) setRatio(event.currentTarget.videoWidth / event.currentTarget.videoHeight) }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
          <button type="button" className="about-film-toggle" onClick={toggleFilm} aria-label={playing ? `Pause ${label}` : `Play ${label}`}><span className="about-video-control">{playing ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}</span></button>
        </div>
      </>}
    </dialog>
  </>
}

export default function AboutShowcase() {
  const [activeService, setActiveService] = useState<number | null>(0)
  const [preview, setPreview] = useState('')
  const previewRef = useRef<HTMLDialogElement>(null)
  function openPreview(title: string) { setPreview(title); previewRef.current?.showModal() }
  return <div className="about-studio">
    <section className="about-brand-hero">
      <Topline left="HYNOX / BRANDING & CREATIVE" right="COIMBATORE, INDIA" />
      <h1>Make your brand<br />impossible to <em>ignore.</em></h1>
      <div className="about-hero-bottom"><p>A branding company in Coimbatore creating brand identities,<br />social media content, photography and videography.</p><div><Link href="/contact" className="about-solid-link">Start a project <ArrowUpRight size={16} /></Link><a href="#about-capabilities">Explore our services <ArrowDown size={16} /></a></div></div>
      <div className="about-brand-image"><Image src={mediaUrl('/about-reference/brand-flatlay.jpg')} alt="Black and green brand stationery, a bottle and a lemon on a sunlit stone surface" width={2140} height={1040} sizes="90vw" priority /></div>
      <a className="about-scroll" href="#about-perspective">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
    </section>

    <section className="about-block about-perspective" id="about-perspective">
      <Topline left="01 / A POINT OF VIEW" right="BUILT WITH INTENTION" />
      <div className="about-perspective-grid"><h2>Great brands are<br />built with <em>intention.</em></h2><div><span className="about-star" aria-hidden="true">✳</span><p>Our branding and creative team connects brand strategy, visual identity and content production to help customers recognise and understand your business.</p><small>INDEPENDENT THINKING. COIMBATORE ROOTS.</small></div></div>
      <div className="about-rule-line"><span>GOOD DESIGN DOESN’T SHOUT.</span><span>IT STAYS WITH YOU.</span></div>
    </section>

    <section className="about-block about-capabilities" id="about-capabilities">
      <Topline left="02 / WHAT WE DO" right="STRATEGY MEETS CRAFT" />
      <Heading note={<>One connected creative partner, from the first<br />spark to the finished experience.</>}>Every detail.<br /><em>Considered.</em></Heading>
      <div className="about-service-list">{services.map((service, i) => <article className="about-service" key={i}>
        <button className="about-service-toggle" type="button" aria-expanded={activeService === i} aria-controls={`about-service-${i}`} onClick={() => setActiveService(activeService === i ? null : i)}><span className="about-service-number">0{i + 1}</span><h3>{service.title}</h3><p>{service.description}</p>{activeService === i ? <Minus size={17} /> : <Plus size={17} />}</button>
        {activeService === i && <div className="about-service-panel" id={`about-service-${i}`}><span>IN OUR TOOLKIT</span><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul><Link href="/contact">Let’s talk about it <ArrowUpRight size={13} /></Link></div>}
      </article>)}</div>
    </section>

    <section className="about-block about-directions">
      <Topline left="03 / SELECTED DIRECTIONS" right="BRANDING & CREATIVE SERVICES" />
      <Heading note={<>Brand identities, social content and visual stories.<br />Creative directions shaped around<br />your business.</>}>Visuals that speak<br />before <em>words.</em></Heading>
      <div className="about-concepts">
        <article><button type="button" className="about-concept about-concept-form" onClick={() => openPreview('Brands with clarity')} aria-label="Explore Brands with clarity"><small>H / 01</small><span>BRANDS<br /><em>WITH</em><br />CLARITY</span><small>IDENTITY WITH PURPOSE<br />LOGO / COLOUR / TYPOGRAPHY</small></button><div className="about-concept-caption"><h3>Brands with clarity</h3><span>01</span><p>Brand identity & strategy</p></div></article>
        <div className="about-concept-stack"><article><button type="button" className="about-concept about-concept-objects" onClick={() => openPreview('Content that connects')} aria-label="Explore Content that connects"><span className="about-object-book">CONTENT<br />THAT CONNECTS<small>01</small></span><ArrowUpRight className="about-concept-arrow" size={16} /></button><div className="about-concept-caption"><h3>Content that connects</h3><span>02</span><p>Social media & creative content</p></div></article><article><button type="button" className="about-concept about-concept-ritual" onClick={() => openPreview('Spaces in focus')} aria-label="Explore Spaces in focus"><small>SPACES<br />IN FOCUS</small><span>H</span><ArrowUpRight className="about-concept-arrow" size={16} /></button><div className="about-concept-caption"><h3>Spaces in focus</h3><span>03</span><p>Architectural photography & films</p></div></article></div>
      </div>
      <p className="about-note"><span aria-hidden="true">✳</span> From a distinctive brand identity to engaging content and architectural visuals, each direction starts with your business.</p>
    </section>

    <section className="about-block about-visual-stories">
      <Topline left="04 / VISUAL STORIES" right="PHOTOGRAPHY & MOTION" />
      <Heading note={<>Photography, moving images, and the<br />moments in between.</>}>Visual stories.<br /><em>Creative work.</em></Heading>
      <div className="about-story-grid">
        <div className="about-story-wide"><SamplePhoto image="/img1.jpg" alt="Illuminated residence and landscaped garden at night" /><ShowcaseVideo src="/promotional-video1.mp4" label="Promotional video one" /></div>
        <ShowcaseVideo src="/product-photography.mp4" label="Product photography" className="about-story-tall" />
        <SamplePhoto image="/img3.jpg" alt="Modern glass-fronted commercial building" className="about-story-tall about-story-rotated" />
        <div className="about-story-wide"><SamplePhoto image="/img4.jpg" alt="Traditional courtyard with stone pillars and timber ceiling" /><ShowcaseVideo src="/promotional-video2.mp4" label="Promotional video two" /></div>
        <ShowcaseVideo src="/reel.mp4" label="Brand reel" className="about-story-tall" />
        <SamplePhoto image="/img5.jpg" alt="Illuminated commercial building at night" className="about-story-tall" />
      </div>
      <p className="about-note">Architectural photography, promotional films, and creative reels by HYNOX.</p>
    </section>

    <section className="about-block about-client-work">
      <Topline left="05 / SELECTED CLIENT WORK" right="FEATURED PROJECT" />
      <Heading note={<span className="about-client-name">Team 3 Associates<em>Temple City</em></span>}>Selected<br /><em>client work.</em></Heading>
      <div className="about-client-grid"><div><SamplePhoto image="/media-previews/temple-city.jpg" alt="Temple City project film still" className="about-client-architecture" /></div><div><ShowcaseVideo src="/temple-city.mp4" label="Temple City project film for Team 3 Associates" className="about-client-production" /><p className="about-client-services">BRANDING · PHOTOGRAPHY · VIDEOGRAPHY · CREATIVE PRODUCTION</p><p>Temple City — a project film for Team 3 Associates.</p></div></div>
    </section>

    <section className="about-block about-partners">
      <Topline left="06 / OUR CREATIVE PARTNERS" right="CLIENT NAMES · TYPE ONLY" />
      <Heading>Good people.<br /><em>Good work.</em></Heading>
      <div className="about-partner-names"><span>Team 3 Associates</span><span>JP Aluminium Interior</span><span>Sun Holidays</span></div>
      <p className="about-note">Branding, website development and visual content for businesses across interiors, manufacturing and travel.</p>
    </section>

    <section className="about-block about-process">
      <Topline left="07 / HOW WE GET THERE" right="FROM FIRST THOUGHT TO FINISH" />
      <Heading note={<>A clear process makes room for the<br />unexpected.</>}>From idea<br />to <em>identity.</em></Heading>
      <div className="about-process-grid">{[['Discover', 'Understand your business, audience, and vision.'], ['Define', 'Establish strategy, positioning, and creative direction.'], ['Design', 'Create your visual identity and creative assets.'], ['Deliver', 'Build a consistent brand experience across every touchpoint.']].map(([title, text], i) => <article key={title}><span>0{i + 1}</span><div className="about-process-track" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="about-block about-industries">
      <Topline left="08 / WHO WE WORK WITH" right="GOOD COMPANY, GREAT AMBITION" />
      <div className="about-industry-grid"><h2>Built for<br />businesses with<br /><em>ambition.</em></h2><ol>{['Fashion & Lifestyle', 'Retail & E-commerce', 'Food & Hospitality', 'Travel & Tourism', 'Healthcare', 'Real Estate', 'Technology & Startups', 'Education'].map((industry, i) => <li key={industry}><span>0{i + 1}</span>{industry}</li>)}</ol></div>
    </section>

    <dialog ref={previewRef} className="about-concept-dialog" aria-labelledby="about-preview-title" onClick={event => { if (event.target === event.currentTarget) previewRef.current?.close() }}><button type="button" aria-label="Close creative preview" onClick={() => previewRef.current?.close()}><X size={22} /></button><small>HYNOX / CREATIVE DIRECTION</small><h2 id="about-preview-title">{preview}</h2><p>Explore brand identity, social media content, architectural photography and films with HYNOX. Let’s shape the right creative direction for your business.</p><Link href="/contact">Start a conversation <ArrowUpRight size={16} /></Link></dialog>
  </div>
}
