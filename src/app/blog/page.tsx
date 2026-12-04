import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on AI, website design, SEO and software for Canadian mortgage, real estate and business websites.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <h1 className="text-4xl font-semibold">Blog</h1>
      {posts.length === 0 ? (
        <p className="mt-8 text-[var(--muted)]">New articles are on the way.</p>
      ) : (
        <ul className="mt-10 space-y-8">
          {posts.map((p) => (
            <li key={p.slug}>
              <p className="text-sm text-[var(--muted)]">{p.publishedAt}</p>
              <h2 className="text-xl font-semibold"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
              <p className="mt-1 text-[var(--muted)]">{p.description}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
