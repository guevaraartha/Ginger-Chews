"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { ease, reveal, stagger as staggerTokens, viewportOnce } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";

const containerTags = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl } as const;
const itemTags = { div: motion.div, li: motion.li, article: motion.article, p: motion.p } as const;

export type StaggerProps = {
  children?: ReactNode;
  as?: keyof typeof containerTags;
  className?: string;
  /** Seconds between children. Default 0.08 (spec §6.2). */
  stagger?: number;
  /** Seconds before the first child. Default 0.05. */
  delay?: number;
  /** "inView" (default) or "mount". */
  trigger?: "inView" | "mount";
  amount?: number;
  "aria-label"?: string;
};

/**
 * Parent that reveals its `StaggerItem` children one after another.
 *
 * @example
 * <Stagger as="ul" className="grid gap-6 md:grid-cols-2" stagger={0.1}>
 *   {items.map((it) => <StaggerItem as="li" key={it.id}>…</StaggerItem>)}
 * </Stagger>
 */
export function Stagger({
  children,
  as = "div",
  className,
  stagger = staggerTokens.base,
  delay = 0.05,
  trigger = "inView",
  amount = viewportOnce.amount,
  "aria-label": ariaLabel,
}: StaggerProps) {
  const Tag = containerTags[as];
  const variants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const triggerProps =
    trigger === "mount"
      ? { animate: "visible" }
      : { whileInView: "visible", viewport: { once: true, amount } };

  return (
    <Tag className={className} aria-label={ariaLabel} variants={variants} initial="hidden" {...triggerProps}>
      {children}
    </Tag>
  );
}

export type StaggerItemProps = {
  children?: ReactNode;
  as?: keyof typeof itemTags;
  className?: string;
  /** Rise distance override in px. */
  y?: number;
};

/** Child of `Stagger`: fade + rise (reduced motion → fade only). */
export function StaggerItem({ children, as = "div", className, y }: StaggerItemProps) {
  const prefs = useMotionPrefs();
  const Tag = itemTags[as];
  const distance = prefs.reduced ? 0 : (y ?? prefs.revealY);
  const duration = prefs.reduced
    ? reveal.reducedDuration
    : prefs.isMobile
      ? reveal.durationMobile
      : reveal.duration;

  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: { opacity: 1, y: 0, transition: { duration, ease } },
  };

  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  );
}
