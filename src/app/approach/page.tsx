import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, faqLd } from "@/lib/seo";
import { ORG_ID, jsonLd, abs } from "@/lib/site";
import { Crumbs, Cta, Faqs } from "@/components/Bits";

export const metadata: Metadata = pageMeta({
  title: "Our approach: how iToolPro builds AI and software for regulated businesses",
  description: "The principles, frameworks and test methods iToolPro uses to build AI agents, calculators and enterprise software for mortgage, real estate and financial services teams.",
  path: "/approach",
  image: "/opengraph-image",
});

const BELIEFS: [string, string][] = [
  ["A demo is not a deployment.", "Anyone can make an AI agent look impressive for five minutes. The work is in what happens on the thousandth input, the hostile input and the day the model changes. We design for that day."],
  ["Speed to lead is a feature, not a metric.", "A mortgage or property enquiry is usually sent to several firms at once. We treat a fast, accurate first response as part of the product and build the routing, acknowledgement and booking around it."],
  ["Accuracy is a brand asset.", "A calculator that is off by fifteen dollars a month will eventually be noticed by someone with a spreadsheet. We verify against worked examples and show our assumptions."],
  ["People approve what matters.", "AI prepares, checks and drafts. A named, accountable person approves advice, commitments and money. We call the boundary the approval line, and we draw it before we build."],
  ["Depth beats volume.", "Search engines and AI assistants reward pages that answer a question completely and honestly. We would rather publish one page that deserves to be quoted than ten that repeat each other."],
  ["Claims must be provable.", "We do not publish numbers we cannot stand behind, and we do not promise rankings, leads or results we do not control."],
];
const FRAMEWORKS: [string, string, string, string][] = [
  ["The Approval Line", "Four zones that decide what an AI agent may do alone, what a person reviews and what a person must approve.", "/blog/the-approval-line-a-framework-for-ai-agents", "Read the framework"],
  ["The Calculator Test Protocol", "Fixed reference cases, compounding checks, frequency checks and boundary inputs that every mortgage calculator must pass to the cent.", "/blog/canadian-mortgage-calculator-maths-test-cases", "See the maths and test cases"],
  ["The Agent Security Checklist", "Ten questions about access, approval, logging, data and failure that reveal whether an AI agent has been built carefully.", "/blog/ai-agent-security-checklist-ten-questions", "Get the checklist"],
  ["The Answer-First Page Standard", "Every page opens with a direct answer, then depth, then FAQs, with structured data stating exactly what the page is.", "/blog/what-is-answer-engine-optimization-aeo", "Read about AEO"],
];
const FACTS: [string, string][] = [
  ["Licensed in the industry we serve", "Our founder holds Ontario RECO and FSRA licences. We know the difference between information and advice from the inside."],
  ["Twenty years in Canadian mortgage", "iToolPro has built websites and tools for Canadian mortgage professionals for two decades."],
  ["We run our own platforms", "We operate rate and telecom comparison platforms ourselves, so we carry the same duties as our clients: current data, speed, findability and privacy."],
  ["Shipped in production", "Calculators for a national mortgage insurer, a calculator-led mortgage platform, a real estate portal and more. See the case studies for what each contains."],
];
const FAQ = [
  { q: "What makes iToolPro different from a general web or AI agency?", a: "We combine licensed mortgage and real estate experience, two decades of building for that industry, and our own operating platforms with AI, engineering and security under one roof. That shapes how we handle disclosures, calculators, client data and approvals." },
  { q: "How does iToolPro decide what an AI agent may do on its own?", a: "We use a four-zone framework called the approval line. Agents read, organise and draft alone, may take routine low-stakes actions with logging, and never advise, commit or spend without a named person approving." },
  { q: "How does iToolPro test mortgage calculators?", a: "Against fixed worked examples, with the correct compounding convention, every payment frequency and boundary inputs, matching to the cent. The reference cases are published in our article on Canadian mortgage calculator maths." },
  { q: "Does iToolPro promise search rankings?", a: "No. No one can honestly guarantee a ranking. We build the structure, depth, speed and trust signals that give a site its best chance and report on results in Search Console." },
  { q: "Who is responsible for compliance, iToolPro or the client?", a: "The client remains responsible for its own compliance. We build systems that make consistent compliance easier, such as disclosures, approval steps and audit logs." },
];

export default function Approach() {
  const ld = [{ "@context": "https://schema.org", "@type": "AboutPage", url: abs("/approach"), name: "How iToolPro builds", about: { "@id": ORG_ID }, inLanguage: "en-CA" }, faqLd(FAQ)];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Our approach", path: "/approach" }]} />
      <section className="border-b border-line bg-white">
        <div className="wrap pb-14 pt-[72px]">
          <p className="eyebrow mb-3.5 text-ac">Our approach</p>
          <h1 className="max-w-[920px] text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.03] tracking-[-0.04em]">We build for the day something goes wrong.</h1>
          <p className="mt-6 max-w-[720px] text-xl text-muted">Most software looks good on launch day. iToolPro builds AI agents, calculators and platforms for mortgage, real estate and financial services teams, where accuracy, speed and trust are tested every day. These are the beliefs, frameworks and tests behind our work.</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">What we believe</p>
          <h2 className="h2 max-w-[760px]">Six positions we will defend.</h2>
          <ol className="mt-10">
            {BELIEFS.map(([t, d], i) => (
              <li key={t} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line py-7 last:border-b">
                <span className="w-[56px] flex-none text-[34px] font-semibold text-ac">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="w-[360px] max-w-full flex-none text-[24px] font-semibold leading-tight tracking-tight">{t}</h3>
                <p className="min-w-[280px] max-w-[620px] flex-1 text-[18px] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-line bg-soft">
        <div className="wrap py-[96px]">
          <p className="eyebrow mb-3.5 text-ac">Our frameworks</p>
          <h2 className="h2 max-w-[760px]">Methods we use on every project, published in full.</h2>
          <ul className="mt-10 flex flex-wrap gap-[22px]">
            {FRAMEWORKS.map(([t, d, h, l]) => (
              <li key={t} className="min-w-0 flex-[1_1_440px]"><Link href={h} className="cd flex h-full flex-col gap-2.5 rounded-lg border border-line bg-white p-8"><h3 className="text-[24px] font-semibold leading-tight">{t}</h3><p className="text-[16.5px] text-muted">{d}</p><span className="mt-auto pt-2 text-[15px] font-semibold text-ac">{l} <span className="ar">→</span></span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap py-[96px]">
          <p className="eyebrow mb-3.5 text-ac">Why that is credible</p>
          <h2 className="h2 max-w-[760px]">The experience behind the opinions.</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {FACTS.map(([t, d]) => <div key={t} className="border-t border-line pt-5"><dt className="text-[22px] font-semibold">{t}</dt><dd className="mt-2 text-[17px] text-muted">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="border-t border-line bg-soft">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">How we work.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={FAQ} /></div>
        </div>
      </section>
      <Cta />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
