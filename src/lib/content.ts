import { createClient } from "next-sanity";
import { toHTML } from "@portabletext/to-html";
import { services as fallbackServices, caseStudies as fallbackCases, posts as fallbackPosts, type Service, type CaseStudy, type Post } from "@/content/data";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const client = projectId
  ? createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production", apiVersion: "2025-01-01", useCdn: true })
  : null;

type RawService = Omit<Service, "slug" | "body"> & { slug: string; body?: unknown[] };

function blocksToText(body?: unknown[]): string[] {
  return (body ?? []).map((b: any) => (b.children ?? []).map((c: any) => c.text).join("")).filter(Boolean);
}

export async function getServices(): Promise<Service[]> {
  if (!client) return fallbackServices;
  const rows = await client.fetch<RawService[]>(
    `*[_type=="service"]|order(title asc){title,"slug":slug.current,summary,body,deliverables,faqs}`,
  );
  if (!rows.length) return fallbackServices;
  return rows.map((r) => ({ ...r, body: blocksToText(r.body), deliverables: r.deliverables ?? [], faqs: r.faqs ?? [] }));
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  if (!client) return fallbackCases;
  const rows = await client.fetch<CaseStudy[]>(
    `*[_type=="caseStudy"]|order(client asc){client,title,"slug":slug.current,summary,challenge,solution,services}`,
  );
  return rows.length ? rows : fallbackCases;
}

export async function getPosts(): Promise<Post[]> {
  if (!client) return fallbackPosts;
  const rows = await client.fetch<(Omit<Post, "html"> & { body?: any[] })[]>(
    `*[_type=="post"]|order(publishedAt desc){title,"slug":slug.current,description,publishedAt,updatedAt,body}`,
  );
  if (!rows.length) return fallbackPosts;
  return rows.map(({ body, ...r }) => ({ ...r, html: toHTML(body ?? []) }));
}
