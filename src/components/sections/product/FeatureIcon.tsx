"use client";

import { motion, type Variants } from "motion/react";
import { easeInOut, viewportOnce } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { FEATURE_ICONS, type FeatureIconId } from "./feature-icons";

export type FeatureIconProps = {
  id: FeatureIconId;
  /** Seconds before the draw starts: the card's stagger delay + 0.2 (spec §6.3 Product). */
  delay?: number;
  className?: string;
};

/**
 * Line icon that draws itself once when it scrolls into view (pathLength 0 → 1, 0.8s, easeInOut).
 * Reduced motion: rendered fully drawn, no animation.
 */
export function FeatureIcon({ id, delay = 0, className }: FeatureIconProps) {
  const { reduced } = useMotionPrefs();
  const paths = FEATURE_ICONS[id];

  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 0.8, ease: easeInOut, delay: delay + i * 0.06 },
        opacity: { duration: 0.01, delay: delay + i * 0.06 },
      },
    }),
  };

  const svgProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: "false" as const,
    className: cn("size-10", className),
  };

  if (reduced) {
    return (
      <svg {...svgProps}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }

  return (
    <motion.svg {...svgProps} initial="hidden" whileInView="visible" viewport={{ once: true, amount: viewportOnce.amount }}>
      {paths.map((d, i) => (
        <motion.path key={`${d}-${i}`} d={d} custom={i} variants={draw} />
      ))}
    </motion.svg>
  );
}
