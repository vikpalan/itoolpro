import { getServices } from "@/lib/content";
import { ogImage, ogSize, ogContentType } from "@/lib/og";
export const size = ogSize;
export const contentType = ogContentType;
export async function generateStaticParams() { return (await getServices()).map((s) => ({ slug: s.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  return ogImage(s?.title ?? "Solutions", "Solution");
}
