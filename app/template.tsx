"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Set once the first page has hydrated. */
let hydrated = false;

/**
 * Page transition: every client-side navigation to a new path fades the
 * new page in (`page-enter`, off under reduced motion). The wrapper is keyed
 * by path because the root template alone only remounts when the top-level
 * segment changes (not between /products and /products/[slug]). The first
 * page load is not animated, so it never delays the first paint.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [initialPath] = useState(() => (hydrated ? null : pathname));
  useEffect(() => {
    hydrated = true;
  }, []);
  const animate = pathname !== initialPath;
  return (
    <div key={pathname} className={animate ? "page-enter flex flex-1 flex-col" : "flex flex-1 flex-col"}>
      {children}
    </div>
  );
}
