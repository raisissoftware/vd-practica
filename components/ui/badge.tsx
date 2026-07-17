import * as React from "react"
import { VariantProps, cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F] border-0 shadow-mango-sm",
        secondary:
          "bg-[#F0F7E6] text-[#7FA34A] border border-[#94B95C]/30 hover:bg-[#DFF0C4]",
        green:
          "bg-gradient-to-r from-[#94B95C] to-[#7FA34A] text-white border-0",
        destructive:
          "bg-[#FEF2EF] text-[#E87A63] border border-[#E87A63]/30 hover:bg-[#FDE0D9]",
        outline:
          "border border-[#F1E8DA] text-[#6C665F] bg-white hover:bg-[#FFF9F1]",
        mango:
          "bg-[#FFF3D6] text-[#C47D20] border border-[#F7B44A]/30",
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
