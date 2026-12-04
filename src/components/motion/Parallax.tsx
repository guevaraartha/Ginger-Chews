"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useMotionPrefs } from "@/lib/hooks";
import { ScrollTracker, type ScrollOffset } from "@/components/motion/ScrollTracker";

export type { ScrollOffset };

export type ParallaxProps = {
  children?: ReactNode;
  className?: string;
  /** Vertical travel in px across the scroll range, [start, end]. Default [40, -40]. Scaled ×0.4 on mobile. */
  y?: [number, number];
  /** Optional horizontal travel in px, [start, end]. Scaled like `y`. */
  x?: [number, number];
  /** Optional rotation in degrees, [start, end]. Not scaled on mobile; off with reduced motion. */
  rotate?: [number, number];
  /** Scroll offsets. Default ["start end", "end start"] (element enters → leaves). */
  offset?: ScrollOffset;
  /** Track another element instead of this wrapper (e.g. the whole hero section). */
  target?: RefObject<HTMLElement | null>;
  /** Or pass a progress value you already have (0→1), e.g. from a parent's useScroll. */
  progress?: MotionValue<number>;
  /** Input range of the progress that maps to [start, end]. Default [0, 1]. */
  range?: [number, number];
};

/**
 * Scroll-linked translate (spec §6.2). Transform only, no permanent `will-change` (many layers
 * would each get their own compositor layer). Mobile: distances ×0.4.
 * Reduced motion or a `progress` prop: no scroll subscription of its own (see ScrollTracker).
 * Never put FloatIdle and Parallax on the same node; nest them.
 *
 * @example <Parallax y={[60, -60]}><OverlapCard /></Parallax>
 * @example const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
 *          <Parallax progress={scrollYProgress} y={[0, -200]} rotate={[-12, -4]}>…</Parallax>
 */
export function Parallax({
  children,
  className,
  y = [40, -40],
  x,
  rotate,
  offset = ["start end", "end start"],
  target,
  progress,
  range = [0, 1],
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefs = useMotionPrefs();
  const own = useMotionValue(0);
  const p = progress ?? own;
  const f = prefs.parallax;
  const active = !prefs.reduced;
  const track = active && !progress;

  const yMv = useTransform(p, range, [y[0] * f, y[1] * f]);
  const xMv = useTransform(p, range, x ? [x[0] * f, x[1] * f] : [0, 0]);
  const rotateMv = useTransform(p, range, rotate ?? [0, 0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={
        active
          ? {
              y: yMv,
              x: x ? xMv : undefined,
              rotate: rotate ? rotateMv : undefined,
            }
          : // Explicit rest values so a mid-scroll transform never sticks after switching to reduced motion.
            { y: 0, x: 0, rotate: 0 }
      }
    >
      {track ? <ScrollTracker target={target ?? ref} offset={offset} value={own} /> : null}
      {children}
    </motion.div>
  );
}
