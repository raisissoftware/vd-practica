"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export function FinalCta() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-none border-2 border-[#3B352F] bg-[#3B352F] relative overflow-hidden"
        >
          {/* Pattern overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 p-10 md:p-20 text-center">
            {/* Leaf icon */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-none border border-white/20 bg-white/10 mb-6">
              <Leaf className="h-6 w-6 text-white" />
            </div>

            <h2 className="font-urban text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Fă primul pas spre digitalizare
            </h2>

            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Nu lăsa concurența să te depășească. Află exact ce poți automatiza și începe să scalezi eficient, cu costuri controlate.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/chestionare/evaluare-maturitate-digitala"
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-none bg-white px-8 text-sm font-bold text-[#3B352F] transition-all hover:bg-white/90 duration-200 gap-2"
              >
                Începe evaluarea <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-none border border-white/40 bg-transparent px-8 text-sm font-bold text-white transition-all hover:bg-white/10 gap-2"
              >
                <MessageSquare className="h-4 w-4" /> Contactează-ne
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
