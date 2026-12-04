import { cn } from "@/lib/utils";

type PaletteColor = "cream" | "white" | "beige" | "forest" | "ginger" | "charcoal";

const bgClass: Record<PaletteColor, string> = {
  cream: "bg-cream",
  white: "bg-white",
  beige: "bg-beige",
  forest: "bg-forest",
  ginger: "bg-ginger",
  charcoal: "bg-charcoal",
};

const textClass: Record<PaletteColor, string> = {
  cream: "text-cream",
  white: "text-white",
  beige: "text-beige",
  forest: "text-forest",
  ginger: "text-ginger",
  charcoal: "text-charcoal",
};

export type DividerProps =
  | {
      /**
       * Row of semicircles on the forest feature band (spec §3.9). Place it directly above
       * (`edge="top"`, bumps up) or below (`edge="bottom"`, bumps down) the band.
       */
      variant: "scallop";
      edge: "top" | "bottom";
      /** Colour of the bumps (= the band). Default "forest". */
      color?: PaletteColor;
      /** Colour behind the bumps (= the neighbouring section). */
      background?: PaletteColor;
      className?: string;
    }
  | {
      /** Soft wave between two surfaces (Gallery cream → Story beige; reduced-motion Story → Contact). */
      variant: "wave";
      /** Colour of the section above (painted behind the wave). */
      from: PaletteColor;
      /** Colour of the section below (the wave itself). */
      to: PaletteColor;
      className?: string;
    }
  | {
      /** 1px charcoal/12 rule inside a section. */
      variant: "hairline";
      className?: string;
    };

/**
 * Decorative section edges. Always `aria-hidden`.
 *
 * @example <Divider variant="scallop" edge="top" background="white" />
 * @example <Divider variant="wave" from="cream" to="beige" />
 * @example <Divider variant="hairline" />
 */
export function Divider(props: DividerProps) {
  if (props.variant === "hairline") {
    return <div aria-hidden className={cn("h-px w-full bg-charcoal/12", props.className)} />;
  }

  if (props.variant === "scallop") {
    const { edge, color = "forest", background, className } = props;
    return (
      <div aria-hidden className={cn("relative h-3 w-full md:h-4", background && bgClass[background], className)}>
        <div
          className={cn("absolute inset-0", bgClass[color], edge === "top" ? "scallop-up" : "scallop-down")}
        />
      </div>
    );
  }

  const { from, to, className } = props;
  return (
    <div aria-hidden className={cn("w-full leading-none", bgClass[from], className)}>
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        focusable="false"
        className={cn("block h-8 w-full md:h-12", textClass[to])}
      >
        <path d="M0 24 C240 0 480 48 720 24 S1200 0 1440 24 V48 H0 Z" fill="currentColor" />
      </svg>
    </div>
  );
}
