/**
 * Company facts. ALL of them live here, never in components.
 *
 * `null` = not provided yet. Components render a visible placeholder chip
 * (`<Placeholder>`) for null values and NEVER wrap them in a link.
 *
 * CLIENT TO FILL IN before go-live (see docs/tasks.md "Open items"):
 * legalName, address, email, whatsapp, social URLs, logo.
 */

export type SocialNetwork = "instagram" | "tiktok" | "linkedin" | "facebook" | "youtube";

export type SiteConfig = {
  /** Brand / product name shown in the wordmark. */
  brandName: string;
  /** Official registered company name, e.g. "PT ...". Used in the footer copyright and JSON-LD. */
  legalName: string | null;
  /** Full postal address as one string. */
  address: string | null;
  /** Official business email, e.g. "hello@example.com". */
  email: string | null;
  /** WhatsApp number in international format, DIGITS ONLY (no +, spaces or dashes), e.g. "6281234567890". */
  whatsapp: string | null;
  /** Full profile URLs (https://...). Leave null for networks the company does not use. */
  social: Record<SocialNetwork, string | null>;
  /** Logo file in /public, e.g. "/images/brand/logo.svg". Null = text wordmark. */
  logo: { src: string; width: number; height: number } | null;
};

export const site: SiteConfig = {
  brandName: "Jawa Ginger Chews",
  legalName: null, // CLIENT: official company name
  address: null, // CLIENT: company address
  email: null, // CLIENT: official email
  whatsapp: null, // CLIENT: digits only, with country code
  social: {
    instagram: null, // CLIENT: https://www.instagram.com/...
    tiktok: null, // CLIENT: https://www.tiktok.com/@...
    linkedin: null, // CLIENT: https://www.linkedin.com/company/...
    facebook: null, // CLIENT: https://www.facebook.com/...
    youtube: null, // CLIENT: https://www.youtube.com/@...
  },
  logo: { src: "/images/brand/logo.png", width: 873, height: 661 },
};

/** Display names for social networks (proper nouns, not translatable copy). */
export const socialNetworkNames: Record<SocialNetwork, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  youtube: "YouTube",
};

/** `https://wa.me/<digits>` or null when no number is configured. Optional pre-filled text. */
export function whatsappHref(text?: string): string | null {
  const digits = site.whatsapp?.replace(/\D/g, "");
  if (!digits) return null;
  return text ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : `https://wa.me/${digits}`;
}

/** `mailto:` link or null when no email is configured. */
export function mailtoHref(subject?: string): string | null {
  if (!site.email) return null;
  return subject ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : `mailto:${site.email}`;
}

/** Configured social links only, in a stable order. Empty array when none are set. */
export function socialLinks(): { network: SocialNetwork; name: string; href: string }[] {
  return (Object.keys(site.social) as SocialNetwork[])
    .filter((network) => Boolean(site.social[network]))
    .map((network) => ({ network, name: socialNetworkNames[network], href: site.social[network] as string }));
}
