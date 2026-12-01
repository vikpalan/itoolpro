import type { Metadata } from "next";
import Studio from "./Studio";

export const metadata: Metadata = { title: "iToolPro Studio", robots: { index: false } };

export function generateStaticParams() {
  return [{ tool: [] as string[] }];
}

export default function StudioPage() {
  return <Studio />;
}
