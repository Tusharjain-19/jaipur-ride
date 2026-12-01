"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Clock, BookOpen, ArrowRight, Newspaper, Train } from "lucide-react";
import type { BlogCategory } from "@/data/blog/types";

export interface BlogArticleSummary {
  slug: string;
  title: string;
  titleHi: string;
  description: string;
  category: BlogCategory;
  schemaType: "BlogPosting" | "NewsArticle";
  updatedAt: string;
  wordCount: number;
  readTimeMinutes: number;
  highlightStat?: string;
  tags: string[];
}

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Orange Line Phase 2",
  "2026 Metro News",
  "Pink Line & Extensions",
  "Stations & GEO",
  "Tourism & Heritage",
  "Fares & Timings",
  "AEO & Voice Guide",
];

export default function BlogHubClient({
  articles,
}: {
  articles: BlogArticleSummary[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch = selectedCategory === "All" || a.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.titleHi.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-navy-card rounded-3xl border border-light-border dark:border-navy-border/40 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Orange Line, Sitapura, Airport, Hawa Mahal, fares..."
              aria-label="Search transit blog articles"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-light-bg dark:bg-navy-deep border border-light-border dark:border-navy-border/40 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </div>
          <p className="text-xs font-semibold text-foreground/60">
            Showing <span className="text-brand-pink font-bold">{filtered.length}</span> of {articles.length} encyclopedic guides
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-brand-pink text-white shadow-sm"
                    : "bg-light-bg dark:bg-navy-deep text-foreground/75 border border-light-border dark:border-navy-border/40 hover:border-brand-pink hover:text-brand-pink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((art) => {
          const isOrange =
            art.category === "Orange Line Phase 2" || art.category === "2026 Metro News";
          return (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="group bg-white dark:bg-navy-card rounded-3xl border border-light-border dark:border-navy-border/40 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      isOrange
                        ? "bg-orange-500/15 text-orange-600 dark:text-orange-400"
                        : "bg-brand-pink/10 text-brand-pink"
                    }`}
                  >
                    {art.schemaType === "NewsArticle" ? (
                      <Newspaper className="w-3 h-3" />
                    ) : (
                      <Train className="w-3 h-3" />
                    )}
                    <span>{art.category}</span>
                  </span>
                  <span className="text-[11px] font-mono font-bold text-foreground/60">
                    {art.wordCount.toLocaleString("en-IN")} words
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-foreground/70 leading-relaxed line-clamp-3 font-sans">
                  {art.description}
                </p>

                {art.highlightStat && (
                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    {art.highlightStat}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-light-border/60 dark:border-navy-border/30 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-foreground/60 font-medium">
                  <Clock className="w-3.5 h-3.5 text-brand-pink" />
                  <span>{art.readTimeMinutes} min read</span>
                </span>
                <span className="inline-flex items-center gap-1 font-extrabold text-brand-pink group-hover:translate-x-1 transition-transform">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
