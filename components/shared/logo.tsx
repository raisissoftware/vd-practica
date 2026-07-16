import * as React from "react";
import { cn } from "@/lib/utils";

export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  showText?: boolean;
  iconClassName?: string;
  textClassName?: string;
}

export function Logo({ className, showText = true, iconClassName, textClassName, ...props }: LogoProps) {
  return (
    <div className={cn("flex flex-nowrap items-center gap-2 whitespace-nowrap", className)} {...props}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("h-full w-auto aspect-square shrink-0", iconClassName)}
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7c3aed" />
            <stop offset="0.5" stopColor="#d946ef" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <path 
          d="M 0 0 H 100 V 100 H 25 V 75 H 75 V 25 H 25 V 70 H 0 Z" 
          fill="url(#logo-gradient)" 
        />
        <rect x="37.5" y="37.5" width="25" height="25" fill="url(#logo-gradient)" />
      </svg>
      {showText && (
        <span className={cn("font-heading text-lg font-bold tracking-tight text-foreground whitespace-nowrap", textClassName)}>
          Vreau<span className="text-gradient-bold">Digitalizare</span>
        </span>
      )}
    </div>
  );
}
