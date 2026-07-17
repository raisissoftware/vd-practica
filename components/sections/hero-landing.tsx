"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroLanding() {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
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

  return (
    <section className="relative min-h-[92vh] flex items-center bg-black overflow-hidden py-16 lg:py-24">
      <div className="container max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-start max-w-3xl">
          
          {/* Tagline */}
          <motion.div variants={textVariants} initial="hidden" animate="visible">
            <h3 className="text-yellow-500 font-bold tracking-widest text-xs sm:text-sm uppercase mb-6">
              TRANSFORMARE DIGITALĂ PENTRU IMM-URI
            </h3>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="font-black tracking-tight leading-[1.05] text-5xl sm:text-6xl md:text-7xl lg:text-[84px] text-white mb-6"
          >
            Digitalizăm <span className="text-yellow-500">afacerea<br />ta.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-10"
          >
            Evaluăm maturitatea digitală a IMM-urilor în 10 minute și construim împreună un plan de acțiune personalizat, eficient și fără jargon tehnic.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="#chestionar"
              prefetch={true}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-md px-8 h-12 flex items-center justify-center gap-2 transition-colors border-none"
              )}
            >
              Începe evaluarea gratuită
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#servicii"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border border-gray-800 text-white hover:bg-gray-900 hover:text-white rounded-md px-8 h-12 font-semibold transition-colors bg-transparent"
              )}
            >
              Serviciile Noastre
            </Link>
          </motion.div>

          {/* Separator */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="w-full h-px bg-gray-800 my-12"
          />

          {/* Stats */}
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="flex gap-12 sm:gap-20"
          >
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-extrabold text-white mb-2">240+</span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest">Companii</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-extrabold text-white mb-2">94%</span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest">Satisfacție</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-extrabold text-white mb-2">3x</span>
              <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest">Eficiență</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}