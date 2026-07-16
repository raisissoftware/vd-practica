"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export function BlogHero() {
  return (
    <section
      className="relative overflow-hidden pt-24 pb-16 md:pt-36 md:pb-24 bg-cyber-hero"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-cyber opacity-50" />
        
        {/* Glows */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-[-5%] h-[500px] w-[500px] rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(244,63,94,0.1) 70%, transparent 100%)" }}
        />
        <div className="absolute bottom-[-10%] left-[-5%] h-[350px] w-[350px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(244,63,94,0.15), transparent)" }}
        />
      </div>

      <div className="container max-w-4xl mx-auto px-4 md:px-6 text-center relative">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex"
        >
          <span className="badge-cyber-rose">
            <BookOpen className="size-3 text-rose-500" />
            BLOG & INSIGHTS
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-6 text-slate-900 leading-[1.05]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Cele mai recente <br />
          <span className="text-neon-cyan">insights digitale.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Ghiduri practice, studii de caz și strategii pentru companii care vor să crească prin digitalizare, automatizare și implementare cloud.
        </motion.p>
      </div>
    </section>
  );
}
