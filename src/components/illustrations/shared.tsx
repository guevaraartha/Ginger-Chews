import type { ReactNode } from "react";

/**
 * Shared base for all line-art illustrations (design-spec §5).
 * Line work is drawn in `currentColor`: set its colour with Tailwind `text-*` on `className`.
 * Server-safe: no hooks, no client APIs, deterministic output (all numbers rounded to 2 decimals).
 */
export interface IllustrationProps {
  /** Size, position and line colour (e.g. "w-40 text-ginger"). */
  className?: string;
  /** Accessible name. When set, the SVG is role="img" with a <title>; otherwise it is aria-hidden. */
  title?: string;
}

export interface OffsetFillProps {
  /**
   * Classes for the "misregistered" flat fill group (shifted +4/+4 viewBox units behind the lines).
   * Colour via text-* (the group uses fill="currentColor"), palette only, e.g. "text-beige/70".
   */
  fillClassName?: string;
}

/** Keeps strokes at 1.5px on screen regardless of rendered size. Spread onto stroked elements. */
export const nss = { vectorEffect: "non-scaling-stroke" } as const;

/** Offset for the flat fill group (spec §5: +4px x, +4px y at native size). */
export const OFFSET = "translate(4 4)";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function r2(value: number): number {
  return Math.round(value * 100) / 100;
}

interface SvgFrameProps extends IllustrationProps {
  viewBox: string;
  preserveAspectRatio?: string;
  children: ReactNode;
}

export function SvgFrame({ viewBox, preserveAspectRatio, className, title, children }: SvgFrameProps) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/**
 * Closed, slightly irregular circle (Catmull-Rom through evenly spaced points).
 * `offsets` = radius deviation per point; its length sets the point count.
 */
export function wobblePath(cx0: number, cy0: number, radius: number, offsets: readonly number[]): string {
  const count = offsets.length;
  const pts: Array<[number, number]> = offsets.map((o, i): [number, number] => {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    return [cx0 + Math.cos(a) * (radius + o), cy0 + Math.sin(a) * (radius + o)];
  });
  const at = (i: number): [number, number] => pts[((i % count) + count) % count];
  const first = at(0);
  let d = `M${r2(first[0])} ${r2(first[1])}`;
  for (let i = 0; i < count; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = r2(p1[0] + (p2[0] - p0[0]) / 6);
    const c1y = r2(p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = r2(p2[0] - (p3[0] - p1[0]) / 6);
    const c2y = r2(p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C${c1x} ${c1y} ${c2x} ${c2y} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return `${d}Z`;
}

/** Evenly spaced points on a circle, starting at `startDeg` (0 = 3 o'clock, clockwise). */
export function ringPoints(
  cx0: number,
  cy0: number,
  radius: number,
  count: number,
  startDeg = 0,
): Array<[number, number]> {
  return Array.from({ length: count }, (_, i): [number, number] => {
    const a = ((startDeg + (360 / count) * i) * Math.PI) / 180;
    return [r2(cx0 + Math.cos(a) * radius), r2(cy0 + Math.sin(a) * radius)];
  });
}

/**
 * Lanceolate ginger leaf in local coordinates: base at (0,0), tip at (0,-len).
 * `w` ≈ half-width control (max half-width ≈ 0.77w); right side is 10% fuller for a natural look.
 */
export function leafPath(len: number, w: number): string {
  return (
    `M0 0C${r2(-w)} ${r2(-len * 0.18)} ${r2(-w * 1.05)} ${r2(-len * 0.55)} 0 ${r2(-len)}` +
    `C${r2(w * 1.1)} ${r2(-len * 0.55)} ${r2(w)} ${r2(-len * 0.18)} 0 0Z`
  );
}

export function leafMidrib(len: number, w: number): string {
  return `M0 -1C${r2(-w * 0.06)} ${r2(-len * 0.35)} ${r2(-w * 0.06)} ${r2(-len * 0.7)} 0 ${r2(-len + 3)}`;
}

/** Paired parallel veins. Each entry = [position along leaf 0..1, reach as fraction of w]. */
export function leafVeins(len: number, w: number, veins: ReadonlyArray<readonly [number, number]>): string {
  return veins
    .map(([f, reach]) => {
      const y = r2(-len * f);
      const dx = r2(w * reach);
      const dy = r2(-len * 0.12);
      const qx = r2(w * reach * 0.55);
      const qy = r2(-len * 0.04);
      return `M-0.5 ${y}q${-qx} ${qy} ${-dx} ${dy}M0.5 ${r2(y - len * 0.02)}q${qx} ${qy} ${dx} ${dy}`;
    })
    .join("");
}
