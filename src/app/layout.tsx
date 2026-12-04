import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import Link from "next/link";
import "./globals.css";
import { SITE, jsonLd } from "@/lib/site";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_CA" },
  alternates: { canonical: "/" },
};

const org = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  address: { "@type": "PostalAddress", streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
  areaServed: "CA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" >
      <body className="antialiased">
        <header className="border-b border-[var(--line)]">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <Link href="/" className="brand text-xl font-semibold">iToolPro</Link>
            <div className="flex gap-6 text-sm">
              <Link href="/services">Services</Link>
              <Link href="/case-studies">Case studies</Link>
              <Link href="/blog">Blog</Link>
              <a href={SITE.booking} className="font-medium underline underline-offset-4">Book 15 min</a>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-14">{children}</main>
        <footer className="border-t border-[var(--line)] py-8 text-sm text-[var(--muted)]">
          <div className="mx-auto max-w-6xl px-6">
            iToolPro Inc. · {SITE.address.street}, {SITE.address.city}, {SITE.address.region}
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(org)} />
      </body>
    </html>
  );
}
