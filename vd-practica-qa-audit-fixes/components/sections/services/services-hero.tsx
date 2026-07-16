"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function ServicesHero() {
  const handleScroll = () => {
    const el = document.getElementById("servicii-principale");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden pt-24 pb-20 md:pt-36 md:pb-28 bg-cyber-hero"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-cyber opacity-50" />
        
        {/* Glows */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-[-5%] h-[600px] w-[600px] rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(244,63,94,0.1) 70%, transparent 100%)" }}
        />
        <div className="absolute bottom-[-10%] left-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(244,63,94,0.15), transparent)" }}
        />
      </div>

      <div className="container max-w-5xl mx-auto px-4 md:px-6 text-center relative">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex"
        >
          <span className="badge-cyber-rose">
            <Sparkles className="size-3 text-rose-500" />
            Serviciile noastre principale
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 text-slate-900 leading-[1.04]"
        >
          Soluții de Digitalizare <br />
          <span className="text-neon-cyan">centrate pe excelență.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed mb-10"
        >
          Explorează suita noastră completă de transformare digitală — de la chestionare inteligente de audit la automatizare și implementare personalizată.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={handleScroll}
            className="btn-cyber-primary h-[52px]"
          >
            Explorează Soluțiile
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <Link
            href="/chestionare"
            className="btn-cyber-secondary h-[52px]"
          >
            Începe Auto-Evaluarea
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
