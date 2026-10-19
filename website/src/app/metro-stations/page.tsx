import React from "react";
import { Metadata } from "next";
import MetroStationsClient from "./MetroStationsClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Station List 2026: All 11 Pink Line Stations | मेट्रो स्टेशन सूची",
  description: "Complete list of all 11 Jaipur Metro stations from Mansarovar to Badi Chaupar. Check gate directions, timings, facilities, and monument exits. जयपुर मेट्रो के सभी 11 स्टेशनों की सूची।",
  keywords: [
    "jaipur metro station list",
    "jaipur metro stations 2026",
    "mansarovar metro station",
    "badi chaupar metro station",
    "sindhi camp metro station",
    "chandpole metro station",
    "जयपुर मेट्रो स्टेशन लिस्ट",
    "जयपुर मेट्रो स्टेशन सूची",
    "पिंक लाइन मेट्रो स्टेशन"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/metro-stations"
  }
};

export default function StationsPage() {
  return <MetroStationsClient />;
}
