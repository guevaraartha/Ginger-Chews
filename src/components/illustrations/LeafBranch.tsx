import { OFFSET, SvgFrame, leafMidrib, leafPath, leafVeins, nss, type IllustrationProps, type OffsetFillProps } from "./shared";

/**
 * Curved pseudostem with 5 alternate lanceolate leaves + a terminal bud (spec §5). viewBox 0 0 320 200.
 * Line: forest (or currentColor for cream on forest tiles). Offset fill: forest/10.
 */
const STEM = "M20 188C90 170 180 120 300 28";

/** [x, y, rotateDeg, length, width]: points sit on STEM, leaves shrink toward the tip. */
const LEAVES: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [60, 175, 10, 90, 20],
  [104, 156, 112, 80, 18],
  [152, 129, 18, 70, 16],
  [200, 100, 115, 56, 13],
  [251, 64, 30, 42, 10],
  [300, 28, 55, 22, 6],
];

const VEINS: ReadonlyArray<readonly [number, number]> = [
  [0.28, 0.55],
  [0.48, 0.5],
  [0.66, 0.3],
];

export interface LeafBranchProps extends IllustrationProps, OffsetFillProps {}

export function LeafBranch({ className, title, fillClassName }: LeafBranchProps) {
  return (
    <SvgFrame viewBox="0 0 320 200" className={className} title={title}>
      <g className={fillClassName ?? "text-forest/10"} fill="currentColor" stroke="none" transform={OFFSET}>
        {LEAVES.map(([x, y, rot, len, w]) => (
          <path key={`f${x}`} d={leafPath(len, w)} transform={`translate(${x} ${y}) rotate(${rot})`} />
        ))}
      </g>
      <path d={STEM} {...nss} />
      {LEAVES.map(([x, y, rot, len, w]) => (
        <g key={`l${x}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path d={leafPath(len, w)} {...nss} />
          <path d={len >= 30 ? leafMidrib(len, w) + leafVeins(len, w, VEINS) : leafMidrib(len, w)} {...nss} />
        </g>
      ))}
    </SvgFrame>
  );
}
