import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[88px] w-full rounded-none border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] ring-offset-background transition-all duration-200",
          "placeholder:text-[#6C665F]/60",
          "focus-visible:outline-none focus-visible:border-[#7FA34A] focus-visible:ring-2 focus-visible:ring-[#7FA34A]/20 focus-visible:ring-offset-0",
          "hover:border-[#F7B44A]/60",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#FFF9F1]",
          "resize-none",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
