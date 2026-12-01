import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "AI development, automation, website design, mobile apps, software and cybersecurity from iToolPro.", alternates: { canonical: "/services" } };

export default async function Services() {
  const services = await getServices();
  return (
    <>
      <h1 className="text-4xl font-semibold">Services</h1>
      <ul className="mt-10 space-y-8">
        {services.map((s) => (
          <li key={s.slug}>
            <h2 className="text-xl font-semibold"><Link href={`/services/${s.slug}`}>{s.title}</Link></h2>
            <p className="mt-1 text-[var(--muted)]">{s.summary}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
