import * as React from "react";
import { cva, VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ring-offset-background select-none active:scale-[0.97]",
  {
    variants: {
      variant: {
        // 🥭 Primary — mango orange gradient
        default:
          "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F] shadow-mango-sm hover:shadow-mango-md hover:scale-[1.02] hover:brightness-105 font-bold border-0",
        // 🍃 Secondary — white bg with green border
        secondary:
          "bg-white border-2 border-[#7FA34A] text-[#7FA34A] hover:bg-[#F0F7E6] hover:border-[#94B95C] hover:scale-[1.02] shadow-warm-sm font-semibold",
        // 🌿 Green filled
        green:
          "bg-gradient-to-r from-[#94B95C] to-[#7FA34A] text-white shadow-leaf-sm hover:shadow-leaf-md hover:scale-[1.02] hover:brightness-105 border-0 font-bold",
        // 🪸 Destructive / Coral
        destructive:
          "bg-[#E87A63] text-white hover:bg-[#d96950] hover:scale-[1.02] shadow-sm border-0 font-semibold",
        // Ghost
        outline:
          "border border-[#F1E8DA] bg-white text-[#3B352F] hover:bg-[#FFF9F1] hover:border-[#F7B44A]/50 hover:text-[#F7B44A] shadow-warm-sm",
        ghost:
          "text-[#6C665F] hover:bg-[#FFF9F1] hover:text-[#3B352F]",
        link:
          "underline-offset-4 hover:underline text-[#7FA34A] p-0 h-auto",
        disable:
          "border border-[#F1E8DA] bg-transparent text-[#6C665F] cursor-not-allowed opacity-60",
      },
      size: {
        default: "h-10 py-2 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-11 px-8 text-base",
        xl: "h-13 px-10 text-base",
        icon: "size-10",
      },
      rounded: {
        default: "rounded-none",
        none: "rounded-none",
        sm: "rounded-none",
        lg: "rounded-none",
        xl: "rounded-none",
        "2xl": "rounded-none",
        full: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "none",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, rounded, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
