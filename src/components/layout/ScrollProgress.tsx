"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { spring } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * 2px ginger page-progress line (spec §3.1). Transform only (scaleX from the left).
 * Reduced motion: follows the scroll position directly, without the spring.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, spring.progress);
  const { reduced } = useMotionPrefs();

  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none h-0.5 origin-left bg-ginger", className)}
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  );
}
