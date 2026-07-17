"use client";

import React, { useState } from "react";
import { ArrowRight, Check, CheckCircle2, Leaf } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AssessmentCta() {
  const [selected, setSelected] = useState<number | null>(1);
  const router = useRouter();

  return (
    <section className="py-28 relative overflow-hidden bg-[#FFF9F1] border-b border-[#F1E8DA]">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
              <Leaf className="size-3 text-[#7FA34A]" />
              Auto-Evaluare Rapidă
            </span>
            <h2 className="font-urban text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mt-3 mb-6 leading-none text-[#3B352F]">
              Află în 10 minute unde se află compania ta
            </h2>
            <p className="text-base sm:text-lg text-[#6C665F] mb-8 leading-relaxed">
              Completează gratuit chestionarul nostru de evaluare a maturității digitale. Fără obligații. Fără limbaj tehnic complicat. Doar o radiografie clară a proceselor tale de afaceri.
            </p>

            <ul className="space-y-4 mb-10 text-sm">
              {[
                "Raport PDF personalizat cu soluții clare",
                "Scor exact calculat pe baza a 10 categorii",
                "Comparație cu alte companii din industrie"
              ].map((benefit, i) => (
                <li key={i} className="flex items-center text-[#3B352F]">
                  <div className="flex h-6 w-6 items-center justify-center rounded-none bg-[#F0F7E6] mr-3 flex-shrink-0 border border-[#7FA34A]/20">
                    <CheckCircle2 className="h-4 w-4 text-[#7FA34A]" />
                  </div>
                  <span className="font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/chestionare/evaluare-maturitate-digitala"
              className="inline-flex h-12 items-center justify-center rounded-none border border-[#3B352F] bg-[#3B352F] hover:bg-black px-8 text-sm font-bold text-white transition-all duration-200 gap-2"
            >
              Începe evaluarea gratuită <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Right Side: Mock UI Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative bg-white border border-[#F1E8DA] rounded-none p-8 shadow-warm-lg overflow-hidden">
              {/* Progress header */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-bold text-[#6C665F] uppercase tracking-widest">
                  Progres evaluare
                </span>
                <span className="text-[11px] font-bold text-[#F7B44A]">20%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[#F1E8DA] rounded-none h-2 mb-8">
                <div className="bg-[#F7B44A] h-2 rounded-none w-[20%] transition-all duration-500" />
              </div>

              <h3 className="text-lg font-bold mb-6 text-[#3B352F] leading-snug">
                Cât timp alocă echipa ta zilnic pentru task-uri manuale și introducere de date?
              </h3>

              <div className="space-y-3">
                {[
                  "Mai puțin de 1 oră",
                  "Între 1 și 3 ore",
                  "Mai mult de 3 ore",
                  "Nu știu exact"
                ].map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelected(idx);
                      if (typeof window !== "undefined") {
                        sessionStorage.setItem("prefilled_first_answer", option);
                      }
                      setTimeout(() => {
                        router.push("/chestionare/evaluare-maturitate-digitala");
                      }, 400);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-none border text-left text-sm font-medium transition-all duration-200",
                      selected === idx
                        ? "border-[#F7B44A] bg-[#FFF3D6] text-[#3B352F]"
                        : "border-[#F1E8DA] bg-white text-[#6C665F] hover:bg-[#FFF9F1] hover:border-[#F7B44A]/40"
                    )}
                  >
                    {option}
                    <div className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-none border-2 transition-all duration-200",
                      selected === idx
                        ? "border-[#F7B44A] bg-[#F7B44A]"
                        : "border-[#F1E8DA]"
                    )}>
                      {selected === idx && <Check className="h-3 w-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
