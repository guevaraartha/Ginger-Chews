import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type SectionSurface = "cream" | "white" | "beige" | "forest" | "ginger" | "charcoal";

/** Dark surfaces get `data-surface="dark"` (DotNav colour, focus ring colour) and cream text. */
const darkSurfaces: ReadonlySet<SectionSurface> = new Set(["forest", "ginger", "charcoal"]);

const surfaceClasses: Record<SectionSurface, string> = {
  cream: "bg-cream text-charcoal",
  white: "bg-white text-charcoal",
  beige: "bg-beige text-charcoal",
  forest: "bg-forest text-cream",
  ginger: "bg-ginger text-cream",
  charcoal: "bg-charcoal text-cream",
};

/** Paper grain by default only on cream and beige (spec §3.10). */
const paperDefault: Record<SectionSurface, boolean> = {
  cream: true,
  white: false,
  beige: true,
  forest: false,
  ginger: false,
  charcoal: false,
};

export type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "id"> & {
  /** Chapter or block id, e.g. "about" or "product-gallery". */
  id: string;
  /** id of the heading that labels this section. Default `${id}-heading`. */
  labelledBy?: string;
  /** Background. Omit when the children paint their own bands (e.g. #home = hero + marquee). */
  surface?: SectionSurface;
  /** Paper grain overlay. Defaults to true on cream/beige. */
  paper?: boolean;
  /** "default" = py-24 md:py-32 (spec §2.3); "none" when children manage their own spacing. */
  spacing?: "default" | "none";
  /** Override the light/dark marker when `surface` is omitted. */
  tone?: "light" | "dark";
};

/**
 * Chapter wrapper: `<section id aria-labelledby data-surface>`.
 * Offsets for the fixed navbar are handled globally (html scroll-padding + scrollToSection).
 *
 * @example
 * <Section id="about" surface="cream">
 *   <Container><SectionHeading id={headingId("about")} title={en.about.intro.headline} /></Container>
 * </Section>
 */
export function Section({
  id,
  labelledBy,
  surface,
  paper,
  spacing = "default",
  tone,
  className,
  children,
  ...rest
}: SectionProps) {
  const isDark = tone ? tone === "dark" : surface ? darkSurfaces.has(surface) : false;
  const withPaper = paper ?? (surface ? paperDefault[surface] : false);

  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-heading`}
      data-surface={isDark ? "dark" : "light"}
      className={cn(
        "relative",
        surface && surfaceClasses[surface],
        withPaper && "paper-grain",
        spacing === "default" && "py-24 md:py-32",
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}
