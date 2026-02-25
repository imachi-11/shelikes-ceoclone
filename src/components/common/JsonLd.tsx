interface JsonLdProps {
  data: Record<string, unknown>
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'SHElikes',
  description: '私らしい働き方を叶える女性向けキャリアスクール',
  url: 'https://shelikes-clone.vercel.app',
  logo: 'https://shelikes-clone.vercel.app/og-image.png',
  sameAs: [
    'https://twitter.com/shelikes',
    'https://www.instagram.com/shelikes',
    'https://www.youtube.com/shelikes',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'JP',
  },
}

export const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'SHElikes オンラインキャリアスクール',
  description: '未経験からWebデザイン・Webマーケティング・ライティングなど全45以上のコースが学び放題',
  provider: {
    '@type': 'EducationalOrganization',
    name: 'SHElikes',
  },
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'online',
    courseWorkload: 'PT1H',
  },
}

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '未経験でも本当に大丈夫ですか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'はい、受講生の約90%が未経験からのスタートです。基礎から丁寧に学べるカリキュラムと、サポート体制が整っているので安心してください。',
      },
    },
    {
      '@type': 'Question',
      name: '仕事をしながらでも続けられますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'もちろんです。オンラインで24時間いつでも学習可能なので、通勤時間やスキマ時間を活用して学ぶ方が多いです。',
      },
    },
    {
      '@type': 'Question',
      name: '受講期間はどのくらいですか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '1ヶ月から12ヶ月まで、お好きな期間を選べます。多くの方は6ヶ月〜12ヶ月で基礎スキルを習得されています。',
      },
    },
  ],
}
