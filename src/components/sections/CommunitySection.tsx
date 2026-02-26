'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Badge } from '@/components/ui/badge'

export function CommunitySection() {
  const benefits = [
    '対面・オンラインともに参加可能！',
    'グループ結成のきっかけに！',
    '共通の悩みが解決する場に！',
  ]

  return (
    <section id="community" className="py-16 bg-background-beige scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-2">
            <Badge variant="gradient" className="mb-4">提供価値 ⑤</Badge>
          </div>
          <SectionTitle
            title="コミュニティ会の実施"
            underlineColor="primary"
          />
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <div className="card-base text-center">
            {/* ポラロイド風写真配置 */}
            <div className="flex justify-center gap-3 mb-6 -mt-2">
              <div className="bg-white p-1.5 pb-5 shadow-soft-lg rotate-[-3deg]">
                <div className="w-16 h-16 bg-primary-light/20 rounded flex items-center justify-center text-2xl">👩</div>
                <p className="text-[8px] text-text-muted mt-1">クリエイターA</p>
              </div>
              <div className="bg-white p-1.5 pb-5 shadow-soft-lg rotate-[2deg] -mt-2">
                <div className="w-16 h-16 bg-secondary-light/20 rounded flex items-center justify-center text-2xl">👩‍🎤</div>
                <p className="text-[8px] text-text-muted mt-1">クリエイターB</p>
              </div>
              <div className="bg-white p-1.5 pb-5 shadow-soft-lg rotate-[-1deg]">
                <div className="w-16 h-16 bg-warm-beige/50 rounded flex items-center justify-center text-2xl">👩‍💻</div>
                <p className="text-[8px] text-text-muted mt-1">クリエイターC</p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-text-primary mb-4 font-serif">
              同じジャンルで活動するクリエイター同士の
              <span className="text-primary">交流会を月1回開催！</span>
            </h3>

            <p className="text-sm text-text-secondary mb-4 font-handwriting text-lg text-primary">
              「一人じゃないから頑張れる」
            </p>

            <div className="space-y-3 mb-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 bg-background-beige rounded-xl px-4 py-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-gradient-cta rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm text-text-primary">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
