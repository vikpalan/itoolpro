import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { jsonLd, abs } from "@/lib/site";
import { Crumbs, Cta } from "@/components/Bits";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({
  title: "Insights on AI, SEO and mortgage websites",
  description: "Guides from iToolPro on AI search visibility, SEO and AEO, and building mortgage and real estate websites that generate leads.",
  path: "/blog",
  image: "/opengraph-image",
});
const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });

export default async function Blog() {
  const posts = await getPosts();
  const list = { "@context": "https://schema.org", "@type": "CollectionPage", name: "iToolPro Insights", url: abs("/blog"), mainEntity: { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/blog/${p.slug}`), name: p.title })) } };
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }]} />
      <section className="border-b border-line bg-white">
        <div className="wrap pb-11 pt-[72px]">
          <p className="eyebrow mb-3.5 text-ac">Insights</p>
          <h1 className="max-w-[900px] text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.03] tracking-[-0.04em]">Guides on AI visibility, SEO and websites that convert.</h1>
        </div>
      </section>
      <section className="bg-soft">
        <ul className="wrap flex flex-wrap gap-[22px] pb-[104px] pt-14">
          {posts.map((p) => (
            <li key={p.slug} className="min-w-0 flex-[1_1_340px]">
              <Link href={`/blog/${p.slug}`} className="cd flex h-full min-h-[220px] flex-col gap-3.5 rounded-lg border border-line bg-white p-7">
                <time dateTime={p.publishedAt} className="font-mono text-[12.5px] text-faint">{fmt(p.publishedAt)}</time>
                <h2 className="text-[22px] font-semibold leading-snug tracking-tight">{p.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted">{p.description}</p>
                <span className="mt-auto text-[15px] font-semibold text-ac">Read article <span className="ar">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(list)} />
    </>
  );
}
