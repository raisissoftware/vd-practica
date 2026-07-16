"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Cât costă procesul de evaluare și audit?",
    a: "Evaluarea inițială prin chestionarul nostru online este 100% gratuită. Primești raportul instant. Pentru auditul aprofundat on-site, costurile sunt personalizate în funcție de complexitatea companiei."
  },
  {
    q: "Cât timp durează o implementare completă?",
    a: "Variază între 1 săptămână (automatizări simple) și 3–6 luni (sisteme ERP complexe). Vei cunoaște termenul exact din faza de strategie, cu un plan detaliat și milestones clare."
  },
  {
    q: "Ce include procesul de digitalizare?",
    a: "Acoperă: trecerea documentelor în cloud, semnături electronice, sisteme CRM/ERP, automatizări API, rapoarte Business Intelligence în timp real și training complet pentru echipă."
  },
  {
    q: "Pentru ce tip de companii lucrați?",
    a: "Ne adresăm în principal IMM-urilor B2B din România cu 10–200 angajați în producție, retail, servicii profesionale sau logistică care vor să renunțe la procesele manuale."
  },
  {
    q: "Ce se întâmplă după evaluarea gratuită?",
    a: "Primești un Raport PDF cu scorul de maturitate și 3–5 recomandări concrete. Poți programa gratuit o discuție de 15 minute cu un expert pentru a interpreta rezultatele și a stabili pașii următori."
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #f0fdfa 0%, #ecfdf5 50%, #fff7ed 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[5%] left-[15%] h-[300px] w-[300px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.18), transparent)" }} />
      </div>

      <div className="mx-auto max-w-3xl px-4 md:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="badge-em mb-4 inline-flex">
            <HelpCircle className="size-3" />
            FAQ
          </span>
          <h2 className="text-3xl font-extrabold sm:text-4xl text-slate-900 mb-4">
            Întrebări{" "}
            <span className="text-brand">frecvente</span>
          </h2>
          <p className="text-lg text-slate-500">
            Răspunsuri clare la curiozitățile cele mai des întâlnite despre digitalizare.
          </p>
        </motion.div>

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
                  ? "1.5px solid rgba(16,185,129,0.35)"
                  : "1.5px solid rgba(220,235,225,0.8)",
                boxShadow: openIndex === idx
                  ? "0 4px 20px rgba(16,185,129,0.10)"
                  : "0 1px 4px rgba(0,0,0,0.03)"
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between p-6 text-left gap-4 hover:bg-emerald-50/30 transition-colors duration-200"
                aria-expanded={openIndex === idx}
              >
                <span itemProp="name" className="font-semibold text-slate-900 text-sm sm:text-base">
                  {faq.q}
                </span>
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300"
                  style={openIndex === idx
                    ? { background: "linear-gradient(135deg, #059669, #0d9488)", color: "white" }
                    : { background: "#f1f5f2", color: "#64748b" }
                  }
                >
                  <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", openIndex === idx && "rotate-180")} />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <div className="overflow-hidden border-t" style={{ borderColor: "rgba(220,235,225,0.8)" }}>
                      <p
                        itemProp="text"
                        className="px-6 py-5 text-slate-600 leading-relaxed text-sm"
                      >
                        {faq.a}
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
