'use client'

import { AnimatedSection } from "@/components/common/AnimatedSection"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from 'lucide-react'

/**
 * CTAセクション
 * 無料体験への誘導
 */
export function CTASection() {
  const benefits = [
    'キャリアカウンセラーに相談できる',
    '実際のコースを体験できる',
    '疑問や不安をすべて解消',
  ]

  return (
    <section className="py-16 bg-gradient-hero relative overflow-hidden">
      {/* 装飾 */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-primary-light/30 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary-light/30 rounded-full blur-3xl" />

      <div className="container-narrow relative z-10">
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="font-handwriting text-3xl text-primary mb-2">
              Free Trial
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              まずは<span className="text-primary">無料</span>で体験
            </h2>
            <p className="text-text-secondary">
              オンラインで気軽にご参加いただけます
            </p>
          </div>
        </AnimatedSection>

        {/* 体験内容 */}
        <AnimatedSection delay={100}>
          <div className="bg-white rounded-2xl p-6 shadow-soft mb-8">
            <div className="text-center mb-4">
              <Badge variant="gradient">無料体験の内容</Badge>
            </div>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-text-primary">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-text-secondary text-center">
                所要時間：<span className="font-bold text-text-primary">約90分</span>
                （オンライン）
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* キャンペーン情報 */}
        <AnimatedSection delay={200}>
          <div className="bg-primary-light/30 rounded-2xl p-4 mb-8 text-center">
            <p className="text-sm text-text-primary">
              <span className="font-bold text-primary">＼ 今だけ特典 ／</span>
              <br />
              無料体験参加で<span className="font-bold">Amazonギフト券</span>プレゼント
            </p>
          </div>
        </AnimatedSection>

        {/* CTAボタン */}
        <AnimatedSection delay={300}>
          <div className="text-center">
            <Button size="xl" className="shadow-pink w-full md:w-auto">
              <span className="mr-2">無料で体験する</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
            <p className="text-xs text-text-muted mt-3">
              ※ 無理な勧誘は一切ありません
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
