import type { MetadataRoute } from "next";
import {
  getAllCompanies,
  getAllPatterns,
  getAllQuestionsAggregated,
  getAllTopics,
} from "@/lib/company-data";
import { hrefFor } from "@/lib/hrefs";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/dsa",
    "/dsa/topics",
    "/dsa/patterns",
    "/dsa/questions",
    "/system-design",
    "/behavioral",
    "/companies",
    "/search",
    "/downloads",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));

  const dynamicRoutes = [
    ...getAllCompanies().map((c) => hrefFor("company", c.slug)),
    ...getAllTopics().map((t) => hrefFor("topic", t.slug)),
    ...getAllPatterns().map((p) => hrefFor("pattern", p.slug)),
    ...getAllQuestionsAggregated().map((q) => hrefFor("question", q.slug)),
  ];

  const dynamicEntries: MetadataRoute.Sitemap = dynamicRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...dynamicEntries];
}
