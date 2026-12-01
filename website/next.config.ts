import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(llms\\.txt|llms-full\\.txt|humans\\.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
          {
            key: "X-Robots-Tag",
            value: "all",
          },
        ],
      },
      {
        source: "/(images|assets)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/explore-jaipur/sms_hospital_2",
        destination: "/explore-jaipur/sms_hospital",
        permanent: true,
      },
      {
        source: "/explore-jaipur/patrika_gate_2",
        destination: "/explore-jaipur/patrika_gate",
        permanent: true,
      },
      {
        source: "/explore-jaipur/jaipur_junction_heritage_2",
        destination: "/explore-jaipur/jaipur_junction_heritage",
        permanent: true,
      },
      {
        source: "/explore-jaipur/sindhi_camp_bus_2",
        destination: "/explore-jaipur/sindhi_camp_bus",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
