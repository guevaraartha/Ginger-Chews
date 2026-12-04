import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";

export type SectionHeadingProps = {
  /** Heading id; must match the section's `aria-labelledby` (see `headingId()` in lib/sections). */
  id: string;
  /** Heading text from en.ts. */
  title: string;
  /** Optional lead paragraph under the heading. */
  lead?: ReactNode;
  /** Substring of `title` set in Cormorant italic ginger (large text only, spec §4.1). */
  emphasis?: string;
  /** Tag. Only #home uses "h1". Default "h2". */
  as?: "h1" | "h2" | "h3";
  /** Type size token. Default: "display" for h1, "h2" otherwise. */
  size?: "display" | "h2" | "h3";
  /**
   * Surface the heading sits on: sets heading + lead colours with the spec's contrast floors
   * (charcoal/75 on cream/white, charcoal/80 on beige, cream/80 on dark).
   */
  surface?: "light" | "beige" | "dark";
  /** LineReveal the heading and Reveal the lead. Default true. */
  animate?: boolean;
  /** "inView" (default) or "mount" (hero: plays right after hydration). */
  trigger?: "inView" | "mount";
  /** Delay before the heading reveal, in seconds. */
  delay?: number;
  className?: string;
  titleClassName?: string;
  leadClassName?: string;
};

const sizeClass = { display: "text-display", h2: "text-h2", h3: "text-h3" } as const;
const titleColor = { light: "text-charcoal", beige: "text-charcoal", dark: "text-cream" } as const;
const leadColor = { light: "text-charcoal/75", beige: "text-charcoal/80", dark: "text-cream/80" } as const;

/**
 * Chapter heading + optional lead. Deliberately NO eyebrow prop (CLAUDE.md rule).
 *
 * @example <SectionHeading id="about-heading" title={en.about.intro.headline} lead={en.about.intro.description} />
 */
export function SectionHeading({
  id,
  title,
  lead,
  emphasis,
  as = "h2",
  size,
  surface = "light",
  animate = true,
  trigger = "inView",
  delay = 0,
  className,
  titleClassName,
  leadClassName,
}: SectionHeadingProps) {
  const resolvedSize = size ?? (as === "h1" ? "display" : as === "h3" ? "h3" : "h2");
  const titleClasses = cn(sizeClass[resolvedSize], titleColor[surface], "max-w-narrow", titleClassName);
  const leadClasses = cn("mt-5 max-w-measure text-lead md:mt-6 lg:mt-7", leadColor[surface], leadClassName);
  const Heading = as;

  return (
    <div className={className}>
      {animate ? (
        <LineReveal as={as} id={id} text={title} emphasis={emphasis} trigger={trigger} delay={delay} className={titleClasses} />
      ) : (
        <Heading id={id} className={titleClasses}>
          {title}
        </Heading>
      )}
      {lead ? (
        animate ? (
          <Reveal as="p" className={leadClasses} delay={delay + 0.25} trigger={trigger}>
            {lead}
          </Reveal>
        ) : (
          <p className={leadClasses}>{lead}</p>
        )
      ) : null}
    </div>
  );
}
