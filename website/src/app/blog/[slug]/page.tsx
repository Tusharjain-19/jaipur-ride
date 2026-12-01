import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import AnswerFirstBox from "@/components/AnswerFirstBox";
import FaqAccordion from "@/components/FaqAccordion";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/blog/articles";
import {
  Clock,
  BookOpen,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Train,
  Tag,
  Compass,
} from "lucide-react";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((art) => ({
    slug: art.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found | Jaipur Ride Blog" };
  }

  const canonicalUrl = `https://jaipurride.vercel.app/blog/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonicalUrl,
      siteName: "Jaipur Ride",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      tags: article.tags,
      images: [
        {
          url: "https://jaipurride.vercel.app/splash.png",
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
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
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const currentIdx = BLOG_ARTICLES.findIndex((a) => a.slug === article.slug);
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const nextArticle = BLOG_ARTICLES[(currentIdx + 1) % BLOG_ARTICLES.length];

  const isOrange =
    article.category === "Orange Line Phase 2" || article.category === "2026 Metro News";

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": article.schemaType,
    "@id": `https://jaipurride.vercel.app/blog/${article.slug}#article`,
    "headline": article.title,
    "alternativeHeadline": article.titleHi,
    "description": article.description,
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt,
    "wordCount": article.wordCount,
    "articleSection": article.category,
    "keywords": article.keywords.join(", "),
    "inLanguage": ["en-IN", "hi-IN"],
    "author": {
      "@type": "Organization",
      "name": article.author,
      "url": "https://jaipurride.vercel.app",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Jaipur Ride",
      "url": "https://jaipurride.vercel.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://jaipurride.vercel.app/logo1.png",
      },
    },
    "mainEntityOfPage": `https://jaipurride.vercel.app/blog/${article.slug}`,
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-navy-deep text-slate-800 dark:text-slate-200 pb-20 font-sans">
      {/* Header */}
      <header className="bg-linear-to-b from-brand-pink/10 via-brand-pink/5 to-transparent border-b border-light-border dark:border-navy-border/30 pt-8 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { name: "Transit Blog", url: "/blog" },
              { name: article.title, url: `/blog/${article.slug}` },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                isOrange
                  ? "bg-orange-500/15 text-orange-600 dark:text-orange-400"
                  : "bg-brand-pink/15 text-brand-pink"
              }`}
            >
              {article.category}
            </span>
            <span className="text-xs font-semibold text-foreground/60 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-brand-pink" />
              Updated {article.updatedAt.slice(0, 10)}
            </span>
            <span className="text-xs font-semibold text-foreground/60 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-brand-pink" />
              {article.wordCount.toLocaleString("en-IN")} words
            </span>
            <span className="text-xs font-semibold text-foreground/60 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-brand-pink" />
              {article.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-brand-pink">
            {article.titleHi}
          </p>

          <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
            {article.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 text-[11px] font-semibold text-foreground/75"
              >
                <Tag className="w-3 h-3 text-brand-pink" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Answer-First AEO Block */}
        <AnswerFirstBox
          title={article.answerFirstTitle}
          content={article.answerFirstContent}
          highlightText={article.highlightStat}
        />

        {/* Table of Contents */}
        {article.sections.length > 1 && (
          <nav
            aria-label="Article Table of Contents"
            className="bg-white dark:bg-navy-card rounded-3xl border border-light-border dark:border-navy-border/40 p-6 shadow-xs space-y-3"
          >
            <h2 className="font-heading font-extrabold text-base sm:text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-brand-pink" />
              <span>Article Contents ({article.sections.length} Sections)</span>
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-semibold text-foreground/75">
              {article.sections.map((sec, i) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block p-2.5 rounded-xl bg-light-bg dark:bg-navy-deep border border-light-border/60 dark:border-navy-border/30 hover:border-brand-pink hover:text-brand-pink transition-colors"
                  >
                    {i + 1}. {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Sections */}
        <div className="space-y-12">
          {article.sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="bg-white dark:bg-navy-card rounded-3xl border border-light-border dark:border-navy-border/40 p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24"
            >
              <div className="space-y-1.5 border-b border-light-border/60 dark:border-navy-border/30 pb-4">
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                  {sec.heading}
                </h2>
                {sec.headingHi && (
                  <p className="text-xs font-semibold text-brand-pink">{sec.headingHi}</p>
                )}
              </div>

              <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 bg-light-bg dark:bg-navy-deep rounded-2xl p-5 border border-light-border/60 dark:border-navy-border/30 text-xs sm:text-sm text-foreground/85 list-disc list-inside">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-2xl border border-light-border dark:border-navy-border/30">
                  <table className="w-full text-left text-xs font-sans border-collapse">
                    <thead>
                      <tr className="bg-light-accent/60 dark:bg-navy-deep border-b border-light-border dark:border-navy-border/30 font-heading font-bold text-slate-900 dark:text-white">
                        {sec.table.headers.map((h) => (
                          <th key={h} className="p-3.5 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-border dark:divide-navy-border/20 text-foreground/80">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-light-accent/30 dark:hover:bg-navy-deep/40"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`p-3.5 ${
                                cIdx === 0 ? "font-bold text-slate-900 dark:text-white" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQs */}
        {article.faqs.length > 0 && (
          <FaqAccordion
            items={article.faqs}
            title="Key Questions & Direct Answers (AEO)"
            description="Verified answers for commuters, tourists, and voice search assistants."
          />
        )}

        {/* Related Guides */}
        <section className="space-y-4 pt-4">
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
            Continue Reading in Jaipur Metro Blog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 hover:border-brand-pink transition-all space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase text-brand-pink">
                    {rel.category}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-brand-pink flex items-center gap-1 pt-2">
                  <span>{rel.wordCount.toLocaleString("en-IN")} words</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-light-border dark:border-navy-border/30">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 text-xs font-extrabold text-foreground hover:border-brand-pink hover:text-brand-pink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blog Articles</span>
          </Link>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/journey-planner"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-pink text-white text-xs font-extrabold hover:bg-brand-pink-dark transition-colors"
            >
              <Train className="w-4 h-4" />
              <span>Plan Metro Route</span>
            </Link>
            <Link
              href={`/blog/${nextArticle.slug}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-navy-card border border-light-border dark:border-navy-border/40 text-xs font-extrabold text-foreground hover:border-brand-pink hover:text-brand-pink transition-colors"
            >
              <span>Next Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
    </div>
  );
}
