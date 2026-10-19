import React from "react";
import { Metadata } from "next";
import DownloadClient from "./DownloadClient";

export const metadata: Metadata = {
  title: "Download Jaipur Ride - Offline Jaipur Metro Companion APK for Android",
  description: "Download Jaipur Ride from Google Play Store. Enjoy 100% offline Pink Line metro maps, station proximity arrival vibrations, live route tracking, and tourist sightseeing guides.",
  keywords: [
    "download jaipur ride",
    "jaipur metro app apk",
    "jaipur metro android app",
    "jaipur metro offline app",
    "jaipur ride google play"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/download"
  }
};

export default function DownloadPage() {
  return <DownloadClient />;
}
