"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  author: {
    name: string;
    image: string | null;
  };
}

export function FeaturedArticle({ post }: { post: FeaturedPost | null }) {
  if (!post) return null;

  const formattedDate = format(new Date(post.publishedAt), "d MMMM yyyy", { locale: ro });

  return (
    <div className="mb-16">
      <Link 
        href={`/blog/${post.slug}`} 
        className="group relative flex flex-col lg:flex-row overflow-hidden rounded-[32px] border border-border/50 bg-white dark:bg-card/40 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-500/20"
      >
        {/* Left Side: Image */}
        <div className="relative w-full lg:w-[58%] h-64 sm:h-80 lg:h-[420px] overflow-hidden shrink-0">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-103"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
          
          <div className="absolute top-6 left-6">
            <span className="inline-flex items-center rounded-full bg-blue-600 px-4.5 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-md">
              Articol Featured
            </span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-between p-8 md:p-10 lg:p-12 flex-1">
          <div className="space-y-4">
            {/* Category tag */}
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {post.category}
            </span>
            
            {/* Title */}
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground md:text-3xl leading-tight group-hover:text-blue-600 transition-colors">
              {post.title}
            </h2>
            
            {/* Description */}
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed line-clamp-3 md:line-clamp-4">
              {post.excerpt}
            </p>
          </div>
          
          {/* Author & Meta Section */}
          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border/60">
            {/* Author Avatar */}
            {post.author.image ? (
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border/80">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-950/50 text-sm font-bold text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30">
                {post.author.name.charAt(0).toUpperCase()}
              </div>
            )}
            
            {/* Author Details */}
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground leading-tight">
                {post.author.name}
              </span>
              <span className="text-xs text-muted-foreground mt-0.5">
                {formattedDate} <span className="mx-1">•</span> {post.readingTime} min read
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
