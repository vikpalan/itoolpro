import Link from "next/link";
import { services, caseStudies } from "@/content/data";
import { SITE } from "@/lib/site";
import { Chevron, Logo, ServiceIcon } from "./Icons";
import MegaItem from "./MegaItem";
import MobileNav from "./MobileNav";
import { industries, webPages } from "@/content/extra";

const links = [
  { href: "/tools", label: "Tools" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "Company" },
];
const indShort: Record<string, string> = {
  "mortgage-software-development": "Calculators, AI agents and lead sites for brokers, lenders and insurers",
  "real-estate-technology": "Portals, listing search and lead capture for agents and operators",
  "financial-services-ai": "Comparison platforms and secure software for finance",
};
const mono = "eyebrow !text-[12px] text-faint";

export default function Header() {
  const featured = caseStudies.slice(0, 3);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <div className="bg-navy text-[13px] text-[#aab4c8]">
        <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-1 py-2">
          <span>{SITE.tagline}</span>
          <span className="flex gap-6"><Link className="hover:underline" href="/blog">Insights</Link><a className="hover:underline" href={SITE.booking}>Schedule a consultation</a></span>
        </div>
      </div>
      <header className="relative z-20 border-b border-line bg-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8">
          <Link href="/" className="flex items-center gap-2.5 py-4" aria-label="iToolPro home">
            <Logo />
            <span className="text-[22px] font-bold tracking-tight">iToolPro</span>
          </Link>

          {/* desktop */}
          <nav className="hidden items-center gap-x-8 lg:flex" aria-label="Main">
            <MegaItem>
              <Link href="/services" className="nl" aria-haspopup="true">Solutions <Chevron /></Link>
              <div className="mm">
                <div className="wrap flex flex-wrap gap-10 pb-8 pt-9">
                  <div className="min-w-0 flex-[2.2_1_560px]">
                    <p className={`${mono} mb-3 ml-3.5`}>Solutions</p>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                      {services.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} className="mt">
                          <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-[#eef3ff]"><ServiceIcon k={s.icon} size={24} /></div>
                          <div>
                            <div className="mh text-base font-semibold leading-snug transition-colors">{s.title}</div>
                            <div className="mt-0.5 text-sm leading-normal text-[#4a5568]">{s.short}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="min-w-0 flex-[1_1_240px] border-l border-line pl-9">
                    <p className={`${mono} mb-1.5`}>Case studies</p>
                    {featured.map((c) => <Link key={c.slug} href={`/case-studies/${c.slug}`} className="ml"><span>{c.client.replace(" Mortgage Insurance Company", "")}</span><span className="text-[#8a94a8]">→</span></Link>)}
                    <Link href="/case-studies" className="ml !border-0 font-semibold text-ac"><span>All case studies</span><span>→</span></Link>
                  </div>
                  <div className="min-w-0 flex-[1_1_280px]">
                    <p className={`${mono} mb-3`}>Featured</p>
                    <Link href={`/case-studies/${featured[1].slug}`} className="block overflow-hidden rounded-lg bg-navy text-white">
                      <div className="p-5">
                        <div className="eyebrow !text-[11.5px] text-[#8fb0ff]">Case study</div>
                        <div className="mt-1.5 text-[17px] font-semibold leading-snug">{featured[1].title}</div>
                        <div className="mt-2.5 text-[14.5px] font-semibold text-[#8fb0ff]">Read the case study →</div>
                      </div>
                    </Link>
                  </div>
                </div>
                <div className="border-t border-[#e6eaf0] bg-soft">
                  <div className="wrap flex flex-wrap items-center justify-between gap-2.5 py-4">
                    <span className="text-[15px] text-muted">Not sure where to start? We'll tell you in 15 minutes whether AI is the right fit.</span>
                    <a href={SITE.booking} className="text-[15px] font-semibold text-ac hover:underline">Book a consultation →</a>
                  </div>
                </div>
              </div>
            </MegaItem>
            <MegaItem>
              <Link href="/industries/mortgage-software-development" className="nl" aria-haspopup="true">Industries <Chevron /></Link>
              <div className="mm">
                <div className="wrap flex flex-wrap gap-10 pb-8 pt-9">
                  <div className="min-w-0 flex-[1_1_300px]">
                    <p className={`${mono} mb-3 ml-3.5`}>Industries</p>
                    {industries.map((i) => (
                      <Link key={i.slug} href={`/industries/${i.slug}`} className="mt">
                        <div>
                          <div className="mh text-base font-semibold leading-snug transition-colors">{i.title.replace(" in Canada", "")}</div>
                          <div className="mt-0.5 text-sm leading-normal text-[#4a5568]">{indShort[i.slug] ?? i.summary}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="min-w-0 flex-[2_1_520px] border-l border-line pl-9">
                    <p className={`${mono} mb-3`}>Website design</p>
                    <div className="grid grid-cols-2 gap-x-6">
                      {webPages.map((w) => (
                        <Link key={w.slug} href={`/${w.slug}`} className="ml"><span><span className="block">{w.title.replace(" in Canada", "")}</span><span className="block text-[13.5px] font-normal text-[#5a6578]">{w.short}</span></span><span className="text-[#8a94a8]">→</span></Link>
                      ))}
                    </div>
                  </div>
                  <div className="min-w-0 flex-[1_1_260px]">
                    <p className={`${mono} mb-3`}>Featured</p>
                    <Link href="/tools" className="block overflow-hidden rounded-lg bg-navy text-white">
                      <div className="p-5">
                        <div className="eyebrow !text-[11.5px] text-[#8fb0ff]">Tools</div>
                        <div className="mt-1.5 text-[17px] font-semibold leading-snug">Tools we build, available to licence</div>
                        <div className="mt-2.5 text-[14.5px] font-semibold text-[#8fb0ff]">Explore licensing →</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </MegaItem>
            {links.map((l) => <Link key={l.href} href={l.href} className="nl">{l.label}</Link>)}
            <a href={SITE.booking} className="btn bg-ink px-5 py-[11px] text-[14.5px] text-white">Contact us</a>
          </nav>

          {/* mobile */}
          <MobileNav>
            <p className={`${mono} mb-1`}>Solutions</p>
            {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="block py-1.5 text-[15px]">{s.title}</Link>)}
            <hr className="my-3 border-line" />
            <p className={`${mono} mb-1`}>Industries</p>
            {industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`} className="block py-1.5 text-[15px]">{i.title.replace(" in Canada", "")}</Link>)}
            <hr className="my-3 border-line" />
            <p className={`${mono} mb-1`}>Website design</p>
            {webPages.map((w) => <Link key={w.slug} href={`/${w.slug}`} className="block py-1.5 text-[15px]">{w.title.replace(" in Canada", "")}</Link>)}
            <hr className="my-3 border-line" />
            {links.map((l) => <Link key={l.href} href={l.href} className="block py-1.5 text-[15px] font-medium">{l.label}</Link>)}
            <a href={SITE.booking} className="btn mt-3 block bg-ink px-4 py-2.5 text-center text-sm text-white">Contact us</a>
          </MobileNav>
        </div>
      </header>
    </>
  );
}
