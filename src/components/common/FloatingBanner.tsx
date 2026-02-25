'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { X } from 'lucide-react'

/**
 * フローティングバナーコンポーネント
 * 画面下部に固定表示されるCTAバナー
 */
export function FloatingBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)

  // スクロール量に応じて表示
  useEffect(() => {
    const handleScroll = () => {
      // 300px以上スクロールしたら表示
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isClosed) return null

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300',
        isVisible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="bg-white border-t-2 border-primary shadow-soft-lg">
        <div className="max-w-screen-lg mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* 閉じるボタン */}
          <button
            onClick={() => setIsClosed(true)}
            className="absolute top-2 right-2 text-text-muted hover:text-text-primary transition-colors md:static md:order-last"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>

          {/* テキスト */}
          <div className="flex-1">
            <p className="text-sm md:text-base font-bold text-text-primary">
              <span className="text-primary">＼ 期間限定 ／</span>
              <span className="ml-2">無料体験レッスン受付中</span>
            </p>
            <p className="text-xs text-text-secondary hidden md:block">
              今なら入会金が最大50,000円OFF！
            </p>
          </div>

          {/* CTAボタン */}
          <Button
            size="sm"
            className="whitespace-nowrap"
          >
            無料で体験する
          </Button>
        </div>
      </div>
    </div>
  )
}
