"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  ClipboardList,
  CheckCircle2,
  TrendingUp,
  Search,
  Settings,
  MoreHorizontal,
  BarChart2,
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
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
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

// ─── Colors ───────────────────────────────────────────────────────────────────

const PIE_COLORS = ["#F7B44A", "#7FA34A", "#E87A63", "#94B95C", "#C47D20"];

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
    <div className="rounded-none border border-[#F1E8DA] bg-white p-3 shadow-xl text-xs text-[#3B352F]">
      <p className="font-semibold text-[#6C665F] mb-1">{formatted}</p>
      <p className="font-bold text-[#7FA34A]">{payload[0].value} leads</p>
    </div>
  );
}

// ─── Empty chart ──────────────────────────────────────────────────────────────

function EmptyChartState({ msg }: { msg: string }) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <BarChart2 className="size-6 text-[#6C665F]/20 mx-auto mb-1" />
        <p className="text-[11px] text-[#6C665F]/50">{msg}</p>
      </div>
    </div>
  );
}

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
    <div className="min-h-full p-7 text-[#3B352F]" style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-[#3B352F] tracking-tight">Dashboard Overview</h1>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-none border border-[#F1E8DA] bg-white px-3 py-2 shadow-sm focus-within:border-[#7FA34A]/50 focus-within:ring-1 focus-within:ring-[#7FA34A]/20 transition-all">
            <Search className="size-3.5 text-[#6C665F]/40" />
            <input
              placeholder="Caută..."
              className="w-36 bg-transparent text-[13px] text-[#3B352F] outline-none placeholder:text-[#6C665F]/40"
            />
          </div>
          <button
            onClick={() => router.push("/admin/settings")}
            className="flex items-center justify-center rounded-none border border-[#F1E8DA] bg-white px-3 py-2 text-[13px] text-[#3B352F] shadow-sm hover:bg-[#FAF6EE] transition-all"
          >
            <Settings className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mb-6 flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => router.push("/admin/questionnaires")}
          className="rounded-none border border-[#705335] bg-[#705335] hover:bg-[#5C4033] px-4 py-2 text-[13px] font-bold text-white transition-all duration-150 shadow-sm"
        >
          + Chestionar Nou
        </button>
        <button
          onClick={() => router.push("/admin/leads")}
          className="rounded-none border border-[#F1E8DA] bg-white px-4 py-2 text-[13px] font-semibold text-[#3B352F] hover:bg-[#FAF6EE] transition-all shadow-sm"
        >
          👁 Vezi Leads
        </button>

        <div className="ml-auto flex gap-0.5 rounded-none bg-[#FAF6EE] p-0.5 border border-[#F1E8DA]">
          {(["7d", "30d"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-none px-3 py-1.5 text-[12px] font-medium transition-all",
                period === p
                  ? "bg-[#7FA34A] text-white shadow-sm font-semibold"
                  : "text-[#6C665F] hover:text-[#3B352F]"
              )}
            >
              {p === "7d" ? "7 zile" : "30 zile"}
            </button>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="mb-5 grid grid-cols-4 gap-3.5">
        {STAT_CARDS.map((s, i) => (
          <div key={i} className="rounded-none border border-[#F1E8DA] bg-white p-4 shadow-warm-lg hover:border-[#7FA34A]/25 transition-all duration-200">
            <div className="mb-2 flex items-start justify-between">
              <span className="text-[12px] font-medium text-[#6C665F]">{s.label}</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-none bg-[#7FA34A]/10">
                <s.icon className="size-4 text-[#7FA34A]" />
              </div>
            </div>
            <div className="text-[28px] font-bold leading-none text-[#3B352F] font-heading">
              {s.value.toLocaleString("ro-RO")}
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <span
                className={cn(
                  "rounded-none px-1.5 py-0.5 text-[11px] font-semibold",
                  s.up === true
                    ? "bg-emerald-500/10 text-emerald-700"
                    : s.up === false
                    ? "bg-rose-500/10 text-rose-700"
                    : "bg-[#FAF6EE] text-[#6C665F]/40"
                )}
              >
                {s.up === true ? "↑" : s.up === false ? "↓" : "–"}
              </span>
              <span className="text-[11px] text-[#6C665F]">{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="mb-5 flex gap-4">
        {/* Area chart */}
        <div className="flex-1 rounded-none border border-[#F1E8DA] bg-white p-5 shadow-warm-lg">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-[14px] font-semibold text-[#3B352F]">Submisii</p>
              <p className="text-[12px] text-[#6C665F]">
                Lead-uri colectate în ultimele {period === "7d" ? "7" : "30"} zile
              </p>
            </div>
            <button className="rounded-none p-1.5 text-[#6C665F] hover:bg-[#FAF6EE]">
              <MoreHorizontal className="size-4" />
            </button>
          </div>
          {hasChartData ? (
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7FA34A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7FA34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1E8DA" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tick={{ fontSize: 10, fill: "#6C665F" }}
                  axisLine={false}
                  tickLine={false}
                  interval={period === "7d" ? 0 : 4}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#6C665F" }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip content={<AreaTooltip />} />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#7FA34A"
                  strokeWidth={2.5}
                  fill="url(#dashGrad)"
                  dot={{ fill: "#7FA34A", r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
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
        <div className="w-[280px] flex-shrink-0 rounded-none border border-[#F1E8DA] bg-white p-5 shadow-warm-lg">
          <div className="mb-4">
            <p className="text-[14px] font-semibold text-[#3B352F]">Surse trafic</p>
            <p className="text-[12px] text-[#6C665F]">De unde vin lead-urile</p>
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
              <div className="flex flex-col gap-1.5 font-medium">
                {leadsBySource.map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs">
                    <span
                      className="size-2 rounded-none flex-shrink-0 animate-pulse"
                      style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                    <span className="flex-1 text-[#6C665F]">
                      {SOURCE_LABELS[s.source] ?? s.source}
                    </span>
                    <span className="font-bold text-[#3B352F]">{s.count}</span>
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

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent activity */}
        <div className="rounded-none border border-[#F1E8DA] bg-white p-5 shadow-warm-lg">
          <p className="mb-4 text-[14px] font-semibold text-[#3B352F]">Activitate recentă</p>
          {recentQuestionnaires.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <ClipboardList className="size-6 text-[#6C665F]/20" />
              <p className="text-[12px] text-[#6C665F]/50">
                Nicio activitate. Creați un chestionar pentru a începe.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentQuestionnaires.map((q) => (
                <div key={q.id} className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "size-[7px] flex-shrink-0 rounded-none",
                      q.status === "PUBLISHED" ? "bg-[#7FA34A]" : "bg-[#F7B44A]"
                    )}
                  />
                  <span className="flex-1 text-[12px] text-[#3B352F] line-clamp-1">
                    {q.status === "PUBLISHED" ? "Publicat" : "Draft"}: &ldquo;{q.title}&rdquo;
                  </span>
                  <span className="flex-shrink-0 text-[11px] text-[#6C665F]">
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
        <div className="rounded-none border border-[#F1E8DA] bg-white p-5 shadow-warm-lg">
          <p className="mb-4 text-[14px] font-semibold text-[#3B352F]">Top Chestionare</p>
          {topQuestionnaires.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <BarChart2 className="size-6 text-[#6C665F]/20" />
              <p className="text-[12px] text-[#6C665F]/50">Nicio dată disponibilă încă.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {topQuestionnaires.map((q, i) => (
                <div key={q.id} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-none bg-[#7FA34A]/10 text-[11px] font-bold text-[#7FA34A]">
                    {i + 1}
                  </span>
                  <span className="flex-1 truncate text-[12px] text-[#3B352F]">
                    {q.title}
                  </span>
                  <span className="text-[11px] font-bold text-[#F7B44A]">
                    {q._count.leads}
                  </span>
                  <span className="text-[11px] text-[#6C665F]">leads</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Radar Chart for Top Questionnaires */}
        <div className="rounded-none border border-[#F1E8DA] bg-white p-5 shadow-warm-lg flex flex-col">
          <p className="mb-4 text-[14px] font-semibold text-[#3B352F]">Analiză Performanță (Spider-Web)</p>
          {topQuestionnaires.length < 3 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
              <BarChart2 className="size-6 text-[#6C665F]/20" />
              <p className="text-[12px] text-[#6C665F]/50">
                Sunt necesare minim 3 chestionare cu performanță pentru graficul spider-web.
              </p>
            </div>
          ) : (
            <div className="flex-1 w-full min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart 
                  cx="50%" cy="50%" 
                  outerRadius="70%" 
                  data={topQuestionnaires.map(q => ({
                    subject: q.title.length > 12 ? q.title.substring(0, 12) + '...' : q.title,
                    leads: q._count.leads,
                    fullTitle: q.title
                  }))}
                >
                  <PolarGrid stroke="#F1E8DA" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#6C665F', fontSize: 10, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tick={{ fill: '#6C665F', fontSize: 9 }} axisLine={false} />
                  <Radar
                    name="Leads Generate"
                    dataKey="leads"
                    stroke="#F7B44A"
                    strokeWidth={2}
                    fill="#F7B44A"
                    fillOpacity={0.25}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '0', 
                      border: '1px solid #F1E8DA', 
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                      backgroundColor: '#ffffff',
                      fontSize: '12px'
                    }}
                    itemStyle={{ color: '#F7B44A', fontWeight: 'bold' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
