import { MetadataRoute } from "next";
import stationsData from "@/data/stations.json";

const BASE_URL = "https://jaipurride.vercel.app";
const UPDATED = new Date("2026-11-15T10:00:00+05:30");

export default function stationsSitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/metro-stations`,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...stationsData.map((station) => ({
      url: `${BASE_URL}/metro-stations/${station.id}`,
      lastModified: UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
