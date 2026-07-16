"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface BlogPreviewProps {
  posts: {
    title: string;
    category: string;
    excerpt: string;
    readTime: string;
    href: string;
    date: string;
    imageUrl?: string | null;
  }[];
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  if (!posts.length) return null;

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)" }}>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <span className="badge-em mb-4 inline-flex">Blog & Resurse</span>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl text-slate-900">
              Ultimele <span className="text-brand">resurse</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Articole, ghiduri și studii de caz despre cum să crești prin digitalizare.
            </p>
          </motion.div>
          <Link
            href="/blog"
            className="btn-ghost-em shrink-0"
          >
            Toate articolele <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((article, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link
                href={article.href}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white card-premium"
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden" style={{ background: "linear-gradient(135deg, #ecfdf5, #d1fae5)" }}>
                  {article.imageUrl ? (
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-4xl font-black text-em">VD</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="badge-em py-1 text-[10px]">{article.category}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {article.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readTime}</span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors duration-200 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto pt-4 flex justify-end" style={{ borderTop: "1px solid rgba(220,235,225,0.8)" }}>
                    <span className="inline-flex items-center text-sm font-bold text-emerald-600 group-hover:gap-2.5 gap-1.5 transition-all duration-200">
                      Citește <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
