"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Zap, Cpu, BarChart2, Award } from "lucide-react";

export default function HeroLanding() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center overflow-hidden py-16 md:py-28 bg-cyber-hero"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-cyber opacity-70" />
        
        {/* Colorful glowing ambient blobs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 right-[-5%] h-[600px] w-[600px] rounded-full blur-3xl opacity-35"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(139,92,246,0.1) 70%, transparent 100%)" }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-5%] h-[500px] w-[500px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, rgba(244,63,94,0.18) 0%, rgba(245,158,11,0.08) 70%, transparent 100%)" }}
        />
      </div>

      <div className="relative container max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Heading & Pitch (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge-cyber-rose">
                <Sparkles className="size-3 text-rose-500 animate-pulse" />
                Next-Gen Business Automation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight text-slate-900"
            >
              Digitalizare inteligentă <br />
              <span className="text-neon-cyan">centrată pe profitabilitate.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-slate-600 text-lg leading-relaxed"
            >
              Evaluăm maturitatea digitală a organizației tale în 10 minute și îți generăm automat planul de reducere a costurilor și automatizare a fluxurilor.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-2"
            >
              <Link href="/chestionare" className="btn-cyber-primary">
                Începe Evaluarea
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/services" className="btn-cyber-secondary">
                Serviciile Noastre
              </Link>
            </motion.div>

            {/* Quick Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs font-semibold text-slate-500"
            >
              <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-emerald-500" /> Conform GDPR</span>
              <span className="flex items-center gap-1.5"><Zap className="size-4 text-rose-500" /> ROI Mediu 6 Luni</span>
              <span className="flex items-center gap-1.5"><Award className="size-4 text-violet-500" /> Serviciu de Top</span>
            </motion.div>
          </div>

          {/* Right Block: Interactive Bento Dashboard (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.2 }}
              className="relative p-8 rounded-3xl overflow-hidden shadow-xl"
              style={{
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.4))",
                backdropFilter: "blur(20px)",
                border: "1.5px solid rgba(6, 182, 212, 0.18)",
              }}
            >
              {/* Overlapping colorful vector visual representing automation stats */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400">Operațiuni în Timp Real</span>
                <span className="badge-cyber-cyan text-[10px]">LIVE STATUS</span>
              </div>

              {/* Bento Grid inside card */}
              <div className="grid grid-cols-2 gap-4">
                {/* Grid Item 1: ROI */}
                <div className="bento-card p-5 bg-white flex flex-col justify-between">
                  <div className="h-9 w-9 rounded-xl flex items-center justify-center bg-rose-50 text-rose-500 mb-3">
                    <Zap className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">3.4×</h3>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mt-1">ROI Mediu</p>
                  </div>
                </div>

                {/* Grid Item 2: Tasks */}
                <div className="bento-card p-5 bg-white flex flex-col justify-between">
                  <div className="h-9 w-9 rounded-xl flex items-center justify-center bg-cyan-50 text-cyan-500 mb-3">
                    <Cpu className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">42%</h3>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mt-1">Timp Salvat</p>
                  </div>
                </div>

                {/* Grid Item 3: Chart Indicator */}
                <div className="bento-card p-5 bg-white flex flex-col justify-between col-span-2">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-black text-slate-500 uppercase tracking-wide">Maturitate Digitală</span>
                    <span className="text-xs font-bold text-emerald-600">+18.4%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-1">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "82%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
                      className="h-full rounded-full bg-cyan-rose-gradient"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">Scor curent: 82/100 (Avansat)</span>
                </div>
              </div>

              {/* Floating badges on outer box */}
              <div className="absolute top-4 right-4 animate-pulse">
                <span className="size-2 rounded-full bg-emerald-500 inline-block" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}