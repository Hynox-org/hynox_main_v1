import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { mediaOrigin } from '@/lib/media'
import './globals.css'

export const metadata: Metadata = {
  title: 'Software Development & Branding Company in Coimbatore | HYNOX',
  description: 'HYNOX is a software development and branding company in Coimbatore offering websites, apps, Shopify stores, social media, photography and videography.',
  openGraph: {
    title: 'Software Development & Branding Company in Coimbatore | HYNOX',
    description: 'Web and app development, custom software, branding, photography and videography from Coimbatore.',
    type: 'website',
    images: ['/hynox-hero.png'],
  },
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/hynox_logo.jpg',
        type: 'image/jpeg',
      },
    ],
    shortcut: '/hynox_logo.jpg',
    apple: '/hynox_logo.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const origin = mediaOrigin()
  return (
    <html lang="en">
      <head>
        {origin && <link rel="preconnect" href={origin} />}
        {origin && <link rel="dns-prefetch" href={origin} />}
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
