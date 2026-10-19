import React from "react";
import { Metadata } from "next";
import SimulationClient from "./SimulationClient";

export const metadata: Metadata = {
  title: "Jaipur Metro Simulator - Online App Sandbox & Route Test | Jaipur Ride",
  description: "Test the Jaipur Ride app directly in your browser. Simulate Jaipur Metro journeys, calculate token fares, test station directions, and preview offline transit features online.",
  keywords: [
    "jaipur metro simulator",
    "jaipur ride app simulator",
    "jaipur metro online demo",
    "jaipur metro route test",
    "jaipur metro app sandbox"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/simulation"
  }
};

export default function SimulationPage() {
  return <SimulationClient />;
}
