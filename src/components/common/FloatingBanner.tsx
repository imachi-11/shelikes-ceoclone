'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

export function FloatingBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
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
        'fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[400px] z-50 transition-transform duration-300',
        isVisible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="bg-white border-t-2 border-primary shadow-soft-lg">
        <div className="px-4 py-3 flex items-center justify-between gap-4">
          <button
            onClick={() => setIsClosed(true)}
            className="absolute top-2 right-2 text-text-muted hover:text-text-primary transition-colors md:static md:order-last"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex-1">
            <p className="text-sm font-bold text-text-primary">
              <span className="text-primary">本気で伸ばしたいなら</span>
            </p>
            <p className="text-xs text-text-secondary">
              オーディション応募受付中
            </p>
          </div>

          <Button size="sm" className="whitespace-nowrap">
            応募する
          </Button>
        </div>
      </div>
    </div>
  )
}
