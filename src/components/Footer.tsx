import { industries, webPages } from "@/content/extra";
import Link from "next/link";
import { services } from "@/content/data";
import { SITE } from "@/lib/site";
import { Logo } from "./Icons";

export default function Footer() {
  const h = "eyebrow !text-[12px] mb-3.5 text-white";
  return (
    <footer className="bg-navy text-[#aab4c8]">
      <div className="wrap pb-9 pt-16">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="min-w-0 max-w-sm flex-[1_1_300px]">
            <div className="flex items-center gap-2.5 text-white"><Logo size={28} stroke="#fff" /><span className="text-[22px] font-bold tracking-tight">iToolPro</span></div>
            <p className="mt-4 text-[15px] leading-relaxed">{SITE.tagline}, engineered to run your business.</p>
          </div>
          <div className="flex-[0_1_200px]"><p className={h}>Solutions</p><ul className="flex flex-col gap-2.5 text-[15px]">{services.map((s) => <li key={s.slug}><Link className="hover:underline" href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
          <div className="flex-[0_1_220px]"><p className={h}>Industries</p><ul className="flex flex-col gap-2.5 text-[15px]">{industries.map((i) => <li key={i.slug}><Link className="hover:underline" href={`/industries/${i.slug}`}>{i.title.replace(" in Canada", "")}</Link></li>)}</ul></div>
          <div className="flex-[0_1_230px]"><p className={h}>Website design</p><ul className="flex flex-col gap-2.5 text-[15px]">{webPages.map((i) => <li key={i.slug}><Link className="hover:underline" href={`/${i.slug}`}>{i.title.replace(" in Canada", "")}</Link></li>)}</ul></div>
          <div className="flex-[0_1_160px]"><p className={h}>Company</p><ul className="flex flex-col gap-2.5 text-[15px]"><li><Link className="hover:underline" href="/about">About</Link></li><li><Link className="hover:underline" href="/approach">Our approach</Link></li><li><Link className="hover:underline" href="/tools">Tools</Link></li><li><Link className="hover:underline" href="/case-studies">Case studies</Link></li><li><Link className="hover:underline" href="/blog">Insights</Link></li><li><Link className="hover:underline" href="/contact">Contact</Link></li></ul></div>
          <div className="flex-[0_1_160px]"><p className={h}>For AI assistants</p><ul className="flex flex-col gap-2.5 text-[15px]"><li><Link className="hover:underline" href="/llms.txt">llms.txt</Link></li><li><Link className="hover:underline" href="/sitemap.xml">Sitemap</Link></li><li><Link className="hover:underline" href="/blog/rss.xml">RSS</Link></li></ul></div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-[#1e2c4b] pt-6 text-sm"><span>© {new Date().getFullYear()} {SITE.legalName} All rights reserved.</span><span className="flex gap-6"><Link className="hover:underline" href="/privacy-policy">Privacy policy</Link><Link className="hover:underline" href="/terms-and-conditions">Terms and conditions</Link></span></div>
      </div>
    </footer>
  );
}
