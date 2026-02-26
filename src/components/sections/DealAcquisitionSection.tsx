'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Badge } from '@/components/ui/badge'

export function DealAcquisitionSection() {
  const dealTypes = [
    { label: 'SNS案件', icon: '📱' },
    { label: 'メディア出演', icon: '📺' },
    { label: 'ライブコマース', icon: '🛍️' },
    { label: 'TikTok GO関連案件', icon: '🎵' },
  ]

  const steps = [
    { step: 1, title: '投稿設計', desc: '案件獲得のための投稿設計', icon: '🎯' },
    { step: 2, title: 'ジャンル戦略', desc: 'ジャンル戦略の策定', icon: '📊' },
    { step: 3, title: '投稿頻度', desc: '最適な投稿頻度の設計', icon: '📅' },
    { step: 4, title: '案件獲得', desc: 'マネージャーと二人三脚で獲得', icon: '🤝' },
  ]

  return (
    <section id="deals" className="py-16 bg-white scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-2">
            <Badge variant="terracotta" className="mb-4">提供価値 ④</Badge>
          </div>
          <SectionTitle
            title="案件獲得まで設計"
            underlineColor="secondary"
          />
        </AnimatedSection>

        {/* すごろく/ロードマップ風ステップ */}
        <AnimatedSection delay={100}>
          <div className="card-base mb-6">
            <h3 className="text-base font-bold text-text-primary mb-4 text-center font-serif">
              SNS案件導線設計
            </h3>
            <div className="relative space-y-4">
              {steps.map((item, index) => (
                <div key={index} className="relative flex items-start gap-3">
                  {/* 接続線 */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-4 top-10 w-0.5 h-8 bg-gradient-to-b from-primary-light to-secondary-light" />
                  )}
                  {/* ステップ番号 */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm ${
                    index === steps.length - 1 ? 'bg-gradient-cta shadow-coral' : 'bg-primary-light'
                  }`}>
                    {item.step}
                  </div>
                  {/* コンテンツ */}
                  <div className={`flex-1 rounded-xl px-4 py-3 ${
                    index === steps.length - 1
                      ? 'bg-primary-light/20 border border-primary-light'
                      : 'bg-background-beige'
                  }`}>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-sm font-bold text-text-primary">{item.title}</span>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* プレゼントボックス風 案件種類 */}
        <AnimatedSection delay={250}>
          <div className="card-warm">
            <h3 className="text-base font-bold text-text-primary mb-4 text-center font-serif">
              🎁 案件種類
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {dealTypes.map((deal, i) => (
                <div key={i} className="bg-white rounded-xl p-4 text-center shadow-soft border border-warm-beige hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-primary-light/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <p className="text-2xl">{deal.icon}</p>
                  </div>
                  <p className="text-xs font-bold text-text-primary">{deal.label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-text-muted text-center mt-4">
              ※確約ではないが、機会提供あり
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
