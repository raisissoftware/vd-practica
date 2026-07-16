import * as React from "react";
import { cn } from "@/lib/utils";

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 select-none", className)} {...props}>
      {/* Abstract geometric flow icon */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full float-slow"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logo-cyan-rose" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
            <linearGradient id="logo-rose-violet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          
          {/* Overlapping rounded squares with gradient */}
          <rect
            x="15"
            y="15"
            width="55"
            height="55"
            rx="16"
            transform="rotate(15 50 50)"
            stroke="url(#logo-cyan-rose)"
            strokeWidth="8"
            strokeLinecap="round"
            className="opacity-70"
          />
          <rect
            x="30"
            y="30"
            width="55"
            height="55"
            rx="16"
            transform="rotate(45 50 50)"
            stroke="url(#logo-rose-violet)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Central dot */}
          <circle cx="50" cy="50" r="8" fill="#f43f5e" />
        </svg>
      </div>

      {/* Modern styled brand text */}
      <div className="flex flex-col">
        <span
          className="text-lg font-black tracking-tight leading-none text-slate-900 dark:text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          VD<span className="text-[#f43f5e]">.</span>
        </span>
        <span
          className="text-[9px] font-bold uppercase tracking-widest text-slate-400 leading-none mt-1"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          NEXUS FLOW
        </span>
      </div>
    </div>
  );
}
