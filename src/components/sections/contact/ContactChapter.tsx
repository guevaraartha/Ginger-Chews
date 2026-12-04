import { anchors } from "@/lib/sections";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { PartnershipBand } from "./PartnershipBand";

/**
 * #contact (spec §4.5 + §8): ginger partnership band (holds the chapter h2), then the cream form
 * area where the white form card (`#inquiry-form`, first field `#fullName`) overlaps the band and
 * the forest info panel (`#contact-info`) starts at the band's edge. The Story → Contact zoom
 * ends on solid ginger, so the band continues it without a seam.
 */
export function ContactChapter() {
  return (
    <Section id="contact" spacing="none" tone="light">
      <PartnershipBand />

      <div data-surface="light" className="paper-grain bg-cream pb-24 md:pb-32">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Anchor ids live on static wrappers: a Reveal's translate would skew scroll targets by 40px. */}
          <div id={anchors.inquiryForm} className="relative z-10 -mt-16 md:-mt-20 lg:col-span-7 lg:-mt-[120px]">
            <Reveal y={40} className="rounded-card border border-beige bg-white p-6 shadow-soft md:p-10 lg:p-12">
              <InquiryForm />
            </Reveal>
          </div>

          <div id={anchors.contactInfo} className="lg:col-span-5 lg:mt-16">
            <Reveal y={40} delay={0.1} className="rounded-card bg-forest p-6 text-cream md:p-10">
              <div data-surface="dark">
                <ContactInfo />
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </Section>
  );
}
