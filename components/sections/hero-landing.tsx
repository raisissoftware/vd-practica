"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ClipboardCheck, Compass, Rocket, ArrowRight } from "lucide-react";

const PROCESS_STEPS = [
  {
    id: "01",
    label: "EVALUARE",
    icon: ClipboardCheck,
    description: "Completezi un chestionar de 10 minute și afli exact unde se află compania ta din punct de vedere digital.",
    iconClass: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
    badgeClass: "bg-violet-600/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
    hoverBorder: "hover:border-violet-500/40 dark:hover:border-violet-400/40",
    glow: "rgba(124,58,237,0.10)",
  },
  {
    id: "02",
    label: "STRATEGIE",
    icon: Compass,
    description: "Construim împreună un plan de transformare personalizat, clar și fără jargon tehnic.",
    iconClass: "bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
    badgeClass: "bg-fuchsia-600/10 text-fuchsia-600 dark:bg-fuchsia-400/15 dark:text-fuchsia-300",
    hoverBorder: "hover:border-fuchsia-500/40 dark:hover:border-fuchsia-400/40",
    glow: "rgba(217,70,239,0.10)",
  },
  {
    id: "03",
    label: "IMPLEMENTARE",
    icon: Rocket,
    description: "Soluții digitale scalabile, sigure și performante — integrate pas cu pas în afacerea ta.",
    iconClass: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300",
    badgeClass: "bg-cyan-600/10 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-300",
    hoverBorder: "hover:border-cyan-500/40 dark:hover:border-cyan-400/40",
    glow: "rgba(6,182,212,0.10)",
  },
] as const;

// Hero-side navigation menu (right of the title)
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Chestionare", href: "/chestionare" },
  { label: "Blog", href: "/blog" },
] as const;

