'use client'

import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: 'fade-in-up' | 'fade-in' | 'slide-left' | 'slide-right'
}

/**
 * スクロールアニメーション付きセクションラッパー
 * 要素が画面内に入ったときにアニメーションを実行
 */
export function AnimatedSection({
  children,
  className,
  delay = 0,
  animation = 'fade-in-up',
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
    once: true,
  })

  const animationClasses = {
    'fade-in-up': 'animate-fade-in-up',
    'fade-in': 'animate-fade-in',
    'slide-left': 'animate-fade-in-up',
    'slide-right': 'animate-fade-in-up',
  }

  return (
    <div
      ref={ref}
      className={cn(
        'opacity-0',
        isVisible && animationClasses[animation],
        className
      )}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'forwards',
      }}
    >
      {children}
    </div>
  )
}
