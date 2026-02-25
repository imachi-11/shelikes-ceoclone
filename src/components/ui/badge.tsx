import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        outline: "border-2 border-primary text-primary bg-transparent",
        outlineMint: "border-2 border-secondary text-secondary bg-transparent",
        pink: "bg-primary-light text-primary",
        mint: "bg-secondary-light text-secondary-dark",
        gradient: "bg-gradient-cta text-white shadow-pink",
        no1: "bg-gradient-cta text-white shadow-pink text-sm px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
