"use client";

import React, { useState } from "react";
import { ArrowRight, FileText, BarChart2, Zap, Check, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const BENEFITS = [
  { icon: FileText, label: "Raport PDF personalizat generat instant" },
  { icon: BarChart2, label: "Scor calculat pe 10 categorii de maturitate" },
  { icon: Zap, label: "Top 3 acțiuni concrete pentru luna viitoare" },
];

const OPTIONS = [
  "Mai puțin de 1 oră",
  "Între 1 și 3 ore",
  "Mai mult de 3 ore",
  "Nu știu exact",
];

export function AssessmentCta() {
  const [selected, setSelected] = useState<number | null>(1);
  const router = useRouter();

  return (
    <section
      className="py-28 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #064e3b 0%, #047857 30%, #0d9488 70%, #0f766e 100%)" }}
    >
      {/* Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-15%] right-[5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30"
          style={{ background: "radial-gradient(circle, rgba(52,211,153,0.5), transparent)" }} />
        <div className="absolute bottom-[-15%] left-[5%] w-[500px] h-[500px] rounded-full blur-[100px] opacity-25"
          style={{ background: "radial-gradient(circle, rgba(251,191,36,0.40), transparent)" }} />
        <div className="absolute inset-0 bg-dot-em opacity-10" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-300/25 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="max-w-xl"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-5"
              style={{
                background: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.20)",
                color: "rgba(167,243,208,0.95)"
              }}
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Auto-Evaluare Rapidă — Gratuit
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-[1.05]">
              Știi exact{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #6ee7b7, #fde68a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}
              >
                unde pierzi<br />bani?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-emerald-100 mb-8 leading-relaxed">
              Completează chestionarul de 10 minute. Primești instant un raport PDF cu punctele slabe și un plan de prioritizare clar.
            </p>

            <ul className="space-y-4 mb-10">
              {BENEFITS.map((b, i) => {
                const Icon = b.icon;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.15)" }}
                    >
                      <Icon className="h-4 w-4 text-emerald-200" />
                    </div>
                    <span className="text-sm font-semibold text-emerald-100">{b.label}</span>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/chestionare"
              className="inline-flex h-[52px] items-center gap-2 rounded-full px-8 text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg, #f97316 0%, #fbbf24 100%)",
                boxShadow: "0 8px 28px rgba(249,115,22,0.40)",
                color: "white"
              }}
            >
              Începe evaluarea gratuită <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* RIGHT: Interactive quiz card */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative"
          >
            <div
              className="absolute inset-0 rounded-3xl blur-2xl opacity-25"
              style={{ background: "linear-gradient(135deg, rgba(52,211,153,0.5), rgba(251,191,36,0.30))" }}
            />
            <div
              className="relative rounded-3xl p-8 overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.14)"
              }}
            >
              {/* Progress */}
              <div className="flex justify-between text-[11px] font-bold mb-2">
                <span className="text-emerald-200 uppercase tracking-widest">Întrebarea 1 din 12</span>
                <span className="text-amber-300">8%</span>
              </div>
              <div className="w-full h-1.5 rounded-full mb-7" style={{ background: "rgba(255,255,255,0.10)" }}>
                <div className="h-1.5 rounded-full" style={{ width: "8%", background: "linear-gradient(90deg, #34d399, #fbbf24)" }} />
              </div>

              <h3 className="text-base font-bold text-white mb-5 leading-snug">
                Cât timp pierde echipa ta zilnic pe task-uri manuale și introducere de date?
              </h3>

              <div className="space-y-3">
                {OPTIONS.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelected(idx);
                      if (typeof window !== "undefined") {
                        sessionStorage.setItem("prefilled_first_answer", opt);
                      }
                      setTimeout(() => router.push("/chestionare/evaluare-maturitate-digitala"), 350);
                    }}
                    className="w-full flex items-center justify-between p-4 rounded-xl text-left text-xs font-bold transition-all duration-200"
                    style={{
                      background: selected === idx
                        ? "linear-gradient(135deg, rgba(16,185,129,0.30), rgba(52,211,153,0.20))"
                        : "rgba(255,255,255,0.05)",
                      border: selected === idx
                        ? "1px solid rgba(52,211,153,0.55)"
                        : "1px solid rgba(255,255,255,0.08)",
                      color: selected === idx ? "#6ee7b7" : "rgba(255,255,255,0.75)"
                    }}
                  >
                    {opt}
                    <div
                      className="flex h-5 w-5 items-center justify-center rounded-full border transition-all"
                      style={{
                        border: selected === idx ? "2px solid rgba(52,211,153,0.90)" : "2px solid rgba(255,255,255,0.20)",
                        background: selected === idx ? "rgba(16,185,129,0.70)" : "transparent"
                      }}
                    >
                      {selected === idx && <Check className="h-3 w-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-[11px] text-emerald-300/70 justify-center font-medium">
                <Lock className="size-3" />
                Răspunsurile tale sunt anonime și confidențiale.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
