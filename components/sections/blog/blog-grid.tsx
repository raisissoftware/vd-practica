"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { format } from "date-fns";
import { ro } from "date-fns/locale";

interface FormattedPost {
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

function PostCard({ post }: { post: FormattedPost }) {
  const formattedDate = format(new Date(post.publishedAt), "d MMM yyyy", { locale: ro });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border/40 bg-white dark:bg-card/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-500/25"
    >
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        {/* Card Image */}
        <div className="relative h-48 w-full overflow-hidden shrink-0">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-104"
          />
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          {/* Category Tag */}
          <span className="mb-2.5 text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {post.category}
          </span>

          {/* Title */}
          <h3 className="mb-8 font-heading text-lg font-bold tracking-tight text-foreground line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors flex-1">
            {post.title}
          </h3>

          {/* Card Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-border/50 pt-4">
            <span className="text-xs font-semibold text-muted-foreground">
              {formattedDate} <span className="mx-1">•</span> {post.readingTime} min read
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300 shadow-sm group-hover:scale-105">
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogGrid({ 
  posts, 
  category, 
  search, 
  initialHasMore 
}: { 
  posts: FormattedPost[];
  category: string;
  search: string;
  initialHasMore: boolean;
}) {
  const [displayedPosts, setDisplayedPosts] = useState<FormattedPost[]>(posts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const nextPage = page + 1;
      const params = new URLSearchParams();
      params.set("page", nextPage.toString());
      params.set("limit", "6");
      if (category) params.set("category", category);
      if (search) params.set("search", search);
      
      const response = await fetch(`/api/blog?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (data.posts && data.posts.length > 0) {
          setDisplayedPosts(prev => [...prev, ...data.posts]);
          setPage(nextPage);
          setHasMore(data.pagination.currentPage < data.pagination.pages);
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.error("Error loading more posts:", error);
    } finally {
      setLoading(false);
    }
  };

  if (displayedPosts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border p-12 text-center bg-white/20 dark:bg-card/10">
        <h3 className="mb-2 text-xl font-semibold text-foreground">Nu există articole aici</h3>
        <p className="text-sm text-muted-foreground mb-6">Momentan nu există articole publicate pentru aceste filtre.</p>
        <Link href="/blog" className="text-sm font-bold text-blue-500 hover:text-blue-400 underline underline-offset-4">
          Resetează filtrele
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {displayedPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
      
      {hasMore && (
        <div className="flex justify-center pt-4">
          <button
            onClick={loadMore}
            disabled={loading}
            className="group flex items-center gap-2 rounded-full border border-border bg-white dark:bg-card hover:bg-slate-50 dark:hover:bg-slate-800 px-6 py-3.5 text-sm font-bold text-foreground hover:text-blue-600 hover:border-blue-500/30 transition-all shadow-sm hover:shadow-md active:scale-98 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? "Se încarcă..." : "Încarcă mai multe articole"}
            <RotateCw className={`h-4 w-4 text-muted-foreground group-hover:text-blue-600 transition-colors ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
