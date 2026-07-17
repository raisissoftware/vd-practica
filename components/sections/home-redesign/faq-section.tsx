"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const FAQS = [
  {
    question: "Cât costă procesul de evaluare și audit?",
    answer: "Evaluarea inițială a maturității digitale prin chestionarul nostru online este 100% gratuită. Vei primi un raport generat instantaneu. Pentru auditul aprofundat on-site, costurile sunt personalizate în funcție de complexitatea companiei tale."
  },
  {
    question: "Cât timp durează implementarea soluțiilor tehnice?",
    answer: "Timpul de implementare variază între 1 săptămână pentru soluții simple (precum automatizări de email sau fluxuri mici) și până la 3-6 luni pentru sisteme complexe de tip ERP sau integrări majore. Transparența este esențială: vei ști termenul exact din faza de strategie."
  },
  {
    question: "Ce include mai exact un proces de digitalizare?",
    answer: "Digitalizarea acoperă de la trecerea documentelor în format cloud, semnături electronice, până la sisteme CRM (management clienți), ERP (resurse), automatizări API și rapoarte de Business Intelligence în timp real."
  },
  {
    question: "Pentru ce tip de companii sunt potrivite serviciile voastre?",
    answer: "Ne adresăm în principal companiilor B2B din România cu 10 - 200 de angajați, care operează în producție, retail, servicii profesionale sau logistică și vor să renunțe la munca manuală repetitivă (Excel-uri, hârtii)."
  },
  {
    question: "Ce se întâmplă după ce completez evaluarea gratuită?",
    answer: "Primești pe email un Raport PDF detaliat cu scorul de maturitate și 3-5 recomandări clare. Apoi, poți programa o discuție gratuită de 15 minute cu unul dintre experții noștri pentru a interpreta rezultatele."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#FFF9F1]">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-none bg-[#F0F7E6] border border-[#94B95C]/30 px-3 py-1 text-xs font-bold text-[#7FA34A] uppercase tracking-wider mb-4">
            FAQ
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl text-[#3B352F]">
            Întrebări frecvente
          </h2>
          <p className="mt-4 text-lg text-[#6C665F]">
            Răspunsuri clare la cele mai comune curiozități despre digitalizare.
          </p>
        </div>

        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {FAQS.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07, duration: 0.4 }}
              itemScope itemProp="mainEntity" itemType="https://schema.org/Question"
              className={cn(
                "rounded-none border transition-all duration-300 overflow-hidden bg-white",
                openIndex === idx
                  ? "border-[#F7B44A]/40 shadow-mango-sm"
                  : "border-[#F1E8DA] hover:border-[#F7B44A]/25"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between p-6 text-left"
                aria-expanded={openIndex === idx}
              >
                <span itemProp="name" className="font-semibold text-[#3B352F] pr-8 text-base">
                  {faq.question}
                </span>
                <div className={cn(
                  "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-none border-2 transition-all duration-300",
                  openIndex === idx
                    ? "border-[#F7B44A] bg-[#FFF3D6] rotate-180"
                    : "border-[#F1E8DA] bg-white"
                )}>
                  <ChevronDown className={cn(
                    "h-4 w-4 transition-colors duration-300",
                    openIndex === idx ? "text-[#F7B44A]" : "text-[#6C665F]"
                  )} />
                </div>
              </button>

              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out",
                  openIndex === idx ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p itemProp="text" className="px-6 pb-6 text-[#6C665F] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
