"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Shield,
  Zap,
  Users,
  Server,
  Database,
  Award,
  Star,
  Target,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Calendar,
  Building2,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// ─── Category Configuration ────────────────────────────────────────────────────

type CategoryCfg = {
  icon: React.ElementType;
  color: string;
  colorStop2: string;
  textColor: string;
  bgStyle: string;
  borderStyle: string;
};

const CATEGORY_CONFIG: Record<string, CategoryCfg> = {
  Infrastructure: {
    icon: Server,
    color: "#c4b5fd",
    colorStop2: "#7c3aed",
    textColor: "text-indigo-300",
    bgStyle: "rgba(124,58,237,0.1)",
    borderStyle: "rgba(124,58,237,0.2)",
  },
  Cybersecurity: {
    icon: Shield,
    color: "#6ee7b7",
    colorStop2: "#059669",
    textColor: "text-emerald-300",
    bgStyle: "rgba(16,185,129,0.1)",
    borderStyle: "rgba(16,185,129,0.2)",
  },
  Automation: {
    icon: Zap,
    color: "#a7f3d0",
    colorStop2: "#10b981",
    textColor: "text-teal-300",
    bgStyle: "rgba(20,184,166,0.1)",
    borderStyle: "rgba(20,184,166,0.2)",
  },
  "Digital Skills": {
    icon: Users,
    color: "#38bdf8",
    colorStop2: "#0ea5e9",
    textColor: "text-sky-300",
    bgStyle: "rgba(14,165,233,0.1)",
    borderStyle: "rgba(14,165,233,0.2)",
  },
  "Data Management": {
    icon: Database,
    color: "#fbbf24",
    colorStop2: "#d97706",
    textColor: "text-amber-300",
    bgStyle: "rgba(245,158,11,0.1)",
    borderStyle: "rgba(245,158,11,0.2)",
  },
  // Romanian category keys (used by the RO questionnaires)
  "Infrastructură": {
    icon: Server,
    color: "#c4b5fd",
    colorStop2: "#7c3aed",
    textColor: "text-indigo-300",
    bgStyle: "rgba(124,58,237,0.1)",
    borderStyle: "rgba(124,58,237,0.2)",
  },
  "Securitate": {
    icon: Shield,
    color: "#6ee7b7",
    colorStop2: "#059669",
    textColor: "text-emerald-300",
    bgStyle: "rgba(16,185,129,0.1)",
    borderStyle: "rgba(16,185,129,0.2)",
  },
  "Automatizare": {
    icon: Zap,
    color: "#5eead4",
    colorStop2: "#14b8a6",
    textColor: "text-teal-300",
    bgStyle: "rgba(20,184,166,0.1)",
    borderStyle: "rgba(20,184,166,0.2)",
  },
  "Competențe Digitale": {
    icon: Users,
    color: "#38bdf8",
    colorStop2: "#0ea5e9",
    textColor: "text-sky-300",
    bgStyle: "rgba(14,165,233,0.1)",
    borderStyle: "rgba(14,165,233,0.2)",
  },
  "Date & Analiză": {
    icon: Database,
    color: "#fbbf24",
    colorStop2: "#d97706",
    textColor: "text-amber-300",
    bgStyle: "rgba(245,158,11,0.1)",
    borderStyle: "rgba(245,158,11,0.2)",
  },
};

const FALLBACK_COLORS: Omit<CategoryCfg, "icon">[] = [
  { color: "#c4b5fd", colorStop2: "#7c3aed", textColor: "text-indigo-300", bgStyle: "rgba(124,58,237,0.1)", borderStyle: "rgba(124,58,237,0.2)" },
  { color: "#6ee7b7", colorStop2: "#059669", textColor: "text-emerald-300", bgStyle: "rgba(16,185,129,0.1)", borderStyle: "rgba(16,185,129,0.2)" },
  { color: "#a7f3d0", colorStop2: "#10b981", textColor: "text-teal-300", bgStyle: "rgba(20,184,166,0.1)", borderStyle: "rgba(20,184,166,0.2)" },
  { color: "#38bdf8", colorStop2: "#0ea5e9", textColor: "text-sky-300", bgStyle: "rgba(14,165,233,0.1)", borderStyle: "rgba(14,165,233,0.2)" },
  { color: "#fbbf24", colorStop2: "#d97706", textColor: "text-amber-300", bgStyle: "rgba(245,158,11,0.1)", borderStyle: "rgba(245,158,11,0.2)" },
];

