import { getServices, getCaseStudies } from "@/lib/content";
import { SITE } from "@/lib/site";

export async function GET() {
  const [s, c] = await Promise.all([getServices(), getCaseStudies()]);
  const lines = [
    `# ${SITE.name}`, `> ${SITE.description}`, "", "## Services",
    ...s.map((x) => `- [${x.title}](${SITE.url}/services/${x.slug}): ${x.summary}`), "", "## Case studies",
    ...c.map((x) => `- [${x.title}](${SITE.url}/case-studies/${x.slug}): ${x.summary}`),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
