import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = "https://nextgendev.example.com";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}