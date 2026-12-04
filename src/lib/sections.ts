/**
 * Chapter registry: the single source for Navbar, MobileMenu, DotNav, Footer and every chapter.
 * Order here = order on the page.
 */
import { en, type Dictionary } from "@/content/en";

export const SECTION_IDS = ["home", "about", "product", "story", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export type SectionDef = {
  id: SectionId;
  /** Nav label from `nav.items`. */
  label: string;
  /** `href` for in-page links. */
  href: `#${SectionId}`;
  /** id of the chapter's h1/h2, used by `<section aria-labelledby>`. */
  headingId: `${SectionId}-heading`;
};

/** Heading id convention: `<section id="about" aria-labelledby="about-heading">`. */
export const headingId = <T extends string>(id: T) => `${id}-heading` as const;

export function getSections(dict: Dictionary = en): SectionDef[] {
  return SECTION_IDS.map((id) => ({
    id,
    label: dict.nav.items[id],
    href: `#${id}` as const,
    headingId: headingId(id),
  }));
}

export const sections: SectionDef[] = getSections(en);

/**
 * In-page targets that are not chapters. Owners in docs/tasks.md:
 * - `inquiryForm` / `firstField`: contact form (Wave 3). The first field MUST be `id="fullName"`.
 * - `contactInfo`: contact info panel (Wave 3), fallback target of the WhatsApp button.
 * - `productGallery`: gallery block inside #product (Wave 3).
 */
export const anchors = {
  main: "main",
  inquiryForm: "inquiry-form",
  firstField: "fullName",
  contactInfo: "contact-info",
  productGallery: "product-gallery",
} as const;

/**
 * If a sub-anchor is not rendered (e.g. while a chapter is still a stub), scrollToSection()
 * falls back to the chapter that will contain it, so CTAs never dead-end.
 */
export const anchorFallback: Record<string, SectionId> = {
  [anchors.inquiryForm]: "contact",
  [anchors.contactInfo]: "contact",
  [anchors.productGallery]: "product",
};

/**
 * Every "Become Our Partner" CTA: scroll to the form, then focus its first field.
 * Usage: `<Button href={partnerCta.href} focusTarget={partnerCta.focusTarget}>`.
 */
export const partnerCta = {
  href: `#${anchors.inquiryForm}`,
  focusTarget: `#${anchors.firstField}`,
} as const;
