"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { ClipboardCheck, Compass, Rocket, ArrowRight, Leaf } from "lucide-react";
import { Logo } from "@/components/shared/logo";

const PROCESS_STEPS = [
  {
    id: "01",
    label: "EVALUARE",
    icon: ClipboardCheck,
    description: "Completezi un chestionar de 10 minute și afli exact unde se află compania ta din punct de vedere digital.",
    color: "from-[#FFF3D6] to-[#FFF9F1]",
    iconBg: "bg-[#FFF3D6]",
    iconColor: "text-[#F7B44A]",
  },
  {
    id: "02",
    label: "STRATEGIE",
    icon: Compass,
    description: "Construim împreună un plan de transformare personalizat, clar și fără jargon tehnic.",
    color: "from-[#F0F7E6] to-[#FFF9F1]",
    iconBg: "bg-[#F0F7E6]",
    iconColor: "text-[#7FA34A]",
  },
  {
    id: "03",
    label: "IMPLEMENTARE",
    icon: Rocket,
    description: "Soluții digitale scalabile, sigure și performante — integrate pas cu pas în afacerea ta.",
    color: "from-[#FEF2EF] to-[#FFF9F1]",
    iconBg: "bg-[#FEF2EF]",
    iconColor: "text-[#E87A63]",
  },
] as const;

// Animated Counter
function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMs = duration * 1000;
    const increment = Math.abs(Math.floor(totalMs / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, increment);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function HeroLanding() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
        delay: custom * 0.1,
      },
    }),
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden py-16 lg:py-20 bg-[#FFF9F1] border-b border-[#F1E8DA]">
      {/* Editorial/Newspaper simple grid background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Warm dot grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, #3B352F 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

          {/* LEFT: Text and Branding */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col gap-6 md:gap-8"
          >
            {/* Logo for Hero */}
            <motion.div variants={textVariants} className="flex mb-2">
              <Logo className="scale-[1.35] origin-left drop-shadow-sm" />
            </motion.div>

            {/* Badge */}
            <motion.div variants={textVariants} className="flex">
              <div className="inline-flex items-center gap-2 rounded-none border border-[#7FA34A]/30 bg-[#FFF9F1] px-3.5 py-1 text-xs font-semibold text-[#7FA34A] tracking-wide">
                <Leaf className="size-3.5 text-[#7FA34A]" />
                Partenerul Tău de Transformare Digitală
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={textVariants}
              className="font-urban font-black tracking-tight leading-[1.05] text-5xl sm:text-6xl md:text-7xl lg:text-[76px] text-balance text-[#3B352F]"
            >
              DIGITALIZĂM <br />
              <span className="text-[#7FA34A]">
                AFACEREA TA.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={textVariants}
              className="max-w-xl text-[#6C665F] text-base sm:text-lg md:text-xl leading-relaxed text-balance"
            >
              Evaluăm maturitatea digitală a IMM-urilor în 10 minute și construim împreună un plan de acțiune personalizat, eficient și fără jargon tehnic.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={textVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2"
            >
              <Link
                href="#chestionar"
                prefetch={true}
                className="group inline-flex items-center justify-center gap-2 rounded-none border border-[#3B352F] bg-[#3B352F] px-8 h-12 text-sm font-bold text-white hover:bg-black transition-all duration-200"
              >
                <span>Începe evaluarea gratuită</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#servicii"
                className="inline-flex items-center justify-center gap-2 rounded-none border border-[#7FA34A] bg-transparent px-7 h-12 text-sm font-semibold text-[#7FA34A] hover:bg-[#7FA34A]/5 transition-all duration-200"
              >
                Serviciile Noastre
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={textVariants}
              className="grid grid-cols-3 gap-4 md:gap-10 pt-8 mt-4 border-t border-[#F1E8DA]"
            >
              <div className="flex flex-col">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#3B352F]">
                  <Counter value={0} duration={1} />
                </div>
                <div className="text-[11px] font-bold text-[#6C665F] uppercase mt-1 tracking-wider">Companii</div>
              </div>
              <div className="flex flex-col">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#3B352F]">
                  <Counter value={0} duration={1} />%
                </div>
                <div className="text-[11px] font-bold text-[#6C665F] uppercase mt-1 tracking-wider">Satisfacție</div>
              </div>
              <div className="flex flex-col">
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#3B352F]">
                  <Counter value={5} duration={1} />x
                </div>
                <div className="text-[11px] font-bold text-[#6C665F] uppercase mt-1 tracking-wider">Eficiență</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Process Cards */}
          <div className="lg:col-span-6 relative flex flex-col justify-center min-h-[420px]">
            <div className="relative space-y-5">
              {/* Connection line */}
              <div className="absolute left-[24px] top-8 bottom-8 w-px bg-[#F1E8DA] hidden sm:block" />

              {PROCESS_STEPS.map((step, idx) => {
                const IconComp = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    variants={cardVariants}
                    className="group relative flex items-start gap-5 rounded-none border border-[#F1E8DA] bg-white p-5 transition-all duration-300 hover:border-[#3B352F]"
                  >
                    {/* Icon */}
                    <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-none border border-[#F1E8DA] bg-[#FFF9F1] text-[#3B352F] hidden sm:flex">
                      <IconComp className="size-5" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="flex h-5 items-center justify-center rounded-none border border-[#F1E8DA] bg-[#FFF9F1] px-2 text-[10px] font-bold text-[#3B352F]">
                          {step.id}
                        </span>
                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#6C665F]">
                          {step.label}
                        </h3>
                      </div>
                      <p className="text-sm text-[#6C665F] leading-relaxed">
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