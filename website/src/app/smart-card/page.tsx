import React from "react";
import { Metadata } from "next";
import SmartCardClient from "./SmartCardClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Smart Card 2026: 10%-20% Discount & Tourist Pass | स्मार्ट कार्ड गाइड",
  description: "Official guide to Jaipur Metro Smart Cards & Tourist Passes. Save 10% to 20% on every ride. Compare 1-day & 3-day tourist cards & monthly savings. जयपुर मेट्रो स्मार्ट कार्ड और टूरिस्ट पास दरें।",
  keywords: [
    "jaipur metro smart card",
    "jaipur metro tourist card 2026",
    "jaipur metro card recharge",
    "jaipur metro smart card discount",
    "jaipur metro pass price",
    "जयपुर मेट्रो स्मार्ट कार्ड",
    "जयपुर मेट्रो टूरिस्ट पास"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/smart-card"
  },
  openGraph: {
    title: "Jaipur Metro Smart Card 2026: 10%-20% Discount & Tourist Pass | स्मार्ट कार्ड",
    description: "Save up to 20% on Jaipur Metro Pink Line rides. Calculate your fare savings and compare 1-day & 3-day tourist cards.",
    url: "https://jaipurride.vercel.app/smart-card",
    images: ["/splash.png"]
  }
};

export default function SmartCardPage() {
  return <SmartCardClient />;
}
