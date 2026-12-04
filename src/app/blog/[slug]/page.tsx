import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/content";
import { ORG_ID, SITE, jsonLd, abs } from "@/lib/site";
import { extractFaq, faqLd, pageMeta, withToc, wordCount } from "@/lib/seo";
import { Crumbs, Cta } from "@/components/Bits";
import { Logo } from "@/components/Icons";

export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${slug}`, type: "article", publishedTime: p.publishedAt, modifiedTime: p.updatedAt || p.publishedAt });
}
const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });

export default async function PostPage({ params }: P) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const { html, toc } = withToc(p.html);
  const faqs = extractFaq(html);
  const url = abs(`/blog/${slug}`);
  const ld: object[] = [{
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${url}#article`, headline: p.title, description: p.description, url, mainEntityOfPage: url,
    datePublished: p.publishedAt, dateModified: p.updatedAt || p.publishedAt, wordCount: wordCount(p.html), inLanguage: "en-CA",
    author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: `${url}/opengraph-image`, isPartOf: { "@id": `${SITE.url}/#website` },
  }];
  if (faqs.length) ld.push(faqLd(faqs));
  const more = posts.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }]} />
      <header className="border-b border-line bg-white">
        <div className="wrap pb-[52px] pt-16">
          <span className="eyebrow inline-block rounded-full bg-[#eef3ff] px-3.5 py-1.5 !text-[12.5px] text-ac">Insights</span>
          <h1 className="mt-[22px] max-w-[960px] text-[clamp(36px,4.6vw,60px)] font-semibold leading-[1.06] tracking-[-0.04em]">{p.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-[#4a5568]">
            <span className="flex items-center gap-2.5"><span className="flex size-[34px] items-center justify-center rounded-full bg-navy"><Logo size={18} stroke="#fff" /></span><b className="font-semibold text-ink">iToolPro</b></span>
            <span>Published <time dateTime={p.publishedAt}>{fmt(p.publishedAt)}</time></span>
            {p.updatedAt && p.updatedAt !== p.publishedAt && <span>Updated <time dateTime={p.updatedAt}>{fmt(p.updatedAt)}</time></span>}
          </div>
        </div>
      </header>
      <div className="bg-white">
        <div className="wrap flex flex-wrap items-start gap-12 pb-[88px] pt-14">
          {toc.length > 0 && (
            <aside className="toc sticky top-6 hidden w-60 flex-none lg:block" aria-label="In this article">
              <p className="eyebrow mb-3 !text-xs text-faint">In this guide</p>
              {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
            </aside>
          )}
          <article className="min-w-0 max-w-[720px] flex-[1_1_560px]">
            <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
          <aside className="sticky top-6 flex w-[290px] flex-none flex-col gap-[18px] max-lg:w-full">
            <div className="relative overflow-hidden rounded-lg bg-navy p-7 text-white">
              <div className="dr absolute -right-14 -top-14 size-[220px] rounded-full" style={{ background: "radial-gradient(circle, var(--glow), transparent 65%)" }} />
              <div className="relative">
                <p className="eyebrow mb-2.5 !text-xs text-[#8fb0ff]">Free 15-minute call</p>
                <h2 className="text-[22px] font-semibold leading-snug">Want to know if AI recommends your business?</h2>
                <a href={SITE.booking} className="btn mt-5 bg-ac px-[22px] py-[13px] text-[15px] text-white">Book a consultation</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <section className="border-t border-line bg-soft">
        <div className="wrap py-[88px]">
          <p className="eyebrow mb-7 text-ac">Keep reading</p>
          <ul className="flex flex-wrap gap-[22px]">
            {more.map((m) => <li key={m.slug} className="min-w-0 flex-[1_1_320px]"><Link href={`/blog/${m.slug}`} className="cd flex h-full min-h-[170px] flex-col gap-3 rounded-lg border border-line bg-white p-7"><h3 className="text-[21px] font-semibold leading-snug">{m.title}</h3><span className="mt-auto text-[15px] font-semibold text-ac">Read article <span className="ar">→</span></span></Link></li>)}
          </ul>
        </div>
      </section>
      <Cta title="Is AI recommending your business?" text="We'll look at how search engines and AI assistants see you today and what to fix first." />
      {ld.map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />)}
    </>
  );
}
