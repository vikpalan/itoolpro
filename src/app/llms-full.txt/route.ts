import { industries } from "@/content/extra";
import { getServices, getCaseStudies } from "@/lib/content";
import { SITE, abs } from "@/lib/site";

export const revalidate = 3600;
export async function GET() {
  const [s, c] = await Promise.all([getServices(), getCaseStudies()]);
  const out: string[] = [`# ${SITE.name}: full content`, "", `> ${SITE.description}`, ""];
  for (const x of s) {
    out.push(`## ${x.title}`, `URL: ${abs(`/services/${x.slug}`)}`, "", x.answer, "", ...x.intro, "", "What we build:", ...x.features.map((f) => `- ${f.t}: ${f.d}`), "", "Frequently asked questions:", ...x.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
  }
  for (const x of c) {
    out.push(`## Case study: ${x.title}`, `URL: ${abs(`/case-studies/${x.slug}`)}`, `Client: ${x.client}`, `Category: ${x.category}`, "", `Challenge: ${x.challenge}`, `Solution: ${x.solution}`, "Delivered:", ...x.delivered.map((d) => `- ${d}`), "");
  }
  return new Response(out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
