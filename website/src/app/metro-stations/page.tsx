import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import stationsData from "@/data/stations.json";
import MetroStationsClient from "./MetroStationsClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Station List 2026: All 11 Pink Line Stations | मेट्रो स्टेशन सूची",
  description:
    "Complete list of all 11 Jaipur Metro stations from Mansarovar to Badi Chaupar. Check gate directions, timings, facilities, and monument exits. जयपुर मेट्रो के सभी 11 स्टेशनों की सूची।",
  keywords: [
    "jaipur metro station list",
    "jaipur metro stations 2026",
    "mansarovar metro station",
    "badi chaupar metro station",
    "sindhi camp metro station",
    "chandpole metro station",
    "जयपुर मेट्रो स्टेशन लिस्ट",
    "जयपुर मेट्रो स्टेशन सूची",
    "पिंक लाइन मेट्रो स्टेशन",
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/metro-stations",
  },
  openGraph: {
    title: "Jaipur Metro Station List 2026: All 11 Pink Line Stations",
    description:
      "Station codes, GPS coordinates, timings, parking, wheelchair access, and nearby tourist attractions for all 11 Jaipur Metro stations.",
    url: "https://jaipurride.vercel.app/metro-stations",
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

export default function StationsPage() {
  return (
    <div className="space-y-8 pb-12">
      <MetroStationsClient />

      <section
        aria-label="Pink Line Stations Quick Index"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-white dark:bg-navy-dark rounded-3xl border border-light-border dark:border-navy-border/40 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-heading font-extrabold text-xl text-foreground">
            Direct Pink Line Station Guides (J01–J11) &amp; Network Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            {stationsData.map((st) => (
              <Link
                key={st.id}
                href={`/metro-stations/${st.id}`}
                className="p-3 rounded-xl bg-light-bg dark:bg-navy-card border border-light-border/70 dark:border-navy-border/30 hover:border-brand-pink hover:text-brand-pink transition-colors flex items-center justify-between"
              >
                <span className="font-semibold">
                  {st.name} Metro Station ({st.code})
                </span>
                <span className="text-[11px] text-foreground/55">
                  {st.timings.firstTrain}–{st.timings.lastTrain}
                </span>
              </Link>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
            <Link href="/timings" className="text-brand-pink hover:underline">
              Full Pink Line Train Timings →
            </Link>
            <Link href="/metro-map" className="text-brand-pink hover:underline">
              Interactive Jaipur Metro Route Map →
            </Link>
            <Link href="/explore-jaipur" className="text-brand-pink hover:underline">
              70+ Jaipur Tourist Places Near Metro →
            </Link>
            <Link href="/faq" className="text-brand-pink hover:underline">
              Jaipur Metro Rules &amp; FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
