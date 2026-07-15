"use client";

import React, { useState } from "react";
import { ClipboardList, Network, CloudCog, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    title: "Audit Digital & Chestionare Inteligente",
    description: "Mapăm exact procesele din compania ta și identificăm zonele cu cel mai mare potențial de eficientizare și reducere a costurilor.",
    icon: ClipboardList,
    focusStack: ["Evaluare maturitate digitală", "Colectare inteligentă date", "Analiză operațională", "Recomandări automatizate"],
    href: "/servicii/audit-digital",
    accentColor: "text-blue-500",
    bgAccent: "bg-blue-500/10 group-hover:bg-blue-500/20",
    borderAccent: "group-hover:border-blue-500/30",
    spotlightColor: "rgba(59, 130, 246, 0.12)",
    details: {
      timeline: "1-2 Săptămâni",
      roi: "Identificare economii de ~25% din bugetul operațional actual",
      deliverables: [
        "Raport complet de audit și maturitate digitală",
        "Roadmap de digitalizare pe etape prioritizate",
        "Calcul estimativ de ROI pentru investițiile propuse"
      ]
    }
  },
  {
    title: "Automatizări Business & Integrări API",
    description: "Eliminăm eroarea umană și task-urile repetitive conectând sistemele izolate (facturare, vânzări, logistică) într-un flux centralizat.",
    icon: Network,
    focusStack: ["Automatizare procese", "Integrare ERP/CRM", "Workflow orchestration", "Sincronizare platforme"],
    href: "/servicii/automatizari",
    accentColor: "text-indigo-500",
    bgAccent: "bg-indigo-500/10 group-hover:bg-indigo-500/20",
    borderAccent: "group-hover:border-indigo-500/30",
    spotlightColor: "rgba(99, 102, 241, 0.12)",
    details: {
      timeline: "2-4 Săptămâni",
      roi: "Reducerea cu 90% a timpului alocat task-urilor repetitive",
      deliverables: [
        "Integrare bidirecțională ERP, CRM, Facturare și Curierat",
        "Fluxuri automate de e-mail/SMS (status comandă, alerte stoc)",
        "Panou de monitorizare erori și reîncercare automată API"
      ]
    }
  },
  {
    title: "Infrastructură Cloud & Securitate",
    description: "Mutăm ecosistemul companiei într-un mediu cloud scalabil, protejând datele sensibile cu cele mai înalte standarde de securitate.",
    icon: CloudCog,
    focusStack: ["Migrare cloud", "Arhitectură scalabilă", "Backup & Disaster Recovery", "Conformitate GDPR"],
    href: "/servicii/infrastructura-cloud",
    accentColor: "text-teal-500",
    bgAccent: "bg-teal-500/10 group-hover:bg-teal-500/20",
    borderAccent: "group-hover:border-teal-500/30",
    spotlightColor: "rgba(20, 184, 166, 0.12)",
    details: {
      timeline: "3-5 Săptămâni",
      roi: "Uptime garantat de 99.99% și conformitate legală completă",
      deliverables: [
        "Migrare securizată pe AWS, Azure sau Google Cloud",
        "Sistem automatizat de backup și disaster recovery",
        "Audit securitate complet și implementare standarde GDPR"
      ]
    }
  },
  {
    title: "Consultanță Digitalizare & Fonduri IMM",
    description: "Te ajutăm să construiești roadmap-ul tehnologic și să accesezi finanțări guvernamentale sau europene (ex: PNRR) pentru digitalizare.",
    icon: Landmark,
    focusStack: ["Finanțări PNRR", "Strategie digitalizare", "Roadmap tehnologic", "Optimizare costuri"],
    href: "/servicii/consultanta-fonduri",
    accentColor: "text-emerald-500",
    bgAccent: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
    borderAccent: "group-hover:border-emerald-500/30",
    spotlightColor: "rgba(16, 185, 129, 0.12)",
    details: {
      timeline: "2-3 Săptămâni",
      roi: "Accesare de până la 100.000€ fonduri 100% nerambursabile",
      deliverables: [
        "Analiză eligibilitate tehnică pentru apelurile de finanțare",
        "Scrierea proiectului tehnic și fundamentarea cheltuielilor IT",
        "Asistență tehnică pe toată perioada implementării proiectului"
      ]
    }
  },
];

function ServiceCard({ service, idx }: { service: any; idx: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex flex-col rounded-3xl border border-border/50 bg-card/40 p-8 shadow-sm backdrop-blur-md transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-lg overflow-hidden",
        service.borderAccent
      )}
    >
      {/* Background Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 -z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              ${service.spotlightColor},
              transparent 80%
            )
          `,
        }}
      />

      {/* Icon */}
      <div className={cn("mb-6 flex size-14 items-center justify-center rounded-2xl transition-colors duration-300", service.bgAccent)}>
        <service.icon className={cn("size-7", service.accentColor)} />
      </div>

      {/* Text content */}
      <h3 className="mb-3 font-heading text-2xl font-bold tracking-tight text-foreground">
        {service.title}
      </h3>
      <p className="mb-6 text-base text-muted-foreground leading-relaxed">
        {service.description}
      </p>

      {/* Focus Stack List */}
      <div className="mb-6 rounded-xl bg-background/50 p-5 border border-border/30">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
          Tech / Focus Stack
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
          {service.focusStack.map((item: string, i: number) => (
            <li key={i} className="flex items-center text-sm font-medium text-foreground/80 hover:text-foreground transition-colors group/item">
              <span className={cn("mr-2 size-1.5 rounded-full bg-foreground/20 group-hover/item:scale-125 transition-transform", service.accentColor.replace("text-", "bg-"))} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Expandable Details Area */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border/30 pt-6 mt-2 mb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="rounded-2xl bg-background/60 p-4 border border-border/20">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">Timp Implementare</span>
                <span className="text-sm font-semibold text-foreground">{service.details.timeline}</span>
              </div>
              <div className="rounded-2xl bg-background/60 p-4 border border-border/20">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">ROI Estimativ</span>
                <span className="text-sm font-semibold text-foreground text-blue-600 dark:text-blue-400">{service.details.roi}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Livrabile Incluse</span>
              <ul className="space-y-2">
                {service.details.deliverables.map((item: string, i: number) => (
                  <li key={i} className="flex items-start text-sm text-muted-foreground leading-relaxed">
                    <CheckCircle2 className={cn("mr-2.5 h-4.5 w-4.5 shrink-0 mt-0.5", service.accentColor)} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Link / Toggle */}
      <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/20">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center text-sm font-bold text-foreground transition-colors hover:text-blue-500"
        >
          {isExpanded ? "Ascunde detalii" : "Vezi detalii soluție"}
          <ArrowRight className={cn("ml-2 h-4 w-4 transition-transform duration-300", isExpanded ? "rotate-90 text-blue-500" : "group-hover:translate-x-1")} />
        </button>
        
        {isExpanded && (
          <Link
            href={service.href}
            className="text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline transition-colors"
          >
            Vezi pagina serviciului
          </Link>
        )}
      </div>
    </motion.div>
  );
}

export function EnterpriseServicesGrid() {
  return (
    <section id="servicii-principale" className="py-20 md:py-24 bg-background scroll-mt-20">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} service={service} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
