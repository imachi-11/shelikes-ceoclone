'use client'

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CTAButtonProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'secondary' | 'outline'
  size?: 'default' | 'lg' | 'xl'
  onClick?: () => void
  href?: string
  arrowIcon?: boolean
}

/**
 * CTAボタンコンポーネント
 * ホバー時のアニメーションと統一されたスタイルを提供
 */
export function CTAButton({
  children,
  className,
  variant = 'default',
  size = 'lg',
  onClick,
  href,
  arrowIcon = true,
}: CTAButtonProps) {
  const buttonContent = (
    <>
      {children}
      {arrowIcon && (
        <svg
          className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1"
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
      )}
    </>
  )

  if (href) {
    return (
      <a href={href}>
        <Button
          variant={variant}
          size={size}
          className={cn('group', className)}
        >
          {buttonContent}
        </Button>
      </a>
    )
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={cn('group', className)}
      onClick={onClick}
    >
      {buttonContent}
    </Button>
  )
}
