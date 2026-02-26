import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP, Noto_Serif_JP, Caveat } from 'next/font/google'
import './globals.css'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
})

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif-jp',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BitStar Next Audition - 本気で伸ばしたいあなたへ',
  description: '圧倒的な"提供量"が、結果を生む。6ヶ月でSNSを"ゼロから100"へ。業界トップ講師陣×担当マネージャーが、案件獲得までの導線を個別で設計。',
  keywords: ['BitStar', 'オーディション', 'SNS', 'クリエイター', 'インフルエンサー', 'TikTok', 'YouTube'],
  openGraph: {
    title: 'BitStar Next Audition - 本気で伸ばしたいあなたへ',
    description: '圧倒的な"提供量"が、結果を生む。未経験でも、経験者でも。本気で伸ばしたいあなた向けのオーディション。',
    locale: 'ja_JP',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#E8836B',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={`scroll-smooth ${notoSansJP.variable} ${notoSerifJP.variable} ${caveat.variable}`}>
      <body className="min-h-screen bg-background-cream antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
