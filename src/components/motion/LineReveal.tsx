"use client";

import { Fragment, useMemo } from "react";
import { motion, type Variants } from "motion/react";
import { ease, lineWord, reveal, stagger as staggerTokens, viewportOnce } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, span: motion.span } as const;

export type LineRevealProps = {
  text: string;
  as?: keyof typeof tags;
  id?: string;
  className?: string;
  /** Substring of `text` rendered in Cormorant italic ginger (≥24px only). */
  emphasis?: string;
  /** Extra classes for the emphasised words. */
  emphasisClassName?: string;
  /** Seconds before the first word. */
  delay?: number;
  /** "inView" (default) or "mount" (hero headline). */
  trigger?: "inView" | "mount";
  amount?: number;
};

/** Max spread of the word stagger (spec §6.2: cap total at 0.9s). */
const MAX_SPREAD = 0.9;

type Word = { text: string; emphasis: boolean };

function splitWords(text: string, emphasis?: string): Word[] {
  const idx = emphasis ? text.indexOf(emphasis) : -1;
  const segments =
    idx >= 0 && emphasis
      ? [
          { text: text.slice(0, idx), emphasis: false },
          { text: emphasis, emphasis: true },
          { text: text.slice(idx + emphasis.length), emphasis: false },
        ]
      : [{ text, emphasis: false }];
  return segments.flatMap((seg) =>
    seg.text
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ text: w, emphasis: seg.emphasis })),
  );
}

/**
 * Headline mask reveal: each word rises from behind its own overflow-hidden line box.
 * Real text with real spaces stays in the DOM, so screen readers and search engines read it normally.
 * Reduced motion → the whole heading fades in (0.3s), no movement.
 *
 * @example <LineReveal as="h2" id="story-heading" text={en.story.headline} className="text-h2" />
 */
export function LineReveal({
  text,
  as = "h2",
  id,
  className,
  emphasis,
  emphasisClassName,
  delay = 0,
  trigger = "inView",
  amount = viewportOnce.amount,
}: LineRevealProps) {
  const prefs = useMotionPrefs();
  const Tag = tags[as];
  const words = useMemo(() => splitWords(text, emphasis), [text, emphasis]);
  const step = words.length > 1 ? Math.min(staggerTokens.tight, MAX_SPREAD / (words.length - 1)) : 0;

  const emphasisClasses = cn("font-display italic font-medium text-ginger", emphasisClassName);

  if (prefs.reduced) {
    const target = { opacity: 1, transition: { duration: reveal.reducedDuration, delay, ease } };
    const triggerProps =
      trigger === "mount" ? { animate: target } : { whileInView: target, viewport: { once: true, amount } };
    return (
      <Tag id={id} className={className} initial={{ opacity: 0 }} {...triggerProps}>
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            {w.emphasis ? <span className={emphasisClasses}>{w.text}</span> : w.text}
          </Fragment>
        ))}
      </Tag>
    );
  }

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: step, delayChildren: delay } },
  };
  const triggerProps =
    trigger === "mount"
      ? { animate: "visible" }
      : { whileInView: "visible", viewport: { once: true, amount } };

  return (
    <Tag id={id} className={className} variants={container} initial="hidden" {...triggerProps}>
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {/* Italic glyphs overhang to the right: give emphasised words a little room inside the mask. */}
          <span
            className={cn(
              // pb keeps descenders inside the mask; the matching -mb keeps the line-height unchanged.
              "-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top",
              w.emphasis && "-mr-[0.08em] pr-[0.08em]",
            )}
          >
            <motion.span variants={lineWord} className={cn("inline-block", w.emphasis && emphasisClasses)}>
              {w.text}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
