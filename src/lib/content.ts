import { createClient } from "next-sanity";
import { toHTML } from "@portabletext/to-html";
import { services as fbServices, caseStudies as fbCases, posts as fbPosts, type Service, type CaseStudy, type Post } from "@/content/data";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const client = projectId
  ? createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production", apiVersion: "2025-01-01", useCdn: true })
  : null;

const defined = <T extends object>(o: T): Partial<T> => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && !(Array.isArray(v) && v.length === 0))) as Partial<T>;
const blocksToText = (body?: any[]) => (body ?? []).map((b) => (b.children ?? []).map((c: any) => c.text).join("")).filter(Boolean);

/** Sanity edits override the built-in content field by field; anything Sanity leaves empty falls back to the built-in text. */
export async function getServices(): Promise<Service[]> {
  if (!client) return fbServices;
  const rows = await client.fetch<any[]>(`*[_type=="service"]{title,"slug":slug.current,summary,body,deliverables,faqs}`);
  if (!rows.length) return fbServices;
  return fbServices.map((base) => {
    const r = rows.find((x) => x.slug === base.slug);
    if (!r) return base;
    return { ...base, ...defined({ title: r.title, summary: r.summary, intro: blocksToText(r.body), deliverables: r.deliverables, faqs: r.faqs }) } as Service;
  });
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  if (!client) return fbCases;
  const rows = await client.fetch<any[]>(`*[_type=="caseStudy"]{client,title,"slug":slug.current,summary,challenge,solution,services}`);
  if (!rows.length) return fbCases;
  return fbCases.map((base) => {
    const r = rows.find((x) => x.slug === base.slug);
    return r ? ({ ...base, ...defined({ client: r.client, title: r.title, summary: r.summary, challenge: r.challenge, solution: r.solution, services: r.services }) } as CaseStudy) : base;
  });
}

export async function getPosts(): Promise<Post[]> {
  if (!client) return fbPosts;
  const rows = await client.fetch<(Omit<Post, "html"> & { body?: any[] })[]>(
    `*[_type=="post"]|order(publishedAt desc){title,"slug":slug.current,description,publishedAt,updatedAt,body}`,
  );
  if (!rows.length) return [...fbPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return rows.map(({ body, ...r }) => ({ ...r, html: toHTML(body ?? []) }));
}
