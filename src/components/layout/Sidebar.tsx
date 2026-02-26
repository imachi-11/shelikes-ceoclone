'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { id: 'hero', label: 'TOP' },
  { id: 'empathy', label: '悩み' },
  { id: 'lessons', label: 'レッスン' },
  { id: 'manager', label: 'マネージャー' },
  { id: 'instructors', label: '講師陣' },
  { id: 'deals', label: '案件獲得' },
  { id: 'community', label: 'コミュニティ' },
  { id: 'others', label: 'その他' },
  { id: 'achievements', label: '実績' },
  { id: 'closing', label: '応募' },
]

export function Sidebar() {
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* ===== 左サイドパネル ===== */}
      <aside className="hidden lg:flex fixed top-0 left-0 w-[calc((100vw-400px)/2)] h-screen z-30 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-warm-ivory via-warm-beige/60 to-background-beige">
        {/* 装飾 */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-primary-light/15 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary-light/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-warm-cream/40 rounded-full blur-2xl" />

        <div className="relative z-10 px-6 xl:px-10 w-full max-w-[360px] ml-auto mr-8 xl:mr-12">
          {/* ブランディング */}
          <div className="text-center mb-6">
            <p className="font-handwriting text-3xl xl:text-4xl text-primary mb-1">
              BitStar Next
            </p>
            <p className="text-base font-bold text-text-primary tracking-wider font-serif">
              Audition
            </p>
          </div>

          {/* キャッチコピー */}
          <div className="text-center mb-6">
            <p className="text-xs text-text-secondary leading-relaxed mb-2">
              未経験でも、経験者でも。
            </p>
            <h2 className="text-lg xl:text-xl font-bold text-text-primary leading-relaxed font-serif">
              <span className="text-primary">本気で伸ばしたい</span>
              <br />
              あなたへ。
            </h2>
          </div>

          {/* CTAボタン */}
          <div className="text-center mb-8">
            <Button
              size="lg"
              className="shadow-coral w-full"
              onClick={() => scrollTo('closing')}
            >
              <span className="mr-2 text-sm">応募する</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>

          {/* ナビゲーション */}
          <nav>
            <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-soft p-3 space-y-0.5">
              {navItems.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={cn(
                    'block w-full text-left text-xs px-3 py-1.5 rounded-lg transition-all duration-200',
                    activeId === id
                      ? 'bg-primary text-white font-bold'
                      : 'text-text-secondary hover:bg-primary-light/30 hover:text-text-primary'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </aside>

      {/* ===== 右サイドパネル ===== */}
      <aside className="hidden lg:flex fixed top-0 right-0 w-[calc((100vw-400px)/2)] h-screen z-30 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-warm-ivory via-warm-beige/60 to-background-beige">
        {/* 装飾 */}
        <div className="absolute top-20 right-10 w-28 h-28 bg-secondary-light/15 rounded-full blur-3xl" />
        <div className="absolute bottom-16 left-10 w-24 h-24 bg-primary-light/15 rounded-full blur-3xl" />
        <div className="absolute top-2/3 left-1/3 w-14 h-14 bg-warm-cream/40 rounded-full blur-2xl" />

        <div className="relative z-10 px-6 xl:px-10 w-full max-w-[360px] mr-auto ml-8 xl:ml-12">
          {/* 実績ハイライト */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-soft p-6 mb-6 text-center">
            <p className="font-handwriting text-2xl text-primary mb-3">Track Record</p>
            <p className="text-xs text-text-muted mb-1">所属総フォロワー数</p>
            <p className="text-2xl font-bold text-gradient-gold font-serif">
              1億3,000万人<span className="text-sm">以上</span>
            </p>
          </div>

          {/* 提供価値サマリー */}
          <div className="bg-white/60 backdrop-blur-md rounded-2xl shadow-soft p-5">
            <p className="text-xs font-bold text-text-primary mb-3 text-center font-serif">提供価値</p>
            <div className="space-y-2">
              {[
                { icon: '📚', text: '徹底SNSレッスン' },
                { icon: '🤝', text: 'マネージャー伴走支援' },
                { icon: '🎓', text: 'トップ講師陣' },
                { icon: '💼', text: '案件獲得まで設計' },
                { icon: '👥', text: 'コミュニティ会' },
              ].map(({ icon, text }, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/50 rounded-lg px-3 py-2">
                  <span className="text-sm">{icon}</span>
                  <span className="text-xs text-text-secondary">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
