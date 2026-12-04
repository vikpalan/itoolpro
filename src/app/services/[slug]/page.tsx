import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServices, getCaseStudies } from "@/lib/content";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { Crumbs, Cta, Faqs, Hero } from "@/components/Bits";
import { Check, ServiceIcon } from "@/components/Icons";
import { FlowDiagram } from "@/components/HeroVisuals";
import { serviceExtras } from "@/content/extra";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getServices()).find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.summary, path: `/services/${slug}` });
}

const STEPS = [
  ["Discover", "Map your process and pick the job that pays back fastest."],
  ["Prototype", "See a working demo on your own data before committing to the full build."],
  ["Build", "Production-grade engineering, integrated, tested and security reviewed."],
  ["Run", "Monitor, support and keep improving after launch."],
];

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const [all, cases] = await Promise.all([getServices(), getCaseStudies()]);
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const extra = serviceExtras[slug];
  const allFaqs = [...s.faqs, ...(extra?.faqs ?? [])];
  const related = s.related.map((r) => all.find((x) => x.slug === r)).filter(Boolean) as typeof all;
  const url = abs(`/services/${slug}`);
  const ld: object[] = [
    {
      "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`, name: s.title, description: s.answer, url,
      serviceType: s.title, provider: { "@id": ORG_ID }, areaServed: { "@type": "Country", name: "Canada" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: `${s.title} capabilities`, itemListElement: s.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.t, description: f.d } })) },
    },
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: s.title, description: s.summary, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${url}#service` }, inLanguage: "en-CA" },
  ];
  if (allFaqs.length) ld.push(faqLd(allFaqs));
  const nav = [["o", "Overview"], ["b", "What we build"], ["h", "How it works"], ["u", "Use cases"], ["d", "In depth"], ["f", "FAQ"]];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: s.title, path: `/services/${slug}` }]} />
      <Hero>
        <section className="flex flex-wrap items-center gap-14 pb-[88px] pt-20">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-3.5 text-[#8fb0ff]">Solution · {s.title}</p>
            <h1 className="text-[clamp(40px,5vw,68px)] font-semibold leading-[1.04] tracking-[-0.04em]">{s.h1}</h1>
            <p className="mt-6 max-w-[560px] text-xl leading-relaxed text-[#b7c2d6]">{s.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href={SITE.booking} className="btn bg-ac px-7 py-4 text-white">Book a consultation</a>
              <Link href="/case-studies" className="btn border border-[#3a4a68] px-7 py-[15px]">See case studies</Link>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_460px]"><FlowDiagram /></div>
        </section>
      </Hero>
      <nav aria-label="On this page" className="sb sticky top-0 z-10 border-b border-line bg-white">
        <div className="wrap flex flex-wrap gap-x-[34px]">{nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
      </nav>

      <section id="o" className="scroll-mt-14 bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[104px]">
          <div className="min-w-0 flex-[1.2_1_520px]">
            <p className="eyebrow mb-3.5 text-ac">Overview</p>
            <h2 className="h2">{s.title}, in short.</h2>
            <p className="mt-6 max-w-[640px] border-l-4 border-ac bg-[#eef3ff] px-6 py-5 text-[18px] font-medium leading-relaxed text-[#1b2638]" data-speakable>{s.answer}</p>
            {s.intro.map((t) => <p key={t} className="mt-[18px] max-w-[620px] text-lg text-muted">{t}</p>)}
          </div>
          <div className="min-w-0 flex-[1_1_400px] self-start rounded-lg border border-line bg-soft p-[34px]">
            <p className="eyebrow mb-[18px] !text-xs text-faint">What you get</p>
            {s.deliverables.map((d) => <div key={d} className="flex gap-3.5 border-t border-line py-[13px]"><Check /><span className="text-[17px] font-medium">{d}</span></div>)}
          </div>
        </div>
      </section>

      <section id="b" className="scroll-mt-14 border-t border-line bg-soft">
        <div className="wrap py-[104px]">
          <p className="eyebrow mb-3.5 text-ac">What we build</p>
          <h2 className="h2 max-w-[720px]">{s.title}: capabilities.</h2>
          <ul className="mt-12 flex flex-wrap gap-[22px]">
            {s.features.map((f, i) => (
              <li key={f.t} className="min-w-0 flex-[1_1_340px] rounded-lg border border-line bg-white p-[30px]">
                <span className="eyebrow !text-[12.5px] text-ac">0{i + 1}</span>
                <h3 className="mb-2.5 mt-3.5 text-[22px] font-semibold leading-tight">{f.t}</h3>
                <p className="text-base text-muted">{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="h" className="scroll-mt-14 bg-white">
        <div className="wrap py-[104px]">
          <p className="eyebrow mb-3.5 text-ac">How it works</p>
          <h2 className="h2 max-w-[760px]">From first conversation to running in production.</h2>
          <ol className="mt-[52px] flex flex-wrap gap-[22px]">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="min-w-[240px] flex-1 border-t-[3px] border-ac pt-[22px]">
                <span className="eyebrow !text-[12.5px] text-faint">Step 0{i + 1}</span>
                <h3 className="my-2.5 text-2xl font-semibold">{t}</h3>
                <p className="text-base text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="u" className="scroll-mt-14 border-y border-line bg-soft">
        <div className="wrap py-[104px]">
          <p className="eyebrow mb-3.5 text-ac">Use cases</p>
          <h2 className="h2 max-w-[720px]">Where it earns its keep.</h2>
          <div className="mt-12 flex flex-wrap gap-[22px]">
            {s.useCases.map((u) => (
              <div key={u.t} className="min-w-0 flex-[1_1_340px] rounded-lg border border-line bg-white p-8">
                <h3 className="mb-[18px] text-[22px] font-semibold">{u.t}</h3>
                {u.items.map((x) => <div key={x} className="flex gap-3 border-t border-[#e6eaf0] py-3"><Check /><span className="text-base text-[#2b3547]">{x}</span></div>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {extra && (
        <section id="d" className="scroll-mt-14 bg-white">
          <div className="wrap py-[104px]">
            <p className="eyebrow mb-3.5 text-ac">In depth</p>
            <h2 className="h2 max-w-[760px]">{s.title}: what to know before you start.</h2>
            <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {extra.sections.map((x) => (
                <article key={x.h} className={x === extra.sections[0] ? "md:col-span-2 max-w-[820px]" : ""}>
                  <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{x.h}</h3>
                  {x.p.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-muted">{t}</p>)}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {allFaqs.length > 0 && (
        <section id="f" className="scroll-mt-14 bg-white">
          <div className="wrap flex flex-wrap gap-16 py-[104px]">
            <div className="min-w-0 flex-[1_1_300px]">
              <p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Common questions.</h2>
              <p className="mt-5 max-w-[340px] text-[17px] text-muted">Can't find your answer? <a href={SITE.booking} className="font-semibold text-ac hover:underline">Talk to us</a>.</p>
            </div>
            <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={allFaqs} /></div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-7 text-ac">Related solutions</p>
          <ul className="flex flex-wrap gap-[22px]">
            {related.map((r) => (
              <li key={r.slug} className="min-w-0 flex-[1_1_320px]">
                <Link href={`/services/${r.slug}`} className="cd flex h-full flex-col gap-2.5 rounded-lg border border-line bg-white p-7">
                  <div className="flex items-center gap-3"><ServiceIcon k={r.icon} size={26} /><h3 className="text-[21px] font-semibold leading-tight">{r.title}</h3></div>
                  <p className="text-[15.5px] text-muted">{r.short}</p>
                  <span className="mt-auto pt-2 text-[15px] font-semibold text-ac">Explore <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[15px] text-muted">See this work in practice: {cases.slice(0, 3).map((c, i) => <span key={c.slug}>{i ? ", " : ""}<Link className="font-semibold text-ac hover:underline" href={`/case-studies/${c.slug}`}>{c.client.replace(" Mortgage Insurance Company", "").replace(" and Mortgages Corp.", "")}</Link></span>)}.</p>
        </div>
      </section>

      <Cta />
      {ld.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
