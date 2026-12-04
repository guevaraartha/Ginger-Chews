import { en } from "@/content/en";
import { site, socialLinks } from "@/config/site";
import { productImages } from "@/config/product-images";
import { siteUrl } from "@/lib/site-url";

/**
 * Structured data (JSON-LD) for the one-page site.
 * Only facts we actually have are emitted: null company fields in `site.ts`
 * are skipped entirely, so placeholders never reach search engines as facts.
 */
export function buildJsonLd() {
  const organizationId = `${siteUrl}/#organization`;
  const socials = socialLinks().map((s) => s.href);
  const productPhotos = Object.values(productImages)
    .map((img) => img.src)
    .filter((src): src is string => Boolean(src))
    .map((src) => new URL(src, siteUrl).toString());

  const contactPoint =
    site.email || site.whatsapp
      ? [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(site.email ? { email: site.email } : {}),
            ...(site.whatsapp ? { telephone: `+${site.whatsapp.replace(/\D/g, "")}` } : {}),
            availableLanguage: ["English", "Indonesian"],
          },
        ]
      : undefined;

  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: site.legalName ?? site.brandName,
    ...(site.legalName ? { alternateName: site.brandName } : {}),
    url: siteUrl,
    ...(site.logo ? { logo: new URL(site.logo.src, siteUrl).toString() } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.address ? { address: site.address } : {}),
    ...(socials.length ? { sameAs: socials } : {}),
    ...(contactPoint ? { contactPoint } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.brandName,
    description: en.meta.description,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };

  const product = {
    "@type": "Product",
    "@id": `${siteUrl}/#product`,
    name: en.product.highlight.name,
    description: en.product.overview.text,
    category: en.product.highlight.category,
    // No `manufacturer`: who produces the candy has not been confirmed.
    brand: { "@type": "Brand", name: site.brandName },
    ...(productPhotos.length ? { image: productPhotos } : {}),
    weight: { "@type": "QuantitativeValue", value: 540, unitCode: "GRM" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Packs per box", value: 12 },
      { "@type": "PropertyValue", name: "Weight per pack", value: "45 g" },
      ...en.features.items.map((f) => ({ "@type": "PropertyValue", name: f.title, value: true })),
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, product],
  };
}

/** Serialise JSON-LD safely for an inline <script> (escapes `<` to prevent tag injection). */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
