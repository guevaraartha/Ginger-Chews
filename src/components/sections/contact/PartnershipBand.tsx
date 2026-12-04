import { en } from "@/content/en";
import { anchors, headingId, partnerCta } from "@/lib/sections";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Parallax } from "@/components/motion/Parallax";
import { GingerSlice } from "@/components/illustrations";

/**
 * Ginger partnership band, the chapter's h2 (spec §4.5 A, re-composed per §8: reads like the
 * reference's closing "Ready to…" band). Centred headline + line + pill CTAs, then the three
 * partnership points and the note that hands over to the form card overlapping the band's foot.
 * Small text on ginger is plain white (5.1:1); white/85 would drop below 4.5:1.
 */
export function PartnershipBand() {
  const p = en.partnership;

  return (
    <div
      data-surface="dark"
      className="relative overflow-hidden bg-ginger pt-24 pb-[160px] text-white md:pt-28 md:pb-[200px] lg:pt-32 lg:pb-[248px]"
    >
      {/* Decor: two slices drifting on scroll, bleeding off the edges. */}
      <Parallax
        y={[-40, 40]}
        rotate={[-12, 12]}
        className="pointer-events-none absolute -right-20 -top-10 w-[240px] md:-right-24 md:top-6 md:w-[320px] lg:-right-[120px] lg:top-10 lg:w-[420px]"
      >
        <GingerSlice className="h-auto w-full text-cream/20 lg:text-cream/25" fillClassName="text-cream/5" />
      </Parallax>
      <Parallax
        y={[30, -30]}
        rotate={[10, -6]}
        className="pointer-events-none absolute -left-16 bottom-24 hidden w-[200px] md:block lg:-left-20 lg:bottom-40 lg:w-[260px]"
      >
        <GingerSlice className="h-auto w-full text-cream/15" fillClassName="text-transparent" />
      </Parallax>

      <Container className="relative">
        <SectionHeading
          id={headingId("contact")}
          title={p.headline}
          lead={p.description}
          surface="dark"
          className="mx-auto flex max-w-[48rem] flex-col items-center text-center"
          titleClassName="text-white"
          leadClassName="mx-auto text-white"
        />

        <Reveal delay={0.35} className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center md:gap-4">
          <Button tone="dark" href={partnerCta.href} focusTarget={partnerCta.focusTarget} trailingArrow>
            {p.primaryCta}
          </Button>
          <Button tone="dark" variant="ghost" href={`#${anchors.contactInfo}`}>
            {p.secondaryCta}
          </Button>
        </Reveal>

        <Stagger
          as="ul"
          stagger={0.1}
          className="mx-auto mt-16 grid max-w-5xl gap-8 md:mt-20 md:grid-cols-3 md:gap-6 lg:gap-8"
        >
          {p.points.map((point) => (
            <StaggerItem as="li" key={point.id} className="border-t border-white/30 pt-6 text-center">
              <h3 className="font-display text-2xl font-semibold leading-tight text-white">{point.title}</h3>
              <p className="mx-auto mt-3 max-w-[34ch] text-body text-white md:max-w-none">{point.text}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal as="p" className="mx-auto mt-12 max-w-measure text-center text-body font-semibold text-white">
          {p.note}
        </Reveal>
      </Container>
    </div>
  );
}
