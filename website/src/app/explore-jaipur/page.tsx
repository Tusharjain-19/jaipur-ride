import React from "react";
import { Metadata } from "next";
import tourismData from "@/data/tourism.json";
import ExploreClient from "@/components/ExploreClient";

export const metadata: Metadata = {
  title: "Explore Jaipur by Metro [2026]: Nearest Stations to Hawa Mahal & Forts | जयपुर घूमें",
  description: "Find nearest metro stations to Hawa Mahal, City Palace, Amer Fort & Johari Bazaar. Pink Line station walking distances & timings. जयपुर के दर्शनीय स्थल मेट्रो गाइड।",
  keywords: [
    "explore jaipur",
    "jaipur sightseeing metro route",
    "places to visit near jaipur metro",
    "nearest metro to hawa mahal",
    "jaipur historical monuments metro",
    "जयपुर दर्शनीय स्थल मेट्रो",
    "हवा महल मेट्रो स्टेशन",
    "सिटी पैलेस मेट्रो स्टेशन"
  ]
};

export default function ExploreJaipurPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Client Filter & Search list with dynamic language switching */}
      <ExploreClient initialAttractions={tourismData} />
    </div>
  );
}
