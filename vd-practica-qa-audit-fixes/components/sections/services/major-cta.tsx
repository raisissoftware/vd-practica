"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function MajorCta() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdfa 100%)" }}
    >
      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl text-center"
          style={{
            background: "linear-gradient(135deg, #06b6d4 0%, #f43f5e 50%, #8b5cf6 100%)",
            boxShadow: "0 24px 80px rgba(6, 182, 212, 0.25), 0 8px 32px rgba(0,0,0,0.08)",
            padding: "4rem 2.5rem"
          }}
        >
          {/* Ambient decor */}
          <div className="absolute inset-0 bg-dot-em opacity-[0.08]" />

          {/* Badge */}
          <div className="relative flex justify-center mb-6">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "white"
              }}
            >
              <Sparkles className="size-3 animate-spin" style={{ animationDuration: "3s" }} />
              Consultanță Gratuită
            </span>
          </div>

          <h2 className="relative text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Transformarea companiei tale începe azi
          </h2>

          <p className="relative text-cyan-50 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Programează o discuție tehnică gratuită de 15 minute. Experții noștri îți vor recomanda pașii concreți spre o afacere digitalizată, scalabilă și profitabilă.
          </p>

          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/chestionare"
              className="w-full sm:w-auto inline-flex h-13 items-center justify-center gap-2 rounded-full font-bold text-slate-800 transition-all hover:scale-[1.04] active:scale-[0.97]"
              style={{
                paddingLeft: "2rem",
                paddingRight: "2rem",
                background: "white",
                height: "52px"
              }}
            >
              <Calendar className="h-5 w-5 text-rose-500" />
              Auto-Evaluare Rapidă
            </Link>

            <Link
              href="/chestionare"
              className="w-full sm:w-auto inline-flex h-13 items-center justify-center gap-2 rounded-full font-bold text-white backdrop-blur-sm transition-all hover:scale-[1.03]"
              style={{
                paddingLeft: "2.5rem",
                paddingRight: "2.5rem",
                background: "rgba(255,255,255,0.15)",
                border: "1.5px solid rgba(255,255,255,0.25)",
                height: "52px"
              }}
            >
              Începe Acum <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
