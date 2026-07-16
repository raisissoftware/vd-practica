"use client";

import React from "react";
import { ClipboardList, Network, CloudCog, Landmark, ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const SERVICES = [
  {
    title: "Audit Digital & Chestionare Inteligente",
    description: "Mapăm exact procesele din compania ta și identificăm zonele cu cel mai mare potențial de eficientizare și reducere a costurilor.",
    icon: ClipboardList,
    focusStack: ["Evaluare maturitate digitală", "Colectare inteligentă date", "Analiză operațională", "Recomandări automatizate"],
    href: "/chestionare",
    gradient: "from-cyan-500 to-teal-500",
    accentColor: "#06b6d4",
    badgeClass: "badge-cyber-cyan",
  },
  {
    title: "Automatizări Business & Integrări API",
    description: "Eliminăm eroarea umană și task-urile repetitive conectând sistemele izolate (facturare, vânzări, logistică) într-un flux centralizat.",
    icon: Network,
    focusStack: ["Automatizare procese", "Integrare ERP/CRM", "Workflow orchestration", "Sincronizare platforme"],
    href: "/chestionare",
    gradient: "from-rose-500 to-violet-500",
    accentColor: "#f43f5e",
    badgeClass: "badge-cyber-rose",
  },
  {
    title: "Infrastructură Cloud & Securitate",
    description: "Mutăm ecosistemul companiei într-un mediu cloud scalabil, protejând datele sensibile cu cele mai înalte standarde de securitate.",
    icon: CloudCog,
    focusStack: ["Migrare cloud", "Arhitectură scalabilă", "Backup & Disaster Recovery", "Conformitate GDPR"],
    href: "/chestionare",
    gradient: "from-violet-500 to-fuchsia-500",
    accentColor: "#8b5cf6",
    badgeClass: "badge-cyber-violet",
  },
  {
    title: "Consultanță Digitalizare & Fonduri IMM",
    description: "Te ajutăm să construiești roadmap-ul tehnologic și să accesezi finanțări guvernamentale sau europene (ex: PNRR) pentru digitalizare.",
    icon: Landmark,
    focusStack: ["Finanțări PNRR", "Strategie digitalizare", "Roadmap tehnologic", "Optimizare costuri"],
    href: "/chestionare",
    gradient: "from-amber-500 to-orange-500",
    accentColor: "#f59e0b",
    badgeClass: "badge-cyber-cyan",
  },
];

export function EnterpriseServicesGrid() {
  return (
    <section
      id="servicii-principale"
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdfa 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-cyber opacity-40" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 80, damping: 15, delay: idx * 0.08 }}
                className="group relative flex flex-col rounded-3xl bg-white p-8 transition-all duration-300 border border-slate-200/80"
                style={{
                  boxShadow: "0 4px 20px -2px rgba(6, 182, 212, 0.04)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(244, 63, 94, 0.35)";
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(244, 63, 94, 0.12), 0 8px 20px -6px rgba(6, 182, 212, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(220, 230, 225, 0.8)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px -2px rgba(6, 182, 212, 0.04)";
                }}
              >
                {/* Floating Top Accent Bar */}
                <div className={`absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon */}
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-white bg-gradient-to-br ${service.gradient} shadow-md group-hover:rotate-6 transition-all duration-300`}
                >
                  <Icon className="size-6" />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="mb-8 text-slate-500 leading-relaxed text-sm flex-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {service.description}
                </p>

                {/* Focus Tech Stack */}
                <div
                  className="mb-8 rounded-2xl p-6 bg-slate-50/50 border border-slate-100"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Focus Stack
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {service.focusStack.map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                        <div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check className="size-2.5" strokeWidth={3} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <div className="mt-auto pt-2">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-500 group-hover:text-rose-600 transition-colors"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Discută cu un expert
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
