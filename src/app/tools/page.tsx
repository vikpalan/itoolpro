import type { Metadata } from "next";
import Link from "next/link";
import { SITE, jsonLd, abs } from "@/lib/site";
import { faqLd, pageMeta, breadcrumbLd } from "@/lib/seo";
import { Crumbs, Cta, Faqs, Hero } from "@/components/Bits";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({
  title: "Tools you can licence",
  description: "Calculators, AI assistants and lead-generation tools built by iToolPro, available to licence for your own website, or built to your specification.",
  path: "/tools",
  image: "/opengraph-image",
});

const FAQ = [
  { q: "What does it mean to licence a tool from iToolPro?", a: "You get the right to use a tool that iToolPro has built on your own website or platform under a licence agreement, without paying to build it from scratch. iToolPro keeps ownership of the tool and maintains it." },
  { q: "How much does a tool licence cost?", a: "Fees depend on the tool and how you will use it. Contact us and we will send licensing details for the tool you are interested in." },
  { q: "Can a tool be customised to match our brand and rules?", a: "Yes. We can adapt branding, wording, languages and calculation rules, or build a bespoke tool for you." },
  { q: "Can you build a tool that does not exist yet?", a: "Yes. Custom calculators, AI assistants and lead-generation tools are a core part of what we build." },
];

const KINDS = [
  ["Calculators", "Payment, affordability, premium and other calculators that give honest answers and lead to a conversation."],
  ["AI assistants", "Assistants that answer questions from your own approved content and hand over to a person when needed."],
  ["Lead-generation tools", "Guided tools, quizzes and forms that qualify visitors and route them to the right person."],
  ["Document tools", "Checklists and checks that help clients and teams prepare complete document packages."],
];

export default function Tools() {
  const ld = [
    { "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${abs("/tools")}#page`, url: abs("/tools"), name: "Tools you can licence", description: "Tools built by iToolPro that organisations can licence.", isPartOf: { "@id": `${SITE.url}/#website` } },
    breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]),
    faqLd(FAQ),
  ];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]} />
      <Hero>
        <section className="max-w-[860px] pb-[88px] pt-20">
          <p className="eyebrow mb-3.5 text-[#8fb0ff]">Tools · Licensing</p>
          <h1 className="text-[clamp(38px,4.6vw,62px)] font-semibold leading-[1.06] tracking-[-0.04em]">Tools we build, available to licence.</h1>
          <p className="mt-6 max-w-[680px] text-xl leading-relaxed text-[#b7c2d6]">Put proven calculators, AI assistants and lead-generation tools on your own website, without building them from scratch.</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={SITE.booking} className="btn bg-ac px-7 py-4 text-white">Ask about licensing</a>
            <Link href="/contact" className="btn border border-[#3a4a68] px-7 py-[15px]">Contact us</Link>
          </div>
        </section>
      </Hero>
      <section className="bg-white">
        <div className="wrap py-[96px]">
          <p className="max-w-[820px] border-l-4 border-ac bg-[#eef3ff] px-6 py-5 text-[18px] font-medium leading-relaxed text-[#1b2638]" data-speakable>Licensing a tool means using software that iToolPro has already built on your own website under a licence agreement. You launch faster than a custom build, and iToolPro keeps the tool maintained. Licensing terms and fees are provided for each tool on request.</p>
          <p className="eyebrow mb-3.5 mt-16 text-ac">What we build</p>
          <h2 className="h2 max-w-[720px]">Types of tools.</h2>
          <ul className="mt-10 flex flex-wrap gap-[22px]">
            {KINDS.map(([t, d]) => (
              <li key={t} className="min-w-0 flex-[1_1_300px] rounded-lg border border-line bg-white p-7">
                <h3 className="text-[22px] font-semibold">{t}</h3>
                <p className="mt-2.5 text-base text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-y border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">How licensing works</p>
          <ol className="mt-8 flex flex-wrap gap-[22px]">
            {[["Tell us what you need", "Describe the tool or the problem you want it to solve."], ["Receive licensing details", "We send the terms and fees for the tool."], ["Launch on your site", "We configure the tool, match your brand and put it live."], ["We keep it running", "Updates and support are handled by iToolPro."]].map(([t, d], i) => (
              <li key={t} className="min-w-[240px] flex-1 border-t-[3px] border-ac pt-[22px]">
                <span className="eyebrow !text-[12.5px] text-faint">Step 0{i + 1}</span>
                <h3 className="my-2.5 text-2xl font-semibold">{t}</h3>
                <p className="text-base text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Common questions.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={FAQ} /></div>
        </div>
      </section>
      <Cta title="Looking for a tool for your website?" text="Tell us what you need and we will send licensing details." />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
