import { MetadataRoute } from "next";
import tourismData from "@/data/tourism.json";

const BASE_URL = "https://jaipurride.vercel.app";
const UPDATED = new Date("2026-11-15T10:00:00+05:30");

const DUPLICATE_ATTRACTION_IDS = new Set([
  "sms_hospital_2",
  "patrika_gate_2",
  "jaipur_junction_heritage_2",
  "sindhi_camp_bus_2",
]);

export default function exploreSitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/explore-jaipur`,
      lastModified: UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/images/hawa_mahal.jpg`, `${BASE_URL}/images/city_palace.jpg`],
    },
    ...tourismData
      .filter((att) => !DUPLICATE_ATTRACTION_IDS.has(att.id))
      .map((attraction) => {
        const isFlagship = !/^p\d+$/.test(attraction.id);
        return {
          url: `${BASE_URL}/explore-jaipur/${attraction.id}`,
          lastModified: UPDATED,
          changeFrequency: "weekly" as const,
          priority: isFlagship ? 0.85 : 0.75,
          images: attraction.image ? [`${BASE_URL}${attraction.image}`] : undefined,
        };
      }),
  ];
}
