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
      className="border-y border-[#F1E8DA] bg-white py-8 overflow-hidden relative"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8 mb-6 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]/60">
          Companii care au încredere în noi
        </p>
      </div>

      {/* Marquee container */}
      <div className="flex w-full overflow-hidden">
        <div className="flex w-max animate-marquee space-x-12 px-12 md:space-x-24 md:px-24">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center font-urban text-base font-black text-[#3B352F]/20 transition-all duration-300 hover:text-[#F7B44A] cursor-default select-none"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-white via-white/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-white via-white/80 to-transparent" />
    </motion.section>
  );
}
