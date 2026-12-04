import { en } from "@/content/en";
import { anchors, headingId } from "@/lib/sections";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollZoom } from "@/components/motion/ScrollZoom";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { TiltCard } from "@/components/motion/TiltCard";
import { SliceGlyph } from "@/components/illustrations";
import { ProductImage } from "@/components/product/ProductImage";

const p = en.product;

/**
 * Product highlight (spec §4.3 A) on studio white: the pack in a beige arch, the facts beside it.
 * The frame zooms 0.9 → 1 as it scrolls in (opacity stays 1) and tilts with the cursor on desktop.
 */
export function ProductHighlight() {
  return (
    <div className="bg-white py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-14 md:gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Visual: arch + pack */}
          <div className="relative mx-auto flex h-[360px] w-[300px] items-end justify-center md:h-[480px] md:w-[400px] lg:col-span-6 lg:h-[580px] lg:w-[480px]">
            <Parallax y={[30, -30]} className="absolute inset-0">
              <div aria-hidden="true" className="h-full w-full rounded-t-full bg-beige/60" />
            </Parallax>
            <ScrollZoom
              scale={[0.9, 1]}
              offset={["start end", "center center"]}
              origin="50% 100%"
              className="relative z-10 mb-8 md:mb-[40px]"
            >
              <TiltCard className="w-60 md:w-80 lg:w-100">
                <ProductImage
                  view="range"
                  alt={p.highlight.imageAlt}
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 240px"
                  className="w-full rounded-card"
                />
              </TiltCard>
            </ScrollZoom>
          </div>

          {/* Text */}
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionHeading id={headingId("product")} title={p.highlight.headline} />
            <Reveal delay={0.15}>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-body font-semibold md:mt-6">
                <span>{p.highlight.name}</span>
                <SliceGlyph className="size-3.5 text-ginger" />
                <span>{p.highlight.category}</span>
              </p>
              <p className="mt-4 max-w-measure text-lead text-charcoal/75">{p.highlight.description}</p>
            </Reveal>

            {/* Pack equation */}
            <Reveal delay={0.25} className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <p className="font-display text-[2.5rem] leading-none font-medium text-ginger md:text-5xl">
                {p.highlight.packSize}
              </p>
              <p className="text-body font-semibold">{p.highlight.netWeight}</p>
            </Reveal>

            {/* Specs */}
            <Stagger as="dl" aria-label={p.info.title} className="mt-8" stagger={0.06}>
              {p.info.rows.map((row) => (
                <StaggerItem
                  key={row.label}
                  y={12}
                  className="flex min-h-14 items-center justify-between gap-6 border-t border-charcoal/12 py-4 last:border-b"
                >
                  <dt className="text-small text-charcoal/75">{row.label}</dt>
                  <dd className="text-right text-body font-semibold">{row.value}</dd>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-10">
              <Button variant="secondary" href={`#${anchors.productGallery}`} className="w-full sm:w-auto">
                {p.highlight.cta}
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Overview + packaging: two plain text columns under a hairline */}
        <Stagger
          className="mt-20 grid gap-10 border-t border-charcoal/12 pt-10 md:mt-24 md:grid-cols-2 md:gap-8 lg:mt-28 lg:grid-cols-12 lg:pt-12"
          stagger={0.1}
        >
          {[p.overview, p.packaging].map((block, i) => (
            <StaggerItem key={block.title} className={i === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:col-start-8"}>
              <h3 className="text-h3">{block.title}</h3>
              <p className="mt-4 max-w-measure text-body text-charcoal/75">{block.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </div>
  );
}
