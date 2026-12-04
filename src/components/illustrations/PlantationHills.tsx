import { SvgFrame, leafMidrib, leafPath, nss, r2, type IllustrationProps, type OffsetFillProps } from "./shared";

/**
 * Three tropical hill ridges with contour planting rows, 2 coconut palms (far) and a ginger-leaf cluster (near)
 * (spec §5). viewBox 0 0 1440 320, preserveAspectRatio "xMidYMax slice". Line: forest.
 * `layer` renders a single ridge in the SAME viewBox, so 3 stacked copies line up for per-ridge parallax.
 * Offset fill (near ridge only): beige/40, shifted 6 units (the viewBox is wide, so 4 would read as 2px).
 */
const FAR = "M0 178C160 140 300 132 460 150S760 190 920 160S1220 118 1440 146";
const MID = "M0 228C180 196 360 190 540 214S880 250 1060 222S1320 190 1440 206";
const NEAR = "M0 276C200 248 420 246 640 268S1000 300 1200 274S1380 256 1440 262";
const NEAR_FILL = "M-12 276H0C200 248 420 246 640 268S1000 300 1200 274S1380 256 1452 262V332H-12Z";

function palm(x: number, y: number, h: number): string {
  const k = h / 46;
  const tx = r2(x + h * 0.12);
  const ty = r2(y - h);
  const s = (v: number) => r2(v * k);
  const fronds: Array<[number, number, number, number, number, number]> = [
    [-8, -6, -20, -6, -28, 2],
    [-4, -10, -14, -16, -24, -14],
    [4, -10, 14, -14, 24, -10],
    [10, -4, 22, 0, 28, 8],
    [2, -8, 0, -16, -4, -22],
  ];
  const trunk = `M${x} ${y}C${r2(x + h * 0.06)} ${r2(y - h * 0.4)} ${r2(x - h * 0.04)} ${r2(y - h * 0.7)} ${tx} ${ty}`;
  return (
    trunk +
    fronds
      .map(([a, b, c, d, e, f]) => `M${tx} ${ty}c${s(a)} ${s(b)} ${s(c)} ${s(d)} ${s(e)} ${s(f)}`)
      .join("")
  );
}

const PALMS = palm(300, 141, 46) + palm(1000, 149, 36);

/** Ginger leaf cluster on the near ridge: [rotateDeg, length, width]. */
const CLUSTER: ReadonlyArray<readonly [number, number, number]> = [
  [-40, 44, 9],
  [-15, 52, 10],
  [12, 48, 10],
  [38, 38, 8],
];

export interface PlantationHillsProps extends IllustrationProps, OffsetFillProps {
  layer?: "all" | "far" | "mid" | "near";
}

export function PlantationHills({ className, title, fillClassName, layer = "all" }: PlantationHillsProps) {
  const show = (l: "far" | "mid" | "near") => layer === "all" || layer === l;
  return (
    <SvgFrame viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" className={className} title={title}>
      {show("near") ? (
        <g className={fillClassName ?? "text-beige/40"} fill="currentColor" stroke="none" transform="translate(6 6)">
          <path d={NEAR_FILL} />
        </g>
      ) : null}
      {show("far") ? (
        <g opacity={0.35}>
          <path d={FAR} {...nss} />
          <path d={FAR} transform="translate(0 12)" strokeDasharray="2 9" />
          <path d={FAR} transform="translate(0 24)" strokeDasharray="2 9" />
          <path d={PALMS} {...nss} />
        </g>
      ) : null}
      {show("mid") ? (
        <g opacity={0.6}>
          <path d={MID} {...nss} />
          <path d={MID} transform="translate(0 13)" strokeDasharray="2 9" />
          <path d={MID} transform="translate(0 26)" strokeDasharray="2 9" />
        </g>
      ) : null}
      {show("near") ? (
        <g opacity={0.9}>
          <path d={NEAR} {...nss} />
          <path d={NEAR} transform="translate(0 14)" strokeDasharray="2 9" />
          <path d={NEAR} transform="translate(0 28)" strokeDasharray="2 9" />
          <g transform="translate(1180 276)">
            {CLUSTER.map(([rot, len, w]) => (
              <g key={rot} transform={`rotate(${rot})`}>
                <path d={leafPath(len, w)} {...nss} />
                <path d={leafMidrib(len, w)} {...nss} />
              </g>
            ))}
          </g>
        </g>
      ) : null}
    </SvgFrame>
  );
}
