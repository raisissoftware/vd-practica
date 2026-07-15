"use client";

import React, { useState, useEffect } from "react";
import { Calculator, TrendingUp, Clock, Landmark, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function RoiCalculator() {
  const [employees, setEmployees] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(40); // in RON

  // Calculated values
  const [wastedHoursPerYear, setWastedHoursPerYear] = useState(0);
  const [wastedCostPerYear, setWastedCostPerYear] = useState(0);
  const [savedHoursPerYear, setSavedHoursPerYear] = useState(0);
  const [savedCostPerYear, setSavedCostPerYear] = useState(0);
  const [optimizedCostPerYear, setOptimizedCostPerYear] = useState(0);

  useEffect(() => {
    const totalWastedHours = employees * hoursPerWeek * 52;
    const totalWastedCost = totalWastedHours * hourlyRate;
    
    // We estimate a 70% average optimization rate via digital automations
    const optimizationRate = 0.70; 
    
    const savedHours = Math.round(totalWastedHours * optimizationRate);
    const savedCost = Math.round(totalWastedCost * optimizationRate);
    const optimizedCost = totalWastedCost - savedCost;

    setWastedHoursPerYear(totalWastedHours);
    setWastedCostPerYear(totalWastedCost);
    setSavedHoursPerYear(savedHours);
    setSavedCostPerYear(savedCost);
    setOptimizedCostPerYear(optimizedCost);
  }, [employees, hoursPerWeek, hourlyRate]);

  // Format currency helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("ro-RO", {
      style: "currency",
      currency: "RON",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section className="py-24 bg-card/10 border-y border-border/40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(59,130,246,0.04)_0%,transparent_80%)]" />
      
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            <Calculator className="h-3.5 w-3.5" />
            ROI & EFICIENȚĂ DIGITALĂ
          </div>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground mb-4">
            Cât te costă procesele manuale în afacerea ta?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Folosește calculatorul nostru de ROI pentru a aproxima timpul și banii irosiți pe task-uri repetitive, precum și impactul imediat al digitalizării.
          </p>
        </div>

        {/* Main Grid: Inputs vs Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Inputs Section */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-border/50 bg-background/50 p-6 md:p-8 shadow-sm backdrop-blur-md">
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Date Operaționale
            </h3>

            <div className="space-y-8">
              {/* Input 1: Employees */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">
                    Angajați afectați de procese manuale
                  </label>
                  <span className="rounded-lg bg-blue-500/10 px-3 py-1 text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    {employees} {employees === 1 ? "persoană" : "persoane"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={employees}
                  onChange={(e) => setEmployees(parseInt(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-border accent-blue-600 dark:accent-blue-500"
                />
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <span>1 angajat</span>
                  <span>50+ angajați</span>
                </div>
              </div>

              {/* Input 2: Hours per week */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">
                    Ore risipite/săptămână per angajat
                  </label>
                  <span className="rounded-lg bg-indigo-500/10 px-3 py-1 text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                    {hoursPerWeek} ore / săptămână
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-border accent-indigo-600 dark:accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <span>1 oră</span>
                  <span>40 ore (Full Time)</span>
                </div>
              </div>

              {/* Input 3: Hourly Rate */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground">
                    Cost salarial mediu brut pe oră
                  </label>
                  <span className="rounded-lg bg-teal-500/10 px-3 py-1 text-sm font-extrabold text-teal-600 dark:text-teal-400">
                    {hourlyRate} RON / oră
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="150"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-border accent-teal-600 dark:accent-teal-500"
                />
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <span>15 RON/h (Minim)</span>
                  <span>150 RON/h</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-card/60 p-4 border border-border/20 text-xs text-muted-foreground leading-relaxed">
              *Calculele se bazează pe estimări din studii de caz privind digitalizarea IMM-urilor, raportând un grad de optimizare a timpului cu până la 70%.
            </div>
          </div>

          {/* Outputs / Results Section */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              
              {/* Card 1: Statea Curenta */}
              <div className="rounded-3xl border border-red-500/15 bg-red-500/[0.02] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-500 mb-4">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Cost Risipit Actual
                  </h4>
                  <p className="text-2xl font-extrabold text-foreground">
                    {formatCurrency(wastedCostPerYear)} <span className="text-xs font-medium text-muted-foreground">/ an</span>
                  </p>
                </div>
                <div className="mt-6 border-t border-border/30 pt-4 text-sm text-muted-foreground">
                  Echivalentul a <strong className="text-foreground">{wastedHoursPerYear} ore</strong> pierdute anual pe operațiuni manuale repetitive.
                </div>
              </div>

              {/* Card 2: Statea Viitoare (Optimizata) */}
              <div className="rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.02] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Economie Estimativă Anuală
                  </h4>
                  <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(savedCostPerYear)} <span className="text-xs font-medium text-muted-foreground">/ an</span>
                  </p>
                </div>
                <div className="mt-6 border-t border-border/30 pt-4 text-sm text-muted-foreground">
                  Recuperează până la <strong className="text-emerald-600 dark:text-emerald-400">{savedHoursPerYear} ore</strong> de muncă productivă pe an.
                </div>
              </div>

            </div>

            {/* Bottom Analysis Box */}
            <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.02] p-6 md:p-8 flex flex-col justify-between flex-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full pointer-events-none" />
              
              <div>
                <h4 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Impactul Transformării Digitale
                </h4>
                <p className="text-base text-muted-foreground leading-relaxed mb-6">
                  Prin automatizarea fluxurilor de lucru repetitive, integrarea sistemelor tale într-un ecosistem stabil și securizat cloud, reducem costul operațional legat de aceste activități de la <span className="line-through text-red-500/80 font-semibold">{formatCurrency(wastedCostPerYear)}</span> la doar <strong className="text-foreground">{formatCurrency(optimizedCostPerYear)} / an</strong>.
                </p>

                {/* Progress bar comparison */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <span>Procese Manuale (Înainte)</span>
                      <span className="text-red-500">100% Pierdere</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-border">
                      <div className="h-full w-full rounded-full bg-red-500" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <span>Procese Automatizate (După)</span>
                      <span className="text-emerald-500">Doar 30% Cost operational</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-border">
                      <div className="h-full w-[30%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/30">
                <Link
                  href={`/contact?reason=roi-calculator&saved=${savedCostPerYear}`}
                  className="group w-full inline-flex h-14 items-center justify-center rounded-2xl bg-blue-600 px-8 text-base font-bold text-white shadow-[0_0_15px_rgba(37,99,255,0.4)] transition-all hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(37,99,255,0.6)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Programează Apelul și Salvează {formatCurrency(savedCostPerYear)} / An
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
