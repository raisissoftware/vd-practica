"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  ClipboardList,
  CheckCircle2,
  TrendingUp,
  Settings,
  MoreHorizontal,
  BarChart2,
  Plus,
  Eye,
  Zap,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Stats {
  totalQuestionnaires: number;
  publishedQuestionnaires: number;
  totalLeads: number;
  recentLeads: number;
}

interface RecentQ {
  id: string;
  title: string;
  createdAt: Date;
  status: string;
}

interface TopQ {
  id: string;
  title: string;
  slug: string;
  _count: { leads: number };
}

interface DayData {
  date: string;
  count: number;
}

interface SourceData {
  source: string;
  count: number;
}

interface Props {
  stats: Stats;
  recentQuestionnaires: RecentQ[];
  topQuestionnaires: TopQ[];
  dailySeries: DayData[];
  leadsBySource: SourceData[];
}

// ─── Design tokens ────────────────────────────────────────────────────────────

const PIE_COLORS = ["#06b6d4", "#f43f5e", "#8b5cf6", "#f59e0b", "#10b981"];

const SOURCE_LABELS: Record<string, string> = {
  direct: "Direct",
  questionnaire: "Chestionar",
  organic: "Organic",
  referral: "Referral",
  social: "Social",
};

// ─── Custom area tooltip ──────────────────────────────────────────────────────

