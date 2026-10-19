import React from "react";
import { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy - Jaipur Ride Metro App & Web Guide",
  description: "Read the Privacy Policy for Jaipur Ride. We are committed to 100% user privacy: no remote location logging, no personal tracking, and local on-device transit calculations.",
  keywords: [
    "jaipur ride privacy policy",
    "jaipur metro app privacy",
    "offline transit privacy",
    "location tracking privacy"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/privacy-policy"
  }
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
