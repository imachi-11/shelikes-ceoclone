'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from 'lucide-react'

/**
 * 料金セクション
 * 料金プランと特典を表示
 */
export function PricingSection() {
  const includedFeatures = [
    '全45以上のコース学び放題',
    '月1回のコーチング',
    'コミュニティへの参加',
    'お仕事サポート',
    '専用アプリで学習管理',
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="料金プラン"
            subtitle="あなたのペースに合わせて選べるプラン"
            underlineColor="secondary"
          />
        </AnimatedSection>

        {/* 特典バナー */}
        <AnimatedSection delay={100}>
          <div className="bg-gradient-cta rounded-2xl p-6 text-white text-center mb-8 relative overflow-hidden">
            {/* 装飾 */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <Badge className="bg-white text-primary mb-3">期間限定</Badge>
              <p className="text-2xl md:text-3xl font-bold mb-2">
                最大<span className="text-4xl md:text-5xl mx-1">70</span>%還元
              </p>
              <p className="text-sm opacity-90">
                給付金制度を活用すれば、受講料が大幅にお得に！
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 料金カード */}
        <AnimatedSection delay={200}>
          <div className="card-mint mb-8">
            <div className="text-center mb-6">
              <p className="text-text-secondary text-sm mb-1">スタンダードプラン</p>
              <p className="text-text-primary">
                <span className="text-text-muted text-sm line-through mr-2">
                  月額16,280円
                </span>
                <span className="text-4xl font-bold text-primary">
                  10,780
                </span>
                <span className="text-primary">円/月</span>
              </p>
              <p className="text-xs text-text-muted mt-1">
                ※ 給付金適用後の実質負担額
              </p>
            </div>

            {/* 含まれるもの */}
            <div className="border-t border-secondary/30 pt-6">
              <p className="text-sm font-bold text-text-primary mb-4 text-center">
                プランに含まれるもの
              </p>
              <ul className="space-y-3">
                {includedFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-text-primary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* 入会金 */}
        <AnimatedSection delay={300}>
          <div className="bg-background-beige rounded-2xl p-6 text-center">
            <p className="text-text-secondary text-sm mb-2">入会金</p>
            <p className="text-text-primary">
              <span className="text-text-muted text-sm line-through mr-2">
                162,800円
              </span>
            </p>
            <p className="text-primary font-bold text-lg">
              今なら最大<span className="text-2xl mx-1">50,000</span>円OFF！
            </p>
            <p className="text-xs text-text-muted mt-2">
              ※ キャンペーン期間中の特別価格
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
