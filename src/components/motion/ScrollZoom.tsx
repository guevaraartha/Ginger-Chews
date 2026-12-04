"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useMotionPrefs } from "@/lib/hooks";
import { ScrollTracker, type ScrollOffset } from "@/components/motion/ScrollTracker";

export type ScrollZoomProps = {
  children?: ReactNode;
  className?: string;
  /** Scale at the start and end of the scroll range. Default [1.15, 1] (About Ken Burns). */
  scale?: [number, number];
  /** Scroll offsets. Default ["start end", "end start"]. */
  offset?: ScrollOffset;
  target?: RefObject<HTMLElement | null>;
  progress?: MotionValue<number>;
  range?: [number, number];
  /** CSS transform-origin. Default "50% 50%". */
  origin?: string;
};

/**
 * Scale mapped to scroll (zoom in / out). Keep within 1.0–1.15 (progres.md).
 * Mobile: the distance of each end from 1 is halved (1.15 → 1.075). Reduced motion: scale 1.
 * Reduced motion or a `progress` prop: no scroll subscription of its own (see ScrollTracker).
 * Wrap it in an `overflow-hidden` parent when zooming media inside a frame.
 *
 * @example <div className="overflow-hidden rounded-panel"><ScrollZoom scale={[1.15, 1]}>…</ScrollZoom></div>
 * @example <ScrollZoom scale={[0.9, 1]} offset={["start end", "center center"]}><ProductImage view="front" … /></ScrollZoom>
 */
export function ScrollZoom({
  children,
  className,
  scale = [1.15, 1],
  offset = ["start end", "end start"],
  target,
  progress,
  range = [0, 1],
  origin = "50% 50%",
}: ScrollZoomProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefs = useMotionPrefs();
  const own = useMotionValue(0);
  const p = progress ?? own;
  const track = !prefs.reduced && !progress;
  const z = prefs.zoom;

  const scaleMv = useTransform(p, range, [1 + (scale[0] - 1) * z, 1 + (scale[1] - 1) * z]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        prefs.reduced
          ? { scale: 1, transformOrigin: origin }
          : { scale: scaleMv, transformOrigin: origin, willChange: "transform" }
      }
    >
      {track ? <ScrollTracker target={target ?? ref} offset={offset} value={own} /> : null}
      {children}
    </motion.div>
  );
}
