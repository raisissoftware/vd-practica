"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { format } from "date-fns";
import { ro } from "date-fns/locale";

interface FeaturedPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  publishedAt: string;
  readingTime: number;
  author: string;
}

export function FeaturedArticle({ post }: { post: FeaturedPost | null }) {
  if (!post) return null;

  return (
    <div className="mb-16">
      <Link 
        href={`/blog/${post.slug}`} 
        className="group relative flex flex-col md:flex-row overflow-hidden rounded-3xl border border-[#F1E8DA] bg-white shadow-warm-sm transition-all duration-300 hover:shadow-warm-md hover:-translate-y-1 hover:border-[#F7B44A]/30"
      >
        
        {/* Left Side: Image */}
        <div className="relative w-full md:w-3/5 h-64 md:h-[400px] overflow-hidden bg-[#FFF3D6]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B352F]/40 to-transparent md:bg-gradient-to-r" />
          
          <div className="absolute top-6 left-6">
            <span className="inline-flex items-center rounded-full bg-[#FFF3D6]/90 border border-[#F7B44A]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C47D20] shadow-sm backdrop-blur-md">
              {post.category}
            </span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex w-full md:w-2/5 flex-col justify-center p-8 md:p-10">
          <h2 className="mb-4 font-heading text-2xl font-bold tracking-tight text-[#3B352F] md:text-3xl line-clamp-3 group-hover:text-[#7FA34A] transition-colors duration-200">
            {post.title}
          </h2>
          <p className="mb-6 text-[#6C665F] line-clamp-3 leading-relaxed text-sm">
            {post.excerpt}
          </p>
          
          <div className="mt-auto flex flex-col gap-4">
            <div className="flex items-center gap-4 text-xs font-semibold text-[#6C665F]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#F7B44A]" />
                {format(new Date(post.publishedAt), "d MMM yyyy", { locale: ro })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#7FA34A]" />
                {post.readingTime} min cite
              </span>
            </div>
            
            <div className="flex items-center justify-between mt-2 pt-4 border-t border-[#F1E8DA]">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF3D6] text-xs font-bold text-[#C47D20]">
                  {post.author.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-semibold text-[#3B352F]">{post.author}</span>
              </div>
              <span className="inline-flex items-center text-sm font-bold text-[#7FA34A] transition-colors group-hover:text-[#7FA34A]/80">
                Citește <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
