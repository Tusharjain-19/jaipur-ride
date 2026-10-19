import React from "react";
import { Metadata } from "next";
import FeaturesClient from "./FeaturesClient";

export const metadata: Metadata = {
  title: "Jaipur Ride Features - Offline Metro Maps, Live GPS & Fares",
  description: "Discover all the features of Jaipur Ride: 100% offline Pink Line metro maps, station proximity arrival vibrations, live route duration calculators, and tourist walking guides.",
  keywords: [
    "jaipur ride features",
    "jaipur metro app features",
    "jaipur metro offline navigation",
    "jaipur metro vibration alerts",
    "jaipur metro gps tracker"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/features"
  }
};

export default function FeaturesPage() {
  return <FeaturesClient />;
}
