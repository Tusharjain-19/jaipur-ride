import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import stationsData from "@/data/stations.json";
import MetroMapClient from "./MetroMapClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Map 2026: HD Route Map & Station Layout | जयपुर मेट्रो मैप",
  description:
    "Interactive high-resolution route map of Jaipur Metro Pink Line (Mansarovar to Badi Chaupar). Elevated & underground station layouts, distance, and monument exits. जयपुर मेट्रो रूट मैप 2026।",
  keywords: [
    "jaipur metro map",
    "jaipur metro route map 2026",
    "jaipur metro map hd",
    "jaipur metro pink line map",
    "jaipur metro route map pdf",
    "जयपुर मेट्रो मैप",
    "जयपुर मेट्रो रूट मैप",
    "जयपुर मेट्रो नक्शा",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/metro-map",
  },
  openGraph: {
    title: "Jaipur Metro Map 2026: Interactive HD Route Map & Station Layout",
    description:
      "Explore all 11 Pink Line stations and upcoming Phase 1C/1D & Phase 2 Orange Line connectivity on our interactive Jaipur Metro Map.",
    url: "https://jaipurride.vercel.app/metro-map",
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

export default function MetroMapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
      <MetroMapClient />

      <section
        aria-label="Pink Line Stations on the Map"
        className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 p-6 sm:p-8 shadow-sm space-y-4"
      >
        <h2 className="font-heading font-extrabold text-xl text-foreground">
          Pink Line Map Station Directory (J01 Mansarovar to J11 Badi Chaupar)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {stationsData.map((st) => (
            <Link
              key={st.id}
              href={`/metro-stations/${st.id}`}
              className="p-3 rounded-xl bg-light-bg dark:bg-navy-card border border-light-border/70 dark:border-navy-border/30 hover:border-brand-pink hover:text-brand-pink transition-colors flex items-center justify-between"
            >
              <span className="font-semibold">
                {st.code}: {st.name} Metro Station
              </span>
              <span className="text-[11px] text-foreground/55">{st.type}</span>
            </Link>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/timings" className="text-brand-pink hover:underline">
            Daily Metro Train Timings →
          </Link>
          <Link href="/explore-jaipur" className="text-brand-pink hover:underline">
            Tourist Places Near Metro →
          </Link>
          <Link href="/features" className="text-brand-pink hover:underline">
            Jaipur Ride Offline App Features →
          </Link>
        </div>
      </section>
    </div>
  );
}
