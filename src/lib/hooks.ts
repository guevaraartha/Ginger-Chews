"use client";

import { useCallback, useSyncExternalStore } from "react";
import { mobileFactor, reveal } from "@/lib/motion";

/** One MediaQueryList per query for the whole app (getSnapshot runs on every render). */
const mqlCache = new Map<string, MediaQueryList>();

function getMql(query: string): MediaQueryList {
  let mql = mqlCache.get(query);
  if (!mql) {
    mql = window.matchMedia(query);
    mqlCache.set(query, mql);
  }
  return mql;
}

/**
 * Subscribe to a CSS media query. Hydration-safe: the server render and the hydration pass
 * both use `serverValue`, then React re-renders with the real value. No mismatch warnings.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = getMql(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => getMql(query).matches,
    () => serverValue,
  );
}

export const mediaQueries = {
  reducedMotion: "(prefers-reduced-motion: reduce)",
  /** Desktop = lg and up (spec §2.2). */
  desktop: "(min-width: 1024px)",
  coarsePointer: "(pointer: coarse)",
  /** TiltCard / hover effects only for a real mouse. */
  finePointerHover: "(hover: hover) and (pointer: fine)",
} as const;

export type MotionPrefs = {
  /** `prefers-reduced-motion: reduce`. Primitives fall back to fade-only or static. */
  reduced: boolean;
  /** < 1024px or a coarse pointer (spec §6.4). */
  isMobile: boolean;
  /** lg+ with a fine, hovering pointer: tilt and hover-only motion allowed. */
  canHover: boolean;
  /** Multiply parallax distances by this (1 desktop, 0.4 mobile, 0 reduced). */
  parallax: number;
  /** Multiply the distance of a zoom range from 1 by this (1 desktop, 0.5 mobile, 0 reduced). */
  zoom: number;
  /** Reveal rise distance in px (`reveal.y` desktop, `reveal.yMobile` mobile, 0 reduced). */
  revealY: number;
};

/**
 * Motion intensity for the current device + user preference.
 * SSR / first paint assumes desktop + full motion; corrected right after hydration.
 */
export function useMotionPrefs(): MotionPrefs {
  const reduced = useMediaQuery(mediaQueries.reducedMotion);
  const desktop = useMediaQuery(mediaQueries.desktop, true);
  const coarse = useMediaQuery(mediaQueries.coarsePointer);
  const fineHover = useMediaQuery(mediaQueries.finePointerHover, true);

  const isMobile = !desktop || coarse;
  const canHover = desktop && fineHover && !reduced;

  return {
    reduced,
    isMobile,
    canHover,
    parallax: reduced ? 0 : isMobile ? mobileFactor.parallax : 1,
    zoom: reduced ? 0 : isMobile ? mobileFactor.zoom : 1,
    revealY: reduced ? 0 : isMobile ? reveal.yMobile : reveal.y,
  };
}
