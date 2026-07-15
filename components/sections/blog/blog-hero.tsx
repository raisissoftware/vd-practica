"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

export function BlogHero() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  // Debounced Search integration
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchTerm) {
        params.set("search", searchTerm);
        params.delete("page"); // reset page on search change
      } else {
        params.delete("search");
      }
      router.push(`/blog?${params.toString()}`, { scroll: false });
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, router, searchParams]);

  // Sync state if search parameter changes externally
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
  }, [searchParams]);

  const handlePopularSubjectClick = (subject: string) => {
    setSearchTerm(subject);
  };

  const popularSubjects = [
    { label: "Automatizare", value: "Automatizare" },
    { label: "AI", value: "AI" },
    { label: "Digitalizare", value: "Digitalizare" },
    { label: "Cloud", value: "Cloud" },
    { label: "Securitate", value: "Securitate" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/35 via-white to-transparent dark:from-slate-950/20 dark:via-background dark:to-transparent pt-24 pb-16 md:pt-32 md:pb-20 border-b border-border/40">
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(37,99,255,0.06)_0%,transparent_70%)]" />

      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] items-center gap-12 md:gap-16">
          
          {/* Left Column: Content */}
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/10 bg-blue-500/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400"
            >
              <span className="size-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
              Blog & Insights
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-6 text-foreground leading-[1.1]"
            >
              Informație relevantă.
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Decizii mai bune.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl"
            >
              Descoperă articole, studii și strategii care te ajută să înțelegi tehnologia și să o folosești pentru a-ți dezvolta afacerea.
            </motion.p>

            {/* Search Input Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="w-full max-w-md relative mb-6"
            >
              <input
                type="text"
                placeholder="Caută articole, subiecte, soluții..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-border bg-white dark:bg-card px-5 py-4 pr-12 text-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all dark:shadow-none"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-muted-foreground">
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
            </motion.div>

            {/* Popular Subjects */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subiecte populare:</span>
              <div className="flex flex-wrap gap-2">
                {popularSubjects.map((sub) => (
                  <button
                    key={sub.value}
                    onClick={() => handlePopularSubjectClick(sub.value)}
                    className="rounded-xl border border-border/80 bg-white hover:bg-slate-50 dark:bg-card dark:hover:bg-slate-800/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground shadow-sm transition-all hover:border-blue-500/30 active:scale-95"
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating 3D Tablet Illustration */}
          <div className="flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[450px] aspect-square flex justify-center items-center"
            >
              {/* Soft colorful back-glow */}
              <div className="absolute inset-4 -z-10 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-600/5 animate-pulse" />
              
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full flex justify-center items-center"
              >
                <Image
                  src="/images/blog-hero-illustration.png"
                  alt="Blog Hero Illustration"
                  width={420}
                  height={420}
                  className="object-contain drop-shadow-xl"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
