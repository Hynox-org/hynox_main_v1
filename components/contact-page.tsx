'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT_SERVICES, COUNTRY_DIAL_CODES, redirectToWhatsApp } from '@/lib/contact-options'
import './contact-page.css'

const address = '3rd Floor, Sri Govindaraj Tower, 38/4, Father Randy St, R.S. Puram, Coimbatore, Tamil Nadu 641002'

export default function ContactPage() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState('')
  const statusRef = useRef<HTMLDivElement>(null)

  function formatWhatsAppEnquiry(payload: {
    name: string
    email: string
    country: string
    phone: string
    service: string
    message: string
  }): string {
    return `Hi HYNOX,\n\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.country} ${payload.phone}\nService: ${payload.service || 'Not specified'}\n\n${payload.message}`
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      country: String(data.get('country') ?? '+91'),
      phone: String(data.get('phone') ?? '').trim(),
      service: String(data.get('service') ?? ''),
      message: String(data.get('message') ?? '').trim(),
    }

    setPending(true)
    setError('')
    setSuccess(false)
    setWhatsappFallbackUrl('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = (await response.json().catch(() => ({}))) as { error?: string; success?: boolean }
      if (!response.ok) {
        if (response.status >= 500) {
          setWhatsappFallbackUrl(redirectToWhatsApp(formatWhatsAppEnquiry(payload)))
          return
        }
        throw new Error(result.error || 'Unable to send your message. Please try again.')
      }
      setSuccess(true)
      form.reset()
    } catch (err) {
      if (err instanceof Error && !/Failed to fetch|NetworkError|Load failed/i.test(err.message)) {
        setError(err.message)
      } else {
        setWhatsappFallbackUrl(redirectToWhatsApp(formatWhatsAppEnquiry(payload)))
      }
    } finally {
      setPending(false)
      requestAnimationFrame(() => statusRef.current?.focus())
    }
  }

  return <section className="contact-page" aria-label="Contact HYNOX">
    <div className="contact-page-grid">
      <div className="contact-information">
        <iframe className="contact-map" title="HYNOX office at Sri Govindaraj Tower, R.S. Puram, Coimbatore" src="https://maps.google.com/maps?q=Sri%20Govindaraj%20Tower%2C%20R.S.%20Puram%2C%20Coimbatore&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className="contact-info-cards">
          <a className="contact-info-card" href="tel:+918870524355"><span className="contact-icon"><Phone size={22} /></span><div><span className="contact-info-label">Phone</span><strong>+91 88705 24355</strong></div></a>
          <a className="contact-info-card" href="mailto:thehynoxofficial@gmail.com"><span className="contact-icon"><Mail size={22} /></span><div><span className="contact-info-label">Email</span><strong>thehynoxofficial@gmail.com</strong></div></a>
          <a className="contact-info-card" href="https://www.google.com/maps/search/?api=1&query=Sri+Govindaraj+Tower+RS+Puram+Coimbatore" target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={22} /></span><div><span className="contact-info-label">Location</span><address>{address}</address></div></a>
        </div>
      </div>
      <div className="contact-form-panel">
        <h1>Talk to HYNOX</h1>
        <p>Talk to our Coimbatore team about website development, software, branding, photography or videography.</p>
        <div
          ref={statusRef}
          tabIndex={-1}
          role={error ? 'alert' : 'status'}
          className={error ? 'contact-form-error' : 'contact-form-status'}
        >
          {error ||
            (whatsappFallbackUrl ? (
              <>
                Email delivery is temporarily unavailable, so we redirected your enquiry to WhatsApp.{' '}
                <a href={whatsappFallbackUrl} target="_blank" rel="noreferrer">
                  Open WhatsApp
                </a>
                .
              </>
            ) : success ? (
              'Message sent. Our team will get back to you shortly.'
            ) : (
              ''
            ))}
        </div>
        <form className="contact-enquiry-form" onSubmit={sendMessage}>
          <label htmlFor="contact-name">Full Name <span>*</span></label>
          <input id="contact-name" name="name" autoComplete="name" placeholder="Enter your name" required maxLength={100} pattern=".*\S.*" />
          <label htmlFor="contact-email">Email <span>*</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required maxLength={254} />
          <label htmlFor="contact-phone">Phone Number <span>*</span></label>
          <div className="contact-phone-fields">
            <div className="contact-select">
              <select name="country" aria-label="Country calling code" defaultValue="+91">
                {COUNTRY_DIAL_CODES.map(item => (
                  <option key={item.code} value={item.code}>{item.shortLabel}</option>
                ))}
              </select>
              <ChevronDown size={14} aria-hidden="true" />
            </div>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Enter your phone number" required pattern="[0-9 ()+\-]{7,20}" maxLength={20} />
          </div>
          <label htmlFor="contact-service">Service of Interest <span>*</span></label>
          <div className="contact-select">
            <select id="contact-service" name="service" defaultValue="" required>
              <option value="">Select a service</option>
              {CONTACT_SERVICES.map(service => <option key={service} value={service}>{service}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          <label htmlFor="contact-message">Message <span>*</span></label>
          <textarea id="contact-message" name="message" placeholder="Tell us about your project..." rows={5} required maxLength={3000} />
          <button type="submit" disabled={pending}>{pending ? 'Sending message…' : 'Send Message'}</button>
          <p className="contact-send-note">
            Prefer WhatsApp?{' '}
            <a href="https://wa.me/918870524355?text=Hi%20HYNOX%2C%20I%27d%20like%20to%20start%20a%20project." target="_blank" rel="noreferrer">
              Chat with us directly
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  </section>
}
