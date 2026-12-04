import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudies } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { jsonLd, abs } from "@/lib/site";
import { Crumbs, Cta } from "@/components/Bits";
import { Art } from "@/components/Icons";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({
  title: "Case studies: software and platforms in production",
  description: "Case studies from iToolPro: calculators, AI tools, comparison platforms and lead-generation sites for mortgage, insurance, real estate and finance.",
  path: "/case-studies",
  image: "/opengraph-image",
});

export default async function CaseStudies() {
  const cases = await getCaseStudies();
  const list = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/case-studies/${c.slug}`), name: c.title })) };
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Case studies", path: "/case-studies" }]} />
      <section className="border-b border-line bg-white">
        <div className="wrap pb-11 pt-[72px]">
          <p className="eyebrow mb-3.5 text-ac">Case studies</p>
          <h1 className="max-w-[900px] text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.03] tracking-[-0.04em]">Software and platforms in production.</h1>
          <p className="mt-6 max-w-[640px] text-xl text-muted">Work for mortgage and insurance leaders, plus the platforms we build and run ourselves.</p>
        </div>
      </section>
      <section className="bg-soft">
        <ul className="wrap flex flex-wrap gap-[22px] pb-[104px] pt-14">
          {cases.map((c) => (
            <li key={c.slug} className="min-w-0 flex-[1_1_290px]">
              <Link href={`/case-studies/${c.slug}`} className="cd flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
                <div className="flex h-[190px] items-center justify-center" style={{ background: "radial-gradient(circle at 70% 15%, var(--glow), #0a1224 65%)" }}><Art k={c.art} /></div>
                <div className="flex flex-1 flex-col gap-[9px] px-6 pb-[26px] pt-[22px]">
                  <p className="eyebrow !text-[11.5px] text-faint">{c.category}</p>
                  <h2 className="text-[21px] font-semibold leading-tight tracking-tight">{c.title}</h2>
                  <p className="text-[15px] leading-relaxed text-muted">{c.summary}</p>
                  <div className="mt-1 flex flex-wrap gap-[7px]">{c.tags.map((t) => <span key={t} className="rounded-full border border-line px-[11px] py-[3px] text-[12.5px] text-[#4a5568]">{t}</span>)}</div>
                  <span className="mt-auto pt-2.5 text-[15px] font-semibold text-ac">Read the case study <span className="ar">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(list)} />
    </>
  );
}
