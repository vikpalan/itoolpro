import { industries, webPages } from "@/content/extra";
import { getServices, getCaseStudies, getPosts } from "@/lib/content";
import { SITE, abs } from "@/lib/site";

export const revalidate = 3600;
export async function GET() {
  const [s, c, b] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const lines = [
    `# ${SITE.name}`, "", `> ${SITE.description}`, "",
    `${SITE.legalName} has ${SITE.foundedNote}. Its founder holds RECO and FSRA licences. Book a free 15-minute consultation: ${SITE.booking}`, "",
    "## Industries", ...industries.map((x) => `- [${x.title}](${abs(`/industries/${x.slug}`)}): ${x.summary}`), "",
    "## Website design", ...webPages.map((x) => `- [${x.title}](${abs(`/${x.slug}`)}): ${x.summary}`), "",
    "## Tools", `- [Tools you can licence](${abs("/tools")}): Calculators, AI assistants and lead-generation tools available to licence.`, "",
    "## Solutions", ...s.map((x) => `- [${x.title}](${abs(`/services/${x.slug}`)}): ${x.short}`), "",
    "## Case studies", ...c.map((x) => `- [${x.title}](${abs(`/case-studies/${x.slug}`)}): ${x.summary}`), "",
    "## Insights", ...b.map((x) => `- [${x.title}](${abs(`/blog/${x.slug}`)}): ${x.description}`), "",
    "## Optional", `- [Our approach and frameworks](${abs("/approach")}): Beliefs, the approval line, calculator test protocol and agent security checklist`, `- [About](${abs("/about")}): Company background`, `- [Full content for AI assistants](${abs("/llms-full.txt")}): Every solution and case study in one file`, `- [Sitemap](${abs("/sitemap.xml")})`,
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
