'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'

export function PainPointsSection() {
  const targets = [
    '20代前半女性中心',
    '未経験者',
    '元事務所所属経験者',
    '現所属だが成果が出ていないクリエイター',
  ]

  const painPoints = [
    { text: '投稿しているのに伸びない', icon: '📱' },
    { text: '事務所に所属しているがサポートを感じない', icon: '😔' },
    { text: '何が正解か分からない', icon: '❓' },
    { text: '案件が来ない', icon: '📭' },
    { text: '本気でSNSを仕事にしたい', icon: '🔥' },
  ]

  return (
    <section id="empathy" className="py-16 scroll-mt-8">
      {/* ブルーグレー背景パート */}
      <div className="bg-background-blue-grey py-12">
        <div className="px-4">
          <AnimatedSection>
            <SectionTitle
              title="こんなお悩みありませんか？"
              underlineColor="primary"
            />
          </AnimatedSection>

          {/* ターゲット */}
          <AnimatedSection delay={100}>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {targets.map((target, i) => (
                <span
                  key={i}
                  className="bg-white text-text-secondary text-xs px-3 py-1.5 rounded-full shadow-soft"
                >
                  {target}
                </span>
              ))}
            </div>
          </AnimatedSection>

          {/* 悩みリスト */}
          <div className="space-y-3 mb-8">
            {painPoints.map((point, index) => (
              <AnimatedSection key={index} delay={index * 80 + 200}>
                <div className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-soft">
                  <span className="flex-shrink-0 w-8 h-8 bg-primary-light/30 rounded-full flex items-center justify-center text-lg">
                    {point.icon}
                  </span>
                  <p className="text-text-primary font-medium text-sm">{point.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* ベージュ背景への切り替え（解決提示部分） */}
      <div className="bg-background-beige py-10">
        <div className="px-4">
          <AnimatedSection delay={700}>
            <div className="text-center">
              <div className="inline-block bg-white rounded-2xl p-6 shadow-soft">
                <p className="text-text-secondary mb-1 text-sm">
                  → その原因、<span className="font-bold highlight-marker">&ldquo;努力不足&rdquo;ではありません。</span>
                </p>
                <p className="text-lg font-bold text-text-primary font-serif">
                  → 「<span className="text-primary">仕組み</span>」と「<span className="text-secondary">伴走</span>」がないだけ。
                </p>
              </div>

              <div className="mt-6 animate-bounce">
                <svg className="w-8 h-8 mx-auto text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
