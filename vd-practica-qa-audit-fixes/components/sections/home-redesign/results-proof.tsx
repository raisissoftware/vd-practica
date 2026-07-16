"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star, TrendingDown, Zap, Clock } from "lucide-react";

const METRICS = [
  {
    value: "-60%",
    label: "Timp manual economisit",
    desc: "în primele 4 săptămâni de implementare",
    icon: TrendingDown,
    gradient: "from-emerald-500 to-teal-400",
    glow: "rgba(16,185,129,0.25)",
    textColor: "#059669",
  },
  {
    value: "3.2×",
    label: "Viteză procese interne",
    desc: "prin automatizări și integrări sisteme",
    icon: Zap,
    gradient: "from-orange-400 to-amber-400",
    glow: "rgba(249,115,22,0.25)",
    textColor: "#ea580c",
  },
  {
    value: "5.8 luni",
    label: "Timp mediu recuperare ROI",
    desc: "calculat transparent în faza de strategie",
    icon: Clock,
    gradient: "from-teal-500 to-cyan-400",
    glow: "rgba(20,184,166,0.25)",
    textColor: "#0d9488",
  },
];

const TESTIMONIALS = [
  {
    quote: "Aplicația personalizată a eliminat complet Excel-urile. Acum știm în timp real statusul fiecărei comenzi. E o transformare totală.",
    name: "Alexandru M.",
    role: "CEO",
    company: "Producție Mobilier",
    initials: "AM",
    stars: 5,
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    quote: "Nu credeam că digitalizarea poate fi atât de nedureroasă. Evaluarea gratuită ne-a deschis ochii, implementarea a mers impecabil.",
    name: "Diana T.",
    role: "Director Operațional",
    company: "Logistică & Transport",
    initials: "DT",
    stars: 5,
    gradient: "from-orange-400 to-amber-400",
  },
  {
    quote: "Am automatizat emiterea facturilor și rapoartele zilnice. Am salvat 20 de ore pe săptămână pentru echipa de 5 oameni.",
    name: "Mihai C.",
    role: "Fondator",
    company: "E-commerce & IT",
    initials: "MC",
    stars: 5,
    gradient: "from-teal-500 to-cyan-400",
  },
];

export function ResultsAndProof() {
  return (
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[10%] right-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-25"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.14), transparent)" }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="badge-em mb-4 inline-flex">Rezultate Măsurabile</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-slate-900">
            Ce obțin companiile după{" "}
            <span className="text-brand">digitalizare</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Nu vindem tehnologie. Livrăm rezultate de business măsurabile, direct în profitul și eficiența ta.
          </p>
        </motion.div>

        {/* Metrics */}
        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {METRICS.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-white transition-all duration-300 card-premium"
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white bg-gradient-to-br ${m.gradient}`}
                  style={{ boxShadow: `0 6px 20px ${m.glow}` }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-4xl md:text-5xl font-black mb-2 tracking-tighter" style={{ color: m.textColor }}>
                  {m.value}
                </span>
                <span className="text-base font-bold text-slate-800 mb-2">{m.label}</span>
                <span className="text-sm text-slate-500 leading-relaxed">{m.desc}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex flex-col p-8 rounded-2xl bg-white transition-all duration-300 card-premium"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <Quote className="absolute top-6 right-6 h-8 w-8 text-emerald-100 rotate-180" />
              <p className="text-slate-700 leading-relaxed mb-8 flex-1 italic text-sm">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3.5 mt-auto pt-4" style={{ borderTop: "1px solid rgba(220,235,225,0.8)" }}>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-white font-bold text-sm bg-gradient-to-br ${t.gradient}`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
