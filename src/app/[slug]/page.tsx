import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { webPages } from "@/content/extra";
import { pageMeta } from "@/lib/seo";
import Landing from "@/components/Landing";

export const revalidate = 3600;
export const dynamicParams = false;
export function generateStaticParams() {
  return webPages.map((i) => ({ slug: i.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const i = webPages.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: i.title, description: i.summary, path: `/${slug}`, image: "/opengraph-image" });
}

export default async function WebsitePage({ params }: P) {
  const { slug } = await params;
  const i = webPages.find((x) => x.slug === slug);
  if (!i) notFound();
  return <Landing data={i} path={`/${slug}`} eyebrow="Website design · Canada" />;
}
