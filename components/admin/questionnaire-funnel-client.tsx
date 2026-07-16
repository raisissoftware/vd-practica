"use client";

import {
  Users,
  CheckCircle2,
  Percent,
  TrendingDown,
  Inbox,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FunnelStep {
  questionId: string;
  text: string;
  order: number;
  reached: number;
  abandoned: number;
  dropOffPercent: number; // % scăzut față de pasul precedent
}

interface Props {
  title: string;
  starts: number;
  completions: number;
  completionRate: number; // 0..1
  steps: FunnelStep[];
  biggestDropOff: {
    text: string;
    dropOffPercent: number;
  } | null;
  hasEvents: boolean;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function truncate(str: string, length: number) {
  if (!str || str.length <= length) return str;
  return `${str.slice(0, length).trimEnd()}…`;
}

// Prag peste care un drop-off este considerat „mare” și evidențiat.
const HIGH_DROP_THRESHOLD = 30;

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200/80 bg-white/60 px-6 py-16 text-center shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-500">
        <Inbox className="size-6" />
      </div>
      <h3 className="text-[15px] font-semibold text-slate-700">
        Încă nu există date de analiză
      </h3>
      <p className="max-w-md text-[13px] leading-relaxed text-slate-400">
        Datele apar aici după ce vizitatorii încep și completează acest chestionar.
        Funnel-ul și punctele de abandon se vor popula automat pe măsură ce
        sesiunile de răspuns sunt înregistrate.
      </p>
    </div>
  );
}

// ─── Funnel ───────────────────────────────────────────────────────────────────

export function QuestionnaireFunnelClient({
  title,
  starts,
  completions,
  completionRate,
  steps,
  biggestDropOff,
  hasEvents,
}: Props) {
  const KPI_CARDS = [
    {
      label: "Sesiuni începute",
      value: starts.toLocaleString("ro-RO"),
      sub: "sesiuni distincte",
      icon: Users,
      gradient: "from-violet-500 to-violet-700",
      glow: "shadow-violet-500/20",
    },
    {
      label: "Completări",
      value: completions.toLocaleString("ro-RO"),
      sub: "lead-uri finalizate",
      icon: CheckCircle2,
      gradient: "from-emerald-500 to-teal-600",
      glow: "shadow-emerald-500/20",
    },
    {
      label: "Rată de completare",
      value: `${(completionRate * 100).toFixed(1)}%`,
      sub: "completări / începute",
      icon: Percent,
      gradient: "from-fuchsia-500 to-pink-600",
      glow: "shadow-fuchsia-500/20",
    },
    {
      label: "Cel mai mare abandon",
      value: biggestDropOff ? `-${biggestDropOff.dropOffPercent.toFixed(0)}%` : "–",
      sub: biggestDropOff ? truncate(biggestDropOff.text, 32) : "fără date",
      icon: TrendingDown,
      gradient: "from-amber-400 to-orange-500",
      glow: "shadow-amber-500/20",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3.5">
        {KPI_CARDS.map((s, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-violet-500/10"
          >
            <div className="mb-2 flex items-start justify-between">
              <span className="text-[12px] font-medium text-slate-500">{s.label}</span>
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-105",
                  s.gradient,
                  s.glow,
                )}
              >
                <s.icon className="size-4" />
              </div>
            </div>
            <div className="text-[26px] font-bold leading-none text-slate-900">
              {s.value}
            </div>
            <div className="mt-2 text-[11px] text-slate-400 line-clamp-1">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Funnel card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-2.5">
          <span className="h-8 w-1 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
          <div>
            <p className="text-[14px] font-semibold text-slate-900">
              Funnel per întrebare
            </p>
            <p className="text-[12px] text-slate-400">
              Câte sesiuni au ajuns la fiecare pas din „{truncate(title, 48)}”
            </p>
          </div>
        </div>

        {!hasEvents || steps.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-3">
            {steps.map((step, i) => {
              const widthPct =
                starts > 0 ? Math.max((step.reached / starts) * 100, 2) : 0;
              const highDrop = step.dropOffPercent >= HIGH_DROP_THRESHOLD;
              const reachedPct =
                starts > 0 ? (step.reached / starts) * 100 : 0;

              return (
                <div key={step.questionId} className="flex flex-col gap-1.5">
                  {/* Label row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[10px] font-bold text-white shadow-sm">
                        {i + 1}
                      </span>
                      <span className="truncate text-[13px] font-medium text-slate-700">
                        {truncate(step.text, 70)}
                      </span>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-2">
                      {i > 0 && step.dropOffPercent > 0 && (
                        <span
                          className={cn(
                            "flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                            highDrop
                              ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-500",
                          )}
                        >
                          <TrendingDown className="size-3" />
                          -{step.dropOffPercent.toFixed(0)}%
                        </span>
                      )}
                      <span className="text-[12px] font-semibold text-slate-900">
                        {step.reached.toLocaleString("ro-RO")}
                      </span>
                    </div>
                  </div>

                  {/* Bar */}
                  <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-100">
                    <div
                      className={cn(
                        "flex h-full items-center rounded-lg bg-gradient-to-r transition-all duration-500",
                        highDrop
                          ? "from-amber-400 to-orange-500"
                          : "from-violet-600 to-fuchsia-500",
                      )}
                      style={{ width: `${widthPct}%` }}
                    >
                      <span className="pl-2.5 text-[11px] font-semibold text-white/90">
                        {reachedPct.toFixed(0)}%
                      </span>
                    </div>
                    {step.abandoned > 0 && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-medium text-slate-400">
                        {step.abandoned.toLocaleString("ro-RO")} abandonuri
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Completion footer bar */}
            <div className="mt-2 flex flex-col gap-1.5 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                    <CheckCircle2 className="size-3" />
                  </span>
                  <span className="text-[13px] font-semibold text-emerald-700">
                    Completat (lead generat)
                  </span>
                </div>
                <span className="text-[12px] font-semibold text-slate-900">
                  {completions.toLocaleString("ro-RO")}
                </span>
              </div>
              <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-100">
                <div
                  className="flex h-full items-center rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500"
                  style={{
                    width: `${
                      starts > 0
                        ? Math.max((completions / starts) * 100, 2)
                        : 0
                    }%`,
                  }}
                >
                  <span className="pl-2.5 text-[11px] font-semibold text-white/90">
                    {(completionRate * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
