import { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/data/blog/articles";

const BASE_URL = "https://jaipurride.vercel.app";

export default function blogSitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date("2026-12-01T10:00:00+05:30"),
      changeFrequency: "daily",
      priority: 0.95,
      images: [`${BASE_URL}/splash.png`],
    },
    ...BLOG_ARTICLES.map((article) => ({
      url: `${BASE_URL}/blog/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: (article.schemaType === "NewsArticle" ? "daily" : "weekly") as
        | "daily"
        | "weekly",
      priority:
        article.category === "Orange Line Phase 2" || article.category === "2026 Metro News"
          ? 0.9
          : 0.85,
      images: [`${BASE_URL}/splash.png`],
    })),
  ];
}
