import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { en } from "@/content/en";
import { headingId, partnerCta } from "@/lib/sections";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Marquee } from "@/components/motion/Marquee";
import { SliceGlyph } from "@/components/illustrations";
import { HeroHeadline } from "@/components/sections/home/HeroHeadline";
import { HeroScene } from "@/components/sections/home/HeroScene";
import { delay, heroMotionCss } from "@/components/sections/home/hero-motion";

/**
 * Client hero photo (spec §8), 1584×672: sage backdrop, empty left side for the headline,
 * product (box, basket, hand, ginger) on the right. Lives in /public/images/hero/.
 */
const HERO_PHOTO = { src: "/images/hero/hero-scene.jpg", width: 1584, height: 672 } as const;

/**
 * #home: photo hero + claims marquee (spec §4.1 as updated by §8).
 * Holds the page's only h1 (`home-heading`). The h1, lead and CTAs are server-rendered and revealed
 * with CSS from the first paint (no hydration gating); the photo is preloaded and never faded in.
 */
export function HomeChapter() {
  const text = (
    <>
      <HeroHeadline
        id={headingId("home")}
        text={en.hero.headline}
        // Slightly smaller than the global display size at lg+, so three lines fit the empty
        // sage area left of the product at 1280–1920px wide.
        className="text-display text-charcoal lg:text-[length:clamp(3.25rem,1.6rem+3.2vw,5rem)]"
      />
      {/* charcoal/85 keeps ≥ 4.5:1 on sage (charcoal/75 would drop to ~4.1:1). */}
      <p className="jgc-fade-up mt-5 max-w-measure text-lead text-charcoal/85 md:mt-6 lg:mt-7" style={delay(0.45)}>
        {en.hero.subheadline}
      </p>
      <div className="jgc-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-10" style={delay(0.55)}>
        <Button href="#product" className="w-full sm:w-auto">
          {en.hero.primaryCta}
        </Button>
        <Button
          variant="ghost"
          href={partnerCta.href}
          focusTarget={partnerCta.focusTarget}
          className="w-full sm:w-auto"
        >
          {en.hero.secondaryCta}
        </Button>
      </div>
      <a
        href="#about"
        className="jgc-fade mt-14 hidden min-h-11 items-center gap-3 text-small text-charcoal/85 transition-colors hover:text-charcoal lg:inline-flex"
        style={delay(0.9)}
      >
        <ArrowDown aria-hidden className="size-4 text-charcoal" strokeWidth={1.75} />
        {en.hero.scrollHint}
      </a>
    </>
  );

  const photo = (
    <div className="jgc-kenburns absolute inset-0">
      <Image
        src={HERO_PHOTO.src}
        alt={en.hero.imageAlt}
        fill
        sizes="100vw"
        // Next 16: `preload` must not be combined with loading/fetchPriority. eager + high priority
        // still makes it the first image fetched (LCP).
        loading="eager"
        fetchPriority="high"
        quality={80}
        // Keep the product side in frame at every width; the empty sage side is what gets cropped.
        className="object-cover object-right"
      />
    </div>
  );

  return (
    <Section id="home" spacing="none">
      {/* React 19 hoists and dedupes this into <head>. */}
      <style href="jgc-hero-motion" precedence="default">
        {heroMotionCss}
      </style>

      <HeroScene text={text} photo={photo} />

      <div data-surface="dark" className="relative z-10 flex h-16 items-center overflow-hidden bg-ginger md:h-22">
        <div className="jgc-fade w-full" style={delay(0.8)}>
          <Marquee
            items={en.marquee.items}
            ariaLabel={en.marquee.ariaLabel}
            itemClassName="font-display text-marquee italic text-cream"
            separator={<SliceGlyph className="size-5 text-cream/70" />}
          />
        </div>
      </div>
    </Section>
  );
}
