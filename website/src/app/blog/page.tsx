import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import AnswerFirstBox from "@/components/AnswerFirstBox";
import BlogHubClient, { BlogArticleSummary } from "./BlogHubClient";
import { BLOG_ARTICLES, TOTAL_BLOG_WORDS } from "@/data/blog/articles";
import orangeLineData from "@/data/orange-line.json";
import stationsData from "@/data/stations.json";
import {
  Sparkles,
  BookOpen,
  Train,
  Newspaper,
  MapPin,
  ArrowRight,
  Calendar,
  Compass,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Jaipur Metro Transit Blog & Orange Line News 2026: 100,000+ Word Route, GEO & Station Guide",
  description:
    "Authoritative Jaipur Metro Blog & Newsroom (110,000+ words). Detailed coverage of the newly launched 41 km Jaipur Metro Orange Line (Phase 2, 36 stations, July 2026 foundation stone), Pink Line Phase 1C/1D extensions, GPS coordinates, fares, timings, and 300+ AEO voice guides.",
  keywords: [
    "Jaipur Metro Blog",
    "Jaipur Metro Orange Line",
    "Jaipur Metro Phase 2",
    "Jaipur Metro Orange Line 36 stations",
    "Jaipur Metro Orange Line news 2026",
    "Prahladpura to Todi Mod metro",
    "Sitapura metro station Jaipur",
    "Jaipur International Airport metro station",
    "Jaipur Metro Phase 1C Transport Nagar",
    "Jaipur Metro Phase 1D Ajmer Road",
    "Jaipur Metro Pink Line guide 2026",
    "JMRC RMRCL Jaipur Metro",
    "Jaipur Metro fare chart 2026",
    "Jaipur Metro timings today",
    "Hawa Mahal nearest metro station",
    "Jaipur Metro Hinglish guide",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/blog",
  },
  openGraph: {
    title: "Jaipur Metro Transit Blog & Orange Line Phase 2 Knowledge Hub [2026]",
    description:
      "15 comprehensive guides & 110,000+ words covering Jaipur Metro Orange Line (Phase 2), 2026 construction news, Pink Line GPS coordinates, 110 O-D route pairs, and sightseeing itineraries.",
    url: "https://jaipurride.vercel.app/blog",
    siteName: "Jaipur Ride",
    images: [
      {
        url: "https://jaipurride.vercel.app/splash.png",
        width: 1200,
        height: 630,
        alt: "Jaipur Metro Transit Blog & Orange Line Guide 2026",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaipur Metro Blog & Orange Line 2026 News Hub",
    description:
      "Deep-dive guides on Jaipur Metro Phase 2 Orange Line (36 stations, 41 km), 2026 news milestones, Pink Line stations, and fares.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function BlogPage() {
  const summaries: BlogArticleSummary[] = BLOG_ARTICLES.map((a) => ({
    slug: a.slug,
    title: a.title,
    titleHi: a.titleHi,
    description: a.description,
    category: a.category,
    schemaType: a.schemaType,
    updatedAt: a.updatedAt,
    wordCount: a.wordCount,
    readTimeMinutes: a.readTimeMinutes,
    highlightStat: a.highlightStat,
    tags: a.tags,
  }));

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://jaipurride.vercel.app/blog#blog",
        "name": "Jaipur Ride Transit Blog & Orange Line Knowledge Hub",
        "description":
          "Comprehensive encyclopedic transit blog covering Jaipur Metro Pink Line, Phase 2 Orange Line (Prahladpura to Todi Mod), 2026 construction news, GEO coordinates, and commuter guides.",
        "url": "https://jaipurride.vercel.app/blog",
        "publisher": {
          "@type": "Organization",
          "name": "Jaipur Ride",
          "url": "https://jaipurride.vercel.app",
          "logo": {
            "@type": "ImageObject",
            "url": "https://jaipurride.vercel.app/logo1.png",
          },
        },
        "blogPost": BLOG_ARTICLES.map((a) => ({
          "@type": a.schemaType,
          "headline": a.title,
          "url": `https://jaipurride.vercel.app/blog/${a.slug}`,
          "datePublished": a.publishedAt,
          "dateModified": a.updatedAt,
          "wordCount": a.wordCount,
          "articleSection": a.category,
        })),
      },
      {
        "@type": "NewsArticle",
        "headline": "Jaipur Metro Orange Line (Phase 2) Approved & Launched in 2026: 41 km, 36 Stations, ₹13,037.66 Crore",
        "datePublished": "2026-07-04T09:00:00+05:30",
        "dateModified": "2026-12-01T10:00:00+05:30",
        "author": { "@type": "Organization", "name": "Jaipur Ride Newsroom" },
        "publisher": {
          "@type": "Organization",
          "name": "Jaipur Ride",
          "logo": { "@type": "ImageObject", "url": "https://jaipurride.vercel.app/logo1.png" },
        },
        "mainEntityOfPage": "https://jaipurride.vercel.app/blog/jaipur-metro-orange-line-news-2026-timeline-updates",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-navy-deep text-slate-800 dark:text-slate-200 pb-20 font-sans">
      {/* Hero Header */}
      <section className="relative pt-10 pb-14 overflow-hidden bg-linear-to-b from-brand-pink/10 via-orange-500/5 to-transparent border-b border-light-border dark:border-navy-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={[{ name: "Transit Blog & News", url: "/blog" }]} />

          <div className="text-center space-y-5 max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-pink/15 text-brand-pink text-xs font-extrabold uppercase tracking-widest border border-brand-pink/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jaipur Metro Knowledge Hub • Pink Line &amp; New Orange Line 2026</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight leading-tight">
              Jaipur Metro Blog, Orange Line (Phase 2) News &amp; Complete GEO Encyclopedia
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 dark:text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Explore {BLOG_ARTICLES.length} in-depth articles totaling{" "}
              <strong className="text-brand-pink">{TOTAL_BLOG_WORDS.toLocaleString("en-IN")}+ words</strong> covering the newly launched{" "}
              <strong>41 km Jaipur Metro Orange Line (36 stations)</strong>, 2026 Cabinet &amp; TBM news updates, all 11 operational Pink Line stations, GPS coordinates, 110 route-fare pairs, and 300+ bilingual AEO voice answers.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-600 dark:text-text-secondary pt-2">
              <span className="flex items-center space-x-1.5 bg-white dark:bg-navy-card px-3.5 py-1.5 rounded-xl border border-light-border dark:border-navy-border/40 shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-brand-pink" />
                <span>{TOTAL_BLOG_WORDS.toLocaleString("en-IN")}+ Verified Words</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-white dark:bg-navy-card px-3.5 py-1.5 rounded-xl border border-orange-500/30 text-orange-600 dark:text-orange-400 shadow-xs">
                <Train className="w-3.5 h-3.5" />
                <span>Orange Line Phase 2: 36 Stations</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-white dark:bg-navy-card px-3.5 py-1.5 rounded-xl border border-light-border dark:border-navy-border/40 shadow-xs">
                <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                <span>Updated December 2026</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-white dark:bg-navy-card px-3.5 py-1.5 rounded-xl border border-light-border dark:border-navy-border/40 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>SEO • AEO • GEO Verified</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Answer-First AEO Block */}
        <AnswerFirstBox
          title="2026 Executive Transit Brief: Pink Line + New Orange Line"
          content="Jaipur Metro currently operates the 11.97 km Pink Line (11 stations, Mansarovar J01 to Badi Chaupar J11; fares ₹6–₹30; timings 05:50 AM–10:50 PM), with Phase 1C (Transport Nagar) & 1D (Ajmer Road) targeting March–April 2028. Simultaneously, the 41 km North–South Phase 2 Orange Line (36 stations from Prahladpura/Sitapura to Todi Mod via Jaipur Airport, Gandhinagar Rail Station, SMS Hospital, Chandpole Interchange, Ambabari & VKIA; ₹13,037.66 Cr) received Union Cabinet approval on April 8, 2026, had its foundation stone laid on July 4, 2026, and targets September 2031 completion."
          highlightText="Read the full Orange Line & 2026 News guides below."
        />

        {/* Breaking 2026 Metro Newsroom */}
        <section id="orange-line-2026-news" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                <Newspaper className="w-4 h-4" /> 2026 Metro Newsroom
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                Latest News: Jaipur Metro Orange Line (Phase 2) &amp; Pink Line Extensions
              </h2>
            </div>
            <Link
              href="/blog/jaipur-metro-orange-line-news-2026-timeline-updates"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-pink hover:underline shrink-0"
            >
              <span>Full 2026 News Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orangeLineData.newsMilestones.map((news) => (
              <article
                key={news.id}
                className="bg-white dark:bg-navy-card rounded-3xl border border-light-border dark:border-navy-border/40 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400 font-extrabold uppercase tracking-wider text-[10px]">
                    {news.category}
                  </span>
                  <time dateTime={news.date} className="font-mono font-bold text-foreground/60">
                    {news.date}
                  </time>
                </div>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                  {news.headline}
                </h3>
                <p className="text-xs font-semibold text-brand-pink">{news.headlineHi}</p>
                <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">{news.summary}</p>
                <p className="text-xs text-foreground/65 leading-relaxed">{news.details}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Filterable 15-Article Directory */}
        <section id="all-articles" className="space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-pink">
              <Compass className="w-4 h-4" /> Complete Encyclopedia ({TOTAL_BLOG_WORDS.toLocaleString("en-IN")}+ Words)
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
              Browse All {BLOG_ARTICLES.length} Jaipur Metro &amp; Orange Line Guides
            </h2>
          </div>

          <BlogHubClient articles={summaries} />
        </section>

        {/* Quick Reference: Orange Line 36 Stations & Pink Line 11 Stations */}
        <section id="orange-line-36-stations-preview" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-orange-600 dark:text-orange-400 tracking-wider">
                New North–South Corridor
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                Jaipur Metro Orange Line (Phase 2): All 36 Stations Quick Reference
              </h2>
            </div>
            <Link
              href="/blog/jaipur-metro-orange-line-all-36-stations-directory-geo-guide"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-pink hover:underline shrink-0"
            >
              <span>Read Full 36-Station Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-light-border dark:border-navy-border/40 bg-white dark:bg-navy-card shadow-sm">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-orange-500/10 border-b border-light-border dark:border-navy-border/30 font-heading font-bold text-slate-900 dark:text-white">
                  <th className="p-3.5">#</th>
                  <th className="p-3.5">Code</th>
                  <th className="p-3.5">Station Name (EN / HI)</th>
                  <th className="p-3.5">Alignment Type</th>
                  <th className="p-3.5">Zone</th>
                  <th className="p-3.5">Key Connectivity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border dark:divide-navy-border/20 text-foreground/80">
                {orangeLineData.stations.map((st) => (
                  <tr key={st.id} className="hover:bg-light-accent/30 dark:hover:bg-navy-deep/40">
                    <td className="p-3.5 font-mono font-bold">{st.seq}</td>
                    <td className="p-3.5 font-mono font-extrabold text-orange-600 dark:text-orange-400">{st.id}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                      {st.name} <span className="font-normal text-foreground/60">({st.nameHi})</span>
                    </td>
                    <td className="p-3.5">{st.type}</td>
                    <td className="p-3.5">{st.zone}</td>
                    <td className="p-3.5 text-[11px]">{st.landmarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pink Line Operational Stations Quick GEO Cards */}
        <section id="pink-line-geo-preview" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-brand-pink tracking-wider">
                Operational East–West Line
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                Pink Line (J01–J11) GPS Coordinates &amp; Timings
              </h2>
            </div>
            <Link
              href="/blog/jaipur-metro-pink-line-all-11-stations-deep-dive-geo"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-pink hover:underline shrink-0"
            >
              <span>Read Pink Line 3km Locality Encyclopedia</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stationsData.map((st) => (
              <Link
                key={st.id}
                href={`/metro-stations/${st.id}`}
                className="p-5 rounded-2xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 shadow-xs hover:border-brand-pink transition-all space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-heading font-extrabold text-slate-900 dark:text-white text-sm">
                    {st.name} ({st.code})
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-brand-pink/10 text-brand-pink text-[10px] font-bold uppercase">
                    {st.type}
                  </span>
                </div>
                <p className="text-xs text-foreground/60">{st.nameHi}</p>
                <div className="text-[11px] text-foreground/75 space-y-1 font-mono">
                  <p className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-brand-pink shrink-0" />
                    <span>
                      {st.location.lat}, {st.location.lon}
                    </span>
                  </p>
                  <p>
                    Trains: {st.timings.firstTrain} AM – {st.timings.lastTrain} PM
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/journey-planner"
            className="inline-flex items-center space-x-2 px-7 py-4 bg-brand-pink text-white font-extrabold rounded-2xl shadow-lg hover:bg-brand-pink-dark transition-all uppercase tracking-wider text-xs"
          >
            <Train className="w-4 h-4" />
            <span>Open Journey Planner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/fare-calculator"
            className="inline-flex items-center space-x-2 px-7 py-4 bg-white dark:bg-navy-card text-slate-900 dark:text-white border border-light-border dark:border-navy-border/40 font-extrabold rounded-2xl shadow-sm hover:border-brand-pink transition-all uppercase tracking-wider text-xs"
          >
            <span>Calculate Metro Fare</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
    </div>
  );
}
