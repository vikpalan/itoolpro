import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/extra";
import { pageMeta } from "@/lib/seo";
import Landing from "@/components/Landing";

export const revalidate = 3600;
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: i.title, description: i.summary, path: `/industries/${slug}`, image: "/opengraph-image" });
}

export default async function IndustryPage({ params }: P) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) notFound();
  return <Landing data={i} path={`/industries/${slug}`} eyebrow="Industry · Canada" />;
}
