import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/site";

export const revalidate = 3600;
export const dynamicParams = true;
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", publishedTime: p.publishedAt, modifiedTime: p.updatedAt },
  };
}

export default async function PostPage({ params }: P) {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) notFound();
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description,
      datePublished: p.publishedAt, dateModified: p.updatedAt || p.publishedAt,
      author: { "@type": "Organization", name: SITE.name, url: SITE.url },
      publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
      mainEntityOfPage: `${SITE.url}/blog/${slug}`,
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
        { "@type": "ListItem", position: 3, name: p.title, item: `${SITE.url}/blog/${slug}` },
      ],
    },
  ];
  return (
    <article className="max-w-3xl">
      <p className="text-sm text-[var(--muted)]">{p.publishedAt}</p>
      <h1 className="mt-1 text-4xl font-semibold">{p.title}</h1>
      <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: p.html }} />
      {ld.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </article>
  );
}
