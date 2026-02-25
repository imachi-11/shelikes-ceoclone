import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP, Caveat } from 'next/font/google'
import './globals.css'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shelikes-clone.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SHElikes - 私らしい働き方を叶える女性向けキャリアスクール',
    template: '%s | SHElikes',
  },
  description: '未経験からWebデザイン・Webマーケティング・ライティングなど全45以上のコースが学び放題。オンラインで学べる女性向けキャリアスクール。累計7万人以上が受講中。',
  keywords: ['キャリアスクール', '女性', 'Webデザイン', 'マーケティング', 'オンライン学習', '副業', '転職', 'スキルアップ'],
  authors: [{ name: 'SHElikes' }],
  creator: 'SHElikes',
  publisher: 'SHElikes',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'SHElikes - 私らしい働き方を叶える女性向けキャリアスクール',
    description: '未経験からWebデザイン・Webマーケティング・ライティングなど全45以上のコースが学び放題。オンラインで学べる女性向けキャリアスクール。',
    url: siteUrl,
    siteName: 'SHElikes',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SHElikes - 私らしい働き方を叶える',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHElikes - 私らしい働き方を叶える女性向けキャリアスクール',
    description: '未経験からWebデザイン・Webマーケティング・ライティングなど全45以上のコースが学び放題。',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FF6B7A',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`scroll-smooth ${notoSansJP.variable} ${caveat.variable}`}>
      <body className="min-h-screen bg-background-cream antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
