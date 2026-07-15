"use client";

import React, { useState } from "react";
import { ChevronDown, Search, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "Cum poate ajuta digitalizarea un IMM din România?",
    answer: "Digitalizarea ajută IMM-urile din România prin reducerea costurilor operaționale cu până la 40%, eliminarea muncii manuale repetitive și creșterea vitezei de procesare a comenzilor. Implementarea unui sistem CRM sau ERP centralizează datele, oferind control total și claritate asupra profitabilității companiei.",
    category: "general"
  },
  {
    question: "Ce tipuri de procese pot fi automatizate într-o afacere?",
    answer: "Pot fi automatizate procesele de facturare recurentă, generarea de rapoarte financiare, preluarea și sincronizarea comenzilor din e-commerce direct în curierat sau gestiune, notificările automate către clienți, procedurile de onboarding HR și managementul stocurilor între multiple depozite.",
    category: "automatizari"
  },
  {
    question: "Cum funcționează un audit digital?",
    answer: "Auditul digital începe cu maparea tuturor fluxurilor de lucru curente ale companiei. Evaluăm software-urile utilizate, fluxul de date și timpul pierdut de angajați pe task-uri manuale. Rezultatul este un Raport de Maturitate Digitală care include un plan de acțiune prioritizat, estimări de cost și calculul ROI-ului (Return of Investment).",
    category: "audit"
  },
  {
    question: "Ce fonduri sunt disponibile pentru digitalizare?",
    answer: "Companiile românești pot accesa fonduri nerambursabile naționale și europene, precum PNRR (Programul Național de Redresare și Reziliență), pentru digitalizare. Acestea acoperă achiziția de hardware, licențe software, dezvoltarea de aplicații custom, migrarea în cloud și consultanță IT.",
    category: "fonduri"
  },
  {
    question: "Cum ajută AI-ul în optimizarea operațională?",
    answer: "Inteligența Artificială optimizează operațiunile prin analiza predictivă a stocurilor, recunoașterea automată a datelor din facturi (OCR), asistenți virtuali (chatboți) capabili să rezolve 80% din suportul clienți (L1) și algoritmi care pot personaliza comunicarea de marketing în masă.",
    category: "automatizari"
  }
];

const CATEGORIES = [
  { id: "all", label: "Toate Întrebările" },
  { id: "general", label: "General" },
  { id: "audit", label: "Audit Digital" },
  { id: "automatizari", label: "Automatizări & AI" },
  { id: "fonduri", label: "Fonduri PNRR" },
];

export function AeoFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Filtering logic
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-24 bg-card/20 border-y border-border/40 relative">
      <div className="container max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground mb-4">
            Întrebări Frecvente despre Digitalizare
          </h2>
          <p className="text-lg text-muted-foreground">
            Informații clare, rapide și orientate pe rezultate pentru afacerea ta.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Caută în întrebări și răspunsuri..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full border border-border/60 bg-card/30 focus:bg-background focus:ring-blue-500 focus:border-blue-500 text-foreground shadow-sm placeholder:text-muted-foreground outline-none transition-all text-sm sm:text-base"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setOpenIndex(null); // Close active accordion when changing category
              }}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300",
                selectedCategory === cat.id
                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-card/30 border-border/60 text-muted-foreground hover:text-foreground hover:bg-card/60"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" itemScope itemType="https://schema.org/FAQPage">
          {filteredFaqs.map((faq, idx) => {
            const isOpened = openIndex === idx;
            return (
              <div 
                key={idx}
                itemScope itemProp="mainEntity" itemType="https://schema.org/Question"
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  isOpened ? "border-blue-500/30 bg-background shadow-[0_8px_30px_rgb(0,0,0,0.04)]" : "border-border/50 bg-transparent hover:border-border"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpened ? null : idx)}
                  className="flex w-full items-center justify-between p-6 md:p-8 text-left"
                  aria-expanded={isOpened}
                >
                  <span itemProp="name" className="font-semibold text-base sm:text-lg text-foreground pr-8 flex items-center gap-2">
                    <HelpCircle className={cn("h-5 w-5 shrink-0 transition-colors", isOpened ? "text-blue-500" : "text-muted-foreground/60")} />
                    {faq.question}
                  </span>
                  <ChevronDown className={cn(
                    "h-5 w-5 text-muted-foreground transition-transform duration-300 flex-shrink-0",
                    isOpened && "rotate-180 text-blue-500"
                  )} />
                </button>
                
                <div 
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpened ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p itemProp="text" className="px-6 md:px-8 pb-6 md:pb-8 text-muted-foreground leading-relaxed text-sm sm:text-base md:text-lg pl-6 sm:pl-9 border-t border-border/20 pt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Empty State */}
          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 rounded-2xl border border-dashed border-border p-6 text-muted-foreground">
              Nu s-au găsit întrebări sau răspunsuri care să corespundă criteriilor selectate. Încearcă să schimbi termenul de căutare.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
