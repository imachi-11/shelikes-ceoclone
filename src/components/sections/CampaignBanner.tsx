'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from 'lucide-react'

/**
 * キャンペーンバナーセクション
 * 期間限定オファーを目立つ形で表示
 */
export function CampaignBanner() {
  const benefits = [
    '入会金が最大50,000円OFF',
    '初月月額費無料',
    'Amazonギフト券プレゼント',
  ]

  return (
    <section className="py-8 px-4">
      <div className="container-narrow">
        <AnimatedSection>
          <div className="card-mint relative overflow-hidden">
            {/* 装飾 */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-secondary-light/30 rounded-full -translate-y-1/2 translate-x-1/2" />

            {/* ヘッダー */}
            <div className="text-center mb-4">
              <Badge variant="mint" className="mb-2">
                期間限定
              </Badge>
              <h3 className="text-xl font-bold text-text-primary">
                今だけの<span className="text-secondary">特別キャンペーン</span>
              </h3>
            </div>

            {/* 特典リスト */}
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-text-primary font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* 期限表示 */}
            <div className="mt-4 pt-4 border-t border-secondary/30 text-center">
              <p className="text-sm text-text-secondary">
                キャンペーン期間：
                <span className="font-bold text-primary">2月28日(金)まで</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
