import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import faqData from "@/data/faq.json";
import FaqClient from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "Jaipur Metro FAQ | Tickets, Smart Cards, Fares, & Timings",
  description:
    "Find answers to frequently asked questions about Jaipur Metro Pink Line. Learn about train operating hours, smart card purchases, ticket pricing, and tourist cards.",
  keywords: [
    "jaipur metro faq",
    "jaipur metro questions",
    "jaipur metro rules",
    "how to buy jaipur metro card",
    "jaipur metro ticket price",
    "jaipur metro timings",
    "jaipur metro helpline",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/faq",
  },
  openGraph: {
    title: "Jaipur Metro FAQ | Tickets, Smart Cards, Fares & Timings",
    description:
      "Verified answers to commuter and tourist questions about Jaipur Metro fares, timings, smart cards, luggage rules, and sightseeing.",
    url: "https://jaipurride.vercel.app/faq",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.slice(0, 15).map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="font-heading font-extrabold text-4xl text-foreground tracking-tight">
            Jaipur Metro - FAQs
          </h1>
          <p className="text-base text-foreground/75 leading-relaxed font-sans">
            Find answers to ticketing policies, operational rules, smart cards, and Jaipur Ride mobile app details.
          </p>
        </div>

        <FaqClient initialFaqs={faqData} language="en" />

        <section className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 p-6 shadow-sm flex flex-wrap gap-4 justify-center text-xs font-bold">
          <Link href="/timings" className="text-brand-pink hover:underline">
            First &amp; Last Train Timings →
          </Link>
          <Link href="/metro-stations" className="text-brand-pink hover:underline">
            All 11 Metro Stations →
          </Link>
          <Link href="/metro-map" className="text-brand-pink hover:underline">
            HD Metro Route Map →
          </Link>
          <Link href="/smart-card" className="text-brand-pink hover:underline">
            Smart Card &amp; Tourist Pass →
          </Link>
          <Link href="/contact" className="text-brand-pink hover:underline">
            Contact Jaipur Ride Support →
          </Link>
        </section>
      </div>
    </>
  );
}
