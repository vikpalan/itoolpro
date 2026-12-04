import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { Crumbs, Faqs } from "@/components/Bits";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact us",
  description: "Book a free 15-minute consultation with iToolPro to talk through an AI agent, custom application or enterprise software project.",
  path: "/contact",
  image: "/opengraph-image",
});

const FAQ = [
  { q: "What happens on the 15-minute consultation?", a: "We talk through what you want to achieve, the systems you use and any constraints. You leave knowing whether the idea is realistic, what a first version would involve and what the next step is." },
  { q: "Is the consultation free?", a: "Yes. The 15-minute consultation is free and carries no obligation." },
  { q: "What should I prepare before the call?", a: "A short description of the process or website you want to improve, the tools you use today and any deadlines. Nothing formal is needed." },
  { q: "What kinds of projects do you take on?", a: "AI agents and automation, custom AI applications, enterprise software, mobile apps, cybersecurity reviews, and websites with SEO and answer engine optimisation." },
  { q: "Do you work with clients outside Ontario?", a: "Yes. We work with organisations across Canada, and the work is delivered online." },
  { q: "Can I ask about licensing one of your tools?", a: "Yes. Mention it when you book and we will send licensing details for the tool you are interested in." },
];
const TOPICS = [
  ["An AI agent or automation", "Qualifying enquiries, checking documents, updating your CRM or preparing reports."],
  ["A custom application or portal", "A client portal, internal platform, dashboard or AI-powered tool built on your data."],
  ["A website, SEO and AEO", "A new site, a redesign or a migration that keeps your search rankings."],
  ["A security review", "A review of an AI agent, application or website, with a prioritised report."],
  ["A tool licence", "Calculators, assistants and lead tools that you can licence for your own website."],
];
export default function Contact() {
  const ld = [{ "@context": "https://schema.org", "@type": "ContactPage", url: abs("/contact"), name: "Contact iToolPro", about: { "@id": ORG_ID }, inLanguage: "en-CA" }, faqLd(FAQ)];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <section className="bg-white">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">Contact</p>
          <h1 className="max-w-[860px] text-[clamp(40px,5.2vw,68px)] font-semibold leading-[1.04] tracking-[-0.04em]">Tell us what you want to build.</h1>
          <p className="mt-6 max-w-[620px] text-xl text-muted">A 15-minute call is enough to tell you what's possible and what it would take.</p>
          <a href={SITE.booking} className="btn mt-9 bg-ac px-8 py-[18px] text-lg text-white">Book a 15-minute consultation →</a>
        </div>
      </section>
      <section className="border-t border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">What we can help with</p>
          <h2 className="h2 max-w-[760px]">Bring us the problem, not the specification.</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {TOPICS.map(([t, d]) => <li key={t} className="border-t border-line pt-5"><h3 className="text-[21px] font-semibold">{t}</h3><p className="mt-1.5 text-[17px] text-muted">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[88px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Before you book.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={FAQ} /></div>
        </div>
      </section>
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
