import type { MetadataRoute } from "next";
import { getServices, getCaseStudies, getPosts } from "@/lib/content";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [s, c, b] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    { url: u("/") }, { url: u("/services") }, { url: u("/case-studies") }, { url: u("/blog") },
    ...s.map((x) => ({ url: u(`/services/${x.slug}`) })),
    ...c.map((x) => ({ url: u(`/case-studies/${x.slug}`) })),
    ...b.map((x) => ({ url: u(`/blog/${x.slug}`), lastModified: x.updatedAt || x.publishedAt })),
  ];
}
