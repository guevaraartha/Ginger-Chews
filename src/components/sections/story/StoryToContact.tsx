"use client";

import { useEffect, useRef } from "react";
import { clamp, cubicBezier, motion, useScroll, useTransform } from "motion/react";
import { easeInOut } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { GingerSlice } from "@/components/illustrations";

export type StoryToContactProps = {
  /** Closing line, `en.story.preview.headline`. */
  line: string;
};

const lineClass = "max-w-narrow text-balance text-center font-display text-h2 text-charcoal";

/**
 * Story → Contact handover (spec §4.4 + §6.3). A ginger slice zooms open until the viewport is
 * solid ginger, the colour of the Contact band right below, so the sticky releases without a seam.
 * Reduced motion: the closing line on beige + a static beige → ginger wave, no sticky.
 * The closing line stays real text; the circle is decorative (aria-hidden).
 */
export function StoryToContact({ line }: StoryToContactProps) {
  const { reduced } = useMotionPrefs();
  return reduced ? <StaticHandover line={line} /> : <ZoomHandover line={line} />;
}

function StaticHandover({ line }: StoryToContactProps) {
  return (
    <div>
      <Container className="flex justify-center pt-8 pb-20 md:pb-24">
        <p className={lineClass}>{line}</p>
      </Container>
      <Divider variant="wave" from="beige" to="ginger" className="paper-grain" />
    </div>
  );
}

const easeCurve = cubicBezier(...easeInOut);
/** Share of the pinned scroll spent zooming; the rest holds solid ginger before the release. */
const ZOOM_END = 0.85;

function ZoomHandover({ line }: StoryToContactProps) {
  const { isMobile } = useMotionPrefs();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  /** Scale at which the circle covers the farthest viewport corner. Measured, so any screen is covered. */
  const coverRef = useRef(12);

  useEffect(() => {
    const inner = innerRef.current;
    const circle = circleRef.current;
    if (!inner || !circle) return;
    const measure = () => {
      // offset* ignore transforms, so this is the resting geometry even mid-zoom.
      const size = circle.offsetWidth || 1;
      const cx = circle.offsetLeft + size / 2;
      const cy = circle.offsetTop + size / 2;
      const w = inner.clientWidth;
      const h = inner.clientHeight;
      const radius = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy));
      coverRef.current = ((radius * 2) / size) * 1.04;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, (p) => 1 + (coverRef.current - 1) * easeCurve(clamp(0, 1, p / ZOOM_END)));
  const sliceOpacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const lineY = useTransform(scrollYProgress, [0, 0.3], [0, isMobile ? -24 : -40]);

  return (
    // Taller than the viewport: the extra height is the pinned zoom (80svh lg, 40svh lighter version below lg).
    // Deliberately above spec §4.4/§6.4 (140/110svh): those leave only 40/10svh of pinned scroll, too abrupt.
    <div ref={wrapperRef} className="relative h-[140svh] lg:h-[180svh]">
      <div
        ref={innerRef}
        className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-5 md:px-8"
      >
        <motion.p className={`relative z-10 ${lineClass}`} style={{ opacity: lineOpacity, y: lineY }}>
          {line}
        </motion.p>

        <motion.div
          ref={circleRef}
          aria-hidden="true"
          className="relative z-0 mt-12 size-40 shrink-0 md:mt-16 lg:mt-24 lg:size-50"
          style={{ scale, willChange: "transform" }}
        >
          <div className="absolute inset-0 rounded-full bg-ginger" />
          <motion.div className="absolute inset-0" style={{ opacity: sliceOpacity }}>
            <GingerSlice variant="filled" className="size-full text-cream/50" fillClassName="text-ginger" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
