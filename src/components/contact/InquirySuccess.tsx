"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { en } from "@/content/en";
import { dur, ease, easeInOut } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { Button } from "@/components/ui/Button";

export type InquirySuccessProps = {
  /** Keep the card the same height as the form it replaces (px). */
  minHeight?: number;
  onAgain: () => void;
};

/**
 * Replaces the form after a successful send (spec §4.5 + §6.3): drawn check, heading that takes
 * focus, short text, and an arrow button to send another inquiry.
 */
export function InquirySuccess({ minHeight, onAgain }: InquirySuccessProps) {
  const { reduced } = useMotionPrefs();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copy = en.contact.form.success;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const draw = (delay: number) =>
    reduced
      ? { initial: { pathLength: 1 }, animate: { pathLength: 1 } }
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1, transition: { duration: dur.slow, delay, ease: easeInOut } },
        };

  return (
    <motion.div
      className="flex flex-col items-start justify-center py-4"
      style={minHeight ? { minHeight } : undefined}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      animate={{ opacity: 1, y: 0, transition: { duration: dur.base, ease } }}
    >
      <svg
        viewBox="0 0 56 56"
        className="size-14 text-forest"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <motion.circle cx={28} cy={28} r={26} {...draw(0.15)} />
        <motion.path d="M17.5 28.5l7 7 14-15" {...draw(0.45)} />
      </svg>

      <h3 ref={headingRef} tabIndex={-1} className="mt-8 max-w-[22ch] text-h3 text-charcoal focus:outline-none">
        {copy.title}
      </h3>
      <p className="mt-3 max-w-measure text-body text-charcoal/75">{copy.text}</p>
      <Button variant="arrow" className="mt-8" onClick={onAgain}>
        {copy.again}
      </Button>
    </motion.div>
  );
}
