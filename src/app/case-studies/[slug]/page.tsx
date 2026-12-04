import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudies, getServices } from "@/lib/content";
import { ORG_ID, SITE, jsonLd, abs } from "@/lib/site";
import { pageMeta, faqLd } from "@/lib/seo";
import { Crumbs, Cta, Hero, Faqs } from "@/components/Bits";
import { webPages, industries } from "@/content/extra";
import { Art, Check } from "@/components/Icons";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getCaseStudies()).map((c) => ({ slug: c.slug }));
}
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getCaseStudies()).find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: `${c.title} | Case study`, description: `${c.summary} ${c.challenge}`, path: `/case-studies/${slug}`, type: "article", publishedTime: c.publishedAt });
}

export default async function CaseStudyPage({ params }: P) {
  const { slug } = await params;
  const [all, services] = await Promise.all([getCaseStudies(), getServices()]);
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  const more = all.filter((x) => x.slug !== slug).slice(0, 3);
  const url = abs(`/case-studies/${slug}`);
  const faqs = [
    { q: `What did iToolPro build for ${c.client}?`, a: `${c.summary} ${c.solution}` },
    { q: `What problem was the project solving?`, a: c.challenge },
    { q: `What was delivered?`, a: `${c.delivered.join("; ")}.` },
    { q: `Which iToolPro services were used?`, a: `${c.services.join(", ")}.` },
    ...(c.url ? [{ q: `Where can I see the result?`, a: `The live site is ${c.url}` }] : []),
    { q: "Can iToolPro build something similar for my business?", a: "Yes. Book a free 15-minute consultation and we will talk through your goals, the systems you use and what a first version would involve." },
  ];
  const ld = [{
    "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`, headline: c.title, description: c.summary, url, mainEntityOfPage: url,
    datePublished: c.publishedAt, dateModified: c.publishedAt, inLanguage: "en-CA", articleSection: "Case study",
    author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: `${url}/opengraph-image`,
    about: { "@type": "Organization", name: c.client, ...(c.url ? { url: c.url } : {}) },
  }, faqLd(faqs)];
  const cat = c.category.toLowerCase();
  const relatedWeb = webPages.filter((w) => /mortgage/.test(cat) ? /mortgage/.test(w.slug) : /real estate|rental|property/.test(cat) ? /real-estate/.test(w.slug) : /insur/.test(cat) ? /insurance/.test(w.slug) : w.slug === "corporate-websites").slice(0, 2);
  const relatedInd = industries.filter((i) => /mortgage|insur|financ/.test(cat) ? i.slug !== "real-estate-technology" : /real estate|rental|property/.test(cat) ? i.slug === "real-estate-technology" : false).slice(0, 2);
  const block = (label: string, children: React.ReactNode) => (
    <div className="flex flex-wrap gap-x-14 gap-y-5 border-t border-line py-11">
      <div className="w-[220px] flex-none"><p className="eyebrow text-ac">{label}</p></div>
      <div className="min-w-0 max-w-[720px] flex-[1_1_480px]">{children}</div>
    </div>
  );
  const facts: [string, string][] = [["Client", c.client], ["Industry", c.category], ["Services", c.services.join(", ")], ["Delivered", c.delivered[0]]];
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Case studies", path: "/case-studies" }, { name: c.client.replace(" Mortgage Insurance Company", ""), path: `/case-studies/${slug}` }]} />
      <Hero>
        <section className="flex flex-wrap items-center gap-14 pb-[88px] pt-20">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-3.5 text-[#8fb0ff]">Case study · {c.category}</p>
            <h1 className="text-[clamp(38px,4.6vw,62px)] font-semibold leading-[1.05] tracking-[-0.04em]">{c.title}</h1>
            <p className="mt-6 max-w-[560px] text-xl leading-relaxed text-[#b7c2d6]">{c.summary}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">{c.tags.map((t) => <span key={t} className="rounded-full border border-[#3a4a68] px-3.5 py-1.5 text-sm text-[#c9d3e6]">{t}</span>)}</div>
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] items-center justify-center py-6"><div className="scale-[1.6]"><Art k={c.art} size={120} /></div></div>
        </section>
      </Hero>
      <div className="border-b border-line bg-white">
        <dl className="wrap flex flex-wrap gap-x-10 gap-y-7 py-9">
          {facts.map(([k, v]) => <div key={k} className="min-w-[200px] flex-1"><dt className="eyebrow mb-1.5 !text-xs text-faint">{k}</dt><dd className="text-[17px] font-semibold leading-snug">{v}</dd></div>)}
        </dl>
      </div>
      <section className="bg-white">
        <div className="wrap pb-24 pt-10">
          {block("The challenge", <><h2 className="mb-4 text-[30px] font-semibold leading-tight tracking-tight">What the client needed</h2><p className="text-lg text-muted">{c.challenge}</p></>)}
          {block("What we built", <p className="text-lg text-muted">{c.solution}</p>)}
          {block("What we delivered", <div>{c.delivered.map((d) => <div key={d} className="flex gap-3.5 border-t border-[#e6eaf0] py-[13px]"><Check /><span className="text-[17px] font-medium">{d}</span></div>)}</div>)}
          {block("Services used", <div className="flex flex-wrap gap-3">{services.slice(0, 6).filter((s) => c.services.some((x) => s.title.toLowerCase().includes(x.toLowerCase().split(" ")[0]))).map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="cd rounded-lg border border-line px-[22px] py-4 font-semibold">{s.title} →</Link>)}{c.url && <a href={c.url} rel="noopener" className="cd rounded-lg border border-line px-[22px] py-4 font-semibold">Visit {c.client} ↗</a>}</div>)}
        </div>
      </section>
      <section className="border-t border-line bg-white">
        <div className="wrap flex flex-wrap gap-16 py-[88px]">
          <div className="min-w-0 flex-[1_1_300px]"><p className="eyebrow mb-3.5 text-ac">FAQ</p><h2 className="h2">About this project.</h2>
            {(relatedWeb.length > 0 || relatedInd.length > 0) && <div className="mt-8"><p className="eyebrow mb-3 !text-xs text-faint">Related</p><ul className="space-y-2 text-[16px]">{relatedWeb.map((w) => <li key={w.slug}><Link className="text-ac hover:underline" href={`/${w.slug}`}>{w.title}</Link></li>)}{relatedInd.map((i) => <li key={i.slug}><Link className="text-ac hover:underline" href={`/industries/${i.slug}`}>{i.title}</Link></li>)}</ul></div>}
          </div>
          <div className="min-w-0 flex-[2_1_560px]"><Faqs faqs={faqs} /></div>
        </div>
      </section>
      <section className="border-t border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-7 text-ac">More case studies</p>
          <ul className="flex flex-wrap gap-[22px]">
            {more.map((m) => (
              <li key={m.slug} className="min-w-0 flex-[1_1_320px]"><Link href={`/case-studies/${m.slug}`} className="cd flex h-full flex-col gap-2.5 rounded-lg border border-line bg-white p-7"><h3 className="text-[21px] font-semibold leading-tight">{m.client}</h3><p className="text-[15.5px] text-muted">{m.summary}</p><span className="mt-auto pt-2 text-[15px] font-semibold text-ac">Read the case study <span className="ar">→</span></span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
      {ld.map((d, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
