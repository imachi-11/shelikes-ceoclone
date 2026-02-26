'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'

export function OtherValuesSection() {
  return (
    <section id="others" className="py-16 bg-white scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <SectionTitle
            title="その他の提供価値"
            underlineColor="secondary"
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="grid grid-cols-1 gap-4">
            {/* プレゼントカード風 */}
            <div className="card-base flex items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-primary-light/30 border-l-[40px] border-l-transparent" />
              <div className="flex-shrink-0 w-14 h-14 bg-primary-light/20 rounded-2xl flex items-center justify-center border border-primary-light/30">
                <span className="text-2xl">🎁</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-text-primary font-serif">渡邉社長著書の配布</h3>
                <p className="text-xs text-text-secondary mt-1">
                  BitStar代表の著書を所属クリエイターに配布
                </p>
              </div>
            </div>

            <div className="card-base flex items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-secondary-light/30 border-l-[40px] border-l-transparent" />
              <div className="flex-shrink-0 w-14 h-14 bg-secondary-light/20 rounded-2xl flex items-center justify-center border border-secondary-light/30">
                <span className="text-2xl">🎀</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-text-primary font-serif">インフルエンサーコンプライアンス資格取得可能</h3>
                <p className="text-xs text-text-secondary mt-1">
                  プロとしての信頼性を高める資格を取得できます
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
