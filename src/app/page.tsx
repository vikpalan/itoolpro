import type { Metadata } from "next";
import Link from "next/link";
import { getServices, getCaseStudies, getPosts } from "@/lib/content";
import { SITE, jsonLd } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { Art, ServiceIcon } from "@/components/Icons";
import { HeroStage, Orbit } from "@/components/HeroVisuals";
import { Cta, Faqs, Hero } from "@/components/Bits";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({
  title: "AI agents, custom AI applications and enterprise software",
  description: "iToolPro designs, builds and secures custom AI agents, AI applications, enterprise software and search-optimised websites for mortgage, real estate and enterprise teams.",
  path: "/",
});
metadata.title = { absolute: `${SITE.name} | AI agents, custom AI applications and enterprise software` };

const HOME_FAQ = [
  { q: "What does iToolPro do?", a: "iToolPro designs, builds and secures custom AI agents, AI applications, enterprise software, mobile apps and search-optimised websites for mortgage, real estate and enterprise teams across Canada." },
  { q: "What is an AI agent and how can it help my business?", a: "An AI agent is software that uses a language model to read information, decide what to do and take actions in your systems, with human approval where it matters. It can qualify enquiries, process documents, update your CRM and prepare reports, taking repetitive work off your team." },
  { q: "Does iToolPro build custom software for enterprise teams?", a: "Yes. We build internal platforms, client and partner portals, dashboards and integrations, and we add AI features where they remove real work." },
  { q: "Can iToolPro make my website rank in search and appear in AI answers?", a: "We build every technical and content foundation that influences search rankings and AI citations, including clean HTML, structured data and answer-first content. No one can honestly guarantee rankings, so we measure the results." },
  { q: "Who has iToolPro worked with?", a: "Our work includes Canada Guaranty Mortgage Insurance Company, Lotus Loans and Mortgages Corp. and MortgEDGE, plus platforms we run ourselves such as Ratesheet.ca and PlanGenius.ca." },
];

