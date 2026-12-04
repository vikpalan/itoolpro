import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE, ORG_ID, jsonLd, abs } from "@/lib/site";
import { Crumbs } from "@/components/Bits";

export const metadata: Metadata = pageMeta({
  title: "Contact us",
  description: "Book a free 15-minute consultation with iToolPro to talk through an AI agent, custom application or enterprise software project.",
  path: "/contact",
  image: "/opengraph-image",
});

export default function Contact() {
  const ld = { "@context": "https://schema.org", "@type": "ContactPage", url: abs("/contact"), name: "Contact iToolPro", about: { "@id": ORG_ID }, inLanguage: "en-CA" };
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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
    </>
  );
}
