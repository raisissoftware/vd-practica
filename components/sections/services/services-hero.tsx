"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ServicesHero() {
  const scrollToServices = () => {
    document.getElementById("servicii-principale")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF9F1] pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Warm ambient gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(247,180,74,0.10)_0%,transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_40%_40%_at_80%_20%,rgba(148,185,92,0.06)_0%,transparent_60%)]" />

      <div className="container max-w-5xl mx-auto px-4 md:px-6 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#F7B44A]/30 bg-[#FFF3D6] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C47D20]"
        >
          <span className="size-1.5 rounded-full bg-[#F7B44A] animate-pulse" />
          SERVICIILE NOASTRE PRINCIPALE
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="mx-auto max-w-4xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 text-[#3B352F]"
        >
          Servicii de Digitalizare{" "}
          <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-[#F7B44A] via-[#F6D85A] to-[#94B95C] bg-clip-text text-transparent">
            Construite pentru Creștere
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-[#6C665F] leading-relaxed mb-10"
        >
          Explorează suita noastră completă de instrumente de transformare digitală — de la chestionare inteligente la strategie și implementare, oferim infrastructura pentru viitorul tău digital.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <button
            onClick={scrollToServices}
            className="group inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-8 text-sm font-bold text-[#3B352F] shadow-mango-md transition-all hover:shadow-mango-lg hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.97]"
          >
            Explorează soluțiile 
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
