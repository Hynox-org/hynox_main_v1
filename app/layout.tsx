import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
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
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
