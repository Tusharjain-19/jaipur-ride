import React from "react";
import { Metadata } from "next";
import MetroMapClient from "./MetroMapClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Map 2026: HD Route Map & Station Layout | जयपुर मेट्रो मैप",
  description: "Interactive high-resolution route map of Jaipur Metro Pink Line (Mansarovar to Badi Chaupar). Elevated & underground station layouts, distance, and monument exits. जयपुर मेट्रो रूट मैप 2026।",
  keywords: [
    "jaipur metro map",
    "jaipur metro route map 2026",
    "jaipur metro map hd",
    "jaipur metro pink line map",
    "jaipur metro route map pdf",
    "जयपुर मेट्रो मैप",
    "जयपुर मेट्रो रूट मैप",
    "जयपुर मेट्रो नक्शा"
  ]
};

export default function MetroMapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <MetroMapClient />
    </div>
  );
}
