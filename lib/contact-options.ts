export const CONTACT_SERVICES = [
  'Web Application',
  'Mobile App',
  'Shopify Store',
  'ERP Software',
  'Digital Marketing',
  'Photography',
  'Videography',
  'Branding',
  'Others',
] as const

export const COUNTRY_DIAL_CODES = [
  { code: '+91', shortLabel: 'IN +91', fullLabel: 'India +91' },
  { code: '+1', shortLabel: 'US +1', fullLabel: 'US +1' },
  { code: '+44', shortLabel: 'UK +44', fullLabel: 'UK +44' },
  { code: '+971', shortLabel: 'AE +971', fullLabel: 'UAE +971' },
  { code: '+65', shortLabel: 'SG +65', fullLabel: 'SG +65' },
] as const

export const HYNOX_WHATSAPP_NUMBER = '918870524355'

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${HYNOX_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/** Opens WhatsApp with prefilled message params, falling back to same-tab navigation if popups are blocked. */
export function redirectToWhatsApp(message: string): string {
  const url = buildWhatsAppUrl(message)
  const popup = window.open(url, '_blank', 'noopener,noreferrer')
  if (!popup) {
    window.location.assign(url)
  }
  return url
}
