/**
 * Motion presets (docs/design-spec.md §6.1). Single source for every animated component.
 * Rules: animate only transform + opacity; exits run at ~60% of the enter duration.
 */
import type { Transition, Variants } from "motion/react";

/** All enters. */
export const ease = [0.22, 1, 0.36, 1] as const;
/** Idle loops and scene transitions. */
export const easeInOut = [0.45, 0, 0.55, 1] as const;

export const dur = { fast: 0.2, base: 0.4, slow: 0.6, slower: 0.8 } as const;

export const spring = {
  /** Button hover/tap. */
  press: { type: "spring", stiffness: 400, damping: 25 },
  /** Nav pill, dot nav. */
  pill: { type: "spring", stiffness: 380, damping: 32 },
  /** useSpring options for TiltCard. */
  tilt: { stiffness: 150, damping: 15, mass: 0.5 },
  /** useSpring options for the scroll progress bar. */
  progress: { stiffness: 120, damping: 24, restDelta: 0.001 },
  /** Lightbox layoutId morph. */
  lightbox: { type: "spring", stiffness: 260, damping: 30 },
} as const satisfies Record<string, Transition | Record<string, number | string>>;

export const stagger = { tight: 0.035, base: 0.08, loose: 0.1 } as const;

export const viewportOnce = { once: true, amount: 0.3 } as const;

/** Reveal distance / duration (spec §6.2). */
export const reveal = {
  y: 24,
  yMobile: 16,
  duration: dur.slow,
  durationMobile: 0.5,
  /** Reduced motion: fade only. */
  reducedDuration: 0.3,
} as const;

/** Exit duration helper: ~60% of the enter. */
export const exitDuration = (enter: number) => Math.round(enter * 0.6 * 100) / 100;

/** Intensity factors used by useMotionPrefs (spec §6.4). */
export const mobileFactor = {
  parallax: 0.4,
  zoom: 0.5,
  /** FloatIdle peak travel on mobile in px, against 6px on desktop (used by FloatIdle's CSS vars). */
  floatAmplitude: 4,
} as const;

export const lenisOptions = {
  duration: 1.1,
  easing: (t: number) => 1 - Math.pow(1 - t, 4),
  smoothWheel: true,
  syncTouch: false,
} as const;

/* ------------------------------------------------------------------ */
/* Variants                                                            */
/* ------------------------------------------------------------------ */

/** Word mask reveal used by LineReveal (spec §6.2). */
export const lineWord: Variants = {
  hidden: { y: "105%" },
  visible: { y: "0%", transition: { duration: 0.7, ease } },
};
