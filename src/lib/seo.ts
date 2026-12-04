import type { Metadata } from "next";
import { SITE, ORG_ID, SITE_ID, abs } from "./site";
import type { Faq } from "@/content/data";

type Meta = { title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string; modifiedTime?: string; image?: string };

/** Per-page metadata: title, description, canonical, Open Graph, Twitter. Image comes from the route's opengraph-image. */
export function pageMeta({ title, description, path, type = "website", publishedTime, modifiedTime, image }: Meta): Metadata {
  const d = description.length > 160 ? description.slice(0, 157).trimEnd() + "..." : description;
  return {
    title,
    description: d,
    alternates: { canonical: path },
    openGraph: { title, description: d, url: abs(path), siteName: SITE.name, type, locale: "en_CA", ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}), ...(type === "article" ? { publishedTime, modifiedTime } : {}) },
    twitter: { card: "summary_large_image", title, description: d, ...(image ? { images: [image] } : {}) },
  };
}

export const orgNode = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  description: SITE.description,
  logo: abs("/icon.svg"),
  sameAs: [SITE.linkedin],
  areaServed: { "@type": "Country", name: "Canada" },
  knowsAbout: ["AI agents", "Custom AI applications", "Enterprise software", "Mobile app development", "Cybersecurity", "SEO", "Answer engine optimization", "Mortgage industry software"],
  makesOffer: undefined as unknown,
};
export const websiteNode = { "@type": "WebSite", "@id": SITE_ID, url: SITE.url, name: SITE.name, publisher: { "@id": ORG_ID }, inLanguage: "en-CA" };

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Pull question/answer pairs out of a post's FAQ section (h2#faq, then h3 + paragraphs until the next h2). */
export function extractFaq(html: string): Faq[] {
  const start = html.search(/<h2[^>]*id="faq"[^>]*>/i);
  if (start < 0) return [];
  const rest = html.slice(start).replace(/^<h2[\s\S]*?<\/h2>/i, "");
  const end = rest.search(/<h2[\s>]/i);
  const section = end < 0 ? rest : rest.slice(0, end);
  const out: Faq[] = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3|$)/gi;
  let m: RegExpExecArray | null;
  const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  while ((m = re.exec(section))) {
    const q = strip(m[1]);
    const a = strip(m[2]);
    if (q && a) out.push({ q, a });
  }
  return out;
}

/** Add ids to h2/h3 that lack one, and return a table of contents built from the h2s. */
export function withToc(html: string) {
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const slug = (t: string) => t.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "section";
  const out = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (full, lvl, attrs, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    let id = (attrs.match(/id="([^"]+)"/) || [])[1];
    if (!id) { id = slug(text); let n = 2; const base = id; while (used.has(id)) id = `${base}-${n++}`; }
    used.add(id);
    if (lvl === "2") toc.push({ id, text });
    return /id="/.test(attrs) ? full : `<h${lvl}${attrs} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: out, toc };
}

export const wordCount = (html: string) => html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
