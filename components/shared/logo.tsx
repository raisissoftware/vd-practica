import * as React from "react";
import { cn } from "@/lib/utils";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  showText?: boolean;
  className?: string;
}

export function Logo({ className, showText = true, ...props }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {/* Futuristic Digitalization Icon - isometric tech block & upward growth arrow */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
        {...props}
      >
        <defs>
          <linearGradient id="mangoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7B44A" />
            <stop offset="100%" stopColor="#F6D85A" />
          </linearGradient>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94B95C" />
            <stop offset="100%" stopColor="#7FA34A" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Isometric 3D Hexagon / Tech Block */}
        {/* Left facet */}
        <path
          d="M18 5 L6 12 L6 24 L18 31 L18 18 Z"
          fill="url(#mangoGrad)"
          opacity="0.9"
        />
        {/* Right facet */}
        <path
          d="M18 5 L30 12 L30 24 L18 31 L18 18 Z"
          fill="url(#leafGrad)"
          opacity="0.9"
        />
        
        {/* Futuristic Connecting tech lines / circuit tracks */}
        <path
          d="M18 5 L18 31"
          stroke="#FFF"
          strokeWidth="1.2"
          opacity="0.4"
        />
        <path
          d="M6 12 L18 18 L30 12"
          stroke="#FFF"
          strokeWidth="1.2"
          opacity="0.4"
        />

        {/* Upward dynamic digitalizing arrow */}
        <path
          d="M13 22 L18 17 L23 22"
          stroke="#FFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />
        <path
          d="M18 17 L18 25"
          stroke="#FFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* Tech Nodes (dots) on vertices */}
        <circle cx="18" cy="5" r="2" fill="#FFF" />
        <circle cx="6" cy="12" r="1.5" fill="#FFF" />
        <circle cx="30" cy="12" r="1.5" fill="#FFF" />
        <circle cx="6" cy="24" r="1.5" fill="#FFF" />
        <circle cx="30" cy="24" r="1.5" fill="#FFF" />
        <circle cx="18" cy="31" r="2" fill="#FFF" />
        <circle cx="18" cy="18" r="1.5" fill="#FFF" />
      </svg>

      {showText && (
        <span className="font-heading font-extrabold text-sm leading-tight tracking-tight whitespace-nowrap">
          <span className="text-[#9E9287]">Vreau</span><span className="bg-gradient-to-r from-[#F7B44A] to-[#7FA34A] bg-clip-text text-transparent print:text-[#3B352F]">Digitalizare</span>
        </span>
      )}
    </div>
  );
}
