import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { Crumbs, Cta } from "@/components/Bits";

export const metadata: Metadata = pageMeta({
  title: "About us",
  description: "iToolPro Inc. builds AI agents, custom AI applications and enterprise software, with 20 years serving the Canadian mortgage industry and licensed RECO and FSRA expertise.",
  path: "/about",
  image: "/opengraph-image",
});

export default function About() {
  const ld = { "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), name: "About iToolPro", about: { "@id": ORG_ID }, inLanguage: "en-CA" };
  const items = [
    ["20 years of delivery", "iToolPro has served the Canadian mortgage industry for 20 years, building websites and software that generate leads."],
    ["Licensed expertise", "Our founder holds RECO and FSRA licences, so compliance is part of how we design."],
    ["Platforms we run ourselves", "We build and operate Ratesheet.ca, PlanGenius.ca, TopInternet.ca and Topicks.ca, so we know what it takes to keep software working."],
    ["AI, engineering and security together", "We design, build and secure what we ship, with no hand-offs between teams."],
  ];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <section className="border-b border-line bg-white">
        <div className="wrap pb-14 pt-[72px]">
          <p className="eyebrow mb-3.5 text-ac">About</p>
          <h1 className="max-w-[900px] text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.03] tracking-[-0.04em]">Engineers who understand compliance, risk and scale.</h1>
          <p className="mt-6 max-w-[700px] text-xl text-muted">{SITE.legalName} designs, builds and secures custom AI agents, AI applications, enterprise software, mobile apps and websites for mortgage, real estate and enterprise teams across Canada.</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap py-[88px]">
          {items.map(([t, d], i) => (
            <div key={t} className={`flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-7 ${i === items.length - 1 ? "border-b" : ""}`}><h2 className="w-[300px] flex-none text-2xl font-semibold tracking-tight">{t}</h2><p className="min-w-[280px] max-w-[640px] flex-1 text-lg text-muted">{d}</p></div>
          ))}
          <p className="mt-10 text-lg"><Link href="/case-studies" className="font-semibold text-ac hover:underline">See our case studies →</Link></p>
        </div>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </>
  );
}
