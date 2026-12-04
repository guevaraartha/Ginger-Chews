import { OFFSET, SvgFrame, leafMidrib, leafPath, leafVeins, nss, type IllustrationProps, type OffsetFillProps } from "./shared";

/** Long lanceolate ginger leaf, midrib + 6 vein pairs (spec §5). viewBox 0 0 80 160. Line: forest. Fill: forest/12. */
const LEN = 146;
const W = 26;
const OUTLINE = leafPath(LEN, W);
const DETAIL =
  leafMidrib(LEN, W) +
  leafVeins(LEN, W, [
    [0.14, 0.5],
    [0.28, 0.6],
    [0.42, 0.6],
    [0.56, 0.5],
    [0.7, 0.33],
    [0.82, 0.14],
  ]);
const PLACE = "translate(39 152)";

export interface LeafProps extends IllustrationProps, OffsetFillProps {}

export function Leaf({ className, title, fillClassName }: LeafProps) {
  return (
    <SvgFrame viewBox="0 0 80 160" className={className} title={title}>
      <g className={fillClassName ?? "text-forest/12"} fill="currentColor" stroke="none" transform={OFFSET}>
        <path d={OUTLINE} transform={PLACE} />
      </g>
      <g transform={PLACE}>
        <path d={OUTLINE} {...nss} />
        <path d={DETAIL} {...nss} />
        <path d="M0 0V6" {...nss} />
      </g>
    </SvgFrame>
  );
}
