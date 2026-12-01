import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServices } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/site";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) notFound();
  const ld: object[] = [
    { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary, provider: { "@type": "Organization", name: SITE.name, url: SITE.url }, areaServed: "CA" },
  ];
  if (s.faqs.length)
    ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl font-semibold">{s.title}</h1>
      <p className="mt-4 text-lg text-[var(--muted)]">{s.summary}</p>
      {s.body.map((p, i) => <p key={i} className="mt-5">{p}</p>)}
      {s.deliverables.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-semibold">What you get</h2>
          <ul className="mt-4 list-disc pl-6 space-y-1">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        </>
      )}
      {s.faqs.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-semibold">Questions</h2>
          {s.faqs.map((f) => (
            <div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1">{f.a}</p></div>
          ))}
        </>
      )}
      <a href={SITE.booking} className="mt-10 inline-block rounded-md bg-black px-6 py-3 text-white">Book a 15-minute call</a>
      {ld.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </article>
  );
}
