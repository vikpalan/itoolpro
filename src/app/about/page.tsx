import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { Crumbs, Cta, Faqs } from "@/components/Bits";
import { faqLd } from "@/lib/seo";
import { services } from "@/content/data";

export const metadata: Metadata = pageMeta({
  title: "About us",
  description: "iToolPro Inc. builds AI agents, custom AI applications and enterprise software, with 20 years serving the Canadian mortgage industry and licensed RECO and FSRA expertise.",
  path: "/about",
  image: "/opengraph-image",
});

const FAQ = [
  { q: "Who is iToolPro?", a: "iToolPro Inc. is a Canadian company that designs, builds and secures custom AI agents, AI applications, enterprise software, mobile apps and websites. It has served the Canadian mortgage industry for 20 years." },
  { q: "What industries does iToolPro serve?", a: "Mortgage, real estate, insurance and financial services are our deepest areas, and we also build for professional services firms, corporate and investor relations teams and start-ups." },
  { q: "Is iToolPro licensed in the mortgage and real estate industries?", a: "Our founder holds RECO and FSRA licences, which means compliance and client-data care are part of how we design software for regulated businesses." },
  { q: "Does iToolPro run its own websites and platforms?", a: "Yes. We build and operate comparison and content platforms including Ratesheet.ca, PlanGenius.ca, TopInternet.ca and Topicks.ca, so we run the same kind of software we build for clients." },
  { q: "What technology does iToolPro use?", a: "We use mainstream, well-supported technology such as TypeScript, React and Next.js, WordPress where it suits, managed cloud hosting and databases, and the AI model that best fits each job." },
  { q: "How do I start a project with iToolPro?", a: "Book a free 15-minute consultation. We talk through what you want to achieve and tell you what a first version would involve." },
];
const PRINCIPLES = [
  ["Human approval where it matters", "AI should prepare and check work. People approve anything that affects advice, money or commitments."],
  ["Security is part of the build", "Access control, data handling, logging and review are designed in from the start and checked before launch."],
  ["Honest claims", "We do not promise rankings, leads or results we cannot control, and we do not publish numbers we cannot stand behind."],
  ["Plain-language documentation", "You receive clear documentation so your team, or any competent team, can run and extend what we build."],
  ["Small first release, then grow", "We agree a first release that delivers value quickly, measure it, and extend from evidence."],
];
const STACK = ["TypeScript, React and Next.js for custom websites, portals and applications", "WordPress for sites that need familiar editing", "React Native and native tools for iOS and Android apps", "Managed cloud hosting and databases with backups and monitoring", "Language models from leading providers, chosen per job, with retrieval from your own documents", "CRM, email, calendar and document integrations through their APIs"];
export default function About() {
  const ld = [{ "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), name: "About iToolPro", about: { "@id": ORG_ID }, inLanguage: "en-CA" }, faqLd(FAQ)];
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
      <section className="border-t border-line bg-soft">
        <div className="wrap py-[96px]">
          <p className="eyebrow mb-3.5 text-ac">Our story</p>
          <h2 className="h2 max-w-[820px]">Two decades of building software for regulated, lead-driven businesses.</h2>
          <div className="mt-8 max-w-[780px] space-y-5 text-[18px] leading-relaxed text-muted">
            <p>iToolPro began by building websites and tools for Canadian mortgage professionals, where accuracy, speed to respond and trust decide who wins a client. Over twenty years that grew into a broader practice: calculators and lead-generation platforms, comparison sites, real estate portals and, more recently, AI agents and custom applications that take repetitive work off busy teams.</p>
            <p>Because we also operate our own platforms, including rate-comparison and telecom comparison sites, we carry the same responsibilities our clients do: keeping data current, keeping sites fast and findable, and keeping visitors' information safe. That experience shapes how we build for others.</p>
            <p>Our founder holds RECO and FSRA licences. That is unusual among software firms, and it means disclosures, the difference between information and advice, and careful handling of personal and financial data are familiar territory.</p>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap py-[96px]">
          <p className="eyebrow mb-3.5 text-ac">What we do</p>
          <h2 className="h2 max-w-[760px]">Six solution areas, one accountable team.</h2>
          <ul className="mt-10 flex flex-wrap gap-[22px]">
            {services.map((sv) => (
              <li key={sv.slug} className="min-w-0 flex-[1_1_320px]">
                <Link href={`/services/${sv.slug}`} className="cd flex h-full flex-col gap-2 rounded-lg border border-line bg-white p-7">
                  <h3 className="text-[21px] font-semibold leading-tight">{sv.title}</h3>
                  <p className="text-[15.5px] text-muted">{sv.short}</p>
                  <span className="mt-auto pt-2 text-[15px] font-semibold text-ac">Explore <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-y border-line bg-soft">
        <div className="wrap py-[96px]">
          <p className="eyebrow mb-3.5 text-ac">How we work</p>
          <h2 className="h2 max-w-[760px]">Principles we build by.</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {PRINCIPLES.map(([t, d]) => <li key={t}><h3 className="text-[22px] font-semibold">{t}</h3><p className="mt-2 text-[17px] text-muted">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_320px]">
            <p className="eyebrow mb-3.5 text-ac">Technology</p>
            <h2 className="h2">What we build with.</h2>
            <p className="mt-5 max-w-[420px] text-[17px] text-muted">We favour mainstream, well-supported technology so what we build is secure, fast and easy for others to maintain.</p>
          </div>
          <ul className="min-w-0 flex-[1.4_1_520px]">
            {STACK.map((x) => <li key={x} className="border-t border-line py-4 text-[18px] text-[#2b3547] last:border-b">{x}</li>)}
          </ul>
        </div>
      </section>
      <section className="border-t border-line bg-soft">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">About iToolPro.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={FAQ} /></div>
        </div>
      </section>
      <Cta />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
