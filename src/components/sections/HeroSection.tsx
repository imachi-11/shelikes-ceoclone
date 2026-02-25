'use client'

import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/common/AnimatedSection"

/**
 * ヒーローセクション
 * メインビジュアルとキャッチコピー、CTAを表示
 */
export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] bg-gradient-hero overflow-hidden">
      {/* 装飾的な背景要素 */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-light/30 rounded-full blur-2xl" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-secondary-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent-blue/30 rounded-full blur-2xl" />

      <div className="container-wide relative z-10 pt-8 pb-16 md:pt-12">
        {/* キャンペーンバッジ */}
        <AnimatedSection className="text-center mb-6" delay={0}>
          <Badge variant="gradient" className="text-sm px-4 py-2 animate-pulse-soft">
            ＼ 期間限定キャンペーン実施中 ／
          </Badge>
        </AnimatedSection>

        {/* メインコピー */}
        <AnimatedSection className="text-center mb-8" delay={100}>
          <h1 className="text-3xl md:text-5xl font-bold text-text-primary leading-tight mb-4">
            <span className="text-primary">私らしい</span>働き方を
            <br />
            <span className="relative inline-block">
              叶える
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-primary-light/50 -z-10" />
            </span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mt-4">
            女性向けキャリアスクール
          </p>
        </AnimatedSection>

        {/* ロゴ風テキスト */}
        <AnimatedSection className="text-center mb-8" delay={200}>
          <p className="font-handwriting text-4xl md:text-5xl text-primary">
            SHElikes
          </p>
        </AnimatedSection>

        {/* メイン画像 */}
        <AnimatedSection className="relative mx-auto max-w-md mb-8" delay={300}>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-lg">
            <Image
              src="/asset_1.png"
              alt="SHElikesで学ぶ女性"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* 装飾ラベル */}
          <div className="absolute -top-3 -right-3 bg-white rounded-full px-4 py-2 shadow-soft">
            <p className="text-xs font-bold text-primary">累計7万人が受講!</p>
          </div>
        </AnimatedSection>

        {/* サブコピー */}
        <AnimatedSection className="text-center mb-8" delay={400}>
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-soft">
            <p className="text-sm text-text-secondary mb-2">
              全45以上の職種スキルが学び放題
            </p>
            <p className="text-lg font-bold text-text-primary">
              <span className="text-primary text-2xl">未経験</span>
              から副業・転職を目指せる
            </p>
          </div>
        </AnimatedSection>

        {/* CTAボタン */}
        <AnimatedSection className="text-center" delay={500}>
          <Button size="xl" className="shadow-pink">
            <span className="mr-2">無料で体験する</span>
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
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
            ※ 無料カウンセリング付き
          </p>
        </AnimatedSection>

        {/* スクロールインジケーター */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-primary"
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
    </section>
  )
}
