'use client'

import type { FormEvent } from 'react'
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react'
import './contact-page.css'

const address = '3rd Floor, Sri Govindaraj Tower, 38/4, Father Randy St, R.S. Puram, Coimbatore, Tamil Nadu 641002'

export default function ContactPage() {
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = `Hi HYNOX,\n\nName: ${String(data.get('name')).trim()}\nEmail: ${String(data.get('email')).trim()}\nPhone: ${data.get('country')} ${String(data.get('phone')).trim()}\nService: ${data.get('service') || 'Not specified'}\n\n${String(data.get('message')).trim()}`
    window.open(`https://wa.me/918870524355?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return <section className="contact-page" aria-label="Contact HYNOX">
    <div className="contact-page-grid">
      <div className="contact-information">
        <iframe className="contact-map" title="HYNOX office at Sri Govindaraj Tower, R.S. Puram, Coimbatore" src="https://maps.google.com/maps?q=Sri%20Govindaraj%20Tower%2C%20R.S.%20Puram%2C%20Coimbatore&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <div className="contact-info-cards">
          <a className="contact-info-card" href="tel:+918870524355"><span className="contact-icon"><Phone size={22} /></span><div><span className="contact-info-label">Phone</span><strong>+91 8870524355</strong></div></a>
          <a className="contact-info-card" href="mailto:thehynoxofficial@gmail.com"><span className="contact-icon"><Mail size={22} /></span><div><span className="contact-info-label">Email</span><strong>thehynoxofficial@gmail.com</strong></div></a>
          <a className="contact-info-card" href="https://www.google.com/maps/search/?api=1&query=Sri+Govindaraj+Tower+RS+Puram+Coimbatore" target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={22} /></span><div><span className="contact-info-label">Location</span><address>{address}</address></div></a>
        </div>
      </div>
      <div className="contact-form-panel">
        <h1>Talk to HYNOX</h1>
        <p>Talk to our Coimbatore team about website development, software, branding, photography or videography.</p>
        <form className="contact-enquiry-form" onSubmit={sendMessage}>
          <label htmlFor="contact-name">Full Name <span>*</span></label>
          <input id="contact-name" name="name" autoComplete="name" placeholder="Enter your name" required maxLength={100} pattern=".*\S.*" />
          <label htmlFor="contact-email">Email <span>*</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Enter your email" required maxLength={254} />
          <label htmlFor="contact-phone">Phone Number <span>*</span></label>
          <div className="contact-phone-fields"><div className="contact-select"><select name="country" aria-label="Country calling code" defaultValue="+91"><option value="+91">IN +91</option><option value="+1">US +1</option><option value="+44">UK +44</option><option value="+971">AE +971</option><option value="+65">SG +65</option></select><ChevronDown size={14} aria-hidden="true" /></div><input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Enter your phone number" required pattern="[0-9 ()+\-]{7,20}" maxLength={20} /></div>
          <label htmlFor="contact-service">Service of Interest <span>*</span></label>
          <div className="contact-select"><select id="contact-service" name="service" defaultValue="" required><option value="">Select a service</option>{['Web Application', 'Mobile App', 'Shopify Store', 'ERP Software', 'Digital Marketing', 'Photography', 'Videography', 'Branding', 'Others'].map(service => <option key={service}>{service}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>
          <label htmlFor="contact-message">Message <span>*</span></label>
          <textarea id="contact-message" name="message" placeholder="Tell us about your project..." rows={5} required maxLength={3000} />
          <button type="submit">Send Message</button>
          <p className="contact-send-note">Opens WhatsApp with your enquiry ready to send.</p>
        </form>
      </div>
    </div>
  </section>
}
