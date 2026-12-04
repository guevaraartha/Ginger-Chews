import type { CSSProperties, ReactNode } from "react";
import { mobileFactor } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type FloatIdleProps = {
  children?: ReactNode;
  className?: string;
  /** Peak vertical travel in px. Default 6 (pack). Mobile scales it by 4/6. */
  amplitude?: number;
  /** Optional rotation swing in degrees (± value), e.g. 8 for ginger slices. */
  rotate?: number;
  /** Seconds per loop. Default 6. */
  duration?: number;
  /** Seconds before the loop starts (desync multiple floaters). */
  delay?: number;
};

/** Desktop amplitude the mobile factor is defined against (spec §6.4: 6px → 4px). */
const BASE_AMPLITUDE = 6;

/**
 * Gentle infinite bob (spec §6.2), done with the CSS `float-idle` keyframes in globals.css:
 * no JS frame loop, works before hydration, and the browser throttles it off-screen.
 * Mobile amplitude is switched by a media query (same breakpoint as useMotionPrefs). Reduced
 * motion: static. Keep it on an inner wrapper, never on a node that also has a scroll transform.
 *
 * @example <Parallax y={[0, 120]}><FloatIdle><ProductImage view="hero" … /></FloatIdle></Parallax>
 * @example <FloatIdle amplitude={10} rotate={8} duration={7} delay={1.2}><GingerSlice /></FloatIdle>
 */
export function FloatIdle({ children, className, amplitude = 6, rotate, duration = 6, delay = 0 }: FloatIdleProps) {
  const style = {
    "--float-a-desktop": `${amplitude}px`,
    "--float-a-mobile": `${(amplitude * mobileFactor.floatAmplitude) / BASE_AMPLITUDE}px`,
    "--float-dur": `${duration}s`,
    "--float-delay": `${delay}s`,
    ...(rotate ? { "--float-name": "float-sway", "--float-r": `${rotate}deg` } : null),
  } as CSSProperties;

  return (
    <div className={cn("float-idle", className)} style={style}>
      {children}
    </div>
  );
}
