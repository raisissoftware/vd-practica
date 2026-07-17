"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function MajorCta() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#FFF9F1] border border-[#F1E8DA] p-8 md:p-16 text-center shadow-warm-lg relative overflow-hidden"
        >
          
          {/* Subtle Enterprise Gradients */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F7B44A]/10 blur-[100px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#94B95C]/8 blur-[100px] rounded-full pointer-events-none -translate-x-1/2 translate-y-1/2" />
          
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-6">
            Alătură-te companiilor de succes
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-[#3B352F] mb-6 tracking-tight">
            Transformarea companiei tale începe aici
          </h2>
          <p className="text-[#6C665F] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Programează o discuție tehnică gratuită de 15 minute. Experții noștri îți vor analiza nevoile și îți vor recomanda pașii concreți spre o afacere digitalizată, scalabilă și profitabilă.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-8 text-base font-bold text-[#3B352F] shadow-mango-md transition-all hover:shadow-mango-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="mr-2 h-5 w-5" /> Programează un Apel Rapid
            </Link>
            
            <Link
              href="/chestionare"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl border-2 border-[#7FA34A] bg-white px-8 text-base font-bold text-[#7FA34A] transition-all hover:bg-[#F0F7E6] hover:-translate-y-0.5 active:translate-y-0"
            >
              Explorează Chestionarele <ArrowRight className="ml-2 h-5 w-5 text-[#7FA34A]" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
