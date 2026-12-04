import Link from "next/link";
import { getServices, getCaseStudies } from "@/lib/content";
import type { Industry } from "@/content/extra";
import { more } from "@/content/more";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { faqLd } from "@/lib/seo";
import { Crumbs, Cta, Faqs, Hero } from "@/components/Bits";

export default async function Landing({ data, path, eyebrow }: { data: Industry; path: string; eyebrow: string }) {
  const [services, cases] = await Promise.all([getServices(), getCaseStudies()]);
  const extra = more[data.slug];
  const allSections = [...data.sections, ...(extra?.sections ?? [])];
  const allFaqs = [...data.faqs, ...(extra?.faqs ?? [])];
  const url = abs(path);
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: data.title, description: data.summary, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": ORG_ID }, inLanguage: "en-CA" },
    faqLd(allFaqs),
  ];
  const svc = data.services.map((sl) => services.find((s) => s.slug === sl)).filter(Boolean) as typeof services;
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: data.title, path }]} />
      <Hero>
        <section className="max-w-[860px] pb-[88px] pt-20">
          <p className="eyebrow mb-3.5 text-[#8fb0ff]">{eyebrow}</p>
          <h1 className="text-[clamp(38px,4.6vw,62px)] font-semibold leading-[1.06] tracking-[-0.04em]">{data.h1}</h1>
          <p className="mt-6 max-w-[680px] text-xl leading-relaxed text-[#b7c2d6]">{data.summary}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={SITE.booking} className="btn bg-ac px-7 py-4 text-white">Book a consultation</a>
            <Link href="/case-studies" className="btn border border-[#3a4a68] px-7 py-[15px]">See case studies</Link>
          </div>
        </section>
      </Hero>
      <section className="bg-white">
        <div className="wrap py-[96px]">
          <p className="max-w-[820px] border-l-4 border-ac bg-[#eef3ff] px-6 py-5 text-[18px] font-medium leading-relaxed text-[#1b2638]" data-speakable>{data.answer}</p>
          <div className="mt-14 flex flex-wrap gap-14">
            <nav aria-label="On this page" className="min-w-0 flex-[0_1_270px] self-start lg:sticky lg:top-6">
              <p className="eyebrow mb-4 !text-xs text-faint">On this page</p>
              <ol className="space-y-2.5 text-[15px]">
                {allSections.map((x, i) => <li key={x.h}><a className="text-muted hover:text-ac hover:underline" href={`#s${i + 1}`}>{x.h}</a></li>)}
                <li><a className="text-muted hover:text-ac hover:underline" href="#faq">Frequently asked questions</a></li>
              </ol>
            </nav>
            <div className="min-w-0 max-w-[780px] flex-[1_1_520px]">
              {allSections.map((x, i) => (
                <article key={x.h} id={`s${i + 1}`} className={`scroll-mt-6 ${i ? "mt-14" : ""}`}>
                  <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">{x.h}</h2>
                  {x.p.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-muted">{t}</p>)}
                  {x.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-muted">{x.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                  {x.after?.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-muted">{t}</p>)}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">Related solutions</p>
          <ul className="flex flex-wrap gap-[22px]">
            {svc.map((s) => (
              <li key={s.slug} className="min-w-0 flex-[1_1_320px]">
                <Link href={`/services/${s.slug}`} className="cd flex h-full flex-col gap-2 rounded-lg border border-line bg-white p-7">
                  <h3 className="text-[21px] font-semibold leading-tight">{s.title}</h3>
                  <p className="text-[15.5px] text-muted">{s.short}</p>
                  <span className="mt-auto pt-2 text-[15px] font-semibold text-ac">Explore <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
          {data.cases.length > 0 && <p className="mt-10 text-[15px] text-muted">Work in this area: {data.cases.map((cs, n) => { const c = cases.find((x) => x.slug === cs); return c ? <span key={cs}>{n ? ", " : ""}<Link className="font-semibold text-ac hover:underline" href={`/case-studies/${cs}`}>{c.client.replace(" Mortgage Insurance Company", "").replace(" and Mortgages Corp.", "")}</Link></span> : null; })}.</p>}
        </div>
      </section>
      <section id="faq" className="scroll-mt-6 bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Common questions.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={allFaqs} /></div>
        </div>
      </section>
      <Cta />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
