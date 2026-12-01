import type { MetadataRoute } from "next";
import { getServices, getCaseStudies } from "@/lib/content";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [s, c] = await Promise.all([getServices(), getCaseStudies()]);
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    { url: u("/") }, { url: u("/services") }, { url: u("/case-studies") },
    ...s.map((x) => ({ url: u(`/services/${x.slug}`) })),
    ...c.map((x) => ({ url: u(`/case-studies/${x.slug}`) })),
  ];
}
