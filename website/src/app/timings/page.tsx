import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import stationsData from "@/data/stations.json";
import TimingsClient from "@/components/TimingsClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Timings Today (2026): First & Last Train Schedule | जयपुर मेट्रो समय",
  description:
    "Live Jaipur Metro train timings: First train at 05:50 AM, last train at 10:50 PM. Peak frequency 5-7 mins. Check complete Pink Line station timetable. जयपुर मेट्रो पहली व आखिरी ट्रेन का समय।",
  keywords: [
    "jaipur metro timings",
    "jaipur metro train timings today",
    "jaipur metro first train",
    "jaipur metro last train",
    "jaipur metro timetable 2026",
    "jaipur metro pink line schedule",
    "जयपुर मेट्रो समय सारणी",
    "जयपुर मेट्रो टाइम टेबल",
    "जयपुर मेट्रो पहली ट्रेन",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/timings",
  },
  openGraph: {
    title: "Jaipur Metro Timings Today (2026): First & Last Train Schedule",
    description:
      "Station-by-station first and last train schedule for Jaipur Metro Pink Line from Mansarovar (J01) to Badi Chaupar (J11).",
    url: "https://jaipurride.vercel.app/timings",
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

export default function TimingsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-10">
      <TimingsClient stations={stationsData} />

      <section
        aria-label="Station Timetables and Transit Links"
        className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 p-6 sm:p-8 shadow-sm space-y-4"
      >
        <h2 className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
          Individual Station First &amp; Last Train Schedules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {stationsData.map((st) => (
            <Link
              key={st.id}
              href={`/metro-stations/${st.id}`}
              className="p-3 rounded-xl bg-light-bg dark:bg-navy-card border border-light-border/70 dark:border-navy-border/30 hover:border-brand-pink hover:text-brand-pink transition-colors flex items-center justify-between"
            >
              <span className="font-semibold">
                {st.name} ({st.code}) Timings
              </span>
              <span className="font-mono text-[11px] text-foreground/60">
                {st.timings.firstTrain}–{st.timings.lastTrain}
              </span>
            </Link>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/metro-map" className="text-brand-pink hover:underline">
            Interactive Pink Line Route Map →
          </Link>
          <Link href="/fare-calculator" className="text-brand-pink hover:underline">
            Jaipur Metro Fare Calculator →
          </Link>
          <Link href="/explore-jaipur" className="text-brand-pink hover:underline">
            Explore Jaipur Monuments by Metro →
          </Link>
        </div>
      </section>
    </div>
  );
}
