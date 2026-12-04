"use client";

import { createContext, useContext, type RefObject } from "react";
import { Parallax } from "@/components/motion/Parallax";
import type { SceneDepth, SceneLayerProps } from "@/components/illustrations";

export type StoryParallax = {
  /** Element whose scroll progress drives the layers. Null = each layer tracks itself. */
  target: RefObject<HTMLElement | null> | null;
  /** Multiplier on the base travel (the sticky panel spreads one range over four scenes). */
  scale: number;
};

/** Provided by StoryScroll: the sticky panel and the stacked mobile panels use different settings. */
export const StoryParallaxContext = createContext<StoryParallax>({ target: null, scale: 1 });

/** Base travel per depth, px (spec §6.3 Story: hills [20,-20], farmer [40,-40]). */
const travel: Record<SceneDepth, [number, number]> = {
  far: [20, -20],
  mid: [30, -30],
  near: [40, -40],
};

/**
 * The `Layer` passed to the STORY_SCENES illustrations: each depth drifts at its own speed while
 * the story scrolls. Parallax itself applies ×0.4 on mobile and turns off with reduced motion.
 * Module-level and stable, so scenes never remount.
 */
export function StoryLayer({ depth, className, children }: SceneLayerProps) {
  const { target, scale } = useContext(StoryParallaxContext);
  const [from, to] = travel[depth];
  return (
    <Parallax className={className} y={[from * scale, to * scale]} target={target ?? undefined}>
      {children}
    </Parallax>
  );
}
