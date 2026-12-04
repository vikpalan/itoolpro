import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { Crumbs, Cta } from "@/components/Bits";
import { ServiceIcon } from "@/components/Icons";
import { jsonLd, abs } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({
  title: "AI, software, mobile, security and web solutions",
  description: "iToolPro solutions: AI agents and automation, custom AI applications, enterprise software, mobile apps, cybersecurity, and websites with SEO and AEO built in.",
  path: "/services",
  image: "/opengraph-image",
});

export default async function Services() {
  const services = await getServices();
  const list = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/services/${s.slug}`), name: s.title })) };
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }]} />
      <section className="border-b border-line bg-white">
        <div className="wrap pb-11 pt-[72px]">
          <p className="eyebrow mb-3.5 text-ac">Solutions</p>
          <h1 className="max-w-[900px] text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.03] tracking-[-0.04em]">AI, software and web solutions for serious businesses.</h1>
          <p className="mt-6 max-w-[680px] text-xl text-muted">From a single AI agent to a full enterprise platform, designed, built and secured by one team.</p>
        </div>
      </section>
      <section className="bg-soft">
        <ul className="wrap flex flex-wrap gap-[22px] py-14 pb-[104px]">
          {services.map((s) => (
            <li key={s.slug} className="min-w-0 flex-[1_1_380px]">
              <Link href={`/services/${s.slug}`} className="cd flex h-full flex-col gap-[18px] rounded-lg border border-line bg-white p-8">
                <div className="flex size-[52px] items-center justify-center rounded-lg bg-[#eef3ff]"><ServiceIcon k={s.icon} /></div>
                <h2 className="text-2xl font-semibold leading-tight tracking-tight">{s.title}</h2>
                <p className="text-base text-muted">{s.answer.split(". ")[0]}.</p>
                <span className="mt-auto text-[15px] font-semibold text-ac">Learn more <span className="ar">→</span></span>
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
