import { OFFSET, SvgFrame, nss, type IllustrationProps, type OffsetFillProps } from "./shared";

/** Knobby rhizome with 4 lobes (spec §5). viewBox 0 0 240 160. Line: ginger. Offset fill: beige/70. */
const BODY =
  "M30 104C24 92 30 78 44 76C52 75 58 79 62 84C64 70 70 56 82 52C92 49 100 56 100 66C101 72 99 78 98 82" +
  "C108 80 118 80 126 84C130 66 140 46 156 42C168 40 174 50 170 62C168 70 164 78 162 86" +
  "C172 82 186 80 198 86C212 92 218 104 210 114C202 124 186 124 172 120C150 128 120 128 96 124" +
  "C74 128 50 124 38 116C34 112 31 108 30 104Z";

/** Node rings across lobes and body. */
const NODES = "M65 72Q82 78 100 72M132 64Q151 71 170 64M120 82Q115 104 120 127M182 82Q177 102 182 122";

/** Skin wrinkle ticks. */
const SKIN = "M74 100q6 -2 10 0M140 106q6 -2 12 0M194 100q4 -2 8 1M100 113q5 -1 9 1M48 98q3 -2 7 -1";

/** Two young sprout tips. */
const SPROUTS = "M158 42C155 34 157 26 164 20C166 28 165 36 161 42M86 52C84 46 86 40 90 36C92 42 91 47 89 52";

export interface GingerRootProps extends IllustrationProps, OffsetFillProps {}

export function GingerRoot({ className, title, fillClassName }: GingerRootProps) {
  return (
    <SvgFrame viewBox="0 0 240 160" className={className} title={title}>
      <g className={fillClassName ?? "text-beige/70"} fill="currentColor" stroke="none" transform={OFFSET}>
        <path d={BODY} />
      </g>
      <path d={BODY} {...nss} />
      <path d={NODES} {...nss} />
      <path d={SKIN} {...nss} />
      <path d={SPROUTS} {...nss} />
    </SvgFrame>
  );
}
