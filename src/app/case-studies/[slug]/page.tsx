import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudies } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/site";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getCaseStudies()).map((c) => ({ slug: c.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCaseStudies()).find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.title, description: c.summary, alternates: { canonical: `/case-studies/${slug}` } };
}

export default async function CasePage({ params }: P) {
  const { slug } = await params;
  const c = (await getCaseStudies()).find((x) => x.slug === slug);
  if (!c) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.summary, author: { "@type": "Organization", name: SITE.name }, about: c.client };
  return (
    <article className="max-w-3xl">
      <p className="text-sm text-[var(--muted)]">{c.client}</p>
      <h1 className="mt-1 text-4xl font-semibold">{c.title}</h1>
      <h2 className="mt-10 text-2xl font-semibold">The challenge</h2>
      <p className="mt-3">{c.challenge}</p>
      <h2 className="mt-10 text-2xl font-semibold">What we built</h2>
      <p className="mt-3">{c.solution}</p>
      <p className="mt-8 text-sm text-[var(--muted)]">Services: {c.services.join(", ")}</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </article>
  );
}
