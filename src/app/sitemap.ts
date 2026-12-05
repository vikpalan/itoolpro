import type { MetadataRoute } from "next";
import { getServices, getCaseStudies, getPosts } from "@/lib/content";
import { abs } from "@/lib/site";
import { industries, webPages } from "@/content/extra";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [s, c, b] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const latest = b.map((p) => p.updatedAt || p.publishedAt).sort().pop();
  return [
    { url: abs("/"), changeFrequency: "weekly", priority: 1 },
    { url: abs("/services"), changeFrequency: "monthly", priority: 0.9 },
    ...s.map((x) => ({ url: abs(`/services/${x.slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...industries.map((x) => ({ url: abs(`/industries/${x.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...webPages.map((x) => ({ url: abs(`/${x.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: abs("/tools"), changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/case-studies"), changeFrequency: "monthly", priority: 0.8 },
    ...c.map((x) => ({ url: abs(`/case-studies/${x.slug}`), lastModified: x.publishedAt, changeFrequency: "yearly" as const, priority: 0.7 })),
    { url: abs("/blog"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...b.map((x) => ({ url: abs(`/blog/${x.slug}`), lastModified: x.updatedAt || x.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: abs("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: abs("/approach"), changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: abs("/privacy-policy"), changeFrequency: "yearly", priority: 0.2 },
    { url: abs("/terms-and-conditions"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
