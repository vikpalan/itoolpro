import { getPosts } from "@/lib/content";
import { ogImage, ogSize, ogContentType } from "@/lib/og";
export const size = ogSize;
export const contentType = ogContentType;
export async function generateStaticParams() { return (await getPosts()).map((p) => ({ slug: p.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  return ogImage(p?.title ?? "Insights", "Insights");
}
