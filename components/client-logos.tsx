import Image from 'next/image'
import { mediaUrl } from '@/lib/media'

const clients = [
  ['SugarStar', 'sugarstar_logo.jpg'], ['West', 'West_logo.png'], ['Aharraa', 'aharraa_logo.jpg'],
  ['Teerex', 'teerex_logo.jpg'], ['Kyto', 'kyto_logo.jpg'], ['NSK', 'nsk_logo.jpg'],
  ['JP Nets', 'jpnets_logo.jpg'], ['Team 3 Associates', 'team3_logo.png'], ['Twinstar', 'twinstar_logo.jpg'],
  ['Mallika Garments', 'mallika_garments_logo.jpg'], ['NP Global Exports', 'npglobal_logo.jpg'],
  ['Graaps', 'graasp_logo.jpg'], ['Kores Fabrics', 'kores_logo.jpg'], ['Kido Care', 'kido_care_logo.png'],
  ['Sun Holidays', 'sun_holidays_logo.png'], ['Livinza', 'livinza_logo.png'],
]

const categories = ['Retail', 'Textile', 'Food', 'Textile', 'Textile', 'Textile', 'Textile', 'Interiors', 'Manufacturing', 'Textile', 'Textile', 'Textile', 'Textile', 'Textile', 'Travel', 'Interiors']

export default function ClientLogos() {
  return <section className="hero-clients" aria-label="Trusted by our clients">
    <div className="hero-logo-window">
      <div className="hero-logo-track">
        {[0, 1].map(copy => <div className="hero-logo-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {clients.map(([name, image], index) => <div className="hero-client-logo" key={name}>
            <div className="hero-client-logo-box"><Image src={mediaUrl(`/images/${image}`)} alt={copy === 0 ? `${name} logo` : ''} width={90} height={90} loading="eager" decoding="async" /></div>
            <span className="hero-client-name">{name}</span>
            <span className="hero-client-category">{categories[index]}</span>
          </div>)}
        </div>)}
      </div>
    </div>
  </section>
}
