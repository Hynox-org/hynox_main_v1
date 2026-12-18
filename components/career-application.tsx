'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { roles } from '@/lib/careers'
import './careers.css'

export default function CareerApplication({ initialRole }: { initialRole: string }) {
  const [role, setRole] = useState(initialRole)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const statusRef = useRef<HTMLDivElement>(null)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const resume = data.get('resume')
    if (!(resume instanceof File) || !resume.size) { setError('Please attach your resume.'); return }
    if (resume.size > 4 * 1024 * 1024) { setError('Your resume must be 4 MB or smaller.'); return }
    if (!/\.(pdf|doc|docx)$/i.test(resume.name)) { setError('Upload a PDF, DOC or DOCX resume.'); return }
    setPending(true); setError('')
    try {
      const response = await fetch('/api/careers/apply', { method: 'POST', body: data })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to send your application. Please try again.')
      setSuccess(true); form.reset()
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to connect. Please try again.') }
    finally { setPending(false); requestAnimationFrame(() => statusRef.current?.focus()) }
  }
  return <section className="career-application">
    <Link className="career-back" href={role ? `/careers/${role}` : '/careers'}>Back to {role ? 'role details' : 'all openings'}</Link>
    <header><span className="eyebrow">YOUR NEXT CHAPTER</span><h1>Apply to HYNOX</h1><p>Tell us about yourself and attach your resume.</p></header>
    <div ref={statusRef} tabIndex={-1} role={error ? 'alert' : 'status'} className={error ? 'application-error' : 'application-status'}>{error || (success ? 'Application sent. Thank you for your interest in HYNOX.' : '')}</div>
    {success ? <Link className="career-back" href="/careers">Browse all openings</Link> : <form className="application-form" onSubmit={submit}>
      <label className="application-wide">Role you&apos;re applying for *<select name="role" value={role} onChange={event => setRole(event.target.value)} required><option value="" disabled>Select a role</option>{roles.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select></label>
      <label>Full name *<input name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} pattern=".*\S.*" /></label>
      <label>Email *<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
      <label className="application-wide">Phone number *<div className="application-phone"><select name="country" aria-label="Country calling code" defaultValue="+91"><option value="+91">India +91</option><option value="+1">US +1</option><option value="+44">UK +44</option><option value="+971">UAE +971</option><option value="+65">SG +65</option></select><input name="phone" aria-label="Phone number" type="tel" autoComplete="tel-national" placeholder="Your phone number" required pattern="[0-9 ()+\-]{7,20}" maxLength={20} /></div></label>
      <label className="application-wide">Resume / CV *<input name="resume" type="file" accept=".pdf,.doc,.docx" required onChange={() => setError('')} /><span className="application-help">PDF, DOC or DOCX · maximum 4 MB</span></label>
      <label className="application-wide">Portfolio / LinkedIn (optional)<input name="portfolio" type="url" placeholder="https://" maxLength={1000} /></label>
      <label className="application-wide">Cover letter (optional)<textarea name="coverLetter" rows={4} placeholder="Tell us about your experience and interest in this role." maxLength={5000} /></label>
      <label className="application-consent application-wide"><input type="checkbox" name="consent" required />I agree to share these details and my resume with HYNOX for this application.</label>
      <button className="career-apply" type="submit" disabled={pending}>{pending ? 'Sending application…' : 'Submit Application'}</button>
    </form>}
  </section>
}
