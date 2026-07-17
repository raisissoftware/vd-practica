"use client";

import React from "react";
import { ClipboardCheck, Rocket, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Evaluare & Audit",
    description: "Completăm împreună chestionarul de maturitate digitală. Identificăm problemele și unde poți salva bani și timp.",
    timeframe: "1-2 săptămâni",
    accentColor: "#F7B44A",
    bgColor: "#FFF3D6",
    badgeBg: "#FFF3D6",
    badgeText: "#C47D20",
    badgeBorder: "#F7B44A40",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Strategie & Arhitectură",
    description: "Propunem soluțiile tehnice potrivite (CRM, ERP, automatizări) și planul detaliat de acțiune cu ROI clar.",
    timeframe: "2-4 săptămâni",
    accentColor: "#94B95C",
    bgColor: "#F0F7E6",
    badgeBg: "#F0F7E6",
    badgeText: "#7FA34A",
    badgeBorder: "#94B95C40",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Implementare",
    description: "Dezvoltăm, integrăm și testăm soluțiile. Echipa ta primește training complet pentru utilizarea noilor sisteme.",
    timeframe: "1-3 luni",
    accentColor: "#E87A63",
    bgColor: "#FEF2EF",
    badgeBg: "#FEF2EF",
    badgeText: "#E87A63",
    badgeBorder: "#E87A6340",
  },
];

export function HowItWorksTimeline() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 16
      }
    }
  };

  return (
    <section className="py-24 md:py-36 bg-white relative overflow-hidden">
      {/* Subtle warm tint */}
      <div className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage: "radial-gradient(circle, #F7B44A15 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-8 relative">
        {/* Title Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#F0F7E6] border border-[#94B95C]/30 px-3 py-1 text-xs font-bold text-[#7FA34A] uppercase tracking-wider mb-4">
              Procesul Nostru
            </span>
            <h2 className="mt-3 font-urban text-4xl font-extrabold tracking-tight sm:text-5xl text-[#3B352F] leading-none">
              3 pași până la transformare
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#6C665F] leading-relaxed text-balance">
              Digitalizarea este procesul prin care tehnologia devine inima companiei tale. Iată cum lucrăm împreună, transparent și eficient.
            </p>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line desktop */}
          <div className="absolute top-12 left-0 right-0 hidden lg:block h-[2px] bg-gradient-to-r from-[#F7B44A] via-[#94B95C] to-[#E87A63] opacity-20" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-10 lg:grid-cols-3 lg:gap-8"
          >
            {STEPS.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="relative flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  {/* Icon node */}
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-none border-[6px] border-[#FFF9F1] shadow-warm-md mb-6 transition-all duration-300 group-hover:scale-105"
                    style={{ backgroundColor: step.bgColor }}
                  >
                    {/* Step number badge */}
                    <div
                      className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-none text-xs font-black text-white shadow-sm"
                      style={{ backgroundColor: step.accentColor }}
                    >
                      {step.number}
                    </div>
                    <IconComp className="h-8 w-8" style={{ color: step.accentColor }} />
                  </div>

                  {/* Timeframe Badge */}
                  <div
                    className="mb-4 inline-flex items-center rounded-none border px-3 py-1 text-[11px] font-bold"
                    style={{
                      backgroundColor: step.badgeBg,
                      color: step.badgeText,
                      borderColor: step.badgeBorder,
                    }}
                  >
                    Durată: {step.timeframe}
                  </div>

                  <h3 className="mb-3 font-urban text-xl font-extrabold text-[#3B352F]">{step.title}</h3>
                  <p className="text-[#6C665F] text-sm leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
