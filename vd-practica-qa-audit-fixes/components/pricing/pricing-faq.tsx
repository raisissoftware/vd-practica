"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const pricingFaqData = [
  {
    id: "item-1",
    question: "Cum funcționează planul Gratuit?",
    answer:
      "Planul nostru gratuit îți oferă acces nelimitat la chestionarele de auto-evaluare de bază. Primești raportul PDF instant și poți stabili prioritățile de digitalizare fără niciun cost.",
  },
  {
    id: "item-2",
    question: "Care sunt modalitățile de plată acceptate?",
    answer:
      "Acceptăm toate cardurile bancare majore (Visa, Mastercard, etc.) procesate securizat prin Stripe. Poți alege facturare lunară sau facturare anuală pentru o reducere de 20%.",
  },
  {
    id: "item-3",
    question: "Pot schimba sau anula abonamentul oricând?",
    answer:
      "Da, poți face upgrade, downgrade sau anula abonamentul tău în orice moment direct din contul tău de utilizator, din secțiunea de setări de facturare.",
  },
  {
    id: "item-4",
    question: "Ce include suportul prioritar din planul Pro?",
    answer:
      "Abonații Pro beneficiază de suport dedicat prin email și chat, cu un timp de răspuns garantat de sub 4 ore în timpul zilelor lucrătoare, precum și de asistență la configurarea integrărilor.",
  },
  {
    id: "item-5",
    question: "Sunt datele mele în siguranță pe platformă?",
    answer:
      "Da. Toate datele colectate prin chestionarele noastre sunt criptate în tranzit și în repaus. Platforma este 100% conformă cu regulamentele GDPR în vigoare.",
  },
];

export function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="container max-w-4xl py-12">
      <div className="text-center mb-14">
        <span className="badge-cyber-cyan mb-4 inline-flex">
          <HelpCircle className="size-3" />
          Întrebări Frecvente
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Ai întrebări despre <span className="text-neon-rose">Abonamente?</span>
        </h2>
        <p className="text-slate-500 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Răspunsuri rapide la cele mai frecvente întrebări despre planurile noastre tarifare și facturare.
        </p>
      </div>

      <div className="space-y-3">
        {pricingFaqData.map((faqItem, idx) => (
          <div
            key={faqItem.id}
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
            >
              <span
                className="font-semibold text-slate-900 text-base"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {faqItem.question}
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
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                >
                  <div className="overflow-hidden border-t border-slate-100">
                    <p
                      className="px-6 py-5 text-slate-600 leading-relaxed text-sm"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {faqItem.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
