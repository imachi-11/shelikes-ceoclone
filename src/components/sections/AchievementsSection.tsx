'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { Badge } from '@/components/ui/badge'

export function AchievementsSection() {
  const results = [
    'Next → Boost昇格事例多数',
    'Next → 専属昇格事例あり（飛び級）',
  ]

  return (
    <section id="achievements" className="py-16 bg-background-pink-light scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="font-handwriting text-3xl text-primary mb-2">
              Track Record
            </p>
            <h2 className="text-2xl font-bold text-text-primary font-serif">
              圧倒的な<span className="text-gradient-gold">実績</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* メイン数字（ゴールドグラデーション） */}
        <AnimatedSection delay={100}>
          <div className="bg-white rounded-2xl p-6 shadow-soft mb-6 text-center relative overflow-hidden">
            {/* 王冠アイコン */}
            <div className="flex justify-center mb-2">
              <span className="text-3xl">👑</span>
            </div>
            <p className="text-xs text-text-muted mb-1">所属総フォロワー数</p>
            <p className="text-3xl md:text-4xl font-bold text-gradient-gold font-serif">
              1億3,000万人<span className="text-lg">以上</span>
            </p>
          </div>
        </AnimatedSection>

        {/* 昇格実績 */}
        <AnimatedSection delay={200}>
          <div className="bg-white rounded-2xl p-6 shadow-soft mb-6">
            <div className="text-center mb-4">
              <Badge variant="gold" className="animate-pulse-soft">
                🏆 昇格実績
              </Badge>
            </div>
            <ul className="space-y-3">
              {results.map((result, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-sm text-text-primary"
                >
                  <span className="flex-shrink-0 w-6 h-6 bg-gradient-cta rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="font-medium">{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        {/* SNS UI風クリエイター事例カード */}
        <AnimatedSection delay={300}>
          <div className="bg-white rounded-2xl p-6 shadow-soft text-center">
            <p className="text-sm text-text-muted mb-3 font-serif">具体的クリエイター事例</p>
            <div className="grid grid-cols-3 gap-3">
              {/* Instagram風フレーム */}
              <div className="bg-background-beige rounded-xl p-3 border border-warm-beige">
                <div className="w-full aspect-square bg-gradient-to-br from-primary-light/30 to-secondary-light/30 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">🎥</span>
                </div>
                <p className="text-[10px] text-text-secondary">最高再生数</p>
                <p className="text-xs font-bold text-primary">実績掲載予定</p>
              </div>
              {/* TikTok風フレーム */}
              <div className="bg-background-beige rounded-xl p-3 border border-warm-beige">
                <div className="w-full aspect-square bg-gradient-to-br from-secondary-light/30 to-primary-light/20 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-2xl">📈</span>
                </div>
                <p className="text-[10px] text-text-secondary">フォロワー推移</p>
                <p className="text-xs font-bold text-primary">実績掲載予定</p>
              </div>
              {/* Before/After */}
              <div className="bg-background-beige rounded-xl p-3 border border-warm-beige">
                <div className="w-full aspect-square bg-gradient-to-br from-gold-light/30 to-primary-light/20 rounded-lg flex items-center justify-center mb-2 relative">
                  <span className="text-2xl">⭐</span>
                  <div className="absolute bottom-1 right-1 bg-primary text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">→</div>
                </div>
                <p className="text-[10px] text-text-secondary">案件実績</p>
                <p className="text-xs font-bold text-primary">実績掲載予定</p>
              </div>
            </div>
            <p className="text-xs text-text-muted mt-3">
              ※具体的クリエイター事例をビジュアルで掲載予定。最高再生数で訴求。
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
