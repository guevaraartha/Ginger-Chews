import { SvgFrame, nss, ringPoints, wobblePath, type IllustrationProps } from "./shared";

/** Simplified ginger slice used as a separator (marquee 20px, About commitment strip 14px). viewBox 0 0 24 24. */
const EDGE = wobblePath(12, 12, 10, [0, 0.4, -0.3, 0.5, -0.2, 0.3, -0.5, 0.2]);
const DOTS = ringPoints(12, 12, 6, 8, 22.5);

export function SliceGlyph({ className, title }: IllustrationProps) {
  return (
    <SvgFrame viewBox="0 0 24 24" className={className} title={title}>
      <path d={EDGE} {...nss} />
      <g fill="currentColor" stroke="none">
        {DOTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={0.9} />
        ))}
        <circle cx={12} cy={12} r={1.2} />
      </g>
    </SvgFrame>
  );
}
