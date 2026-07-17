import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-none border border-[#F1E8DA] bg-white px-4 py-2 text-sm text-[#3B352F] ring-offset-background transition-all duration-200",
          "placeholder:text-[#6C665F]/60",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium",
          "focus-visible:outline-none focus-visible:border-[#7FA34A] focus-visible:ring-2 focus-visible:ring-[#7FA34A]/20 focus-visible:ring-offset-0",
          "hover:border-[#F7B44A]/60",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[#FFF9F1]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