// ─── Maturity Level Configuration ─────────────────────────────────────────────

type LevelCfg = {
  icon: React.ElementType;
  color: string;
  glowColor: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  ringColor: string;
};

const LEVEL_CONFIG: Record<string, LevelCfg> = {
  Beginner: { icon: Target, color: "#fb7185", glowColor: "rgba(251,113,133,0.35)", badgeBg: "rgba(244,63,94,0.1)", badgeBorder: "rgba(244,63,94,0.25)", badgeText: "#fb7185", ringColor: "#fb7185" },
  Developing: { icon: TrendingUp, color: "#fbbf24", glowColor: "rgba(251,191,36,0.35)", badgeBg: "rgba(245,158,11,0.1)", badgeBorder: "rgba(245,158,11,0.25)", badgeText: "#fbbf24", ringColor: "#fbbf24" },
  Advanced: { icon: Star, color: "#38bdf8", glowColor: "rgba(56,189,248,0.35)", badgeBg: "rgba(14,165,233,0.1)", badgeBorder: "rgba(14,165,233,0.25)", badgeText: "#38bdf8", ringColor: "#38bdf8" },
  Expert: { icon: Award, color: "#7c3aed", glowColor: "rgba(124,58,237,0.35)", badgeBg: "rgba(124,58,237,0.1)", badgeBorder: "rgba(124,58,237,0.25)", badgeText: "#7c3aed", ringColor: "#7c3aed" },
};

function resolveLevelKey(level: string): string {
  const l = level.toLowerCase();
  if (l.includes("expert") || l.includes("lider")) return "Expert";
  if (l.includes("advanced") || l.includes("avansat")) return "Advanced";
  if (l.includes("develop") || l.includes("dezvolt") || l.includes("mediu") || l.includes("curs")) return "Developing";
  return "Beginner";
}

function getCategoryConfig(subject: string, index: number): CategoryCfg {
  return CATEGORY_CONFIG[subject] ?? { icon: BarChart3, ...FALLBACK_COLORS[index % FALLBACK_COLORS.length] };
}

function getScoreLabel(score: number): string {
  if (score >= 75) return "Excelent";
  if (score >= 50) return "Bun";
  if (score >= 25) return "În dezvoltare";
  return "De îmbunătățit";
}

// ─── Animated Counter ──────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix = "", duration = 1.8 }: { value: number; suffix?: string; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const increment = value / (duration * 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return <span ref={ref}>{display}{suffix}</span>;
}

// ─── Animated Progress Bar ─────────────────────────────────────────────────────

