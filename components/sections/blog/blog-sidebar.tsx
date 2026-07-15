"use client";

import React, { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ro } from "date-fns/locale";

interface Category {
  id: string;
  name: string;
  slug: string;
  articleCount: number;
}

interface PopularPost {
  slug: string;
  title: string;
  coverImage: string;
  publishedAt: string;
}

interface BlogSidebarProps {
  categories: Category[];
  totalPublishedCount: number;
  popularPosts: PopularPost[];
}

export function BlogSidebar({ categories, totalPublishedCount, popularPosts }: BlogSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const activeCategory = searchParams.get("category");

  const handleCategoryClick = (slug: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (!slug) {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    params.delete("page");
    router.push(`/blog?${params.toString()}`, { scroll: true });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Te rugăm să introduci o adresă de email validă.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        toast.success("Te-ai abonat cu succes la noutăți!");
        setEmail("");
      } else {
        toast.error(data.message || "A apărut o eroare la abonare.");
      }
    } catch (error) {
      console.error("[NEWSLETTER_SUBSCRIBE]", error);
      toast.error("Eroare de conexiune. Te rugăm să încerci din nou.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="sticky top-24 space-y-8">
      
      {/* ── Widget 1: Newsletter ── */}
      <div className="rounded-3xl border border-border/40 bg-white dark:bg-card/40 p-6 md:p-8 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="font-heading text-lg font-bold text-foreground">Abonează-te la noutăți</h3>
        </div>
        <p className="mb-6 text-sm text-muted-foreground leading-relaxed">
          Primește cele mai noi articole și resurse direct în inbox.
        </p>
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            placeholder="Emailul tău"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-2xl border border-border bg-slate-50 dark:bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 text-sm transition-all shadow-sm active:scale-98 disabled:opacity-50"
          >
            {submitting ? "Se abonează..." : "Abonează-te"}
          </button>
        </form>
      </div>

      {/* ── Widget 2: Categories ── */}
      <div className="rounded-3xl border border-border/40 bg-white dark:bg-card/40 p-6 md:p-8 shadow-sm backdrop-blur-md">
        <h3 className="mb-6 font-heading text-lg font-bold text-foreground">Categorii</h3>
        <ul className="flex flex-col gap-2">
          {/* Top Category: All Articles */}
          <li>
            <button
              onClick={() => handleCategoryClick(null)}
              className={cn(
                "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all hover:scale-101",
                !activeCategory
                  ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-900/30"
                  : "bg-slate-50 dark:bg-background/40 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
              )}
            >
              <span>Toate articolele</span>
              <span
                className={cn(
                  "inline-flex h-5.5 items-center justify-center rounded-lg px-2 text-[10px] font-extrabold shadow-sm border",
                  !activeCategory
                    ? "bg-white dark:bg-card border-blue-200/50 dark:border-blue-800/35 text-blue-600 dark:text-blue-400"
                    : "bg-white dark:bg-card border-border/60 text-muted-foreground"
                )}
              >
                {totalPublishedCount}
              </span>
            </button>
          </li>

          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                onClick={() => handleCategoryClick(cat.slug)}
                className={cn(
                  "flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all hover:scale-101",
                  activeCategory === cat.slug
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-900/30"
                    : "bg-slate-50 dark:bg-background/40 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
                )}
              >
                <span>{cat.name}</span>
                <span
                  className={cn(
                    "inline-flex h-5.5 items-center justify-center rounded-lg px-2 text-[10px] font-extrabold shadow-sm border",
                    activeCategory === cat.slug
                      ? "bg-white dark:bg-card border-blue-200/50 dark:border-blue-800/35 text-blue-600 dark:text-blue-400"
                      : "bg-white dark:bg-card border-border/60 text-muted-foreground"
                  )}
                >
                  {cat.articleCount}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Widget 3: Popular Articles ── */}
      {popularPosts.length > 0 && (
        <div className="rounded-3xl border border-border/40 bg-white dark:bg-card/40 p-6 md:p-8 shadow-sm backdrop-blur-md">
          <h3 className="mb-6 font-heading text-lg font-bold text-foreground">Articole populare</h3>
          <ul className="flex flex-col gap-5">
            {popularPosts.map((post) => {
              const postDate = format(new Date(post.publishedAt), "d MMM yyyy", { locale: ro });
              return (
                <li key={post.slug} className="group relative">
                  <Link href={`/blog/${post.slug}`} className="flex gap-4 items-center">
                    <div className="relative h-14 w-14 overflow-hidden rounded-xl bg-slate-100 border border-border/40 shrink-0">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-heading text-sm font-bold text-foreground line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h4>
                      <span className="text-[11px] text-muted-foreground mt-1">
                        {postDate}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          
          <div className="mt-6 pt-5 border-t border-border/40 text-center">
            <Link 
              href="/blog"
              onClick={() => handleCategoryClick(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Vezi toate articolele populare
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

    </aside>
  );
}
