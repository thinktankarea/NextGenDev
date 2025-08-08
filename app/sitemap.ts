import { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nextgendev.example.com";

  const staticRoutes = ["", "/services", "/case-studies", "/blog", "/about", "/contact", "/careers", "/privacy", "/terms"].map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = getAllSlugs("blog").map((slug) => ({
    url: `${base}/blog/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseRoutes = getAllSlugs("case-studies").map((slug) => ({
    url: `${base}/case-studies/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes, ...caseRoutes];
}