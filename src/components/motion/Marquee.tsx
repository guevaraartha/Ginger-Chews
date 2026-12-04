"use client";

import { Fragment, useRef, type ReactNode, type RefObject } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type MotionValue,
} from "motion/react";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export type MarqueeProps = {
  /** The items, e.g. `en.marquee.items`. */
  items: readonly string[];
  /** Accessible name of the list, e.g. `en.marquee.ariaLabel`. */
  ariaLabel: string;
  /** Decorative element between items (e.g. a SliceGlyph). Rendered aria-hidden. */
  separator?: ReactNode;
  /** Seconds for one half-track to pass at rest. Default 40 (spec §6.2). */
  duration?: number;
  /** Copies of `items` per half-track so the row is wider than any screen. Default 3. */
  repeat?: number;
  className?: string;
  /** Classes for each item, e.g. "font-display italic text-marquee text-cream". */
  itemClassName?: string;
  /** Sets the `--gap` between items and separators. Default "[--gap:28px] md:[--gap:40px]". */
  gapClassName?: string;
};

/**
 * Infinite leftward ribbon. Speeds up with scroll velocity (1× → 2.5× at 2000 px/s), pauses on
 * hover and while off-screen. Reduced motion: a static, centred, wrapping row (no duplicate track).
 * The first copy is the real `<ul aria-label>`; every duplicate is aria-hidden.
 *
 * @example <Marquee items={en.marquee.items} ariaLabel={en.marquee.ariaLabel}
 *            itemClassName="font-display italic text-marquee text-cream"
 *            separator={<SliceGlyph className="size-5 text-cream/70" />} />
 */
export function Marquee({
  items,
  ariaLabel,
  separator,
  duration = 40,
  repeat = 3,
  className,
  itemClassName,
  gapClassName = "[--gap:28px] md:[--gap:40px]",
}: MarqueeProps) {
  const { reduced } = useMotionPrefs();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "100px 0px" });
  const hovered = useRef(false);

  // Position in % of the full track (two halves). Loops in [-50, 0].
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  const renderItems = (hidden: boolean, keyPrefix: string) =>
    items.map((item, i) => (
      <Fragment key={`${keyPrefix}-${i}`}>
        <li className={cn("shrink-0 whitespace-nowrap", itemClassName)} aria-hidden={hidden || undefined}>
          {item}
        </li>
        {separator ? (
          <li aria-hidden className="flex shrink-0 items-center">
            {separator}
          </li>
        ) : null}
      </Fragment>
    ));

  if (reduced) {
    return (
      <div ref={rootRef} className={cn("w-full", gapClassName, className)}>
        <ul
          aria-label={ariaLabel}
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-(--gap) gap-y-2 px-5 py-2"
        >
          {items.map((item, i) => (
            <li key={i} className={cn("whitespace-nowrap", itemClassName)}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const half = (first: boolean) => (
    // Each half ends with padding = gap, so translating by exactly -50% loops seamlessly.
    <div className="flex shrink-0 items-center gap-(--gap) pr-(--gap)" aria-hidden={!first || undefined}>
      <ul aria-label={first ? ariaLabel : undefined} className="flex shrink-0 items-center gap-(--gap)">
        {renderItems(!first, first ? "a" : "b")}
      </ul>
      {Array.from({ length: Math.max(0, repeat - 1) }, (_, r) => (
        <ul key={r} aria-hidden className="flex shrink-0 items-center gap-(--gap)">
          {renderItems(true, `${first ? "a" : "b"}${r}`)}
        </ul>
      ))}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={cn("w-full overflow-hidden", gapClassName, className)}
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
    >
      {/* The rAF loop and the scroll-velocity listener exist only while the ribbon is near the viewport. */}
      {inView ? <MarqueeTicker baseX={baseX} duration={duration} hovered={hovered} /> : null}
      <motion.div className="flex w-max" style={{ x, willChange: "transform" }}>
        {half(true)}
        {half(false)}
      </motion.div>
    </div>
  );
}

/**
 * Renders nothing: advances `baseX` every frame, faster while the page scrolls fast.
 * Mounted only while the marquee is in view (and never with reduced motion), so motion's frame
 * loop and the window scroll listener stop completely when the ribbon is off-screen.
 */
function MarqueeTicker({
  baseX,
  duration,
  hovered,
}: {
  baseX: MotionValue<number>;
  duration: number;
  hovered: RefObject<boolean>;
}) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const speed = useTransform(smoothVelocity, [-2000, 0, 2000], [2.5, 1, 2.5], { clamp: true });

  useAnimationFrame((_, delta) => {
    if (hovered.current) return;
    // 50% of the track per `duration` seconds at rest, always leftward.
    const step = (50 / duration) * (delta / 1000) * speed.get();
    baseX.set(baseX.get() - step);
  });

  return null;
}
