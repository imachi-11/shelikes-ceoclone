'use client'

import { AnimatedSection } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-screen bg-background-beige overflow-hidden flex items-center">
      {/* 装飾的な背景要素（ピンクベージュ/アイボリー系） */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-light/30 rounded-full blur-2xl" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-warm-beige/50 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-secondary-light/30 rounded-full blur-2xl" />
      <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-primary/10 rounded-full blur-xl" />

      <div className="px-4 relative z-10 py-16">
        {/* メインコピー（明朝体で上品に） */}
        <AnimatedSection className="text-center mb-8" delay={0}>
          <h1 className="text-2xl md:text-4xl font-bold text-text-primary leading-tight font-serif">
            <span className="text-primary">圧倒的な&ldquo;提供量&rdquo;</span>が、
            <br />
            結果を生む。
          </h1>
        </AnimatedSection>

        {/* サブコピー（手書き風「あなたへの手紙」風） */}
        <AnimatedSection className="text-center mb-8" delay={150}>
          <p className="font-handwriting text-lg text-primary mb-3">
            — あなたの「本気」を、全力でサポートします —
          </p>
          <p className="text-sm md:text-base text-text-secondary leading-relaxed">
            未経験でも。伸び悩み中でも。伸びなかった過去があっても。
            <br />
            <span className="font-bold text-text-primary">
              本気で伸ばしたいあなた向けのオーディション開始。
            </span>
          </p>
        </AnimatedSection>

        {/* サブコピーカード */}
        <AnimatedSection className="mb-10" delay={300}>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-soft">
            <p className="text-base md:text-lg font-bold text-text-primary text-center mb-2 font-serif">
              <span className="text-primary text-xl md:text-2xl">6ヶ月</span>でSNSを
              <span className="text-primary">&ldquo;ゼロから100&rdquo;</span>へ。
            </p>
            <p className="text-xs text-text-muted text-center mb-3">
              ※期間は目安で確約ではありません
            </p>
            <p className="text-sm text-text-secondary text-center">
              業界トップ講師陣 × 担当マネージャーが、
              <br />
              案件獲得までの導線を<span className="font-bold text-text-primary">個別で設計</span>。
            </p>
          </div>
        </AnimatedSection>

        {/* ポラロイド風ビジュアルグリッド */}
        <AnimatedSection className="mb-10" delay={400}>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-3 pb-6 shadow-soft-lg text-center rotate-[-2deg]">
              <div className="text-3xl mb-2">📈</div>
              <p className="text-xs font-bold text-text-primary">成長グラフ</p>
              <p className="text-[10px] text-text-muted mt-1">フォロワー数が伸びるイメージ</p>
            </div>
            <div className="bg-white rounded-xl p-3 pb-6 shadow-soft-lg text-center rotate-[2deg]">
              <div className="text-3xl mb-2">🎓</div>
              <p className="text-xs font-bold text-text-primary">講習風景</p>
              <p className="text-[10px] text-text-muted mt-1">トップ講師による直接指導</p>
            </div>
            <div className="bg-white rounded-xl p-3 pb-6 shadow-soft-lg text-center rotate-[1deg]">
              <div className="text-3xl mb-2">🎬</div>
              <p className="text-xs font-bold text-text-primary">案件撮影風景</p>
              <p className="text-[10px] text-text-muted mt-1">プロの現場で学ぶ</p>
            </div>
            <div className="bg-white rounded-xl p-3 pb-6 shadow-soft-lg text-center rotate-[-1deg]">
              <div className="text-3xl mb-2">⭐</div>
              <p className="text-xs font-bold text-text-primary">実績カット</p>
              <p className="text-[10px] text-text-muted mt-1">専属クリエイターの成果</p>
            </div>
          </div>
        </AnimatedSection>

        {/* マイクロコピー吹き出し + CTAボタン */}
        <AnimatedSection className="text-center" delay={500}>
          <div className="relative inline-block mb-3">
            <div className="bg-warm-beige text-text-primary text-xs font-bold px-4 py-2 rounded-full">
              ＼ 未経験歓迎・スマホひとつでOK ／
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-warm-beige rotate-45" />
          </div>
          <Button size="xl" className="shadow-coral w-full">
            <span className="mr-2">オーディションに応募する</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </AnimatedSection>

        {/* スクロールインジケーター */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
