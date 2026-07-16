"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none select-none bg-background transition-colors duration-500">
      <div 
        className="absolute inset-0 opacity-[0.5] dark:opacity-[0.2]"
        style={{
          backgroundImage: "linear-gradient(hsl(var(--grid-line)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--grid-line)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at top, black 20%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black 20%, transparent 80%)"
        }}
      />
      
      <motion.div
        animate={shouldReduceMotion ? { opacity: 0.3, scale: 1 } : {
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[140px]"
        style={{ background: "hsl(var(--glow-primary))" }}
      />
      
      <motion.div
        animate={shouldReduceMotion ? { opacity: 0.2, scale: 1 } : {
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute top-[20%] right-[0%] w-[50%] h-[70%] rounded-full blur-[160px]"
        style={{ background: "hsl(var(--glow-primary))" }}
      />
    </div>
  );
}
