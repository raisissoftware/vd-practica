"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, BarChart3, Cloud, Code2, Cpu, LineChart, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

const SERVICES = [
  {
    title: "Evaluare Digitală",
    description: "Identificăm exact blocajele din procesele tale și calculăm costul lor real.",
    benefit: "Știi în 10 minute unde pierzi bani și timp zilnic.",
    icon: LineChart,
    href: "/chestionare",
    gradient: "from-emerald-500 to-teal-500",
    borderHover: "rgba(16,185,129,0.40)",
    iconShadow: "rgba(16,185,129,0.30)",
    textColor: "#059669",
    pillBg: "rgba(16,185,129,0.08)",
    pillBorder: "rgba(16,185,129,0.18)",
  },
  {
    title: "Automatizări Procese",
    description: "Eliminăm task-urile manuale repetitive care consumă ore din ziua echipei.",
    benefit: "Angajații se concentrează pe muncă strategică, nu pe copy-paste.",
    icon: Cpu,
    href: "/services",
    gradient: "from-orange-400 to-amber-400",
    borderHover: "rgba(249,115,22,0.40)",
    iconShadow: "rgba(249,115,22,0.28)",
    textColor: "#ea580c",
    pillBg: "rgba(249,115,22,0.08)",
    pillBorder: "rgba(249,115,22,0.20)",
  },
  {
    title: "Dezvoltare Software",
    description: "Aplicații custom construite exact pe procesele și nevoile companiei tale.",
    benefit: "Software care se adaptează la tine, nu invers.",
    icon: Code2,
    href: "/services",
    gradient: "from-teal-500 to-cyan-400",
    borderHover: "rgba(20,184,166,0.40)",
    iconShadow: "rgba(20,184,166,0.28)",
    textColor: "#0d9488",
    pillBg: "rgba(20,184,166,0.08)",
    pillBorder: "rgba(20,184,166,0.20)",
  },
  {
    title: "Migrare Cloud",
    description: "Infrastructură modernă, scalabilă și sigură în cloud.",
    benefit: "Acces la date 24/7, costuri server reduse, zero downtime.",
    icon: Cloud,
    href: "/services",
    gradient: "from-sky-400 to-blue-400",
    borderHover: "rgba(56,189,248,0.40)",
    iconShadow: "rgba(56,189,248,0.28)",
    textColor: "#0369a1",
    pillBg: "rgba(56,189,248,0.08)",
    pillBorder: "rgba(56,189,248,0.20)",
  },
  {
    title: "Securitate Cibernetică",
    description: "Protecție completă a datelor, auditare și conformitate GDPR.",
    benefit: "Dormii liniștit — datele clienților tăi sunt în siguranță.",
    icon: ShieldCheck,
    href: "/services",
    gradient: "from-violet-500 to-purple-500",
    borderHover: "rgba(124,58,237,0.35)",
    iconShadow: "rgba(124,58,237,0.25)",
    textColor: "#7c3aed",
    pillBg: "rgba(124,58,237,0.08)",
    pillBorder: "rgba(124,58,237,0.18)",
  },
  {
    title: "Analiză de Date (BI)",
    description: "Transformăm datele brute în decizii strategice vizualizate clar.",
    benefit: "Management bazat pe cifre reale, nu pe intuiție.",
    icon: BarChart3,
    href: "/services",
    gradient: "from-rose-400 to-pink-400",
    borderHover: "rgba(251,113,133,0.38)",
    iconShadow: "rgba(251,113,133,0.25)",
    textColor: "#be123c",
    pillBg: "rgba(251,113,133,0.08)",
    pillBorder: "rgba(251,113,133,0.18)",
  },
];

export function ServicesGrid() {
  return (
    <section
      className="py-24 md:py-36 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdf4 60%, #f0fdfa 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[10%] right-[-5%] h-[500px] w-[500px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.14), transparent)" }} />
        <div className="absolute bottom-[5%] left-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12), transparent)" }} />
        <div className="absolute inset-0 bg-grid-em opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-2xl"
        >
          <span className="badge-em mb-4 inline-flex">
            <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
            Ce facem concret
          </span>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl text-slate-900 leading-none">
            Servicii construite<br />
            <span className="text-brand">pentru rezultate</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed">
            De la auditul inițial la implementarea completă — soluții tehnice concrete pentru probleme reale de business.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 80, damping: 16, delay: idx * 0.07 }}
                className="group relative flex flex-col rounded-2xl bg-white p-7 transition-all duration-300"
                style={{
                  border: "1.5px solid rgba(220,230,225,0.8)",
                  boxShadow: "0 2px 8px rgba(16,185,129,0.04)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = svc.borderHover;
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = `0 20px 50px ${svc.iconShadow}, 0 4px 16px rgba(0,0,0,0.05)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(220,230,225,0.8)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(16,185,129,0.04)";
                }}
              >
                {/* Left accent bar */}
                <div
                  className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-gradient-to-b ${svc.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Icon */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-white bg-gradient-to-br ${svc.gradient} shadow-md group-hover:scale-110 transition-transform duration-300`}
                  style={{ boxShadow: `0 6px 20px ${svc.iconShadow}` }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mb-2.5 text-lg font-bold text-slate-900">{svc.title}</h3>

                {/* Desc / benefit flip */}
                <div className="relative min-h-[64px] mb-5 flex-1 overflow-hidden">
                  <p className="text-slate-500 text-[13px] leading-relaxed transition-all duration-250 group-hover:opacity-0 group-hover:-translate-y-2">
                    {svc.description}
                  </p>
                  <p
                    className="absolute inset-0 text-[13px] font-semibold leading-relaxed opacity-0 translate-y-2 transition-all duration-250 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ color: svc.textColor }}
                  >
                    ✦ {svc.benefit}
                  </p>
                </div>

                <div className="mt-auto pt-4" style={{ borderTop: "1px solid rgba(220,230,225,0.8)" }}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        className="inline-flex items-center gap-1.5 text-xs font-bold transition-all duration-200 hover:gap-2.5"
                        style={{ color: svc.textColor }}
                      >
                        Detalii complete
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md rounded-2xl">
                      <DialogHeader>
                        <div
                          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white bg-gradient-to-br ${svc.gradient}`}
                          style={{ boxShadow: `0 6px 20px ${svc.iconShadow}` }}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <DialogTitle className="text-2xl font-bold text-slate-900">{svc.title}</DialogTitle>
                        <DialogDescription className="text-sm pt-2 text-slate-500 leading-relaxed">
                          {svc.description}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-3">
                        <p
                          className="text-[13px] font-semibold p-4 rounded-xl leading-relaxed"
                          style={{
                            color: svc.textColor,
                            background: svc.pillBg,
                            border: `1px solid ${svc.pillBorder}`
                          }}
                        >
                          ✦ {svc.benefit}
                        </p>
                      </div>
                      <DialogFooter>
                        <Link
                          href="/contact"
                          className="btn-em w-full sm:w-auto justify-center text-xs"
                        >
                          Programează o discuție
                        </Link>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <Link href="/services" className="btn-em inline-flex">
            Toate serviciile noastre <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
