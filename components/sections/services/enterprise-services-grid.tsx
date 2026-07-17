"use client";

import React from "react";
import { ClipboardList, Network, CloudCog, Landmark, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    title: "Audit Digital & Chestionare Inteligente",
    description: "Mapăm exact procesele din compania ta și identificăm zonele cu cel mai mare potențial de eficientizare și reducere a costurilor.",
    icon: ClipboardList,
    focusStack: ["Evaluare maturitate digitală", "Colectare inteligentă date", "Analiză operațională", "Recomandări automatizate"],
    href: "/servicii/audit-digital",
    accentColor: "text-[#F7B44A]",
    bgAccent: "bg-[#FFF3D6] group-hover:bg-[#F7B44A]/20",
    borderAccent: "group-hover:border-[#F7B44A]/30",
  },
  {
    title: "Automatizări Business & Integrări API",
    description: "Eliminăm eroarea umană și task-urile repetitive conectând sistemele izolate (facturare, vânzări, logistică) într-un flux centralizat.",
    icon: Network,
    focusStack: ["Automatizare procese", "Integrare ERP/CRM", "Workflow orchestration", "Sincronizare platforme"],
    href: "/servicii/automatizari",
    accentColor: "text-[#7FA34A]",
    bgAccent: "bg-[#F0F7E6] group-hover:bg-[#7FA34A]/20",
    borderAccent: "group-hover:border-[#7FA34A]/30",
  },
  {
    title: "Infrastructură Cloud & Securitate",
    description: "Mutăm ecosistemul companiei într-un mediu cloud scalabil, protejând datele sensibile cu cele mai înalte standarde de securitate.",
    icon: CloudCog,
    focusStack: ["Migrare cloud", "Arhitectură scalabilă", "Backup & Disaster Recovery", "Conformitate GDPR"],
    href: "/servicii/infrastructura-cloud",
    accentColor: "text-[#E87A63]",
    bgAccent: "bg-[#FEF2EF] group-hover:bg-[#E87A63]/20",
    borderAccent: "group-hover:border-[#E87A63]/30",
  },
  {
    title: "Consultanță Digitalizare & Fonduri IMM",
    description: "Te ajutăm să construiești roadmap-ul tehnologic și să accesezi finanțări guvernamentale sau europene (ex: PNRR) pentru digitalizare.",
    icon: Landmark,
    focusStack: ["Finanțări PNRR", "Strategie digitalizare", "Roadmap tehnologic", "Optimizare costuri"],
    href: "/servicii/consultanta-fonduri",
    accentColor: "text-[#7FA34A]",
    bgAccent: "bg-[#F0F7E6] group-hover:bg-[#7FA34A]/20",
    borderAccent: "group-hover:border-[#7FA34A]/30",
  },
];

export function EnterpriseServicesGrid() {
  return (
    <section id="servicii-principale" className="py-20 md:py-24 bg-white scroll-mt-20">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={cn(
                "group relative flex flex-col rounded-3xl border border-[#F1E8DA] bg-white p-8 shadow-warm-sm transition-all duration-300",
                "hover:-translate-y-1 hover:shadow-warm-md",
                service.borderAccent
              )}
            >
              {/* Icon */}
              <div className={cn("mb-6 flex size-14 items-center justify-center rounded-2xl border border-[#F1E8DA]/20 transition-colors duration-300", service.bgAccent)}>
                <service.icon className={cn("size-7", service.accentColor)} />
              </div>

              {/* Text content */}
              <h3 className="mb-3 font-heading text-2xl font-bold tracking-tight text-[#3B352F]">
                {service.title}
              </h3>
              <p className="mb-8 text-base text-[#6C665F] leading-relaxed flex-1">
                {service.description}
              </p>

              {/* Focus Stack List */}
              <div className="mb-8 rounded-xl bg-[#FFF9F1] p-5 border border-[#F1E8DA]/50">
                <p className="text-xs font-bold uppercase tracking-widest text-[#6C665F] mb-4">
                  Tech / Focus Stack
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                  {service.focusStack.map((item, i) => (
                    <li key={i} className="flex items-center text-sm font-medium text-[#3B352F]/80">
                      <span className={cn("mr-2 size-1.5 rounded-full", "bg-[#6C665F]/20 group-hover:bg-[#6C665F]/50 transition-colors")} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Link */}
              <div className="mt-auto pt-2">
                <Link
                  href={service.href}
                  className="inline-flex items-center text-sm font-bold text-[#3B352F] transition-colors hover:text-[#7FA34A]"
                >
                  Vezi detalii soluție
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
