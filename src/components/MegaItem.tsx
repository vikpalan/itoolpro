"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Wraps a mega menu so it closes when a link inside it is used, instead of
// staying open on the new page because the clicked link still has focus.
export default function MegaItem({ children }: { children: React.ReactNode }) {
  const [closed, setClosed] = useState(false);
  const path = usePathname();
  useEffect(() => { setClosed(true); }, [path]);
  return (
    <div
      className="mi"
      data-closed={closed ? "" : undefined}
      onMouseOver={(e) => { if ((e.target as HTMLElement).closest(".nl")) setClosed(false); }}
      onFocusCapture={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setClosed(false); }}
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          setClosed(true);
          (document.activeElement as HTMLElement | null)?.blur?.();
        }
      }}
      onKeyDown={(e) => { if (e.key === "Escape") { setClosed(true); (document.activeElement as HTMLElement | null)?.blur?.(); } }}
    >
      {children}
    </div>
  );
}
