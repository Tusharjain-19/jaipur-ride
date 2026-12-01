import React from "react";
import { Metadata } from "next";
import FareCalculatorClient from "./FareCalculatorClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Fare Calculator 2026: Ticket Price Chart (₹6 to ₹22) | जयपुर मेट्रो किराया",
  description: "Calculate official Jaipur Metro ticket fares & smart card discounts (10%-20% OFF). Check single token prices from Mansarovar to Badi Chaupar & Railway Station. जयपुर मेट्रो किराया कैलकुलेटर 2026।",
  keywords: [
    "jaipur metro fare calculator",
    "jaipur metro ticket price",
    "jaipur metro fare chart 2026",
    "jaipur metro smart card discount",
    "jaipur metro token price",
    "जयपुर मेट्रो किराया",
    "जयपुर मेट्रो टिकट प्राइस",
    "जयपुर मेट्रो स्मार्ट कार्ड"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/fare-calculator",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FareCalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <FareCalculatorClient />
    </div>
  );
}
