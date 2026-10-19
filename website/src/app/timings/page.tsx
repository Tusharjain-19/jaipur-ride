import React from "react";
import { Metadata } from "next";
import stationsData from "@/data/stations.json";
import TimingsClient from "@/components/TimingsClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Timings Today (2026): First & Last Train Schedule | जयपुर मेट्रो समय",
  description: "Live Jaipur Metro train timings: First train at 05:50 AM, last train at 10:50 PM. Peak frequency 5-7 mins. Check complete Pink Line station timetable. जयपुर मेट्रो पहली व आखिरी ट्रेन का समय।",
  keywords: [
    "jaipur metro timings",
    "jaipur metro train timings today",
    "jaipur metro first train",
    "jaipur metro last train",
    "jaipur metro timetable 2026",
    "jaipur metro pink line schedule",
    "जयपुर मेट्रो समय सारणी",
    "जयपुर मेट्रो टाइम टेबल",
    "जयपुर मेट्रो पहली ट्रेन"
  ]
};

export default function TimingsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <TimingsClient stations={stationsData} />
    </div>
  );
}
