"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ShieldCheck, ArrowRight, LayoutGrid, FileText } from "lucide-react";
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
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
          Resurse publice
        </span>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-[#3B352F] mb-6">
          Director <span className="text-[#7FA34A]">Chestionare</span> Publice
        </h1>
        <p className="text-lg text-[#6C665F] mb-10">
          Explorează colecția noastră de chestionare dinamice concepute pentru a evalua nivelul tău de digitalizare, a aduna feedback și a optimiza procesele.
        </p>
        
        <div className="relative max-w-2xl mx-auto shadow-warm-sm rounded-full bg-white border border-[#F1E8DA] focus-within:border-[#7FA34A] focus-within:ring-2 focus-within:ring-[#7FA34A]/20 transition-all flex items-center px-4 py-2">
          <Search className="size-5 text-[#6C665F]/60 shrink-0" />
          <Input 
            type="text"
            placeholder="Caută chestionare după cuvinte cheie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 focus-visible:ring-0 bg-transparent text-base shadow-none flex-1 h-12 text-[#3B352F] placeholder:text-[#6C665F]/40"
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Main Grid Section (Left - 75%) */}
        <div className="flex-1 w-full">
          {/* Categories Filter */}
          <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-[#F1E8DA]/50 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat 
                    ? "bg-[#FFF3D6] text-[#C47D20] shadow-warm-sm" 
                    : "bg-white text-[#6C665F] hover:bg-[#FFF3D6]/20 border border-[#F1E8DA]"
                }`}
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
                const Icon = isDigital ? LayoutGrid : (isHR ? FileText : FileText);
                
                // Tech classes based on directory category
                let bgIconClass = "bg-[#FFF3D6] text-[#F7B44A] border border-[#F7B44A]/10";
                let btnClass = "";
                
                if (isDigital) {
                  bgIconClass = "bg-[#FFF3D6] text-[#F7B44A] border border-[#F7B44A]/15";
                  btnClass = "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F]";
                } else if (isHR) {
                  bgIconClass = "bg-[#F0F7E6] text-[#7FA34A] border border-[#7FA34A]/15";
                  btnClass = "bg-[#7FA34A] hover:bg-[#7FA34A]/80 text-white shadow-green-sm";
                } else {
                  // Fallback default style
                  btnClass = "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F]";
                }

                return (
                  <div key={q.id} className="group relative bg-white rounded-3xl p-8 border border-[#F1E8DA] shadow-warm-sm hover:shadow-warm-md transition-all duration-300 hover:-translate-y-1 flex flex-col h-full hover:border-[#F7B44A]/30">
                    
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-3 rounded-2xl ${bgIconClass}`}>
                        <Icon className="size-6" />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {q.isPinned && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-[#C47D20] bg-[#FFF3D6] px-2.5 py-1 rounded-full border border-[#F7B44A]/25">
                            <svg className="size-3 text-[#F7B44A]" fill="currentColor" viewBox="0 0 24 24"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/></svg>
                            FIXAT
                          </span>
                        )}
                        {q.category && (
                          <span className="text-xs font-semibold text-[#6C665F] bg-[#FFF9F1] px-3 py-1 rounded-full border border-[#F1E8DA]">
                            {q.category}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-[#3B352F] mb-3 line-clamp-2 group-hover:text-[#7FA34A] transition-colors duration-200">
                      {q.title}
                    </h3>
                    
                    <p className="text-sm text-[#6C665F] mb-8 line-clamp-3 flex-1 leading-relaxed">
                      {q.description || "Evaluează procesele din compania ta și descoperă oportunități de optimizare automată."}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#F1E8DA]/50">
                      <div className="text-xs font-semibold text-[#6C665F] flex items-center">
                        <svg className="size-4 mr-1.5 text-[#F7B44A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                        <Button className={`rounded-full px-6 font-bold transition-all hover:scale-[1.01] ${btnClass}`}>
                           Start
                           <ArrowRight className="ml-2 size-4 group-hover:translate-x-1 transition-transform" />
                         </Button>
                       </Link>
                     </div>
                   </div>
                 );
               })}
             </div>
          ) : (
            <div className="text-center py-20 bg-[#FFF9F1] rounded-3xl border border-dashed border-[#F1E8DA]">
              <Search className="size-10 text-[#6C665F]/40 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#3B352F] mb-2">Niciun chestionar găsit</h3>
              <p className="text-[#6C665F]">Încearcă să folosești alte cuvinte cheie pentru căutare.</p>
            </div>
          )}
        </div>

        {/* Sidebar Section (Right - 25%) */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          {/* Privacy Card */}
          <div className="bg-white rounded-3xl p-8 border border-[#F1E8DA] shadow-warm-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <ShieldCheck className="size-24" />
            </div>
            {/* User requested yellow/mango icon for document/privacy card */}
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-[#FFF3D6] text-[#F7B44A]">
              <ShieldCheck className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-[#3B352F] mb-3">
              Data Privacy & Purpose
            </h3>
            <p className="text-sm text-[#6C665F] leading-relaxed mb-4">
              Toate informațiile transmise prin aceste chestionare sunt criptate securizat și procesate conform reglementărilor GDPR.
            </p>
            <p className="text-xs text-[#6C665F] leading-relaxed mb-6">
              Folosim aceste date exclusiv pentru a oferi recomandări personalizate pentru călătoria ta de digitalizare și pentru a îmbunătăți modelele AI ale platformei noastre.
            </p>
            <Link href="/privacy" className="text-sm font-bold text-[#7FA34A] hover:text-[#7FA34A]/80 flex items-center transition-colors">
              Citește Politica de Confidențialitate <ArrowRight className="ml-1.5 size-3" />
            </Link>
          </div>

          {/* CTA Card */}
          <div className="bg-[#FFF9F1] rounded-3xl p-8 border border-[#F1E8DA] shadow-warm-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#94B95C]/10 blur-xl pointer-events-none rounded-full" />
            <h3 className="text-lg font-bold mb-3 text-[#3B352F] relative z-10">
              Ai nevoie de un flux personalizat?
            </h3>
            <p className="text-sm text-[#6C665F] leading-relaxed mb-8 relative z-10">
              Platforma noastră enterprise îți permite să construiești, implementezi și analizezi chestionare dinamice adaptate specific nevoilor organizației tale.
            </p>
            <Link href="/contact" className="relative z-10">
              <Button className="w-full bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B352F] font-bold shadow-mango-sm hover:shadow-mango-md hover:scale-[1.01] transition-all duration-200">
                Contactează-ne
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
