"use client";

import { useEffect, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { spring } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export type TiltCardProps = {
  children?: ReactNode;
  /** Classes for the outer (perspective) wrapper. */
  className?: string;
  /** Classes for the inner tilting layer. */
  innerClassName?: string;
  /** Max tilt in degrees on each axis. Default 6 (spec §6.2). */
  max?: number;
};

/**
 * 3D tilt that follows the cursor. Only lg+ with a fine, hovering pointer and motion allowed;
 * everywhere else it renders flat (same DOM, no listeners doing work). Resets on leave.
 *
 * @example <TiltCard className="mx-auto w-[400px]"><ProductImage view="front" … /></TiltCard>
 */
export function TiltCard({ children, className, innerClassName, max = 6 }: TiltCardProps) {
  const { canHover } = useMotionPrefs();

  // Pointer position within the card, 0..1 (0.5 = centre = no tilt).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring.tilt);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring.tilt);

  useEffect(() => {
    if (!canHover) {
      px.set(0.5);
      py.set(0.5);
    }
  }, [canHover, px, py]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      className={cn("[perspective:1000px]", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <motion.div
        className={cn("h-full w-full", innerClassName)}
        style={canHover ? { rotateX, rotateY, transformStyle: "preserve-3d" } : { rotateX: 0, rotateY: 0 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
