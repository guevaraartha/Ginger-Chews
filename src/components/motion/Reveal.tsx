"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ease, reveal, viewportOnce } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";

/** Tags a Reveal can render as. Keep the list short: motion components are created once. */
const tags = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  li: motion.li,
  ul: motion.ul,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  figure: motion.figure,
} as const;
export type RevealTag = keyof typeof tags;

export type RevealProps = {
  children?: ReactNode;
  as?: RevealTag;
  className?: string;
  id?: string;
  /** Seconds. */
  delay?: number;
  /** Rise distance in px. Default 24 desktop / 16 mobile (spec §6.2). */
  y?: number;
  /** Duration override in seconds. Default 0.6 desktop / 0.5 mobile. */
  duration?: number;
  /** "inView" (default, once at 30% visible) or "mount" (plays right after hydration). */
  trigger?: "inView" | "mount";
  /** Viewport amount for "inView". Default 0.3. */
  amount?: number;
};

/**
 * Fade + rise on enter. Reduced motion → opacity only, 0.3s.
 * Do NOT use on the hero product image (LCP must never start at opacity 0).
 *
 * @example <Reveal delay={0.1}><p>{en.about.intro.description}</p></Reveal>
 */
export function Reveal({
  children,
  as = "div",
  className,
  id,
  delay = 0,
  y,
  duration,
  trigger = "inView",
  amount = viewportOnce.amount,
}: RevealProps) {
  const prefs = useMotionPrefs();
  const Tag = tags[as];

  const distance = prefs.reduced ? 0 : (y ?? prefs.revealY);
  const time = prefs.reduced
    ? reveal.reducedDuration
    : (duration ?? (prefs.isMobile ? reveal.durationMobile : reveal.duration));

  const target = { opacity: 1, y: 0, transition: { duration: time, delay, ease } };
  const triggerProps =
    trigger === "mount"
      ? { animate: target }
      : { whileInView: target, viewport: { once: true, amount } };

  return (
    <Tag id={id} className={className} initial={{ opacity: 0, y: distance }} {...triggerProps}>
      {children}
    </Tag>
  );
}
