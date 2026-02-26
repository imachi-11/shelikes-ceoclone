'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'

export function ClosingSection() {
  return (
    <section id="closing" className="py-20 relative overflow-hidden scroll-mt-8">
      {/* 温かい逆光風グラデーション背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-background-beige via-warm-beige/50 to-primary-light/20" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-warm-ivory/40" />

      {/* 装飾 */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-primary-light/20 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary-light/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-warm-cream/60 rounded-full blur-xl" />

      <div className="px-4 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="font-handwriting text-3xl text-primary mb-4">
              Your Next Step
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary leading-relaxed mb-4 font-serif">
              未経験でも、経験者でも。
              <br />
              「<span className="text-primary">環境</span>」で未来は変わる。
            </h2>
            <p className="text-lg font-bold text-text-primary font-serif">
              本気で伸ばしたいなら、
              <span className="relative inline-block">
                次はあなた。
                <span className="absolute -bottom-1 left-0 w-full h-2 bg-primary-light/50 -z-10" />
              </span>
            </p>
          </div>
        </AnimatedSection>

        {/* 大型CTAボタン（画面幅いっぱい） */}
        <AnimatedSection delay={200}>
          <div className="text-center">
            {/* 緊急性マイクロコピー */}
            <p className="text-xs text-primary font-bold mb-3 animate-pulse-soft">
              ⏰ 募集枠には限りがあります
            </p>
            <Button size="xl" className="shadow-coral w-full text-lg">
              <span className="mr-2">オーディションに応募する</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
            <p className="text-xs text-text-muted mt-3">
              応募は無料です・審査後にご連絡いたします
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
