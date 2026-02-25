'use client'

import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number  // 要素が何%表示されたら発火するか
  rootMargin?: string // マージン
  once?: boolean      // 一度だけ発火するか
}

/**
 * スクロールアニメーション用のカスタムフック
 * 要素が画面内に入ったときにアニメーションをトリガー
 */
export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
) {
  const { threshold = 0.1, rootMargin = '0px', once = true } = options
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) {
            observer.unobserve(element)
          }
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, once])

  return { ref, isVisible }
}

/**
 * 複数要素のスタガードアニメーション用フック
 */
export function useStaggeredAnimation(
  itemCount: number,
  baseDelay: number = 100
) {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(itemCount).fill(false)
  )

  const triggerAnimation = () => {
    if (itemCount > 0) {
      visibleItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems((prev) => {
            const newState = [...prev]
            newState[index] = true
            return newState
          })
        }, index * baseDelay)
      })
    }
  }

  return { visibleItems, triggerAnimation }
}
