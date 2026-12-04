"use client";

import { useEffect, useState } from "react";

/**
 * The page is prerendered once, so a build-time year would go stale on 1 January.
 * Renders the build year (SSR), then the visitor's current year after hydration.
 */
export function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
