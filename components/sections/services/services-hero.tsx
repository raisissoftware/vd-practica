"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Cpu, Cloud, Code, Database, Zap, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Creștere", "Eficiență", "Automatizare", "Viitor"];

const TECH_STACK = [
  { name: "Next.js", icon: Code, color: "text-blue-500" },
  { name: "React", icon: Cpu, color: "text-sky-500" },
  { name: "Tailwind CSS", icon: Zap, color: "text-teal-500" },
  { name: "OpenAI API", icon: Sparkles, color: "text-purple-500" },
  { name: "AWS Cloud", icon: Cloud, color: "text-amber-500" },
  { name: "Prisma & SQL", icon: Database, color: "text-emerald-500" },
];

export function ServicesHero() {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % WORDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToServices = () => {
    document.getElementById("servicii-principale")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border/40">
      {/* Background elegant grid pattern and gradients */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(37,99,255,0.08)_0%,transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_40%_40%_at_80%_20%,rgba(6,214,160,0.03)_0%,transparent_60%)]" />

      <div className="container max-w-5xl mx-auto px-4 md:px-6 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400"
        >
          <span className="size-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
          SERVICIILE NOASTRE PRINCIPALE
        </motion.div>

        <h1 className="mx-auto max-w-4xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 text-foreground">
          Servicii de Digitalizare{" "}
          <br className="hidden md:block" />
          Construite pentru{" "}
          <span className="relative inline-block text-left">
            <AnimatePresence mode="wait">
              <motion.span
                key={WORDS[wordIdx]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
              >
                {WORDS[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 pt-4"
        >
          Explorează suita noastră completă de instrumente de transformare digitală — de la chestionare inteligente la strategie și implementare, oferim infrastructura pentru viitorul tău digital.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={scrollToServices}
            className="group w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-full bg-slate-900 dark:bg-white px-8 text-base font-bold text-white dark:text-slate-900 shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_4px_14px_0_rgba(0,0,0,0.1)] transition-all hover:bg-slate-800 dark:hover:bg-slate-100 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] active:translate-y-0"
          >
            Explorează soluțiile 
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Tech Stack Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-border/40 pt-10"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
            Tehnologii de Top Utilizate în Proiectele Noastre
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6">
            {TECH_STACK.map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/30 px-4 py-2 text-sm font-semibold text-foreground/80 backdrop-blur-sm transition-all hover:border-border hover:bg-card/60 hover:-translate-y-0.5"
              >
                <tech.icon className={`h-4 w-4 ${tech.color}`} />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
