import { OFFSET, SvgFrame, nss, r2, ringPoints, wobblePath, type IllustrationProps, type OffsetFillProps } from "./shared";

/**
 * Ginger cross-section, the site's signature motif (spec §5). viewBox 0 0 120 120.
 * variant "line"   → ginger lines + beige/60 offset fill (hero slices, collage, story).
 * variant "filled" → solid disc (fillClassName, default text-ginger, NOT offset) with lines on top;
 *                    set lines to cream/50 via className (Story→Contact circle, contact band decor).
 */
const OUTER = wobblePath(60, 60, 54, [0, 1.5, -1, 2, -0.5, 1, -2, 0.5, 1.5, -1, 0, 2, -1.5, 0.5, 1, -1]);
const INNER = wobblePath(60, 60, 40, [0, 0.6, -0.4, 0.8, 0, -0.6, 0.4, 0.8, -0.4, 0, 0.6, -0.8]);
const DOTS = ringPoints(60, 60, 33, 16, 11.25);
const FIBRES = Array.from({ length: 10 }, (_, i) => {
  const a = ((i * 36 + 18) * Math.PI) / 180;
  const r1 = i % 2 === 0 ? 27 : 23;
  return `M${r2(60 + Math.cos(a) * 12)} ${r2(60 + Math.sin(a) * 12)}L${r2(60 + Math.cos(a) * r1)} ${r2(60 + Math.sin(a) * r1)}`;
}).join("");

export interface GingerSliceProps extends IllustrationProps, OffsetFillProps {
  variant?: "line" | "filled";
}

export function GingerSlice({ className, title, fillClassName, variant = "line" }: GingerSliceProps) {
  const filled = variant === "filled";
  return (
    <SvgFrame viewBox="0 0 120 120" className={className} title={title}>
      {filled ? (
        <path d={OUTER} className={fillClassName ?? "text-ginger"} fill="currentColor" stroke="none" />
      ) : (
        <g className={fillClassName ?? "text-beige/60"} fill="currentColor" stroke="none" transform={OFFSET}>
          <path d={OUTER} />
        </g>
      )}
      <path d={OUTER} {...nss} />
      <path d={INNER} {...nss} />
      <path d={FIBRES} {...nss} />
      <circle cx={60} cy={60} r={3} {...nss} />
      <g fill="currentColor" stroke="none">
        {DOTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.4} />
        ))}
      </g>
    </SvgFrame>
  );
}
