import { getCaseStudies } from "@/lib/content";
import { ogImage, ogSize, ogContentType } from "@/lib/og";
export const size = ogSize;
export const contentType = ogContentType;
export async function generateStaticParams() { return (await getCaseStudies()).map((c) => ({ slug: c.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = (await getCaseStudies()).find((x) => x.slug === slug);
  return ogImage(c?.title ?? "Case study", "Case study");
}
