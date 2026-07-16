"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardCheck, Wrench, Rocket, Check } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Evaluare & Audit",
    desc: "Completezi chestionarul nostru de maturitate digitală în 10 minute. Primești instant un raport personalizat cu scorul tău și top 3 priorități de acțiune.",
    time: "1–2 săptămâni",
    checks: ["Raport PDF gratuit", "Scor pe 10 categorii", "Comparație industrie"],
    gradient: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.28)",
    badge: "rgba(16,185,129,0.09)",
    badgeBorder: "rgba(16,185,129,0.22)",
    badgeText: "#047857",
  },
  {
    num: "02",
    icon: Wrench,
    title: "Strategie & Plan",
    desc: "Construim împreună roadmap-ul digital: ce tehnologii, ce buget, ce termene — totul fără jargon tehnic, cu ROI calculat transparent.",
    time: "2–3 săptămâni",
    checks: ["Roadmap personalizat", "ROI estimat clar", "Plan fără surprize"],
    gradient: "from-orange-400 to-amber-400",
    glow: "rgba(249,115,22,0.25)",
    badge: "rgba(249,115,22,0.09)",
    badgeBorder: "rgba(249,115,22,0.22)",
    badgeText: "#c2410c",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Implementare",
    desc: "Soluțiile sunt integrate pas cu pas, cu training complet pentru echipa ta. Monitorizăm rezultatele și ajustăm la nevoie.",
    time: "1–3 luni",
    checks: ["Integrare treptată", "Training echipă", "Suport post-lansare"],
    gradient: "from-teal-500 to-cyan-400",
    glow: "rgba(20,184,166,0.25)",
    badge: "rgba(20,184,166,0.09)",
    badgeBorder: "rgba(20,184,166,0.22)",
    badgeText: "#0f766e",
  },
];

export function HowItWorksTimeline() {
  return (
    <section
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f0fdfa 0%, #ecfdf5 50%, #fff7ed 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[10%] right-[-5%] h-[450px] w-[450px] rounded-full blur-3xl opacity-25"
          style={{ background: "radial-gradient(circle, rgba(20,184,166,0.18), transparent)" }} />
        <div className="absolute bottom-[-5%] left-[-5%] h-[350px] w-[350px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(251,191,36,0.14), transparent)" }} />
        <div className="absolute inset-0 bg-dot-em opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="badge-em mb-4 inline-flex">
            <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
            Procesul nostru
          </span>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl text-slate-900 leading-none">
            3 pași simpli până la{" "}
            <span className="text-brand">digitalizare</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed">
            Fără birocrație, fără suprize, fără jargon tehnic. Urmărim un proces clar și transparent de la prima discuție până la livrare.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-8 lg:grid-cols-3">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 80, damping: 16, delay: idx * 0.12 }}
                className="group relative flex flex-col rounded-3xl bg-white p-8 transition-all duration-300"
                style={{
                  border: "1.5px solid rgba(220,235,225,0.8)",
                  boxShadow: "0 2px 8px rgba(16,185,129,0.04)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 50px ${step.glow}, 0 4px 16px rgba(0,0,0,0.05)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(16,185,129,0.04)";
                }}
              >
                {/* Step number watermark */}
                <span
                  className="absolute top-6 right-6 text-7xl font-black leading-none select-none"
                  style={{ color: "rgba(16,185,129,0.06)" }}
                >
                  {step.num}
                </span>

                {/* Icon */}
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-white bg-gradient-to-br ${step.gradient} shadow-md group-hover:scale-110 transition-transform duration-300`}
                  style={{ boxShadow: `0 8px 24px ${step.glow}` }}
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Time badge */}
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold mb-4"
                  style={{ background: step.badge, border: `1px solid ${step.badgeBorder}`, color: step.badgeText }}
                >
                  ⏱ {step.time}
                </span>

                <h3 className="text-xl font-extrabold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">{step.desc}</p>

                <ul className="space-y-2">
                  {step.checks.map((c, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-600">
                      <Check className="size-4 flex-shrink-0" style={{ color: step.badgeText }} />
                      {c}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
