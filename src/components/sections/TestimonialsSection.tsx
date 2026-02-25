'use client'

import Image from 'next/image'
import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"
import { Badge } from "@/components/ui/badge"

/**
 * 受講生の声セクション
 * 実際の受講生の体験談を表示
 */
export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'A.Sさん',
      age: 28,
      occupation: '元事務職',
      after: 'Webデザイナー',
      image: '/asset_9.png',
      comment: '未経験からWebデザイナーへ転職成功！今は在宅で働きながら、プライベートも充実しています。',
      highlight: '年収100万円UP',
    },
    {
      name: 'M.Kさん',
      age: 32,
      occupation: '会社員',
      after: '副業ライター',
      image: '/asset_10.png',
      comment: '本業を続けながら副業で月10万円を安定して稼げるように。スキマ時間で学べたのが良かったです。',
      highlight: '副業月収10万円',
    },
    {
      name: 'Y.Tさん',
      age: 25,
      occupation: '元販売員',
      after: 'SNSマーケター',
      image: '/asset_1.png',
      comment: 'コーチングのおかげで挫折せずに続けられました。仲間がいるって心強い！',
      highlight: '未経験から転職',
    },
  ]

  return (
    <section className="py-16 bg-background-pink-light">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="受講生のリアルな声"
            subtitle="夢を叶えた先輩たちのストーリー"
            underlineColor="primary"
          />
        </AnimatedSection>

        <div className="space-y-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <div className="flex items-start gap-4">
                  {/* アバター */}
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-light">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* プロフィール */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-text-primary">
                        {testimonial.name}
                      </span>
                      <span className="text-xs text-text-muted">
                        ({testimonial.age}歳)
                      </span>
                    </div>

                    {/* Before → After */}
                    <div className="flex items-center gap-2 text-sm mb-3">
                      <span className="text-text-secondary">
                        {testimonial.occupation}
                      </span>
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                      <span className="text-primary font-bold">
                        {testimonial.after}
                      </span>
                    </div>

                    {/* ハイライト */}
                    <Badge variant="pink" className="mb-3">
                      {testimonial.highlight}
                    </Badge>

                    {/* コメント */}
                    <p className="text-text-secondary text-sm leading-relaxed">
                      「{testimonial.comment}」
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* もっと見るリンク */}
        <AnimatedSection delay={450}>
          <div className="text-center mt-8">
            <a
              href="#"
              className="text-primary font-medium text-sm hover:underline inline-flex items-center gap-1"
            >
              もっと体験談を見る
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
