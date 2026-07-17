"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Cloud, Code2, Cpu, LineChart, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";

const SERVICES = [
  {
    title: "Evaluare Digitală",
    description: "Analizăm procesele actuale și identificăm blocajele.",
    benefit: "Află exact ce poți automatiza și cât timp vei economisi zilnic.",
    icon: LineChart,
    href: "/servicii/evaluare",
    accentColor: "#F7B44A",
    bgColor: "#FFF3D6",
    textColor: "#C47D20",
  },
  {
    title: "Dezvoltare Software",
    description: "Creăm aplicații custom pentru nevoile companiei tale.",
    benefit: "Platforme scalabile care cresc odată cu afacerea ta.",
    icon: Code2,
    href: "/servicii/dezvoltare",
    accentColor: "#7FA34A",
    bgColor: "#F0F7E6",
    textColor: "#7FA34A",
  },
  {
    title: "Automatizări Fluxuri",
    description: "Eliminăm munca manuală repetitivă din companie.",
    benefit: "Scădem costurile operaționale și riscul erorilor umane.",
    icon: Cpu,
    href: "/servicii/automatizari",
    accentColor: "#E87A63",
    bgColor: "#FEF2EF",
    textColor: "#E87A63",
  },
  {
    title: "Migrare Cloud",
    description: "Mutăm infrastructura ta în siguranță în cloud.",
    benefit: "Acces rapid la date de oriunde, cu securitate maximă.",
    icon: Cloud,
    href: "/servicii/cloud",
    accentColor: "#94B95C",
    bgColor: "#F0F7E6",
    textColor: "#7FA34A",
  },
  {
    title: "Securitate Cibernetică",
    description: "Protejăm datele sensibile ale clienților și firmei.",
    benefit: "Zero downtime și siguranță totală împotriva atacurilor.",
    icon: ShieldCheck,
    href: "/servicii/securitate",
    accentColor: "#F6D85A",
    bgColor: "#FFFBEB",
    textColor: "#C47D20",
  },
  {
    title: "Analiză de Date (BI)",
    description: "Transformăm datele tale în decizii strategice.",
    benefit: "Rapoarte în timp real pentru management eficient.",
    icon: BarChart3,
    href: "/servicii/analiza-date",
    accentColor: "#F7B44A",
    bgColor: "#FFF3D6",
    textColor: "#C47D20",
  },
];

export function ServicesGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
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
    <section id="servicii" className="py-24 md:py-36 relative overflow-hidden bg-[#FFF9F1]">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Title Header */}
        <div className="mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#F0F7E6] border border-[#94B95C]/30 px-3 py-1 text-xs font-bold text-[#7FA34A] uppercase tracking-wider mb-4">
              Serviciile Noastre
            </span>
            <h2 className="mt-3 font-urban text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-[#3B352F] leading-none">
              Ce facem concret
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#6C665F] leading-relaxed text-balance">
              De la auditul inițial al proceselor interne până la implementarea de soluții avansate, acoperim întreg spectrul transformării digitale pentru afacerea ta.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid (Compact & Uniform) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service, idx) => {
            const IconComp = service.icon;
            
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#F1E8DA] bg-white p-5 shadow-warm-sm transition-all duration-300 hover:shadow-warm-lg hover:-translate-y-1 hover:border-[#F7B44A]/30"
              >
                {/* Header: Icon + Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: service.bgColor, color: service.accentColor }}
                  >
                    <IconComp className="h-4 w-4" />
                  </div>
                  <h3 className="font-urban text-[15px] font-bold text-[#3B352F] leading-tight">
                    {service.title}
                  </h3>
                </div>

                {/* Description / Benefit swap */}
                <div className="relative overflow-hidden min-h-[44px] mb-3">
                  <p className="text-[#6C665F] text-[13px] leading-relaxed transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2">
                    {service.description}
                  </p>
                  <p
                    className="absolute inset-0 text-[13px] font-semibold leading-relaxed opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ color: service.textColor }}
                  >
                    {service.benefit}
                  </p>
                </div>

                {/* Dialog trigger */}
                <div className="pt-3 border-t border-[#F1E8DA] mt-auto">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button className="inline-flex items-center text-[12px] font-bold text-[#6C665F] hover:text-[#7FA34A] transition-colors group/btn">
                        Află mai mult
                        <ArrowRight className="ml-1.5 h-3 w-3 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </DialogTrigger>
                      <DialogContent className="sm:max-w-[420px] rounded-3xl border-[#F1E8DA] bg-white">
                        <DialogHeader>
                          <div
                            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F1E8DA]"
                            style={{ backgroundColor: service.bgColor, color: service.accentColor }}
                          >
                            <IconComp className="h-7 w-7" />
                          </div>
                          <DialogTitle className="text-2xl font-bold tracking-tight text-[#3B352F]">
                            {service.title}
                          </DialogTitle>
                          <DialogDescription className="text-sm pt-3 leading-relaxed text-[#6C665F]">
                            {service.description}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <p
                            className="text-xs font-semibold p-4 rounded-2xl border leading-relaxed"
                            style={{
                              backgroundColor: service.bgColor,
                              borderColor: `${service.accentColor}30`,
                              color: service.textColor,
                            }}
                          >
                            ✨ {service.benefit}
                          </p>
                          <div className="mt-5">
                            <p className="text-xs text-[#6C665F] leading-relaxed">
                              Programează o discuție gratuită cu unul dintre consultanții noștri pentru a stabili cum putem implementa acest serviciu în afacerea ta.
                            </p>
                          </div>
                        </div>
                        <DialogFooter className="sm:justify-end gap-2">
                          <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex h-11 items-center justify-center rounded-full border border-[#3B352F] bg-[#3B352F] hover:bg-black px-6 text-sm font-bold text-white transition-all duration-200"
                          >
                            Programează un Apel
                          </Link>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
