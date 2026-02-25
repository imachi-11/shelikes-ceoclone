'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { SectionTitle } from "@/components/common/SectionTitle"

/**
 * 悩み共感セクション
 * ターゲットユーザーの悩みに共感し、解決策への導線を作る
 */
export function PainPointsSection() {
  const painPoints = [
    {
      text: '今の仕事にやりがいを感じない...',
      icon: '😔',
    },
    {
      text: '将来のキャリアが不安...',
      icon: '😰',
    },
    {
      text: '副業を始めたいけど何から始めれば...',
      icon: '🤔',
    },
    {
      text: '未経験でも本当に転職できる？',
      icon: '😟',
    },
    {
      text: 'スキルを身につけても活かせるか心配...',
      icon: '😥',
    },
  ]

  return (
    <section className="py-16 bg-background-pink-light">
      <div className="container-narrow">
        <AnimatedSection>
          <SectionTitle
            title="こんなお悩みありませんか？"
            underlineColor="primary"
          />
        </AnimatedSection>

        {/* 悩みリスト */}
        <div className="space-y-4 mb-8">
          {painPoints.map((point, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-soft">
                <span className="text-2xl">{point.icon}</span>
                <p className="text-text-primary font-medium">{point.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* 共感メッセージ */}
        <AnimatedSection delay={500}>
          <div className="text-center">
            <div className="inline-block bg-white rounded-2xl p-6 shadow-soft">
              <p className="text-text-secondary mb-4">
                そんなあなたに
              </p>
              <p className="text-xl font-bold text-text-primary">
                <span className="text-primary">SHElikes</span>が
                <br />
                <span className="relative inline-block mt-2">
                  すべて解決します
                  <span className="absolute -bottom-1 left-0 w-full h-2 bg-primary-light/50 -z-10" />
                </span>
              </p>
            </div>

            {/* 下向き矢印 */}
            <div className="mt-6 animate-bounce">
              <svg
                className="w-8 h-8 mx-auto text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
