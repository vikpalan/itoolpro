import Link from "next/link";
import { SITE, jsonLd } from "@/lib/site";
import { breadcrumbLd } from "@/lib/seo";

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-line bg-soft">
        <ol className="wrap flex flex-wrap gap-x-2.5 gap-y-1 py-3.5 text-sm">
          {items.map((it, i) => (
            <li key={it.path} className="flex gap-2.5">
              {i < items.length - 1 ? <><Link className="text-[#4a5568] hover:underline" href={it.path}>{it.name}</Link><span className="text-[#9aa5b8]">/</span></> : <span aria-current="page" className="font-medium">{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(items))} />
    </>
  );
}

export function Cta({ title = "Have a process an AI agent could run?", text = "A 15-minute call is enough to tell you what's possible and what it would take." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-ac text-white">
      <svg className="sp absolute -right-28 -top-28 opacity-15" width="460" height="460" viewBox="0 0 190 190" aria-hidden="true"><g transform="translate(95 95)" fill="none" stroke="#fff" strokeWidth="2"><ellipse rx="14" ry="82"/><ellipse rx="14" ry="82" transform="rotate(45)"/><ellipse rx="14" ry="82" transform="rotate(90)"/><ellipse rx="14" ry="82" transform="rotate(135)"/></g></svg>
      <div className="wrap relative flex flex-wrap items-center justify-between gap-8 py-20">
        <div className="min-w-0 flex-[1_1_560px]">
          <h2 className="text-[clamp(34px,4.6vw,60px)] font-semibold leading-[1.04] tracking-[-0.035em]">{title}</h2>
          <p className="mt-4 max-w-xl text-[19px] opacity-90">{text}</p>
        </div>
        <a href={SITE.booking} className="btn bg-white px-8 py-[18px] text-[17px] text-ink">Book a consultation →</a>
      </div>
    </section>
  );
}

export function Faqs({ faqs, open = true }: { faqs: { q: string; a: string }[]; open?: boolean }) {
  return <div>{faqs.map((f, i) => <details key={f.q} className="fq" open={open && i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>;
}

export const Hero = ({ children }: { children: React.ReactNode }) => (
  <div className="relative overflow-hidden bg-navy text-white">
    <div className="dr absolute -right-[8%] -top-[40%] size-[760px] rounded-full" style={{ background: "radial-gradient(circle, var(--glow), transparent 62%)" }} />
    <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgb(255 255 255/.05) 1px,transparent 1px),linear-gradient(90deg,rgb(255 255 255/.05) 1px,transparent 1px)", backgroundSize: "64px 64px", maskImage: "linear-gradient(90deg,transparent 0%,#000 70%)", WebkitMaskImage: "linear-gradient(90deg,transparent 0%,#000 70%)" }} />
    <div className="wrap relative">{children}</div>
  </div>
);