// Animated Counter Utility
function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.abs(Math.floor(totalMiliseconds / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function HeroLanding() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
        delay: custom * 0.15,
      },
    }),
  };

  // Mouse Glow Spotlight Effect for Cards
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty("--mouse-x", `${clientX - left}px`);
    currentTarget.style.setProperty("--mouse-y", `${clientY - top}px`);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden py-16 lg:py-24 bg-violet-50/30 dark:bg-zinc-950/40">
      {/* Vibrant Ambient Background Aurora */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Violet glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-12%] right-[8%] h-[620px] w-[620px] rounded-full bg-gradient-to-tr from-violet-500/25 via-fuchsia-500/15 to-transparent blur-3xl opacity-80"
        />
        {/* Cyan glow */}
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-12%] left-[3%] h-[540px] w-[540px] rounded-full bg-gradient-to-tr from-cyan-400/20 via-blue-500/12 to-transparent blur-3xl opacity-75"
        />
        {/* Fuchsia accent glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[30%] left-[35%] h-[380px] w-[380px] rounded-full bg-fuchsia-500/12 blur-3xl opacity-70"
        />
        {/* Fine grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col">

          {/* Two-column hero: title/content LEFT, nav menu RIGHT */}
          <div className="mb-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">

          {/* Main Content Group */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6 text-left md:gap-8 w-full"
          >
            {/* Tag/Badge */}
            <motion.div variants={textVariants} className="flex">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-gradient-to-r from-violet-100/70 via-fuchsia-100/60 to-cyan-100/60 px-4 py-1.5 text-xs font-semibold text-violet-700 shadow-sm dark:border-violet-400/25 dark:from-violet-950/50 dark:via-fuchsia-950/40 dark:to-cyan-950/40 dark:text-violet-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-violet-500"></span>
                </span>
                Partenerul Tău de Transformare Digitală
              </div>
            </motion.div>

            {/* Massive Cinematic Heading */}
            <motion.h1
              variants={textVariants}
              className="font-urban font-black tracking-tight leading-[1.1] text-4xl sm:text-5xl md:text-6xl lg:text-[72px] text-slate-900 dark:text-zinc-50"
            >
              DIGITALIZĂM{" "}
              <span className="text-gradient-bold drop-shadow-sm font-extrabold">
                AFACEREA TA.
              </span>
            </motion.h1>

            {/* Premium Description Paragraph */}
            <motion.p
              variants={textVariants}
              className="max-w-2xl text-slate-500 text-base sm:text-lg md:text-xl leading-relaxed text-balance dark:text-zinc-400"
            >
              Evaluăm maturitatea digitală a IMM-urilor în 10 minute și construim împreună un plan de acțiune personalizat, eficient și fără jargon tehnic.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={textVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 mt-2 w-full sm:w-auto"
            >
              <Link
                href="#chestionar"
                prefetch={true}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "relative group bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-600 bg-[length:200%_auto] hover:bg-[position:right_center] text-white rounded-full font-bold px-8 h-12 shadow-lg shadow-fuchsia-500/25 hover:shadow-fuchsia-500/40 overflow-hidden transition-all duration-500"
                )}
              >
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-2"
                >
                  <span>Începe evaluarea gratuită</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </motion.span>
              </Link>
              <Link
                href="#servicii"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-300 h-12 px-6 transition-all font-semibold"
                )}
              >
                Serviciile Noastre
              </Link>
            </motion.div>

            {/* Statistics Counters */}
            <motion.div
              variants={textVariants}
              className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 mt-4 border-t border-slate-200/50 dark:border-zinc-800/50 w-full max-w-lg"
            >
              <div className="flex flex-col items-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
                  <Counter value={240} />+
                </div>
                <div className="text-[11px] font-bold text-slate-400 uppercase mt-1 tracking-wider">Companii</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
                  <Counter value={94} />%
                </div>
                <div className="text-[11px] font-bold text-slate-400 uppercase mt-1 tracking-wider">Satisfacție</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
                  <Counter value={3} />x
                </div>
                <div className="text-[11px] font-bold text-slate-400 uppercase mt-1 tracking-wider">Eficiență</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Navigation menu beside the title */}
          <motion.nav
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex w-full flex-col gap-3"
          >
            <motion.span
              variants={textVariants}
              className="mb-1 text-xs font-black uppercase tracking-widest text-slate-400 dark:text-zinc-500"
            >
              Explorează
            </motion.span>
            {NAV_LINKS.map((item, i) => (
              <motion.div key={item.href} variants={textVariants}>
                <Link
                  href={item.href}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-slate-200/70 bg-white/50 px-5 py-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:shadow-lg hover:shadow-violet-500/10 dark:border-zinc-800/60 dark:bg-zinc-900/40 dark:hover:border-violet-400/40"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-violet-600 to-fuchsia-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-black text-violet-500/60 transition-colors group-hover:text-fuchsia-500">
                      0{i + 1}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-zinc-100">
                      {item.label}
                    </span>
                  </span>
                  <ArrowRight className="size-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-violet-600 dark:group-hover:text-violet-400" />
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          </div>{/* end two-column grid */}

          {/* Process Horizontal Floating Cards */}
          <div className="w-full mt-4 max-w-5xl mx-auto relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((step, idx) => {
                const IconComp = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    onMouseMove={handleMouseMove}
                    className={cn(
                      "group relative flex flex-col items-center text-center rounded-2xl border border-slate-200/50 bg-white/40 p-6 backdrop-blur-md shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 hover:bg-white dark:border-zinc-800/40 dark:bg-zinc-900/30 dark:hover:bg-zinc-900/60 overflow-hidden",
                      step.hoverBorder
                    )}
                  >
                    {/* Spotlight Glow */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), ${step.glow}, transparent 80%)`,
                      }}
                    />

                    {/* Timeline Node */}
                    <div className={cn(
                      "relative z-10 flex size-14 items-center justify-center rounded-xl shadow-sm border border-slate-100 dark:border-zinc-800 group-hover:scale-110 transition-transform duration-300 mb-5",
                      step.iconClass
                    )}>
                      <IconComp className="size-6" />
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 flex-1 flex flex-col items-center">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn(
                          "flex h-5 items-center justify-center rounded px-2 text-[10px] font-black",
                          step.badgeClass
                        )}>
                          {step.id}
                        </span>
                        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                          {step.label}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}