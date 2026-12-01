import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import tourismData from "@/data/tourism.json";
import stationsData from "@/data/stations.json";
import ExploreClient from "@/components/ExploreClient";

const DUPLICATE_ATTRACTION_IDS = new Set([
  "sms_hospital_2",
  "patrika_gate_2",
  "jaipur_junction_heritage_2",
  "sindhi_camp_bus_2",
]);

export const metadata: Metadata = {
  title: "Explore Jaipur by Metro [2026]: Nearest Stations to Hawa Mahal & Forts | जयपुर घूमें",
  description:
    "Find nearest metro stations to Hawa Mahal, City Palace, Amer Fort, Jal Mahal, Albert Hall & 70+ Jaipur landmarks. Pink Line station walking distances & timings. जयपुर के दर्शनीय स्थल मेट्रो गाइड।",
  keywords: [
    "explore jaipur",
    "jaipur sightseeing metro route",
    "places to visit near jaipur metro",
    "nearest metro to hawa mahal",
    "jaipur historical monuments metro",
    "जयपुर दर्शनीय स्थल मेट्रो",
    "हवा महल मेट्रो स्टेशन",
    "सिटी पैलेस मेट्रो स्टेशन",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/explore-jaipur",
  },
  openGraph: {
    title: "Explore Jaipur by Metro [2026]: 70+ Landmarks & Nearest Stations",
    description:
      "Complete guide to Jaipur forts, palaces, temples, hospitals, and bazaars connected by Jaipur Metro.",
    url: "https://jaipurride.vercel.app/explore-jaipur",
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

export default function ExploreJaipurPage() {
  const canonicalAttractions = tourismData.filter((a) => !DUPLICATE_ATTRACTION_IDS.has(a.id));
  const stationMap = Object.fromEntries(stationsData.map((s) => [s.id, s.name]));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      <ExploreClient initialAttractions={canonicalAttractions} />

      {/* Server-rendered crawlable directory with descriptive anchor text for every landmark */}
      <section
        aria-label="Complete Jaipur Landmarks by Metro Directory"
        className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="space-y-1">
          <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-foreground">
            All {canonicalAttractions.length} Jaipur Landmarks &amp; Nearest Metro Guides
          </h2>
          <p className="text-xs sm:text-sm text-foreground/65">
            Direct metro transit routes, entry fees, and walking times for every mapped monument, hospital, market, and park in Jaipur.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {canonicalAttractions.map((att) => (
            <Link
              key={att.id}
              href={`/explore-jaipur/${att.id}`}
              className="p-3 rounded-xl bg-light-bg dark:bg-navy-card border border-light-border/70 dark:border-navy-border/30 hover:border-brand-pink hover:text-brand-pink transition-colors flex items-center justify-between gap-2"
            >
              <span className="font-semibold truncate">
                {att.name} Nearest Metro ({stationMap[att.stationId] || att.stationId})
              </span>
              <span className="text-[11px] text-foreground/55 shrink-0">{att.distance_km} km</span>
            </Link>
          ))}
        </div>

        <div className="pt-4 border-t border-light-border dark:border-navy-border/30 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/metro-stations" className="text-brand-pink hover:underline">
            Browse All 11 Pink Line Metro Stations →
          </Link>
          <Link href="/metro-map" className="text-brand-pink hover:underline">
            Interactive Jaipur Metro HD Route Map →
          </Link>
          <Link href="/timings" className="text-brand-pink hover:underline">
            Jaipur Metro First &amp; Last Train Timings →
          </Link>
          <Link href="/faq" className="text-brand-pink hover:underline">
            Jaipur Metro Rules &amp; FAQs →
          </Link>
        </div>
      </section>
    </div>
  );
}
