"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

/**
 * Hero stage around the client photo (spec §8). Text and photo are server-rendered and passed in;
 * this client leaf only adds the scroll transforms.
 *
 * - lg+: the photo fills the hero (object-cover, right center); the text sits over the empty sage
 *   area on the left.
 * - < lg: text on sage first, the photo below it, cropped toward the product side.
 *   One <Image> serves both layouts (no double download): only its container changes.
 *
 * Scroll (`["start start", "end start"]`): the photo zooms out 1.06 → 1 and drifts down a little
 * (camera pulling back, lg only for the drift); the text rises and fades (lg only).
 * The photo is the LCP: it is never faded, only scaled/translated. Reduced motion: static.
 */
export function HeroScene({ text, photo }: { text: ReactNode; photo: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefs = useMotionPrefs();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const desktopMotion = !prefs.reduced && !prefs.isMobile;

  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  // 1.06 → 1 on desktop, halved on mobile (prefs.zoom), 1 → 1 with reduced motion.
  const photoScale = useTransform(scrollYProgress, [0, 1], [1 + 0.06 * prefs.zoom, 1]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, desktopMotion ? 80 : 0]);

  return (
    <div
      ref={ref}
      className={cn(
        // Sage = the photo's backdrop, so text area and photo edges blend into one surface.
        "relative flex flex-col overflow-hidden bg-sage",
        "lg:min-h-[clamp(680px,calc(100svh-88px),900px)] lg:justify-center",
      )}
    >
      <Container className="relative z-10 pt-20 pb-8 md:pt-[104px] md:pb-12 lg:pt-(--nav-h) lg:pb-0">
        <motion.div
          className="max-w-[34rem]"
          style={desktopMotion ? { y: textY, opacity: textOpacity } : { y: 0, opacity: 1 }}
        >
          {text}
        </motion.div>
      </Container>

      <div className="relative h-[260px] w-full overflow-hidden md:h-[420px] lg:absolute lg:inset-0 lg:h-auto">
        <motion.div
          className="absolute inset-0"
          style={
            prefs.reduced
              ? { scale: 1, y: 0 }
              : { scale: photoScale, y: photoY, willChange: "transform" }
          }
        >
          {photo}
        </motion.div>
      </div>
    </div>
  );
}
