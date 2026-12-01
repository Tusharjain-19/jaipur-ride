import React from "react";
import { Metadata } from "next";
import JourneyPlannerClient from "./JourneyPlannerClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Route Planner 2026: Journey & Fare Calculator | यात्रा योजनाकार",
  description: "Plan your Jaipur Metro trip online: Station-to-station route, travel time, platform guide, and ticket prices from Mansarovar to Badi Chaupar. जयपुर मेट्रो रूट व यात्रा योजनाकार।",
  keywords: [
    "jaipur metro route planner",
    "jaipur metro journey planner",
    "jaipur metro trip planner",
    "jaipur metro route tracker",
    "जयपुर मेट्रो रूट प्लानर",
    "जयपुर मेट्रो यात्रा प्लानर"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/journey-planner",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function JourneyPlannerPage() {
  return <JourneyPlannerClient />;
}
