import SitePage from '@/components/site-page'
import './legal-page.css'

const policies = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Information collected', 'The Black Crest, trading as HYNOX, collects contact and account details, billing and shipping addresses, payment and subscription information through third-party gateways, and device and browsing activity. This covers its website, applications, services and subscription platforms.'],
      ['How information is used', 'Information supports service delivery, orders, subscriptions, customer assistance, transactional messages, promotional communication and platform improvements. Marketing messages can be declined.'],
      ['Employee leave and holidays', 'Full-time staff receive annual casual and sick leave of 12 days each, earned leave of 15 days with carry-forward up to 30, maternity leave of 180 days, paternity leave of five days and emergency leave of three days. Advance notice and medical documentation requirements apply. Public holidays follow Tamil Nadu government declarations.'],
      ['Your choices', 'You may review or correct personal information, request deletion subject to legal and business requirements, and stop marketing communications. Send privacy requests to hello.hynox@gmail.com.'],
      ['Contact', 'Contact The Black Crest (HYNOX) at thehynoxofficial@gmail.com, 3rd Floor, Sri Govindaraj Tower, 38/4, Father Randy Street, R.S. Puram, Coimbatore, Tamil Nadu 641002.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['Acceptance and eligibility', 'Using The Black Crest (HYNOX) services means accepting these terms. Clients, subscribers, employees, interns and freelancers must be at least 18 and use services lawfully.'],
      ['Services', 'Services include websites, software, ERP, CRM, e-commerce, design, SaaS, clothing subscriptions, fulfilment, brand management, training and research. Available services may change or be discontinued.'],
      ['Subscriptions and charges', 'Activated clothing subscriptions are non-refundable, including discontinued cycles, processed or shipped clothing, initiated dropshipping and subscription boxes. Platform, domain, gateway, shipping and third-party integration charges are separate.'],
      ['Software and ownership', 'Created software, code, designs and tools belong to the company unless a contract transfers ownership. Agreed business use is licensed on a limited, non-exclusive, non-transferable basis. Redistribution, resale, reverse engineering, cloning and external sharing of internal dashboards are prohibited.'],
      ['Liability', 'Continuous availability is not guaranteed. Services are supplied as available; warranties depend on individual agreements. The company excludes responsibility for data or business losses and indirect damages.'],
      ['Applicable law and contact', 'Indian law applies, with jurisdiction in Coimbatore, Tamil Nadu. Contact hello.hynox@gmail.com at The Black Crest (HYNOX), R.S. Puram, Coimbatore 641002.'],
    ],
  },
}

export default function LegalPage({ policy }: { policy: keyof typeof policies }) {
  const content = policies[policy]
  return <SitePage view="legal"><article className="legal-page"><header><span className="eyebrow">HYNOX / LEGAL</span><h1>{content.title}</h1><p>Last updated: July 2026 · The Black Crest (HYNOX)</p></header><div className="legal-sections">{content.sections.map(([title, text], index) => <section key={title}><h2>{index + 1}. {title}</h2><p>{text}</p></section>)}</div></article></SitePage>
}
