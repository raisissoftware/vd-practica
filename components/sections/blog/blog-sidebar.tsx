"use client";

import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  slug: string;
  articleCount: number;
}

export function BlogSidebar({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  const activeCategory = searchParams.get("category");

  // Debounced Search
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchTerm) {
        params.set("search", searchTerm);
        params.delete("page"); // reset to page 1 on new search
      } else {
        params.delete("search");
      }
      router.push(`/blog?${params.toString()}`, { scroll: false });
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm, router, searchParams]);

  const handleCategoryClick = (slug: string) => {
    const params = new URLSearchParams(searchParams);
    if (activeCategory === slug) {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    params.delete("page");
    router.push(`/blog?${params.toString()}`, { scroll: true });
  };

  return (
    <aside className="sticky top-24 space-y-8">
      
      {/* Search Widget */}
      <div className="rounded-3xl border border-[#F1E8DA] bg-white p-6 shadow-warm-sm">
        <h3 className="mb-4 font-heading text-lg font-bold text-[#3B352F]">Caută articole</h3>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C665F]/60" />
          <input
            type="text"
            placeholder="Automatizare, AI, PNRR..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-[#F1E8DA] bg-white py-3 pl-10 pr-4 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 transition-all duration-200"
          />
        </div>
      </div>

      {/* Categories Widget */}
      {categories.length > 0 && (
        <div className="rounded-3xl border border-[#F1E8DA] bg-white p-6 shadow-warm-sm">
          <h3 className="mb-4 font-heading text-lg font-bold text-[#3B352F]">Categorii</h3>
          <ul className="flex flex-col gap-2">
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-all duration-200",
                    activeCategory === cat.slug
                      ? "bg-[#FFF3D6] font-semibold text-[#C47D20]"
                      : "bg-[#FFF9F1] font-semibold text-[#6C665F] hover:bg-[#FFF3D6] hover:text-[#C47D20]"
                  )}
                >
                  <span>{cat.name}</span>
                  <span
                    className={cn(
                      "inline-flex h-5 items-center justify-center rounded-full px-2 text-xs font-bold",
                      activeCategory === cat.slug
                        ? "bg-[#F7B44A]/25 text-[#C47D20]"
                        : "bg-[#6C665F]/10 text-[#6C665F]"
                    )}
                  >
                    {cat.articleCount}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Newsletter Widget */}
      <div className="rounded-3xl border border-[#F1E8DA] bg-[#FFF9F1] p-6 shadow-warm-sm relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#F7B44A]/10 blur-xl pointer-events-none rounded-full" />
        <h3 className="mb-2 font-heading text-lg font-bold text-[#3B352F]">Abonează-te</h3>
        <p className="mb-4 text-xs text-[#6C665F] leading-relaxed">Primești săptămânal cele mai bune strategii de digitalizare.</p>
        <div className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="Adresa de email"
            className="w-full rounded-xl border border-[#F1E8DA] bg-white py-2.5 px-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 transition-all duration-200"
          />
          <button className="w-full rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-4 py-2.5 text-sm font-bold text-[#3B352F] shadow-mango-sm transition-all duration-200 hover:shadow-mango-md hover:scale-[1.01] active:scale-[0.99]">
            Mă abonez
          </button>
        </div>
      </div>

    </aside>
  );
}
