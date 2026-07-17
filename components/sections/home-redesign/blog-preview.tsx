"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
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
  if (!posts || posts.length === 0) return null;

  return (
    <section className="py-24 bg-[#FFF9F1] border-t border-[#F1E8DA]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
              Blog & Resurse
            </span>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl text-[#3B352F]">
              Ultimele resurse
            </h2>
            <p className="mt-4 text-lg text-[#6C665F]">
              Articole, ghiduri și studii de caz despre cum să îți crești afacerea folosind tehnologia.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-bold text-[#7FA34A] hover:text-[#7FA34A]/80 group shrink-0"
          >
            Vezi toate articolele <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((article, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <Link
                href={article.href}
                className="group flex flex-col overflow-hidden rounded-none border border-[#F1E8DA] bg-white shadow-warm-sm transition-all duration-300 hover:shadow-warm-md hover:-translate-y-1 hover:border-[#F7B44A]/30"
              >
                {article.imageUrl && (
                  <div className="relative h-48 w-full overflow-hidden bg-[#FFF3D6] rounded-none">
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                {!article.imageUrl && (
                  <div className="h-3 w-full bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] rounded-none" />
                )}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center rounded-none bg-[#F0F7E6] border border-[#7FA34A]/25 px-2.5 py-1 text-xs font-semibold text-[#7FA34A]">
                      {article.category}
                    </span>
                    <div className="flex items-center text-xs text-[#6C665F]">
                      <Clock className="mr-1 h-3 w-3" /> {article.readTime}
                    </div>
                  </div>

                  <h3 className="mb-3 font-heading text-lg font-bold text-[#3B352F] group-hover:text-[#7FA34A] transition-colors duration-200 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-[#6C665F] text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-4 border-t border-[#F1E8DA] flex items-center justify-between">
                    <span className="text-xs font-medium text-[#6C665F]">{article.date}</span>
                    <span className="inline-flex items-center text-sm font-semibold text-[#3B352F] group-hover:text-[#7FA34A] transition-colors duration-200">
                      Citește <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
