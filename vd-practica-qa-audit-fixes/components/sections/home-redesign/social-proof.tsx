"use client";

import React from "react";
import { motion } from "framer-motion";

const LOGOS = [
  "Acme Corp", "TechNova", "GlobalSys", "InnovateRO", "DataFlow",
  "CloudSync", "NextGen", "SmartSolutions", "AlphaLogix", "PioneerSystems"
];

export function SocialProofBar() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden py-10 border-y"
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f0fdfa 50%, #fff1f2 100%)",
        borderColor: "rgba(6, 182, 212, 0.12)"
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8 mb-6 text-center">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Companii care au încredere în fluxurile noastre
        </p>
      </div>

      {/* Marquee */}
      <div className="flex w-full overflow-hidden">
        <div className="flex w-max animate-marquee space-x-12 px-12 md:space-x-24 md:px-24">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center font-black text-lg transition-all duration-300 hover:scale-105"
              style={{
                background: idx % 2 === 0
                  ? "linear-gradient(135deg, #06b6d4 0%, #f43f5e 100%)"
                  : "linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: "'Space Grotesk', sans-serif"
              }}
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-white to-transparent" />
    </motion.section>
  );
}
