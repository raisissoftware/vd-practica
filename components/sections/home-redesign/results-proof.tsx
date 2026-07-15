"use client";

import React from "react";

const METRICS = [
  { value: "-60%", label: "Timp pierdut manual", desc: "în medie după prima lună de implementare" },
  { value: "3x", label: "Viteză procese interne", desc: "datorită automatizărilor și integrărilor" },
  { value: "6 luni", label: "Recuperare investiție", desc: "ROI clar calculat în faza de strategie" },
];

export function ResultsAndProof() {
  return (
    <section className="py-24 bg-card/10 border-t border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Ce obțin companiile după digitalizare
          </h2>
          <p className="text-muted-foreground text-lg">
            Nu vindem doar tehnologie. Livrăm rezultate de business măsurabile care se reflectă direct în profit și eficiență.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-3 gap-6">
          {METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 rounded-2xl bg-background border border-border/50 shadow-sm">
              <span className="text-4xl md:text-5xl font-black text-blue-600 dark:text-blue-500 mb-3 tracking-tighter">
                {metric.value}
              </span>
              <span className="text-lg font-bold text-foreground mb-2">{metric.label}</span>
              <span className="text-sm text-muted-foreground">{metric.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