export default async function Home() {
  const [services, cases, posts] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const approach = [
    ["Human in the loop", "Agents propose and prepare. People approve what matters."],
    ["Connected to your stack", "CRM, email, documents and databases, integrated rather than replaced."],
    ["Security reviewed", "Access, data handling and prompts reviewed before anything goes live."],
    ["Documented and supported", "Clear documentation, monitoring and ongoing improvement after launch."],
  ];
  return (
    <>
      <Hero>
        <section className="grid items-center gap-x-12 gap-y-14 py-[88px] lg:grid-cols-[1.3fr_1fr] lg:py-[104px]">
          <div className="min-w-0">
            <p className="eyebrow mb-6 flex items-center gap-2.5 text-[#8fb0ff]"><span className="inline-block h-0.5 w-7 bg-ac" />AI agents · Custom software · Cybersecurity</p>
            <h1 className="text-[clamp(38px,3.9vw,60px)] font-semibold leading-[1.06] tracking-[-0.042em]">
              AI agents and enterprise software, <span className="grad-text">engineered to run your business.</span>
            </h1>
            <p className="mt-7 max-w-[600px] text-[19px] leading-relaxed text-[#b7c2d6]">We design, build and secure custom AI applications, agentic systems and enterprise platforms for mortgage, real estate and enterprise teams across Canada.</p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href={SITE.booking} className="btn bg-ac px-7 py-4 text-white">Book a consultation</a>
              <Link href="/case-studies" className="btn border border-[#3a4a68] px-7 py-[15px]">View case studies</Link>
            </div>
            <dl className="mt-12 grid max-w-[640px] grid-cols-3 gap-x-8 gap-y-5 border-t border-[#22304f] pt-7">
              <div><dt className="text-[34px] font-semibold leading-none tracking-tight">20+</dt><dd className="mt-1.5 text-sm text-[#8e9dbb]">years in the Canadian mortgage industry</dd></div>
              <div><dt className="text-[34px] font-semibold leading-none tracking-tight">{cases.length}</dt><dd className="mt-1.5 text-sm text-[#8e9dbb]">platforms and tools in production</dd></div>
              <div><dt className="text-[34px] font-semibold leading-none tracking-tight">6</dt><dd className="mt-1.5 text-sm text-[#8e9dbb]">solution areas, one team</dd></div>
            </dl>
          </div>
          <div className="min-w-0"><HeroStage /></div>
        </section>
      </Hero>

      <div className="border-b border-line bg-soft">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-4 py-7">
          <span className="eyebrow !text-[12.5px] text-faint">Delivered for</span>
          {["Canada Guaranty Mortgage Insurance", "Lotus Loans and Mortgages", "MortgEDGE", "Ratesheet.ca", "PlanGenius.ca", "Roofup.ca"].map((n) => <span key={n} className="text-[17.5px] font-semibold tracking-tight text-[#2b3547]">{n}</span>)}
        </div>
      </div>

      <section id="services" className="bg-white">
        <div className="wrap py-[104px]">
          <div className="mb-[52px] flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[720px]"><p className="eyebrow mb-3.5 text-ac">Solutions</p><h2 className="h2">Everything from the first agent to the full platform.</h2></div>
            <Link href="/services" className="text-[15px] font-semibold text-ac hover:underline">View all solutions →</Link>
          </div>
          <ul className="flex flex-wrap gap-[22px]">
            {services.map((s) => (
              <li key={s.slug} className="min-w-0 flex-[1_1_360px]">
                <Link href={`/services/${s.slug}`} className="cd flex h-full flex-col gap-[18px] rounded-lg border border-line bg-white p-8">
                  <div className="flex size-[52px] items-center justify-center rounded-lg bg-[#eef3ff]"><ServiceIcon k={s.icon} /></div>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">{s.title}</h3>
                  <p className="text-base text-muted">{s.short}</p>
                  <span className="mt-auto text-[15px] font-semibold text-ac">Learn more <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="approach" className="relative overflow-hidden bg-navy text-white">
        <div className="dr absolute -bottom-[40%] -left-[10%] size-[760px] rounded-full" style={{ background: "radial-gradient(circle, var(--glow), transparent 62%)" }} />
        <div className="wrap relative flex flex-wrap items-center gap-16 py-[104px]">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-3.5 text-[#8fb0ff]">Our approach</p>
            <h2 className="h2 mb-10">AI you can trust inside a real business.</h2>
            {approach.map(([t, d], i) => (
              <div key={t} className={`flex flex-wrap gap-x-6 gap-y-2 border-t border-[#26365a] py-[22px] ${i === approach.length - 1 ? "border-b" : ""}`}>
                <span className="w-10 flex-none font-mono text-sm text-ac">0{i + 1}</span>
                <h3 className="min-w-[180px] flex-1 text-xl font-semibold">{t}</h3>
                <p className="min-w-[260px] flex-[2_1_260px] text-base text-[#aebbd2]">{d}</p>
              </div>
            ))}
          </div>
          <div className="min-w-0 flex-[1_1_400px]"><Orbit /><p className="mt-8 text-center text-[17px]"><Link href="/approach" className="font-semibold text-[#8fb0ff] hover:underline">Read our frameworks: the approval line, calculator tests and agent security checklist →</Link></p></div>
        </div>
      </section>

      <section id="work" className="bg-soft">
        <div className="wrap py-[104px]">
          <div className="mb-[52px] flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[720px]"><p className="eyebrow mb-3.5 text-ac">Case studies</p><h2 className="h2">Software in production.</h2></div>
            <Link href="/case-studies" className="text-[15px] font-semibold text-ac hover:underline">View all {cases.length} case studies →</Link>
          </div>
          <ul className="flex flex-wrap gap-[22px]">
            {cases.map((c) => (
              <li key={c.slug} className="min-w-0 flex-[1_1_260px]">
                <Link href={`/case-studies/${c.slug}`} className="cd flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
                  <div className="flex h-[170px] items-center justify-center" style={{ background: "radial-gradient(circle at 70% 15%, var(--glow), #0a1224 65%)" }}><Art k={c.art} size={110} /></div>
                  <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-[22px]">
                    <p className="eyebrow !text-[11.5px] text-faint">{c.category}</p>
                    <h3 className="text-[21px] font-semibold leading-tight">{c.client.replace(" Mortgage Insurance Company", "").replace(" and Mortgages Corp.", "")}</h3>
                    <span className="mt-auto pt-2.5 text-[15px] font-semibold text-ac">Read the case study <span className="ar">→</span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="bg-white">
        <div className="wrap flex flex-wrap items-center gap-16 py-[104px]">
          <div className="min-w-0 flex-[1_1_380px]">
            <div className="text-[clamp(150px,20vw,260px)] font-bold leading-[.85] tracking-[-0.06em]" aria-hidden="true">20<span className="text-ac">+</span></div>
            <p className="mt-3.5 max-w-sm text-2xl font-semibold leading-tight">years building software for regulated industries.</p>
          </div>
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-3.5 text-ac">Company</p>
            <h2 className="h2 mb-7">Engineers who understand compliance, risk and scale.</h2>
            {[["Built for compliance", "Our founder holds RECO and FSRA licences, so regulation is part of the design."], ["We run what we build", "Ratesheet.ca, PlanGenius.ca, TopInternet.ca and Topicks.ca are built and operated in house."], ["One accountable team", "Strategy, AI, engineering, design and security together, with no hand-offs."]].map(([t, d], i) => (
              <div key={t} className={`flex flex-wrap gap-x-7 gap-y-2 border-t border-line py-5 ${i === 2 ? "border-b" : ""}`}><h3 className="w-[210px] flex-none text-lg font-semibold">{t}</h3><p className="min-w-[240px] flex-1 text-base text-muted">{d}</p></div>
            ))}
            <Link href="/about" className="mt-6 inline-block text-[15px] font-semibold text-ac hover:underline">About iToolPro →</Link>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-line bg-soft">
        <div className="wrap flex flex-wrap gap-16 py-[104px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Common questions.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={HOME_FAQ} /></div>
        </div>
      </section>

      <section id="blog" className="border-t border-line bg-white">
        <div className="wrap py-[104px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow mb-3.5 text-ac">Insights</p><h2 className="h2">Latest thinking.</h2></div>
            <Link href="/blog" className="text-[15px] font-semibold text-ac hover:underline">All articles →</Link>
          </div>
          <ul className="flex flex-wrap gap-[22px]">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug} className="min-w-0 flex-[1_1_340px]">
                <Link href={`/blog/${p.slug}`} className="cd flex h-full min-h-[210px] flex-col gap-3.5 rounded-lg border border-line bg-white p-7">
                  <time dateTime={p.publishedAt} className="font-mono text-[12.5px] text-faint">{new Date(p.publishedAt + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}</time>
                  <h3 className="text-[22px] font-semibold leading-snug tracking-tight">{p.title}</h3>
                  <span className="mt-auto text-[15px] font-semibold text-ac">Read article <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(HOME_FAQ))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE.url}/#webpage`, url: SITE.url, name: "iToolPro | AI agents, custom AI applications and enterprise software", isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#organization` }, inLanguage: "en-CA" })} />
    </>
  );
}
