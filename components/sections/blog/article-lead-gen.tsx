"use client";

import React, { useState } from "react";
import { Loader2, TrendingUp, Zap, Check } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export function ArticleLeadGen() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    toast.success("Cererea a fost trimisă cu succes! Te vom contacta în curând.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="bg-[#FFF9F1] border-t border-[#F1E8DA] py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
              Începe transformarea
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-[#3B352F] mb-6">
              Pregătit să îți digitalizezi compania?
            </h2>
            <p className="text-lg text-[#6C665F] mb-12 max-w-xl">
              Solicită o evaluare gratuită și află cum platforma VreauDigitalizare te poate ajuta să optimizezi procesele și să reduci costurile operaționale.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFF3D6] text-[#F7B44A]">
                  <TrendingUp className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3B352F]">Eficiență Crescută</h4>
                  <p className="text-sm text-[#6C665F] mt-1">Automatizează task-urile repetitive și concentrează-te pe decizii strategice.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#F0F7E6] text-[#7FA34A]">
                  <Zap className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#3B352F]">Implementare Rapidă</h4>
                  <p className="text-sm text-[#6C665F] mt-1">Integrăm soluțiile direct în ecosistemul tău de business, fără întreruperi.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-3xl border border-[#F1E8DA] bg-white p-8 sm:p-10 shadow-warm-md">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="firstName" className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">Prenume</label>
                  <input required id="firstName" name="firstName" placeholder="Ion" className="w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="lastName" className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">Nume</label>
                  <input required id="lastName" name="lastName" placeholder="Popescu" className="w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">Email Profesional</label>
                <input required type="email" id="email" name="email" placeholder="contact@compania-ta.ro" className="w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200" />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="companySize" className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">Dimensiune Companie</label>
                <select id="companySize" name="companySize" className="w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200 appearance-none">
                  <option value="1-10">1-10 angajați</option>
                  <option value="11-50">11-50 angajați</option>
                  <option value="51-200">51-200 angajați</option>
                  <option value="200+">Peste 200 angajați</option>
                </select>
              </div>

              <div className="flex items-start gap-3 mt-4">
                <input required type="checkbox" id="privacy" className="mt-1 h-4 w-4 rounded border-[#F1E8DA] accent-[#7FA34A] cursor-pointer" />
                <label htmlFor="privacy" className="text-xs text-[#6C665F] leading-relaxed cursor-pointer">
                  Sunt de acord cu <Link href="/privacy" className="text-[#7FA34A] hover:text-[#7FA34A]/80 transition-colors underline underline-offset-2">Politica de Confidențialitate</Link> și accept să fiu contactat.
                </label>
              </div>

              <button 
                disabled={loading} 
                type="submit" 
                className="w-full rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] py-3.5 text-sm font-bold text-[#3B352F] transition-all duration-200 hover:shadow-mango-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 flex justify-center items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Se trimite...
                  </>
                ) : (
                  <>
                    Solicită Consultanță
                    <Check className="size-4" />
                  </>
                )}
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
