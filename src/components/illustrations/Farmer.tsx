import { OFFSET, SvgFrame, nss, type IllustrationProps, type OffsetFillProps } from "./shared";

/**
 * Standing farmer, three-quarter view, walking right with a woven basket (tenggok) of ginger on the hip
 * (spec §5). viewBox 0 0 280 360. Natural proportions, wide conical caping hat, long-sleeve shirt,
 * trousers rolled to mid-calf. Face is a contour only: no eyes/mouth, no skin fill, gender-neutral.
 * Line: charcoal/85 (set via className). Offset fills: hat beige/70, basket ginger/20.
 */
const HAT = "M80 63C104 44 128 24 146 14C162 26 188 44 210 58C186 72 112 76 80 63Z";
const HAT_WEAVE = "M146 14L121 71M146 14L172 69";
const HEAD = "M129 74C127 86 133 98 146 102C156 102 162 94 165 84L166 74M139 101L138 112M156 99L158 110";
const SHIRT =
  // collar
  "M137 112C142 120 152 120 158 110" +
  // near shoulder + right (forward-swinging) arm, outer edge
  "M158 110C166 114 174 120 178 128C190 150 196 172 200 196" +
  // right arm inner edge, sharing the torso edge down to the waist
  "M174 142C177 152 179 162 180 172C184 182 186 190 188 200" +
  // torso right edge and hem, torso left edge
  "M180 172C182 188 183 205 182 224C160 230 130 230 110 224C108 208 108 190 110 168" +
  // far shoulder + left arm bent around the basket rim
  "M137 112C124 114 112 118 108 128C98 146 92 162 92 176C92 184 94 188 96 190" +
  "M114 140C111 150 110 160 110 168C106 176 106 184 108 190" +
  // placket
  "M147 121L146 150";
const HANDS =
  "M188 200L200 196M190 201C190 209 195 213 201 210C204 205 203 199 200 196" + "M96 190C98 196 106 197 108 190";
const TROUSERS =
  "M116 226C112 260 106 290 98 316M138 228C134 262 126 292 116 318M138 228C142 234 148 234 152 230" +
  "M178 224C184 256 192 286 200 312M152 230C160 262 168 290 178 316" +
  // rolled cuffs
  "M96 312C104 317 112 318 118 314M176 312C186 316 196 316 202 310";
const LEGS =
  "M100 318C98 330 96 338 94 344M114 320C114 330 114 338 112 344" +
  "M94 344C92 350 104 352 122 350C122 345 116 344 112 344" +
  "M180 318C184 330 188 338 190 344M200 314C204 326 206 336 206 344" +
  "M190 344C192 351 210 352 222 348C220 343 212 342 206 344";
const GROUND = "M70 356H124M150 356H240";
const BASKET_FILL = "M38 189C40 212 52 234 70 236C88 236 100 212 102 189Z";
const BASKET_BODY = "M38 189C40 212 52 234 70 236C88 236 100 212 102 189";
const BASKET_WEAVE =
  "M41 204C58 211 84 211 100 203M47 220C62 226 80 226 95 219M58 195L61 233M70 195V236M82 195L79 233";
const ROOTS = "M42 186C40 176 48 170 54 174C58 168 64 170 64 178M62 184C64 172 74 168 80 174C84 172 88 178 84 186";

export interface FarmerProps extends IllustrationProps, OffsetFillProps {
  /** Classes for the basket's offset fill (default text-ginger/20). `fillClassName` styles the hat. */
  accentFillClassName?: string;
}

export function Farmer({ className, title, fillClassName, accentFillClassName }: FarmerProps) {
  return (
    <SvgFrame viewBox="0 0 280 360" className={className} title={title}>
      <g className={fillClassName ?? "text-beige/70"} fill="currentColor" stroke="none" transform={OFFSET}>
        <path d={HAT} />
      </g>
      <g className={accentFillClassName ?? "text-ginger/20"} fill="currentColor" stroke="none" transform={OFFSET}>
        <path d={BASKET_FILL} />
      </g>
      <path d={HAT} {...nss} />
      <path d={HAT_WEAVE} {...nss} />
      <path d={HEAD} {...nss} />
      <path d={SHIRT} {...nss} />
      <path d={HANDS} {...nss} />
      <path d={TROUSERS} {...nss} />
      <path d={LEGS} {...nss} />
      <path d={GROUND} {...nss} />
      <path d={BASKET_BODY} {...nss} />
      <ellipse cx={70} cy={189} rx={32} ry={6} {...nss} />
      <path d={BASKET_WEAVE} {...nss} />
      <path d={ROOTS} {...nss} />
    </SvgFrame>
  );
}
