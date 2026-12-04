import { en } from "@/content/en";
import { anchors, partnerCta } from "@/lib/sections";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Section } from "@/components/ui/Section";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductHighlight } from "./ProductHighlight";
import { FeatureBand } from "./FeatureBand";

const galleryHeadingId = `${anchors.productGallery}-heading`;
const ctaHeadingId = "product-cta-heading";

/**
 * #product (spec §4.3 + §8): white highlight → forest feature band (scalloped) → cream gallery
 * with the stock-it CTA → wave into the beige Story chapter. The chapter's h2 lives in the highlight.
 * The cream → beige wave belongs to this chapter's bottom edge (Story must not add another).
 */
export function ProductChapter() {
  return (
    <Section id="product" spacing="none">
      <ProductHighlight />
      <FeatureBand />

      <section
        id={anchors.productGallery}
        aria-labelledby={galleryHeadingId}
        className="bg-cream paper-grain pb-24 pt-20 md:pb-32 md:pt-24"
      >
        <Container>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <LineReveal as="h3" id={galleryHeadingId} text={en.gallery.title} className="text-h2 text-charcoal" />
            <Reveal as="p" delay={0.2} className="text-small text-charcoal/75 lg:pb-2">
              {en.gallery.hint}
            </Reveal>
          </div>

          <div className="mt-12 md:mt-14 lg:mt-16">
            <ProductGallery />
          </div>

          {/* Stock-it CTA: a compact ginger panel (the full-width "Ready to…" band is Contact's). */}
          <Reveal
            as="div"
            className="mt-20 flex flex-col gap-6 rounded-card bg-ginger p-6 text-white md:mt-24 md:rounded-panel md:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-12"
          >
            <div data-surface="dark" className="contents">
              <div className="max-w-[40rem]">
                <h3 id={ctaHeadingId} className="text-h3 text-white">
                  {en.product.cta.headline}
                </h3>
                <p className="mt-3 text-body text-white">{en.product.cta.text}</p>
              </div>
              <Button
                tone="dark"
                href={partnerCta.href}
                focusTarget={partnerCta.focusTarget}
                trailingArrow
                aria-describedby={ctaHeadingId}
                className="w-full sm:w-auto"
              >
                {en.product.cta.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Divider variant="wave" from="cream" to="beige" />
    </Section>
  );
}