function AnimatedProgressBar({ value, color, delay = 0 }: { value: number; color: string; delay?: number }) {
  return (
    <div className="relative h-1.5 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.07)" }}>
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}60` }}
        initial={{ width: "0%" }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
}

// ─── Custom Recharts Tooltip ───────────────────────────────────────────────────

const PremiumTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const data = payload[0]?.payload;
  const cfg = getCategoryConfig(data?.subject, 0);
  const color = cfg.color;
  const label = getScoreLabel(data?.A ?? 0);

  return (
    <div
      className="min-w-[160px] rounded-2xl px-5 py-4 shadow-2xl"
      style={{ background: "rgba(10,14,26,0.98)", border: `1px solid ${color}30`, backdropFilter: "blur(16px)" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }} />
        <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color }}>{data?.subject}</p>
      </div>
      <p className="text-3xl font-black text-white">
        {data?.A}<span className="text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>%</span>
      </p>
      <p className="text-xs mt-1 font-semibold" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</p>
    </div>
  );
};

// ─── Custom Dot for Radar ──────────────────────────────────────────────────────

const PremiumDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (cx == null || cy == null) return null;
  const cfg = getCategoryConfig(payload?.subject, 0);
  const color = cfg.color;
  return (
    <g>
      <circle cx={cx} cy={cy} r={8} fill={color} fillOpacity={0.15} />
      <circle cx={cx} cy={cy} r={4.5} fill={color} stroke="rgba(255,255,255,0.9)" strokeWidth={1.5} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
    </g>
  );
};

// ─── Props ─────────────────────────────────────────────────────────────────────

interface SpiderChartData {
  subject: string;
  A: number;
  fullMark: number;
}

interface SpiderChartResultsProps {
  report: {
    score: number;
    level: string;
    title: string;
    description: string;
    recommendations: string[];
    spiderChartData: SpiderChartData[];
    aiPowered?: boolean;
  };
  onReset: () => void;
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function SpiderChartResults({ report, onReset }: SpiderChartResultsProps) {
  const { score, level, title, description, recommendations, spiderChartData, aiPowered } = report;

  const lvlKey = resolveLevelKey(level);
  const levelCfg = LEVEL_CONFIG[lvlKey] ?? LEVEL_CONFIG.Developing;
  const LevelIcon = levelCfg.icon;

  // Compute insight data
  const sorted = [...spiderChartData].sort((a, b) => b.A - a.A);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  // Score ring
  const ringRadius = 58;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - score / 100);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
  };
  const itemVariants: any = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto px-3 md:px-4 space-y-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >

      {/* ── Hero: Score + Maturity Level ─────────────────────────────────── */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl p-7 md:p-10"
        style={{
          background: "linear-gradient(135deg, #0a0e1a 0%, #0d1628 50%, #0a0e1a 100%)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: `0 0 80px ${levelCfg.glowColor}, 0 32px 64px rgba(0,0,0,0.5)`,
        }}
      >
        {/* Ambient glow blobs */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[100px]" style={{ background: levelCfg.glowColor }} />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full blur-[80px]" style={{ background: "rgba(124,58,237,0.15)" }} />

        {/* Fine grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative flex flex-col sm:flex-row items-center gap-8">
          {/* Animated Score Ring */}
          <div className="relative flex-shrink-0 flex items-center justify-center">
            {/* Outer ambient ring */}
            <div
              className="absolute h-44 w-44 rounded-full blur-lg opacity-30"
              style={{ background: `radial-gradient(circle, ${levelCfg.color}50, transparent 70%)` }}
            />
            <svg className="relative h-40 w-40 -rotate-90" viewBox="0 0 150 150">
              {/* Track */}
              <circle cx="75" cy="75" r={ringRadius} stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="none" />
              {/* Glow copy (thick, blurred) */}
              <circle
                cx="75" cy="75" r={ringRadius}
                fill="none"
                stroke={levelCfg.ringColor}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference}
                opacity={0.3}
                style={{ filter: "blur(6px)" }}
              />
              {/* Main progress arc */}
              <motion.circle
                cx="75" cy="75" r={ringRadius}
                fill="none"
                stroke={levelCfg.ringColor}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{ strokeDashoffset: ringDashOffset }}
                transition={{ duration: 2.2, ease: "easeOut", delay: 0.3 }}
                style={{ filter: `drop-shadow(0 0 6px ${levelCfg.color})` }}
              />
            </svg>
            {/* Counter in center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-white leading-none tracking-tight">
                <AnimatedCounter value={score} />
                <span className="text-xl" style={{ color: "rgba(255,255,255,0.35)" }}>%</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.15em] mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>Scor</span>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center sm:text-left">
            {/* Level badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-4"
              style={{
                background: levelCfg.badgeBg,
                border: `1px solid ${levelCfg.badgeBorder}`,
                color: levelCfg.badgeText,
                boxShadow: `0 0 20px ${levelCfg.glowColor}`,
              }}
            >
              <LevelIcon className="h-3.5 w-3.5" />
              {level}
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight tracking-tight mb-3">
              {title}
            </h2>
            <p className="text-sm leading-relaxed max-w-lg" style={{ color: "rgba(255,255,255,0.5)" }}>
              {description}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Main Grid: Radar + Detaliere pe Categorii ─────────────────────────── */}
      <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">

        {/* Radar Chart Card */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-3xl p-6"
          style={{
            background: "linear-gradient(145deg, #0c1022 0%, #0a0e1c 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow: "0 24px 48px rgba(0,0,0,0.4)",
          }}
        >
          {/* Card ambient */}
          <div className="pointer-events-none absolute -top-12 -left-12 h-40 w-40 rounded-full blur-[60px]" style={{ background: "rgba(124,58,237,0.12)" }} />

          {/* Card header */}
          <div className="relative mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: "rgba(124,58,237,0.15)" }}>
                <BarChart3 className="h-4 w-4 text-[#7c3aed]" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Radar Maturitate Digitală</p>
                <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {spiderChartData.length} dimensiuni evaluate
                </p>
              </div>
            </div>
            <div
              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
              style={{ background: "rgba(124,58,237,0.12)", color: "#7c3aed" }}
            >
              Live
            </div>
          </div>

          {/* Chart */}
          <motion.div
            className="h-[320px] w-full"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="64%" data={spiderChartData} margin={{ top: 28, right: 48, bottom: 28, left: 48 }}>
                <defs>
                  {/* Primary gradient fill */}
                  <radialGradient id="radarRadialFill" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.08} />
                  </radialGradient>
                  {/* Glow filter */}
                  <filter id="radarGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <PolarGrid stroke="rgba(255,255,255,0.05)" strokeWidth={1} />

                <PolarAngleAxis
                  dataKey="subject"
                  tick={({ x, y, payload, cx, cy }: any) => {
                    const cfg = getCategoryConfig(payload.value, 0);
                    const isRight = Number(x) >= Number(cx);
                    const isCenter = Math.abs(Number(x) - Number(cx)) < 12;
                    const anchor = isCenter ? "middle" : isRight ? "start" : "end";
                    // Wrap multi-word labels onto separate lines so they never clip.
                    const words = String(payload.value).split(" ");
                    const lineHeight = 11.5;
                    const startDy = -((words.length - 1) * lineHeight) / 2;
                    return (
                      <text
                        x={x}
                        y={y}
                        textAnchor={anchor}
                        dominantBaseline="central"
                        fill={cfg.color}
                        fontSize={10}
                        fontWeight={700}
                        letterSpacing="0.02em"
                        style={{ filter: `drop-shadow(0 0 4px ${cfg.color}80)` }}
                      >
                        {words.map((w: string, i: number) => (
                          <tspan key={i} x={x} dy={i === 0 ? startDy : lineHeight}>
                            {w}
                          </tspan>
                        ))}
                      </text>
                    );
                  }}
                />

                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tickCount={4}
                  tick={{ fill: "rgba(255,255,255,0.15)", fontSize: 9 }}
                  stroke="transparent"
                  tickFormatter={(v) => `${v}%`}
                />

                <Radar
                  name="Digital Score"
                  dataKey="A"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  fill="url(#radarRadialFill)"
                  dot={PremiumDot as any}
                  filter="url(#radarGlow)"
                />

                <Tooltip content={<PremiumTooltip />} cursor={false} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>

        {/* Detaliere pe Categorii */}
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          {/* Section header */}
          <div className="flex items-center gap-2 px-1 mb-1">
            <span className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
              Detaliere pe Categorii
            </p>
            <span className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {spiderChartData.map((item, index) => {
            const cfg = getCategoryConfig(item.subject, index);
            const Icon = cfg.icon;
            const label = getScoreLabel(item.A);
            const isStrongest = item.subject === strongest?.subject;
            const isWeakest = item.subject === weakest?.subject && weakest.subject !== strongest?.subject;

            return (
              <motion.div
                key={item.subject}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl p-4 transition-all duration-300"
                style={{
                  background: cfg.bgStyle,
                  border: `1px solid ${cfg.borderStyle}`,
                }}
                whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
              >
                {/* Subtle glow on hover */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `radial-gradient(circle at 20% 50%, ${cfg.bgStyle}, transparent 70%)` }}
                />

                <div className="relative flex items-center gap-3">
                  {/* Icon */}
                  <div
                    className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{ background: cfg.bgStyle, border: `1px solid ${cfg.borderStyle}`, boxShadow: `0 0 16px ${cfg.color}25` }}
                  >
                    <Icon className="h-4.5 w-4.5" style={{ color: cfg.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-white truncate">{item.subject}</span>
                        {isStrongest && (
                          <span className="rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide" style={{ background: "rgba(52,211,153,0.15)", color: "#34d399" }}>
                            Best
                          </span>
                        )}
                        {isWeakest && (
                          <span className="rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide" style={{ background: "rgba(251,113,133,0.15)", color: "#fb7185" }}>
                            Focus
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-black flex-shrink-0 ml-1" style={{ color: cfg.color }}>
                        <AnimatedCounter value={item.A} suffix="%" duration={1.5} />
                      </span>
                    </div>
                    <AnimatedProgressBar value={item.A} color={cfg.color} delay={0.45 + index * 0.07} />
                    <p className="text-[10px] mt-1 font-semibold" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ── Insights Row ──────────────────────────────────────────────────── */}
      {strongest && weakest && strongest.subject !== weakest.subject && (
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Strongest */}
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-2xl p-5"
            style={{
              background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(10,14,26,0.9) 100%)",
              border: "1px solid rgba(52,211,153,0.18)",
            }}
          >
            <div className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full blur-[40px]" style={{ background: "rgba(52,211,153,0.12)" }} />
            <div className="relative flex items-start gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(52,211,153,0.15)" }}>
                <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">Punct Forte</p>
                <p className="text-base font-extrabold text-white leading-tight">{strongest.subject}</p>
                <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Scor <span className="font-bold text-emerald-400">{strongest.A}%</span> — Cel mai puternic punct al tău
                </p>
              </div>
            </div>
          </motion.div>

          {/* Needs attention */}
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-2xl p-5"
            style={{
              background: "linear-gradient(135deg, rgba(244,63,94,0.08) 0%, rgba(10,14,26,0.9) 100%)",
              border: "1px solid rgba(251,113,133,0.18)",
            }}
          >
            <div className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full blur-[40px]" style={{ background: "rgba(251,113,133,0.12)" }} />
            <div className="relative flex items-start gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(251,113,133,0.15)" }}>
                <Target className="h-4.5 w-4.5 text-rose-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1">Necesită Atenție</p>
                <p className="text-base font-extrabold text-white leading-tight">{weakest.subject}</p>
                <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Scor <span className="font-bold text-rose-400">{weakest.A}%</span> — Zonă prioritară de îmbunătățit
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Recommendations ───────────────────────────────────────────────── */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl p-6 md:p-8"
        style={{
          background: "linear-gradient(145deg, #0c1022 0%, #0a0e1c 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full blur-[50px]" style={{ background: "rgba(124,58,237,0.1)" }} />

        <div className="relative mb-6 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "rgba(124,58,237,0.15)" }}>
            <Sparkles className="h-4.5 w-4.5 text-[#7c3aed]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-extrabold text-white">Recomandări Personalizate</h3>
              {aiPowered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                  <Sparkles className="h-2.5 w-2.5" /> Generat de AI
                </span>
              )}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>Pe baza profilului tău de maturitate digitală</p>
          </div>
        </div>

        <div className="relative grid gap-3">
          {recommendations.map((rec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + idx * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group flex gap-4 items-start rounded-2xl p-4 transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              whileHover={{ background: "rgba(255,255,255,0.04)", transition: { duration: 0.15 } }}
            >
              <div
                className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-black"
                style={{ background: "rgba(124,58,237,0.18)", color: "#7c3aed" }}
              >
                {idx + 1}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>{rec}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── CTA Cards ─────────────────────────────────────────────────────── */}
      <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-2">
        <div
          className="group flex flex-col items-center rounded-2xl p-6 transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl mb-4" style={{ background: "rgba(124,58,237,0.12)" }}>
            <Calendar className="h-5 w-5 text-[#7c3aed]" />
          </div>
          <h4 className="font-bold text-white text-sm mb-1">Consultanță Gratuită</h4>
          <p className="text-xs text-center leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
            Programează o sesiune de 15 minute cu un expert în digitalizare.
          </p>
          <a href="/contact" className="w-full">
            <Button
              size="sm"
              className="w-full rounded-full font-bold shadow-lg"
              style={{ background: "linear-gradient(135deg, #6d28d9, #7c3aed)", boxShadow: "0 8px 24px rgba(124,58,237,0.3)", border: "none" }}
            >
              Programează Apel
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </a>
        </div>

        <div
          className="group flex flex-col items-center rounded-2xl p-6 transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl mb-4" style={{ background: "rgba(124,58,237,0.12)" }}>
            <Building2 className="h-5 w-5 text-[#7c3aed]" />
          </div>
          <h4 className="font-bold text-white text-sm mb-1">Servicii Personalizate</h4>
          <p className="text-xs text-center leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>
            Descoperă cum construim automatizări 100% personalizate pentru afacerea ta.
          </p>
          <a href="/services" className="w-full">
            <Button
              size="sm"
              variant="outline"
              className="w-full rounded-full font-bold"
              style={{ border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)", background: "transparent" }}
            >
              Vezi Servicii
            </Button>
          </a>
        </div>
      </motion.div>

      {/* ── Reset Button ──────────────────────────────────────────────────── */}
      <motion.div variants={itemVariants} className="flex justify-center pb-6">
        <button
          onClick={onReset}
          className="group flex items-center gap-2 text-xs font-semibold transition-colors duration-200"
          style={{ color: "rgba(255,255,255,0.2)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.2)")}
        >
          <RefreshCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
          Reia Evaluarea
        </button>
      </motion.div>
    </motion.div>
  );
}
