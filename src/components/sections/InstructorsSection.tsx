'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Badge } from '@/components/ui/badge'

export function InstructorsSection() {
  return (
    <section id="instructors" className="py-16 bg-background-pink-light scroll-mt-8">
      <div className="px-4">
        <AnimatedSection>
          <div className="text-center mb-2">
            <Badge variant="gradient" className="mb-4">提供価値 ③</Badge>
          </div>
          <SectionTitle
            title="トップ講師陣から直接学べる環境"
            subtitle="希望者＆推薦されたクリエイターのみ"
            underlineColor="primary"
          />
        </AnimatedSection>

        {/* VIPチケット風バナー */}
        <AnimatedSection delay={50}>
          <div className="text-center mb-6">
            <div className="inline-block bg-gradient-to-r from-primary-light/40 via-white to-primary-light/40 rounded-full px-6 py-2 shadow-soft border border-primary-light/50">
              <p className="text-sm font-bold text-primary font-serif">
                ✦ BitStar Next → BitStar Boost 昇格実績が多数あり ✦
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 講師1 — 雑誌インタビュー風 */}
        <AnimatedSection delay={100}>
          <div className="card-base mb-4 border-l-4 border-primary">
            <div className="flex items-start gap-2 mb-3">
              <Badge variant="gold">①</Badge>
              <div>
                <h3 className="text-base font-bold text-text-primary font-serif">
                  元カリスマブラザーズ「JJコンビ」講習
                </h3>
                <p className="text-xs text-text-muted">月1回</p>
              </div>
            </div>
            <div className="bg-background-beige rounded-xl p-3">
              <p className="text-xs text-text-secondary mb-1 font-bold">指導事例：</p>
              <p className="text-sm text-text-primary">
                「mayoの日常っ。」「設定せぶん」等の初期支援実績
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 講師2 — 雑誌インタビュー風 */}
        <AnimatedSection delay={200}>
          <div className="card-base mb-4 border-l-4 border-secondary">
            <div className="flex items-start gap-2 mb-3">
              <Badge variant="gold">②</Badge>
              <div>
                <h3 className="text-base font-bold text-text-primary font-serif">
                  山口トンボ（元カジサック放送作家）講習
                </h3>
                <p className="text-xs text-text-muted">月1回</p>
              </div>
            </div>
            <div className="bg-background-beige rounded-xl p-3 mb-2">
              <p className="text-xs text-text-secondary font-bold">企画構成指導</p>
            </div>
            <div className="bg-background-beige rounded-xl p-3">
              <p className="text-xs text-text-secondary mb-1 font-bold">指導事例：</p>
              <p className="text-sm text-text-primary">
                かけまるチャンネル等の指導実績多数あり
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 特別講師 — VIPカード風 */}
        <AnimatedSection delay={300}>
          <div className="relative card-pink overflow-hidden">
            {/* VIP背景あしらい */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-gold opacity-10 rounded-bl-full" />
            <div className="relative z-10">
              <div className="flex items-start gap-2 mb-3">
                <Badge variant="gold">③</Badge>
                <div>
                  <h3 className="text-base font-bold text-text-primary font-serif">
                    特別講師制度
                  </h3>
                  <p className="text-xs text-text-muted">不定期</p>
                </div>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-primary mt-0.5">●</span>
                  <span>BitStar所属クリエイター</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-primary mt-0.5">●</span>
                  <span>OOO Entertainment所属クリエイター</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-primary mt-0.5">●</span>
                  <span>直接対面での講義あり（希望者全員参加可能、オンラインでの参加も可能）</span>
                </li>
              </ul>
              <div className="mt-3 bg-gradient-to-r from-primary-light/30 to-secondary-light/30 rounded-xl p-3 text-center">
                <p className="text-sm font-bold text-primary font-serif">
                  → 成功者から直接学べる環境
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
