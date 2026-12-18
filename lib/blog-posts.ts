import { articleSections } from './blog-content'

export const topics = ['Web Development', 'eCommerce', 'Automation', 'App Development', 'Digital Marketing']
const entries = [
  { title: 'Planning your website budget in Coimbatore', slug: 'website-development-cost-in-coimbatore-2025-guide', category: topics[0], date: '2025-05-10', minutes: 7, excerpt: 'Scope, pricing and delivery considerations.' },
  { title: 'Choosing a web development partner', slug: 'leading-web-development-company-in-coimbatore-how-to-choose', category: topics[0], date: '2025-05-12', minutes: 6, excerpt: 'Find the right team for your business.' },
  { title: 'Should your website be static or dynamic?', slug: 'static-vs-dynamic-websites-which-is-right-for-your-business', category: topics[0], date: '2025-05-14', minutes: 5, excerpt: 'Match your platform to your goals.' },
  { title: 'Taking a textile business online', slug: 'why-every-textile-business-needs-a-professional-website', category: topics[0], date: '2025-05-16', minutes: 6, excerpt: 'Build visibility beyond your local market.' },
  { title: 'The essentials of a useful business website', slug: 'top-features-every-business-website-should-have', category: topics[0], date: '2025-05-18', minutes: 7, excerpt: 'Make every visitor interaction count.' },
  { title: 'Building with Next.js or WordPress', slug: 'nextjs-vs-wordpress-for-business-websites', category: topics[0], date: '2025-05-20', minutes: 6, excerpt: 'Evaluate your options before development.' },
  { title: 'Shopify or a custom online store?', slug: 'shopify-vs-custom-ecommerce-website', category: topics[1], date: '2025-06-21', minutes: 6, excerpt: 'Consider flexibility, investment and growth.' },
  { title: 'An introduction to bespoke business software', slug: 'what-is-custom-software-development', category: topics[2], date: '2025-06-01', minutes: 6, excerpt: 'Technology shaped around your operations.' },
  { title: 'Choosing between mobile and web apps', slug: 'mobile-app-vs-web-app-which-is-better', category: topics[3], date: '2025-07-11', minutes: 6, excerpt: 'Find a practical route to your users.' },
  { title: 'Getting found by customers in Coimbatore', slug: 'local-seo-guide-for-businesses-in-coimbatore', category: topics[4], date: '2025-08-01', minutes: 6, excerpt: 'Improve your business’s local search presence.' },
]

const articlePhotos = [
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=85',
  'https://cdn.shopify.com/s/files/1/0636/4725/2719/files/article-7055-image-2.jpg?v=1777021259',
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
]

export const posts = entries.map((post, index) => ({ ...post, slug: post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), image: articlePhotos[index] }))

export const dateLabel = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export const readingMinutes = (slug: string) => Math.max(1, Math.ceil((articleSections[slug] || []).reduce((sum, section) => sum + section.text.split(/\s+/).length, 0) / 200))
