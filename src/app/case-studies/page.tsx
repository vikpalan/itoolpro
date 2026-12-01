import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudies } from "@/lib/content";

export const metadata: Metadata = { title: "Case studies", description: "Selected iToolPro projects for mortgage, insurance and comparison-platform clients.", alternates: { canonical: "/case-studies" } };

export default async function CaseStudies() {
  const cases = await getCaseStudies();
  return (
    <>
      <h1 className="text-4xl font-semibold">Case studies</h1>
      <ul className="mt-10 space-y-8">
        {cases.map((c) => (
          <li key={c.slug}>
            <p className="text-sm text-[var(--muted)]">{c.client}</p>
            <h2 className="text-xl font-semibold"><Link href={`/case-studies/${c.slug}`}>{c.title}</Link></h2>
            <p className="mt-1 text-[var(--muted)]">{c.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
