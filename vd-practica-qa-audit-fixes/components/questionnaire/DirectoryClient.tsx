"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ShieldCheck, ArrowRight, LayoutGrid, FileText, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Questionnaire {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string | null;
  isPinned?: boolean;
  estimatedMinutes: number | null;
}

export default function DirectoryClient({ questionnaires }: { questionnaires: Questionnaire[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Categories");

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    questionnaires.forEach(q => {
      if (q.category) cats.add(q.category);
    });
    return ["All Categories", ...Array.from(cats)];
  }, [questionnaires]);

  // Filter & Sort questionnaires
  const filteredQs = useMemo(() => {
    let result = questionnaires.filter(q => {
      const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (q.description && q.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === "All Categories" || q.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort by isPinned
    result.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return 0; // fallback to original order
    });

    return result;
  }, [questionnaires, searchQuery, activeCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="mb-6 inline-flex">
          <span className="badge-cyber-rose">
            <Sparkles className="size-3 text-rose-500" />
            AUTO-EVALUARE INTELIGENTĂ
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Director <span className="text-neon-cyan">Chestionare Publice</span>
        </h1>
        <p className="text-lg text-slate-500 mb-10" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Explorează colecția noastră de chestionare dinamice concepute pentru a evalua nivelul tău de digitalizare și a primi recomandări automate de optimizare.
        </p>
        
        <div className="relative max-w-2xl mx-auto shadow-sm rounded-full bg-white ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-rose-500 transition-all flex items-center px-5 py-2">
          <Search className="size-5 text-slate-400 shrink-0" />
          <Input 
            type="text"
            placeholder="Caută chestionare după cuvinte cheie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 bg-transparent text-base shadow-none flex-1 h-12"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Main Grid Section (Left - 75%) */}
        <div className="flex-1 w-full">
          {/* Categories Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-100 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-wider ${
                  activeCategory === cat 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "bg-white text-slate-600 hover:bg-slate-100 ring-1 ring-slate-200"
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {cat === "All Categories" ? "Toate Categoriile" : cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filteredQs.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredQs.map((q) => {
                const isDigital = q.slug.includes("evaluare-maturitate") && !q.slug.includes("hr");
                const isHR = q.slug.includes("hr");
                const Icon = isDigital ? LayoutGrid : FileText;
                
                let iconColor = "text-rose-500 bg-rose-50";
                
                if (isDigital) {
                  iconColor = "text-cyan-500 bg-cyan-50";
                } else if (isHR) {
                  iconColor = "text-violet-500 bg-violet-50";
                }

                return (
                  <div
                    key={q.id}
                    className="group relative bg-white rounded-3xl p-8 transition-all duration-300 flex flex-col h-full bento-card"
                  >
                    
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3 rounded-2xl ${iconColor}`}>
                        <Icon className="size-6" />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {q.isPinned && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full ring-1 ring-amber-500/20">
                            FIXAT
                          </span>
                        )}
                        {q.category && (
                          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            {q.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {q.title}
                    </h3>
                    
                    <p className="text-sm text-slate-500 mb-8 line-clamp-3 flex-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {q.description || "Evaluează procesele din compania ta și descoperă oportunități de optimizare automată."}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                      <div className="text-xs font-bold text-slate-400 flex items-center" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        <svg className="size-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {q.estimatedMinutes ? `${q.estimatedMinutes} min est.` : "10 min est."}
                      </div>
                      
                      <Link href={
                        q.slug === "evaluare-maturitate-hr" ? "/chestionare/hr" : 
                        q.slug === "evaluare-planificare-hr" ? "/chestionare/workforce" : 
                        q.slug === "evaluare-recrutare-hr" ? "/chestionare/recrutare" : 
                        q.slug === "evaluare-performanta-hr" ? "/chestionare/performanta" : 
                        q.slug === "evaluare-dezvoltare-hr" ? "/chestionare/dezvoltare" : 
                        q.slug === "evaluare-experienta-hr" ? "/chestionare/experienta" : 
                        q.slug === "evaluare-digitalizare-hr" ? "/chestionare/digitalizare" : 
                        q.slug === "evaluare-compliance-hr" ? "/chestionare/compliance" : 
                        `/chestionare/${q.slug}`
                      }>
                        <button className="btn-cyber-primary text-xs" style={{ padding: "0.5rem 1.25rem", borderRadius: "9999px" }}>
                           Start
                           <ArrowRight className="ml-2 size-3.5 group-hover:translate-x-1 transition-transform" />
                         </button>
                       </Link>
                     </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <Search className="size-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Niciun chestionar găsit</h3>
              <p className="text-slate-500">Încearcă să folosești alte cuvinte cheie pentru căutare.</p>
            </div>
          )}
        </div>

        {/* Sidebar Section (Right - 25%) */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          {/* Privacy Card */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden bento-card">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <ShieldCheck className="size-24" />
            </div>
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
              <ShieldCheck className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Data Privacy & Purpose
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Toate informațiile transmise prin aceste chestionare sunt criptate securizat și procesate conform reglementărilor GDPR.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Folosim aceste date exclusiv pentru a oferi recomandări personalizate pentru călătoria ta de digitalizare.
            </p>
          </div>

          {/* CTA Card */}
          <div
            className="rounded-3xl p-8 shadow-xl text-white relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #06b6d4 0%, #f43f5e 100%)" }}
          >
            <h3 className="text-lg font-bold mb-3 relative z-10" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Ai nevoie de un flux personalizat?
            </h3>
            <p className="text-sm text-cyan-50 leading-relaxed mb-8 relative z-10" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Platforma noastră enterprise îți permite să construiești, implementezi și analizezi chestionare dinamice adaptate specific nevoilor tale.
            </p>
            <Link href="/chestionare" className="relative z-10">
              <button className="w-full bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs py-3 rounded-xl transition-colors shadow-lg">
                Începe Evaluarea
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
