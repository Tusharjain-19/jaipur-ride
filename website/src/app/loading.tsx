import React from "react";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 animate-fade-in">
      {/* Header Skeleton */}
      <div className="space-y-4 max-w-xl">
        <div className="h-6 w-32 bg-slate-200 dark:bg-navy-card rounded-full skeleton-shimmer"></div>
        <div className="h-10 w-3/4 bg-slate-200 dark:bg-navy-card rounded-2xl skeleton-shimmer"></div>
        <div className="h-4 w-full bg-slate-200 dark:bg-navy-card rounded-xl skeleton-shimmer"></div>
      </div>

      {/* Grid Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-6 rounded-3xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 space-y-4 shadow-sm"
          >
            <div className="h-40 w-full rounded-2xl bg-slate-100 dark:bg-navy-dark skeleton-shimmer"></div>
            <div className="h-5 w-2/3 rounded-xl bg-slate-200 dark:bg-navy-accent skeleton-shimmer"></div>
            <div className="h-3 w-1/2 rounded-lg bg-slate-200 dark:bg-navy-accent skeleton-shimmer"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
