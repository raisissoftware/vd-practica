import { getCurrentUser } from "@/lib/session";
import { constructMetadata } from "@/lib/utils";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FileText,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";

export const metadata = constructMetadata({
  title: "Dashboard – VD Nexus Flow",
  description: "Panoul tău de control pentru digitalizare și automatizare.",
});

const statsCards = [
  {
    label: "Chestionare completate",
    value: "0",
    icon: ClipboardList,
    color: "#06b6d4",
    bgFrom: "rgba(6,182,212,0.10)",
    bgTo: "rgba(6,182,212,0.03)",
    border: "rgba(6,182,212,0.20)",
    trend: "+0% această lună",
  },
  {
    label: "Rapoarte generate",
    value: "0",
    icon: FileText,
    color: "#f43f5e",
    bgFrom: "rgba(244,63,94,0.10)",
    bgTo: "rgba(244,63,94,0.03)",
    border: "rgba(244,63,94,0.20)",
    trend: "+0% această lună",
  },
  {
    label: "Scor digitalizare",
    value: "—",
    icon: BarChart3,
    color: "#8b5cf6",
    bgFrom: "rgba(139,92,246,0.10)",
    bgTo: "rgba(139,92,246,0.03)",
    border: "rgba(139,92,246,0.20)",
    trend: "Completează evaluarea",
  },
  {
    label: "Automatizări active",
    value: "0",
    icon: Zap,
    color: "#f59e0b",
    bgFrom: "rgba(245,158,11,0.10)",
    bgTo: "rgba(245,158,11,0.03)",
    border: "rgba(245,158,11,0.20)",
    trend: "+0 fluxuri noi",
  },
];

const quickActions = [
  {
    title: "Evaluare Digitală",
    description: "Completează chestionarul de maturitate digitală și obține un raport personalizat.",
    href: "/chestionare",
    icon: ClipboardList,
    gradient: "linear-gradient(135deg, #06b6d4, #0891b2)",
    shadow: "rgba(6,182,212,0.30)",
  },
  {
    title: "Resurse Umane",
    description: "Evaluează echipa și identifică oportunități de dezvoltare prin digitalizare.",
    href: "/evaluare-hr",
    icon: Users,
    gradient: "linear-gradient(135deg, #f43f5e, #e11d48)",
    shadow: "rgba(244,63,94,0.30)",
  },
  {
    title: "Rapoarte & Analize",
    description: "Vizualizează progresul digitalizării și indicatorii cheie de performanță.",
    href: "/dashboard/charts",
    icon: TrendingUp,
    gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    shadow: "rgba(139,92,246,0.30)",
  },
  {
    title: "Setări cont",
    description: "Configurează profilul, notificările și preferințele contului tău.",
    href: "/dashboard/settings",
    icon: Settings,
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    shadow: "rgba(245,158,11,0.30)",
  },
];

export default async function DashboardPage() {
  const user = await getCurrentUser();

  const firstName = user?.name?.split(" ")[0] || "utilizator";

  return (
    <div className="flex flex-col gap-8">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div
            className="mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.20)",
              color: "#0891b2",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <Sparkles className="size-3" />
            Panou de control
          </div>
          <h1
            className="text-2xl md:text-3xl font-black text-slate-900"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Bună ziua,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #06b6d4 0%, #f43f5e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {firstName}!
            </span>
          </h1>
          <p
            className="mt-1 text-slate-500 text-sm"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Rol: <span className="font-semibold text-slate-700">{user?.role}</span>
            {" · "}Iată un sumar al activității tale
          </p>
        </div>

        <Link
          href="/chestionare"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.03] active:scale-[0.97]"
          style={{
            background: "linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)",
            boxShadow: "0 6px 20px rgba(244,63,94,0.30)",
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          <Zap className="size-4" />
          Evaluare nouă
        </Link>
      </div>

      {/* ── Stats grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsCards.map(({ label, value, icon: Icon, color, bgFrom, bgTo, border, trend }) => (
          <div
            key={label}
            className="relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: `linear-gradient(135deg, ${bgFrom} 0%, ${bgTo} 100%)`,
              border: `1px solid ${border}`,
              boxShadow: `0 4px 20px ${bgFrom.replace("0.10", "0.06")}`,
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon className="size-5" style={{ color }} />
              </div>
            </div>
            <p
              className="text-2xl font-black text-slate-900 mb-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {value}
            </p>
            <p
              className="text-xs font-semibold text-slate-600 mb-2"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {label}
            </p>
            <p
              className="text-[10px] font-medium"
              style={{ color, fontFamily: "'Outfit', sans-serif" }}
            >
              {trend}
            </p>
          </div>
        ))}
      </div>

      {/* ── Quick actions ── */}
      <div>
        <h2
          className="text-base font-black text-slate-800 mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Acțiuni rapide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickActions.map(({ title, description, href, icon: Icon, gradient, shadow }) => (
            <Link
              key={title}
              href={href}
              className="group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{
                background: "rgba(255,255,255,0.80)",
                border: "1px solid rgba(6,182,212,0.12)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
                style={{
                  background: gradient,
                  boxShadow: `0 6px 16px ${shadow}`,
                }}
              >
                <Icon className="size-5 text-white" />
              </div>
              <p
                className="font-bold text-slate-900 mb-1.5 text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {title}
              </p>
              <p
                className="text-xs text-slate-500 leading-relaxed"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {description}
              </p>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold opacity-0 transition-all duration-300 group-hover:opacity-100"
                style={{ color: "#06b6d4" }}>
                Accesează <ArrowRight className="size-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Getting started banner ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-8"
        style={{
          background: "linear-gradient(135deg, #047857 0%, #059669 45%, #0d9488 100%)",
          boxShadow: "0 20px 60px rgba(5,150,105,0.25)",
        }}
      >
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full blur-2xl pointer-events-none" style={{ background: "rgba(251,191,36,0.12)" }} />

        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.20)", color: "rgba(167,243,208,0.95)" }}>
              <CheckCircle2 className="size-3" />
              Pas 1 din 3
            </div>
            <h3
              className="text-xl font-black text-white mb-2"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Completează evaluarea digitală
            </h3>
            <p
              className="text-emerald-100 text-sm max-w-md leading-relaxed"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Descoperă nivelul de maturitate digitală al afacerii tale și primești un plan personalizat de acțiune.
            </p>
          </div>
          <Link
            href="/chestionare"
            className="shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all hover:scale-[1.04] active:scale-[0.97]"
            style={{
              background: "linear-gradient(135deg, #f97316, #fbbf24)",
              color: "white",
              boxShadow: "0 6px 20px rgba(249,115,22,0.40)",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            Începe acum <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
