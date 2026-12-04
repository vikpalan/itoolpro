"use client";
import { usePathname } from "next/navigation";

// Remounting on route change closes the menu after a link is tapped.
export default function MobileNav({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <details key={path} className="group relative lg:hidden">
      <summary className="cursor-pointer list-none rounded border border-line px-4 py-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">Menu</summary>
      <div className="absolute right-0 top-full z-40 mt-2 max-h-[80vh] w-72 overflow-y-auto rounded-lg border border-line bg-white p-4 shadow-xl">{children}</div>
    </details>
  );
}
