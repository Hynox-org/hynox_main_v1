export const services = [
  { slug: 'web-development', title: 'Web Development', categories: ['Web Development'], intro: 'Business websites built around your brand, customers and everyday needs.' },
  { slug: 'app-development', title: 'App Development', categories: ['App Development'], intro: 'Mobile applications that simplify workflows and connect businesses with their customers.' },
  { slug: 'software-development', title: 'Software Development', categories: ['Software Development'], intro: 'Custom software that helps teams manage operations, bookings and business workflows.' },
  { slug: 'shopify-development', title: 'Shopify Development', categories: ['Shopify Development'], intro: 'Online stores built for a considered shopping experience, from browsing to checkout.' },
  { slug: 'branding', title: 'Branding', categories: ['Branding'], intro: 'Creative work that gives businesses a clear and consistent presence.' },
  { slug: 'social-media-marketing', title: 'Social Media Marketing', categories: ['Social Media Marketing'], intro: 'Content and creative work that connects brands with their audiences.' },
  { slug: 'photography-videography', title: 'Videography & Photography', categories: ['Architectural Photography', 'Videography'], intro: 'Architectural photography, brand films and visual stories from our creative team.' },
] as const

export type Service = typeof services[number]
