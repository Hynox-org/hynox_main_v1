import Link from 'next/link'
import './site-footer.css'

const services = [
  ['Web Development', '/services?service=web-development'], ['App Development', '/services?service=app-development'],
  ['Software', '/services?service=software-development'], ['Branding', '/branding'],
  ['Social Media Marketing', '/branding'], ['Videography & Photography', '/branding'],
]

function SocialIcon({ brand }: { brand: 'facebook' | 'instagram' | 'linkedin' | 'whatsapp' }) {
  const paths = {
    facebook: <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1 .3-1.75 1.8-1.75H17V2.3A23 23 0 0 0 14.5 2C11.7 2 10 3.7 10 6.8v2.7H7V13h3v9z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" /></>,
    linkedin: <><circle cx="5" cy="5" r="2" /><path d="M3 9h4v12H3zm6 0h3.8v1.65C13.4 9.5 14.6 8.8 16 8.8c3.4 0 5 2.1 5 5.8V21h-4v-6.1c0-1.7-.6-2.7-2-2.7-1.5 0-2 1.1-2 2.7V21H9z" /></>,
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="m8 7 1.2-.1c.2 0 .4.2.5.5l.8 1.8c.1.3 0 .5-.2.8l-.6.7c.7 1.4 1.7 2.4 3.2 3l.8-1c.2-.2.4-.3.7-.1l1.9.9c.3.1.4.3.4.6-.1 1.5-1.2 2.3-2.5 2.1-3.5-.6-6.6-3.6-7.2-6.8C6.8 8.3 7.2 7.4 8 7Z" /></>,
  }
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">{paths[brand]}</svg>
}

const links = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Work', '/work'], ['Case Studies', '/case-studies'], ['Blog', '/blog'], ['Careers', '/careers'], ['Contact', '/contact']]

export default function SiteFooter() {
  return <footer className="site-footer" id="site-footer">
    <div className="site-footer-grid">
      <section className="footer-about"><Link className="wordmark" href="/" aria-label="HYNOX home">HYNOX<span className="wordmark-dot">.</span></Link><h2>About HYNOX</h2><p>A software development and branding company in Coimbatore, offering websites, apps, custom software, social media marketing, architectural photography and videography.</p><div className="footer-socials"><a href="https://www.facebook.com/profile.php?id=61582185053424" target="_blank" rel="noreferrer" aria-label="HYNOX on Facebook"><SocialIcon brand="facebook" /></a><a href="https://www.instagram.com/hynox.in/" target="_blank" rel="noreferrer" aria-label="HYNOX on Instagram"><SocialIcon brand="instagram" /></a><a href="https://www.linkedin.com/company/hynox-in/" target="_blank" rel="noreferrer" aria-label="HYNOX on LinkedIn"><SocialIcon brand="linkedin" /></a><a href="https://wa.me/918870524355" target="_blank" rel="noreferrer" aria-label="Chat with HYNOX on WhatsApp"><SocialIcon brand="whatsapp" /></a></div></section>
      <nav aria-label="Footer services"><h2>Our services</h2><ul>{services.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul></nav>
      <nav aria-label="Footer quick links"><h2>Quick links</h2><ul>{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul></nav>
      <section className="footer-contact"><h2>Get in touch</h2><a href="tel:+918870524355">+91 88705 24355</a><a href="mailto:hello.hynox@gmail.com">hello.hynox@gmail.com</a><address><span>Coimbatore</span>3rd Floor, Sri Govindaraj Tower, 38/4, Father Randy St, R.S. Puram, Coimbatore, Tamil Nadu 641002</address><address><span>Tiruppur</span>Jeeva Street, Pandian Nagar, Sathya Colony, Chettipalayam, Tiruppur, Tamil Nadu 641602</address></section>
    </div>
    <div className="site-footer-bottom"><small>© HYNOX {new Date().getFullYear()}. All rights reserved.</small><nav aria-label="Legal information"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-of-service">Terms &amp; Conditions</Link></nav></div>
  </footer>
}
