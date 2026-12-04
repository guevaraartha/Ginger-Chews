import { SvgFrame, cx, nss, ringPoints, wobblePath, type IllustrationProps } from "./shared";

/**
 * Concentric rings behind the hero pack, in ginger-slice language (spec §5). viewBox 0 0 640 640, centre 320.
 * Rings r 180, 225 (wobbly slice edge), 270 (accent), 310 + a dotted ring r 130 (45 dots, every 8°).
 * Default line colour comes from className (use text-beige). The beige disc behind is a separate div (spec §4.1).
 * `layer`: "rings" and "dots" render in the same viewBox so two stacked copies line up; the hero rotates
 * the dots layer (120s linear) and scales the rings layer independently.
 */
const EDGE = wobblePath(
  320,
  320,
  225,
  [0, 2, -1.5, 3, -1, 1.5, -2.5, 1, 2, -1, 0, 2.5, -2, 1, 1.5, -1.5, 0, 2, -1, 1.5, -2, 0.5, 1, -1],
);
const DOTS = ringPoints(320, 320, 130, 45);

export interface RadialRingsProps extends IllustrationProps {
  layer?: "all" | "rings" | "dots";
  /** Ring r 270 colour (default text-ginger/35). */
  accentClassName?: string;
  /** Dotted ring colour (default text-ginger/45). */
  dotsClassName?: string;
}

export function RadialRings({ className, title, layer = "all", accentClassName, dotsClassName }: RadialRingsProps) {
  const rings = layer === "all" || layer === "rings";
  const dots = layer === "all" || layer === "dots";
  return (
    <SvgFrame viewBox="0 0 640 640" className={className} title={title}>
      {rings ? (
        <g>
          <circle cx={320} cy={320} r={180} {...nss} />
          <path d={EDGE} {...nss} />
          <circle
            cx={320}
            cy={320}
            r={270}
            className={cx(accentClassName ?? "text-ginger/35")}
            stroke="currentColor"
            {...nss}
          />
          <circle cx={320} cy={320} r={310} {...nss} />
        </g>
      ) : null}
      {dots ? (
        <g className={dotsClassName ?? "text-ginger/45"} fill="currentColor" stroke="none">
          {DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2} />
          ))}
        </g>
      ) : null}
    </SvgFrame>
  );
}
