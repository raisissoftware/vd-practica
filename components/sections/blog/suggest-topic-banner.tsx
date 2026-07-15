"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileEdit, ArrowRight } from "lucide-react";

export function SuggestTopicBanner() {
  return (
    <section className="w-full py-8">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-8 py-10 md:px-12 md:py-12 shadow-xl"
        >
          {/* Decorative background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
              {/* Icon Container */}
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white shadow-lg backdrop-blur-sm border border-white/10">
                <FileEdit className="h-7 w-7" />
              </div>
              
              {/* Text */}
              <div className="max-w-2xl">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-white mb-2 md:text-3xl">
                  Ai un subiect pe care vrei să-l vedem abordat pe blog?
                </h3>
                <p className="text-blue-100 text-sm md:text-base font-medium">
                  Sugerează-ne idei sau întrebări, iar echipa noastră va crea conținut valoros pentru tine.
                </p>
              </div>
            </div>
            
            {/* Button */}
            <div className="shrink-0 w-full md:w-auto">
              <Link
                href="/contact?subject=Sugestie%20Subiect%20Blog"
                className="group flex w-full md:w-auto items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-bold text-blue-600 transition-all duration-300 hover:bg-blue-50 hover:shadow-md hover:scale-[1.02]"
              >
                Sugerează un subiect
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
