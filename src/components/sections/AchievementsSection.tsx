'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { Badge } from "@/components/ui/badge"

/**
 * 実績セクション
 * No.1バッジや数字で示す実績を表示
 */
export function AchievementsSection() {
  const achievements = [
    {
      number: '7万人',
      suffix: '以上',
      label: '累計受講者数',
    },
    {
      number: '45',
      suffix: '種類以上',
      label: '学べるコース',
    },
    {
      number: '90',
      suffix: '%',
      label: '受講継続率',
    },
  ]

  const awards = [
    '女性向けキャリアスクール 顧客満足度No.1',
    '女性向けキャリアスクール サポート満足度No.1',
    '女性向けキャリアスクール 口コミ評価No.1',
  ]

  return (
    <section className="py-16 bg-background-mint-light">
      <div className="container-narrow">
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="font-handwriting text-3xl text-secondary mb-2">
              Achievement
            </p>
            <h2 className="text-2xl font-bold text-text-primary">
              選ばれ続けている<span className="text-secondary">実績</span>
            </h2>
          </div>
        </AnimatedSection>

        {/* 数字実績 */}
        <AnimatedSection delay={100}>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 text-center shadow-soft"
              >
                <p className="text-2xl md:text-3xl font-bold text-primary">
                  {item.number}
                  <span className="text-sm md:text-base">{item.suffix}</span>
                </p>
                <p className="text-xs md:text-sm text-text-secondary mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* No.1バッジ */}
        <AnimatedSection delay={200}>
          <div className="bg-white rounded-2xl p-6 shadow-soft">
            <div className="text-center mb-4">
              <Badge variant="no1" className="animate-pulse-soft">
                3冠達成
              </Badge>
            </div>
            <ul className="space-y-3">
              {awards.map((award, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-sm md:text-base text-text-primary"
                >
                  <span className="flex-shrink-0 w-6 h-6 bg-gradient-cta rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span>{award}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-muted text-center mt-4">
              ※ 2024年 インターネット調査より
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
