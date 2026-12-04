import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServices, getCaseStudies } from "@/lib/content";
import { industries } from "@/content/extra";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { faqLd, pageMeta } from "@/lib/seo";
import { Crumbs, Cta, Faqs, Hero } from "@/components/Bits";

export const revalidate = 3600;
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: i.title, description: i.summary, path: `/industries/${slug}`, image: "/opengraph-image" });
}

export default async function IndustryPage({ params }: P) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) notFound();
  const [services, cases] = await Promise.all([getServices(), getCaseStudies()]);
  const url = abs(`/industries/${slug}`);
  const ld = [
    { "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`, url, name: i.title, description: i.summary, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": ORG_ID }, inLanguage: "en-CA" },
    faqLd(i.faqs),
  ];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: i.title, path: `/industries/${slug}` }]} />
      <Hero>
        <section className="max-w-[860px] pb-[88px] pt-20">
          <p className="eyebrow mb-3.5 text-[#8fb0ff]">Industry · Canada</p>
          <h1 className="text-[clamp(38px,4.6vw,62px)] font-semibold leading-[1.06] tracking-[-0.04em]">{i.h1}</h1>
          <p className="mt-6 max-w-[680px] text-xl leading-relaxed text-[#b7c2d6]">{i.summary}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a href={SITE.booking} className="btn bg-ac px-7 py-4 text-white">Book a consultation</a>
            <Link href="/case-studies" className="btn border border-[#3a4a68] px-7 py-[15px]">See case studies</Link>
          </div>
        </section>
      </Hero>
      <section className="bg-white">
        <div className="wrap py-[96px]">
          <p className="max-w-[820px] border-l-4 border-ac bg-[#eef3ff] px-6 py-5 text-[18px] font-medium leading-relaxed text-[#1b2638]" data-speakable>{i.answer}</p>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {i.sections.map((x) => (
              <article key={x.h}>
                <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{x.h}</h2>
                {x.p.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-muted">{t}</p>)}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-3.5 text-ac">Related solutions</p>
          <ul className="flex flex-wrap gap-[22px]">
            {i.services.map((sl) => services.find((s) => s.slug === sl)).filter(Boolean).map((s) => (
              <li key={s!.slug} className="min-w-0 flex-[1_1_320px]">
                <Link href={`/services/${s!.slug}`} className="cd flex h-full flex-col gap-2 rounded-lg border border-line bg-white p-7">
                  <h3 className="text-[21px] font-semibold leading-tight">{s!.title}</h3>
                  <p className="text-[15.5px] text-muted">{s!.short}</p>
                  <span className="mt-auto pt-2 text-[15px] font-semibold text-ac">Explore <span className="ar">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[15px] text-muted">Work in this area: {i.cases.map((cs, n) => { const c = cases.find((x) => x.slug === cs); return c ? <span key={cs}>{n ? ", " : ""}<Link className="font-semibold text-ac hover:underline" href={`/case-studies/${cs}`}>{c.client.replace(" Mortgage Insurance Company", "").replace(" and Mortgages Corp.", "")}</Link></span> : null; })}.</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[96px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">Common questions.</h2></div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={i.faqs} /></div>
        </div>
      </section>
      <Cta />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
