"use client";

import { useEffect, type RefObject } from "react";
import { useScroll, type MotionValue } from "motion/react";

type UseScrollOptions = NonNullable<Parameters<typeof useScroll>[0]>;
/** Same format as motion's `useScroll({ offset })`, e.g. ["start end", "end start"]. */
export type ScrollOffset = UseScrollOptions["offset"];

/**
 * Renders nothing: subscribes to scroll for `target` and copies its 0→1 progress into `value`.
 *
 * Why a child component: hooks cannot be conditional, and `useScroll` always attaches a scroll
 * listener (to the window when no target is given). Parallax / ScrollZoom mount this only when
 * they actually need their own progress (no `progress` prop, motion allowed), so a static or
 * externally driven layer creates no scroll work at all, and its children never remount.
 */
export function ScrollTracker({
  target,
  offset,
  value,
}: {
  target: RefObject<HTMLElement | null>;
  offset?: ScrollOffset;
  value: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({ target, offset });

  useEffect(() => {
    value.set(scrollYProgress.get());
    return scrollYProgress.on("change", (v) => value.set(v));
  }, [scrollYProgress, value]);

  return null;
}
