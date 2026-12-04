import Link from "next/link";
import { Crumbs } from "@/components/Bits";
import { SITE, jsonLd, abs, ORG_ID } from "@/lib/site";

export type LegalBlock = string | string[];
export type LegalSection = { h: string; body: LegalBlock[] };

export default function Legal({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: LegalSection[] }) {
  const ld = { "@context": "https://schema.org", "@type": "WebPage", "@id": `${abs(path)}#webpage`, url: abs(path), name: title, isPartOf: { "@id": `${SITE.url}/#website` }, publisher: { "@id": ORG_ID }, inLanguage: "en-CA", dateModified: updated };
  return (
    <>
      <Crumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
      <section className="bg-white">
        <div className="wrap py-[72px]">
          <p className="eyebrow mb-3.5 text-ac">Legal</p>
          <h1 className="max-w-[860px] text-[clamp(36px,4.4vw,56px)] font-semibold leading-[1.06] tracking-[-0.04em]">{title}</h1>
          <p className="mt-4 text-[15px] text-faint">Last updated: {new Date(updated + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}</p>
          <div className="mt-10 flex flex-wrap gap-16">
            <nav aria-label="On this page" className="min-w-0 flex-[0_1_260px] self-start lg:sticky lg:top-6">
              <ol className="space-y-2.5 text-[15px]">
                {sections.map((s, i) => <li key={s.h}><a className="text-muted hover:text-ac hover:underline" href={`#s${i + 1}`}>{i + 1}. {s.h}</a></li>)}
              </ol>
            </nav>
            <div className="min-w-0 max-w-[760px] flex-[1_1_520px]">
              <p className="text-lg leading-relaxed text-muted">{intro}</p>
              {sections.map((s, i) => (
                <section key={s.h} id={`s${i + 1}`} className="mt-12 scroll-mt-6">
                  <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{i + 1}. {s.h}</h2>
                  {s.body.map((b, j) => Array.isArray(b)
                    ? <ul key={j} className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-muted">{b.map((x) => <li key={x}>{x}</li>)}</ul>
                    : <p key={j} className="mt-4 text-[17px] leading-relaxed text-muted">{b}</p>)}
                </section>
              ))}
              <p className="mt-14 border-t border-line pt-6 text-[15px] text-muted">Questions about this page? <Link href="/contact" className="font-semibold text-ac hover:underline">Contact us</Link> or <a href={SITE.booking} className="font-semibold text-ac hover:underline">book a call</a>.</p>
            </div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </>
  );
}
