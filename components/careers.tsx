import './careers.css'

import Link from 'next/link'
import { roles } from '@/lib/careers'

export default function Careers() {
  return <section className="careers" aria-labelledby="open-roles">
    <div className="careers-heading">
      <div><span className="eyebrow">FIND YOUR NEXT CHAPTER</span><h2 id="open-roles">Open opportunities<span className="wordmark-dot">.</span></h2></div>
    </div>
    <div className="careers-grid">{roles.map(role => <article className="career-card" key={role.title}>
      <span className="career-type">{role.fullTime ? 'Full-time' : 'Internship'}</span>
      <h3>{role.title}</h3>
      <p>{role.focus}</p>
      <dl>
        <div><dt>Location</dt><dd>{role.location}</dd></div>
        <div><dt>Duration</dt><dd>{role.fullTime ? 'Full-time' : '6 months'}</dd></div>
        <div><dt>{role.fullTime ? 'Salary' : 'Stipend'}</dt><dd>{role.compensation}</dd></div>
      </dl>
      <Link className="career-apply" href={`/careers/${role.slug}`} aria-label={`View details for ${role.title}`}>View Details</Link>
    </article>)}</div>
    <div className="careers-note"><p>Choose a role to read the full details, then apply with your resume.</p></div>
  </section>
}
