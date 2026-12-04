import { getServices, getCaseStudies, getPosts } from "@/lib/content";
import { SITE } from "@/lib/site";

export async function GET() {
  const [s, c, b] = await Promise.all([getServices(), getCaseStudies(), getPosts()]);
  const lines = [
    `# ${SITE.name}`, `> ${SITE.description}`, "", "## Services",
    ...s.map((x) => `- [${x.title}](${SITE.url}/services/${x.slug}): ${x.summary}`), "", "## Case studies",
    ...c.map((x) => `- [${x.title}](${SITE.url}/case-studies/${x.slug}): ${x.summary}`),
    ...(b.length ? ["", "## Blog", ...b.map((x) => `- [${x.title}](${SITE.url}/blog/${x.slug}): ${x.description}`)] : []),
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
