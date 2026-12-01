import Link from "next/link";
import { getServices, getCaseStudies } from "@/lib/content";
import { SITE } from "@/lib/site";

export default async function Home() {
  const [services, cases] = await Promise.all([getServices(), getCaseStudies()]);
  return (
    <>
      <section className="max-w-3xl">
        <h1 className="text-5xl font-semibold leading-tight">AI, websites and software that put your business to work.</h1>
        <p className="mt-6 text-lg text-[var(--muted)]">{SITE.description}</p>
        <a href={SITE.booking} className="mt-8 inline-block rounded-md bg-black px-6 py-3 text-white">Book a 15-minute call</a>
      </section>
      <section className="mt-20">
        <h2 className="text-2xl font-semibold">What we do</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="rounded-lg border border-[var(--line)] p-6">
              <h3 className="text-lg font-semibold"><Link href={`/services/${s.slug}`}>{s.title}</Link></h3>
              <p className="mt-2 text-[var(--muted)]">{s.summary}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-20">
        <h2 className="text-2xl font-semibold">Selected work</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <li key={c.slug} className="rounded-lg border border-[var(--line)] p-6">
              <p className="text-sm text-[var(--muted)]">{c.client}</p>
              <h3 className="mt-1 font-semibold"><Link href={`/case-studies/${c.slug}`}>{c.title}</Link></h3>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