function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const d = new Date(label);
  const formatted = d.toLocaleDateString("ro-RO", { day: "2-digit", month: "short" });
  return (
    <div
      className="rounded-xl p-3 text-xs shadow-xl"
      style={{
        background: "rgba(255,255,255,0.95)",
        border: "1px solid rgba(6,182,212,0.20)",
        backdropFilter: "blur(12px)",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <p className="font-semibold text-slate-500 mb-1">{formatted}</p>
      <p className="font-bold" style={{ color: "#06b6d4" }}>{payload[0].value} leads</p>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyChartState({ msg }: { msg: string }) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <BarChart2 className="size-6 mx-auto mb-2" style={{ color: "rgba(6,182,212,0.25)" }} />
        <p className="text-[11px] text-slate-400" style={{ fontFamily: "'Outfit', sans-serif" }}>{msg}</p>
      </div>
    </div>
  );
}

// ─── Stat card ────────────────────────────────────────────────────────────────

const STAT_CONFIG = [
  { color: "#06b6d4", bgFrom: "rgba(6,182,212,0.10)", border: "rgba(6,182,212,0.20)" },
  { color: "#f43f5e", bgFrom: "rgba(244,63,94,0.10)",  border: "rgba(244,63,94,0.20)"  },
  { color: "#8b5cf6", bgFrom: "rgba(139,92,246,0.10)", border: "rgba(139,92,246,0.20)" },
  { color: "#f59e0b", bgFrom: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.20)" },
];

// ─── Dashboard ─────────────────────────────────────────────────────────────────

export function AdminDashboardClient({
  stats,
  recentQuestionnaires,
  topQuestionnaires,
  dailySeries,
  leadsBySource,
}: Props) {
  const router = useRouter();
  const [period, setPeriod] = useState<"7d" | "30d">("30d");

  const chartData = period === "7d" ? dailySeries.slice(-7) : dailySeries;
  const hasChartData = chartData.some((d) => d.count > 0);

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("ro-RO", { day: "2-digit", month: "short" });

  const STAT_CARDS = [
    {
      label: "Leads Totale",
      value: stats.totalLeads,
      sub: `+${stats.recentLeads} în 30 zile`,
      up: true,
      icon: Users,
    },
    {
      label: "Chestionare",
      value: stats.totalQuestionnaires,
      sub: `${stats.publishedQuestionnaires} publicate`,
      up: true,
      icon: ClipboardList,
    },
    {
      label: "Chestionare Active",
      value: stats.publishedQuestionnaires,
      sub: "live acum",
      up: null,
      icon: CheckCircle2,
    },
    {
      label: "Leads Recente",
      value: stats.recentLeads,
      sub: "ultimele 30 zile",
      up: stats.recentLeads > 0,
      icon: TrendingUp,
    },
  ];

  return (
    <div
      className="min-h-full p-6 md:p-8"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Header ── */}
      <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div
            className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.20)",
              color: "#0891b2",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <Sparkles className="size-3" />
            Admin Panel
          </div>
          <h1
            className="text-2xl font-black text-slate-900"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Dashboard{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #06b6d4 0%, #f43f5e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Overview
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push("/admin/settings")}
            className="flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.80)",
              border: "1px solid rgba(6,182,212,0.15)",
              backdropFilter: "blur(12px)",
              color: "#64748b",
            }}
          >
            <Settings className="size-4" />
          </button>
        </div>
      </div>

      {/* ── Quick actions + period switcher ── */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <button
          onClick={() => router.push("/admin/questionnaires")}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
          style={{
            background: "linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)",
            boxShadow: "0 4px 16px rgba(244,63,94,0.28)",
          }}
        >
          <Plus className="size-3.5" />
          Chestionar Nou
        </button>
        <button
          onClick={() => router.push("/admin/leads")}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-all hover:scale-[1.02]"
          style={{
            background: "rgba(255,255,255,0.80)",
            border: "1px solid rgba(6,182,212,0.18)",
            backdropFilter: "blur(12px)",
            color: "#0891b2",
          }}
        >
          <Eye className="size-3.5" />
          Vezi Leads
        </button>

        <div
          className="ml-auto flex gap-0.5 rounded-xl p-0.5"
          style={{ background: "rgba(255,255,255,0.70)", border: "1px solid rgba(6,182,212,0.15)" }}
        >
          {(["7d", "30d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200",
                period === p
                  ? "text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
              style={
                period === p
                  ? {
                      background: "linear-gradient(135deg, #06b6d4, #0891b2)",
                      boxShadow: "0 2px 8px rgba(6,182,212,0.30)",
                    }
                  : {}
              }
            >
              {p === "7d" ? "7 zile" : "30 zile"}
            </button>
          ))}
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="mb-6 grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS.map((s, i) => {
          const cfg = STAT_CONFIG[i];
          return (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${cfg.bgFrom} 0%, rgba(255,255,255,0.60) 100%)`,
                border: `1px solid ${cfg.border}`,
                backdropFilter: "blur(16px)",
                boxShadow: `0 4px 20px ${cfg.bgFrom.replace("0.10", "0.06")}`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-[11px] font-bold uppercase tracking-wider text-slate-500"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {s.label}
                </span>
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}28` }}
                >
                  <s.icon className="size-4" style={{ color: cfg.color }} />
                </div>
              </div>
              <div
                className="text-3xl font-black leading-none text-slate-900 mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {s.value.toLocaleString("ro-RO")}
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-full px-1.5 py-0.5 text-[11px] font-bold"
                  style={
                    s.up === true
                      ? { background: "rgba(16,185,129,0.10)", color: "#059669" }
                      : s.up === false
                      ? { background: "rgba(244,63,94,0.10)", color: "#e11d48" }
                      : { background: "rgba(100,116,139,0.10)", color: "#64748b" }
                  }
                >
                  {s.up === true ? "↑" : s.up === false ? "↓" : "–"}
                </span>
                <span className="text-[11px] text-slate-400">{s.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Charts row ── */}
      <div className="mb-6 flex gap-4 flex-col xl:flex-row">
        {/* Area chart */}
        <div
          className="flex-1 rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.80)",
            border: "1px solid rgba(6,182,212,0.12)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(6,182,212,0.05)",
          }}
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p
                className="text-[15px] font-black text-slate-900"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Submisii
              </p>
              <p className="text-[12px] text-slate-400">
                Lead-uri colectate în ultimele {period === "7d" ? "7" : "30"} zile
              </p>
            </div>
            <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50">
              <MoreHorizontal className="size-4" />
            </button>
          </div>
          {hasChartData ? (
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,182,212,0.08)" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                  interval={period === "7d" ? 0 : 4}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip content={<AreaTooltip />} />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#06b6d4"
                  strokeWidth={2.5}
                  fill="url(#cyanGrad)"
                  dot={{ fill: "#06b6d4", r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: "#f43f5e" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[140px]">
              <EmptyChartState msg="Nicio submisie în această perioadă." />
            </div>
          )}
        </div>

        {/* Donut — sources */}
        <div
          className="xl:w-[280px] flex-shrink-0 rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.80)",
            border: "1px solid rgba(244,63,94,0.12)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(244,63,94,0.05)",
          }}
        >
          <div className="mb-4">
            <p
              className="text-[15px] font-black text-slate-900"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Surse trafic
            </p>
            <p className="text-[12px] text-slate-400">De unde vin lead-urile</p>
          </div>
          {leadsBySource.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={100} height={100}>
                <PieChart>
                  <Pie
                    data={leadsBySource}
                    dataKey="count"
                    cx="50%"
                    cy="50%"
                    innerRadius={28}
                    outerRadius={46}
                    paddingAngle={2}
                  >
                    {leadsBySource.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1.5">
                {leadsBySource.map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs">
                    <span
                      className="size-2 rounded-full flex-shrink-0"
                      style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                    <span className="flex-1 text-slate-500">
                      {SOURCE_LABELS[s.source] ?? s.source}
                    </span>
                    <span className="font-bold text-slate-900">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[100px]">
              <EmptyChartState msg="Nicio dată de sursă." />
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Recent activity */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.80)",
            border: "1px solid rgba(139,92,246,0.12)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(139,92,246,0.05)",
          }}
        >
          <p
            className="mb-4 text-[15px] font-black text-slate-900"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Activitate recentă
          </p>
          {recentQuestionnaires.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <ClipboardList className="size-6" style={{ color: "rgba(6,182,212,0.25)" }} />
              <p className="text-[12px] text-slate-400">
                Nicio activitate. Creați un chestionar pentru a începe.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentQuestionnaires.map((q) => (
                <div key={q.id} className="flex items-center gap-2.5">
                  <span
                    className="size-[7px] flex-shrink-0 rounded-full"
                    style={{
                      background: q.status === "PUBLISHED" ? "#10b981" : "#f59e0b",
                      boxShadow: q.status === "PUBLISHED"
                        ? "0 0 6px rgba(16,185,129,0.50)"
                        : "0 0 6px rgba(245,158,11,0.50)",
                    }}
                  />
                  <span className="flex-1 text-[12px] text-slate-600 line-clamp-1">
                    {q.status === "PUBLISHED" ? "Publicat" : "Draft"}: &ldquo;{q.title}&rdquo;
                  </span>
                  <span className="flex-shrink-0 text-[11px] text-slate-400">
                    {new Date(q.createdAt).toLocaleDateString("ro-RO", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top questionnaires */}
        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.80)",
            border: "1px solid rgba(6,182,212,0.12)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(6,182,212,0.05)",
          }}
        >
          <p
            className="mb-4 text-[15px] font-black text-slate-900"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Top Chestionare
          </p>
          {topQuestionnaires.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <BarChart2 className="size-6" style={{ color: "rgba(6,182,212,0.25)" }} />
              <p className="text-[12px] text-slate-400">Nicio dată disponibilă încă.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {topQuestionnaires.map((q, i) => (
                <div key={q.id} className="flex items-center gap-2.5">
                  <span
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                    style={{
                      background: i === 0
                        ? "linear-gradient(135deg, #06b6d4, #0891b2)"
                        : i === 1
                        ? "linear-gradient(135deg, #f43f5e, #e11d48)"
                        : i === 2
                        ? "linear-gradient(135deg, #8b5cf6, #7c3aed)"
                        : "linear-gradient(135deg, #f59e0b, #d97706)",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 truncate text-[12px] font-medium text-slate-700">
                    {q.title}
                  </span>
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: "#06b6d4" }}
                  >
                    {q._count.leads}
                  </span>
                  <span className="text-[11px] text-slate-400">leads</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
