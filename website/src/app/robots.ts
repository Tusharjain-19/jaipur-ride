import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/private/", "/admin/"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Googlebot",
          "Bingbot",
        ],
        allow: "/",
        disallow: ["/api/private/", "/admin/"],
      },
    ],
    sitemap: [
      "https://jaipurride.vercel.app/sitemap.xml",
      "https://jaipurride.vercel.app/blog/sitemap.xml",
      "https://jaipurride.vercel.app/metro-stations/sitemap.xml",
      "https://jaipurride.vercel.app/explore-jaipur/sitemap.xml",
    ],
    host: "https://jaipurride.vercel.app",
  };
}
