'use client'

import { cn } from "@/lib/utils"

interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
  titleClassName?: string
  subtitleClassName?: string
  align?: 'left' | 'center' | 'right'
  underline?: boolean
  underlineColor?: 'primary' | 'secondary'
}

/**
 * セクションタイトルコンポーネント
 * 各セクションの見出しを統一的に表示（明朝体）
 */
export function SectionTitle({
  title,
  subtitle,
  className,
  titleClassName,
  subtitleClassName,
  align = 'center',
  underline = true,
  underlineColor = 'primary',
}: SectionTitleProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  const underlineColorClass = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
  }

  return (
    <div className={cn('mb-8 md:mb-12', alignClass[align], className)}>
      <h2
        className={cn(
          'text-2xl md:text-3xl font-bold text-text-primary relative inline-block font-serif',
          titleClassName
        )}
      >
        {title}
        {underline && (
          <span
            className={cn(
              'absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full',
              underlineColorClass[underlineColor]
            )}
          />
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-text-secondary text-sm md:text-base',
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
