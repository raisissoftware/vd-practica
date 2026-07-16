"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function FinalCta() {
  return (
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f0fdfa 0%, #ecfdf5 100%)" }}
    >
      <div className="mx-auto max-w-5xl px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl text-center"
          style={{
            background: "linear-gradient(135deg, #047857 0%, #059669 35%, #0d9488 70%, #0f766e 100%)",
            boxShadow: "0 24px 80px rgba(5,150,105,0.38), 0 8px 32px rgba(0,0,0,0.10)",
            padding: "4rem 2.5rem"
          }}
        >
          {/* Decor */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(255,255,255,0.06)" }} />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(251,191,36,0.12)" }} />
          <div className="absolute inset-0 bg-dot-em opacity-[0.08]" />

          {/* Badge */}
          <div className="relative flex justify-center mb-6">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", color: "rgba(167,243,208,0.95)" }}
            >
              <Sparkles className="size-3" />
              Fă primul pas azi
            </span>
          </div>

          <h2 className="relative font-black text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-[1.05]">
            Fă primul pas<br />
            <span style={{
              background: "linear-gradient(135deg, #6ee7b7, #fde68a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
              spre digitalizare
            </span>
          </h2>

          <p className="relative text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Nu lăsa concurența să te depășească. Evaluarea gratuită îți arată exact ce poți automatiza și cât poți economisi deja din luna viitoare.
          </p>

          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/chestionare"
              className="w-full sm:w-auto inline-flex h-[52px] items-center justify-center gap-2 rounded-full font-bold text-sm transition-all hover:scale-[1.04] active:scale-[0.97] duration-200"
              style={{
                paddingLeft: "2rem",
                paddingRight: "2rem",
                background: "linear-gradient(135deg, #f97316 0%, #fbbf24 100%)",
                color: "white",
                boxShadow: "0 8px 28px rgba(249,115,22,0.40)"
              }}
            >
              Începe evaluarea gratuită <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex h-[52px] items-center justify-center gap-2 rounded-full font-bold text-sm text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
              style={{
                paddingLeft: "1.5rem",
                paddingRight: "1.5rem",
                background: "rgba(255,255,255,0.10)",
                border: "1.5px solid rgba(255,255,255,0.22)"
              }}
            >
              <MessageSquare className="h-4 w-4" />
              Contactează-ne
            </Link>
          </div>

          <p className="relative mt-8 text-[11px] text-emerald-200/70 font-medium">
            🔒 Fără obligații &nbsp;·&nbsp; 100% gratuit &nbsp;·&nbsp; Rezultate instant
          </p>
        </motion.div>
      </div>
    </section>
  );
}
