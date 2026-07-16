"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    question: "Cum poate ajuta digitalizarea un IMM din România?",
    answer: "Digitalizarea ajută IMM-urile din România prin reducerea costurilor operaționale cu până la 40%, eliminarea muncii manuale repetitive și creșterea vitezei de procesare a comenzilor. Implementarea unui sistem CRM sau ERP centralizează datele, oferind control total și claritate asupra profitabilității companiei."
  },
  {
    question: "Ce tipuri de procese pot fi automatizate într-o afacere?",
    answer: "Pot fi automatizate procesele de facturare recurentă, generarea de rapoarte financiare, preluarea și sincronizarea comenzilor din e-commerce direct în curierat sau gestiune, notificările automate către clienți, procedurile de onboarding HR și managementul stocurilor între multiple depozite."
  },
  {
    question: "Cum funcționează un audit digital?",
    answer: "Auditul digital începe cu maparea tuturor fluxurilor de lucru curente ale companiei. Evaluăm software-urile utilizate, fluxul de date și timpul pierdut de angajați pe task-uri manuale. Rezultatul este un Raport de Maturitate Digitală care include un plan de acțiune prioritizat, estimări de cost și calculul ROI-ului (Return of Investment)."
  },
  {
    question: "Ce fonduri sunt disponibile pentru digitalizare?",
    answer: "Companiile românești pot accesa fonduri nerambursabile naționale și europene, precum PNRR (Programul Național de Redresare și Reziliență), pentru digitalizare. Acestea acoperă achiziția de hardware, licențe software, dezvoltarea de aplicații custom, migrarea în cloud și consultanță IT."
  },
  {
    question: "Cum ajută AI-ul în optimizarea operațională?",
    answer: "Inteligența Artificială optimizează operațiunile prin analiza predictivă a stocurilor, recunoașterea automată a datelor din facturi (OCR), asistenți virtuali (chatboți) capabili să rezolve 80% din suportul clienți (L1) și algoritmi care pot personaliza comunicarea de marketing în masă."
  }
];

export function AeoFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[5%] left-[20%] h-[300px] w-[300px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.18), transparent)" }} />
      </div>

      <div className="container max-w-4xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="badge-cyber-cyan mb-4 inline-flex">
            <HelpCircle className="size-3" />
            FAQ
          </span>
          <h2 className="text-3xl font-extrabold sm:text-4xl text-slate-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Întrebări Frecvente despre{" "}
            <span className="text-neon-rose">Digitalizare</span>
          </h2>
          <p className="text-lg text-slate-500 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Informații clare, rapide și orientate pe rezultate pentru afacerea ta.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {FAQS.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className="overflow-hidden rounded-2xl bg-white transition-all duration-300"
              style={{
                border: openIndex === idx
                  ? "1.5px solid rgba(244, 63, 94, 0.35)"
                  : "1.5px solid rgba(220, 230, 225, 0.8)",
                boxShadow: openIndex === idx
                  ? "0 4px 20px rgba(244, 63, 94, 0.08)"
                  : "0 1px 4px rgba(0,0,0,0.03)"
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between p-6 text-left gap-4 hover:bg-rose-50/20 transition-colors duration-200"
                aria-expanded={openIndex === idx}
              >
                <span
                  itemProp="name"
                  className="font-semibold text-slate-900 text-base md:text-lg"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {faq.question}
                </span>
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                    openIndex === idx
                      ? "text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                  style={openIndex === idx ? {
                    background: "linear-gradient(135deg, #f43f5e, #8b5cf6)"
                  } : {}}
                >
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-300",
                      openIndex === idx && "rotate-180"
                    )}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <div className="overflow-hidden border-t border-slate-100">
                      <p
                        itemProp="text"
                        className="px-6 py-5 text-slate-600 leading-relaxed text-sm"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
