import { MetadataRoute } from "next";
import stationsData from "@/data/stations.json";
import tourismData from "@/data/tourism.json";
import { BLOG_ARTICLES } from "@/data/blog/articles";

const BASE_URL = "https://jaipurride.vercel.app";
const HINDI_MIRROR = "https://jaipurmetro.xyz";

const DUPLICATE_ATTRACTION_IDS = new Set([
  "sms_hospital_2",
  "patrika_gate_2",
  "jaipur_junction_heritage_2",
  "sindhi_camp_bus_2",
]);

const RELEASE_DATE = new Date("2026-12-01T10:00:00+05:30");
const CORE_UPDATE_DATE = new Date("2026-11-15T10:00:00+05:30");

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}`,
      lastModified: RELEASE_DATE,
      changeFrequency: "daily",
      priority: 1.0,
      images: [`${BASE_URL}/splash.png`, `${BASE_URL}/logo1.png`],
      alternates: { languages: { "en-IN": BASE_URL, "hi-IN": HINDI_MIRROR } },
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: RELEASE_DATE,
      changeFrequency: "daily",
      priority: 0.95,
      images: [`${BASE_URL}/splash.png`],
    },
    {
      url: `${BASE_URL}/jaipur-metro`,
      lastModified: RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${BASE_URL}/images/metro_map.jpg`],
    },
    {
      url: `${BASE_URL}/journey-planner`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/images/metro_map.jpg`],
    },
    {
      url: `${BASE_URL}/fare-calculator`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/metro-stations`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/images/jaipur_station_theme.png`],
    },
    {
      url: `${BASE_URL}/metro-map`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/images/metro_map.jpg`],
    },
    {
      url: `${BASE_URL}/timings`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/explore-jaipur`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE_URL}/images/hawa_mahal.jpg`, `${BASE_URL}/images/city_palace.jpg`],
    },
    {
      url: `${BASE_URL}/smart-card`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/jaipur-metro-route`,
      lastModified: RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${BASE_URL}/images/metro_map.jpg`],
    },
    {
      url: `${BASE_URL}/jaipur-metro-fare`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/jaipur-metro-timings`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/jaipur-metro-tourist-places`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${BASE_URL}/images/hawa_mahal.jpg`],
    },
    {
      url: `${BASE_URL}/simulation`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/features`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/download`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/changelog`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: CORE_UPDATE_DATE,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: article.schemaType === "NewsArticle" ? "daily" : "weekly",
    priority:
      article.category === "Orange Line Phase 2" || article.category === "2026 Metro News"
        ? 0.9
        : 0.8,
    images: [`${BASE_URL}/splash.png`],
  }));

  const stationRoutes: MetadataRoute.Sitemap = stationsData.map((station) => ({
    url: `${BASE_URL}/metro-stations/${station.id}`,
    lastModified: CORE_UPDATE_DATE,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const attractionRoutes: MetadataRoute.Sitemap = tourismData
    .filter((att) => !DUPLICATE_ATTRACTION_IDS.has(att.id))
    .map((attraction) => {
      const isFlagship = !/^p\d+$/.test(attraction.id);
      return {
        url: `${BASE_URL}/explore-jaipur/${attraction.id}`,
        lastModified: CORE_UPDATE_DATE,
        changeFrequency: "weekly",
        priority: isFlagship ? 0.8 : 0.7,
        images: attraction.image ? [`${BASE_URL}${attraction.image}`] : undefined,
      };
    });

  return [...coreRoutes, ...blogRoutes, ...stationRoutes, ...attractionRoutes];
}
