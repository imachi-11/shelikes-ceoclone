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
        outlineWarm: "border-2 border-secondary text-secondary bg-transparent",
        coral: "bg-primary-light text-primary-dark",
        warm: "bg-secondary-light text-secondary-dark",
        gradient: "bg-gradient-cta text-white shadow-coral",
        no1: "bg-gradient-cta text-white shadow-coral text-sm px-4 py-2",
        gold: "bg-gradient-gold text-white shadow-gold",
        terracotta: "bg-secondary text-white shadow-warm",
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
