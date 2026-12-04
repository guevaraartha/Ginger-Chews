import { Fragment } from "react";
import { Check } from "lucide-react";
import { en } from "@/content/en";
import { site } from "@/config/site";
import { headingId, type SectionId } from "@/lib/sections";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SliceGlyph } from "@/components/illustrations";
import { AboutCircle } from "./AboutCircle";

const about = en.about;
const storyHref: `#${SectionId}` = "#story";
const qualityHeadingId = "about-quality-heading";

/**
 * #about (spec §4.2, reshaped by §8 to follow ref-1):
 * 1. A beige band with scalloped top + bottom edges: big circle visual left; headline, description,
 *    a checklist of the four brand values and a pill link to #story right.
 * 2. Below the band, compact: company / vision / mission (visible placeholders until the client
 *    provides them, never invented) and one quiet commitment-to-quality line.
 */
export function AboutChapter() {
  return (
    <Section id="about" surface="cream" spacing="none" className="py-24 md:py-32">
      {/* 1. Intro band */}
      <Divider variant="scallop" edge="top" color="beige" />
      <div className="bg-beige paper-grain py-16 md:py-20 lg:py-24">
        <Container className="grid items-center gap-12 md:gap-14 lg:grid-cols-12 lg:gap-8">
          <AboutCircle className="mx-auto max-w-[22rem] md:max-w-[28rem] lg:col-span-5 lg:max-w-none" />

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              id={headingId("about")}
              title={about.intro.headline}
              lead={about.intro.description}
              surface="beige"
              titleClassName="max-w-[34rem]"
            />

            <Stagger as="ul" aria-label={about.values.title} className="mt-8 flex flex-col gap-5 md:mt-10" stagger={0.08}>
              {about.values.items.map((value) => (
                <StaggerItem as="li" key={value.id} y={12} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-forest text-cream"
                  >
                    <Check className="size-4" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-body font-semibold text-charcoal">{value.title}</p>
                    <p className="mt-0.5 text-small font-normal text-charcoal/80">{value.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-9 md:mt-10">
              <Button size="sm" href={storyHref} trailingArrow>
                {en.story.preview.cta}
              </Button>
            </Reveal>
          </div>
        </Container>
      </div>
      <Divider variant="scallop" edge="bottom" color="beige" />

      <Container>
        {/* 2a. Company / vision / mission: hairline columns, not cards */}
        <Stagger
          className="mt-16 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-x-8 lg:mt-24 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-charcoal/12"
          stagger={0.1}
        >
          <StaggerItem className="md:col-span-2 lg:col-span-1 lg:pr-10">
            <h3 className="text-h3">{about.company.title}</h3>
            <p className="mt-4 text-body font-semibold">
              {site.legalName ?? <Placeholder label={about.company.namePlaceholder} dataKey="company.name" />}
            </p>
            {about.company.overview ? (
              <p className="mt-3 max-w-measure text-body text-charcoal/75">{about.company.overview}</p>
            ) : (
              <Placeholder
                variant="block"
                label={about.company.overviewPlaceholder}
                dataKey="company.overview"
                className="mt-3 max-w-measure"
              />
            )}
          </StaggerItem>

          <StaggerItem className="border-t border-charcoal/12 pt-8 md:border-t-0 md:pt-0 lg:px-10">
            <h3 className="text-h3">{about.vision.title}</h3>
            {about.vision.text ? (
              <p className="mt-4 text-body text-charcoal/75">{about.vision.text}</p>
            ) : (
              <Placeholder variant="block" label={about.vision.placeholder} dataKey="company.vision" className="mt-4" />
            )}
          </StaggerItem>

          <StaggerItem className="border-t border-charcoal/12 pt-8 md:border-t-0 md:pt-0 lg:pl-10">
            <h3 className="text-h3">{about.mission.title}</h3>
            {about.mission.items?.length ? (
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-body text-charcoal/75 marker:text-ginger">
                {about.mission.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <Placeholder variant="block" label={about.mission.placeholder} dataKey="company.mission" className="mt-4" />
            )}
          </StaggerItem>
        </Stagger>

        {/* 2b. Commitment to quality: one quiet line (no cards, no icons: the product band owns those) */}
        <Reveal className="mt-12 border-t border-charcoal/12 pt-8 md:mt-16 lg:grid lg:grid-cols-12 lg:items-baseline lg:gap-8">
          <div className="lg:col-span-4">
            <h3 id={qualityHeadingId} className="text-h3">
              {about.quality.title}
            </h3>
            <p className="mt-2 max-w-[22rem] text-small text-charcoal/75">{about.quality.text}</p>
          </div>
          <ul
            aria-labelledby={qualityHeadingId}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 lg:col-span-8 lg:mt-0 lg:justify-end"
          >
            {about.quality.claims.map((claim, i) => (
              <Fragment key={claim}>
                {i > 0 && (
                  <li aria-hidden="true" className="flex items-center">
                    <SliceGlyph className="size-3.5 text-ginger" />
                  </li>
                )}
                <li className="whitespace-nowrap text-body font-semibold">{claim}</li>
              </Fragment>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
